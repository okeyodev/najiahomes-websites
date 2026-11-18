// js/utils/finance.js — Financial calculations for NaijaHomes
// PROMPT 4: Uses ONLY property-specific fee values.
// ------------------------------------------------------------------
// NO UNIVERSAL PERCENTAGES IN THIS FILE.
// There is NO default 10% agency, NO default 5% legal, NO default caution %.
// Every charge comes from property.chargesBreakdown for THAT property.
// If a property has no breakdown entry for a fee, that fee is 0 / not shown.
// The legacy js/utils/calculators.js calcRental() still exists for old pages
// and uses caller-passed percentages - do NOT use it for new code.
// Use the functions in this file for all new financial displays.
// ------------------------------------------------------------------
// Monthly equivalent: DISPLAY ONLY unless monthlyPaymentOffered is true.
// If frequency is "per year", monthly = price / 12 is an illustration,
// NOT an available monthly payment option. Never label it as "per month"
// payment unless the landlord actually offers monthly payment.

import { formatPrice } from "./currency.js";

export { formatPrice };

/**
 * Monthly equivalent for DISPLAY only.
 * Returns { monthly, isPaymentOption, note, frequency }
 * - If frequency is "per month": monthly = price, isPaymentOption = true
 * - If frequency is "per year": monthly = round(price / 12), isPaymentOption = false
 * - If category is "sale": monthly = null, not applicable
 */
export function calcMonthlyEquivalent(property) {
  if (!property) return { monthly: null, isPaymentOption: false, note: "", frequency: "" };
  const freq = String(property.frequency || "").toLowerCase();
  if (property.category === "sale" || freq === "sale") {
    return {
      monthly: null,
      isPaymentOption: false,
      note: "Sale property - no monthly equivalent.",
      frequency: property.frequency || "sale",
    };
  }
  if (freq === "per month") {
    return {
      monthly: Number(property.price),
      isPaymentOption: Boolean(property.monthlyPaymentOffered),
      note: property.monthlyPaymentOffered
        ? "Landlord offers monthly payment for this listing."
        : "Monthly price as listed. Confirm payment schedule with agent.",
      frequency: property.frequency,
    };
  }
  // per year - display only
  const monthly = Math.round(Number(property.price || 0) / 12);
  return {
    monthly,
    isPaymentOption: false,
    note: "Monthly equivalent for display only - this listing is per year. It is NOT an available monthly payment option unless the landlord offers it.",
    frequency: property.frequency,
  };
}

export function formatMonthlyEquivalent(property, currency) {
  const r = calcMonthlyEquivalent(property);
  if (r.monthly == null) return r;
  return {
    ...r,
    formatted: formatPrice(r.monthly, currency),
  };
}

/**
 * Separate a property's chargesBreakdown into refundable vs non-refundable.
 * Each breakdown entry: { label, amount, refundable, note }
 */
export function separateCharges(property) {
  const breakdown = Array.isArray(property?.chargesBreakdown)
    ? property.chargesBreakdown
    : [];
  const refundable = breakdown.filter((c) => c.refundable);
  const nonRefundable = breakdown.filter((c) => !c.refundable);
  const refundableTotal = refundable.reduce((s, c) => s + Number(c.amount || 0), 0);
  const nonRefundableTotal = nonRefundable.reduce((s, c) => s + Number(c.amount || 0), 0);
  return { refundable, nonRefundable, refundableTotal, nonRefundableTotal };
}

/**
 * Disclosed upfront costs for a property.
 * For rent: price (rent) + all chargesBreakdown entries.
 * For sale: price (sale) + all chargesBreakdown entries.
 * No percentages are invented. Totals are sums of disclosed amounts.
 * Returns full breakdown so the UI can show each line separately.
 */
export function getUpfrontCosts(property) {
  if (!property) return null;
  const { refundable, nonRefundable, refundableTotal, nonRefundableTotal } = separateCharges(property);
  const breakdown = Array.isArray(property.chargesBreakdown) ? property.chargesBreakdown : [];
  const chargesTotal = breakdown.reduce((s, c) => s + Number(c.amount || 0), 0);
  const basePrice = Number(property.price || 0);
  const total = basePrice + chargesTotal;
  const monthly = calcMonthlyEquivalent(property);

  return {
    propertyId: property.id,
    category: property.category,
    frequency: property.frequency,
    basePrice,
    baseLabel: property.category === "sale" ? "Sale price" : `Rent (${property.frequency})`,
    breakdown,
    refundable,
    nonRefundable,
    refundableTotal,
    nonRefundableTotal,
    chargesTotal,
    total,
    monthlyEquivalent: monthly.monthly,
    monthlyNote: monthly.note,
    monthlyIsPaymentOption: monthly.isPaymentOption,
    // Formatted helpers for UI
    formatted: {
      basePrice: formatPrice(basePrice),
      chargesTotal: formatPrice(chargesTotal),
      refundableTotal: formatPrice(refundableTotal),
      nonRefundableTotal: formatPrice(nonRefundableTotal),
      total: formatPrice(total),
      monthlyEquivalent: monthly.monthly != null ? formatPrice(monthly.monthly) : null,
    },
  };
}

export function getTotalMoveIn(property) {
  const u = getUpfrontCosts(property);
  return u ? u.total : 0;
}
