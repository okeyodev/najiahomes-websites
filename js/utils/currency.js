// js/utils/currency.js — Central currency conversion utility
// PROMPT 4: NGN is source of truth. All property prices are stored in NGN.
// ------------------------------------------------------------------
// DEMONSTRATION EXCHANGE RATES ONLY - NOT LIVE MARKET RATES
// These rates are fixed demo values so the UI can show USD / GBP / EUR
// equivalents. Do NOT present them as live rates, do NOT use them for
// real payments, and do NOT fetch live rates without replacing this file.
// To use live rates, replace DEMO_RATES with a real FX provider and
// update the note in the UI.
// ------------------------------------------------------------------
// Backward compatibility: RATES and SYMBOLS are kept as aliases so
// existing pages (header, property-card, rent, property-details) keep working.

export const DEMO_RATES = {
  NGN: 1,
  USD: 0.00065,
  GBP: 0.00048,
  EUR: 0.00056,
};

export const DEMO_RATES_NOTE =
  "Demonstration exchange rates only - not live market rates.";

export const RATES = DEMO_RATES;

export const SYMBOLS = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€",
};

export const SUPPORTED_CURRENCIES = ["NGN", "USD", "GBP", "EUR"];

export const CURRENCY_LABELS = {
  NGN: "Naira (₦)",
  USD: "US Dollar ($)",
  GBP: "British Pound (£)",
  EUR: "Euro (€)",
};

export function getSupportedCurrencies() {
  return [...SUPPORTED_CURRENCIES];
}

export function isSupportedCurrency(code) {
  return SUPPORTED_CURRENCIES.includes(String(code || "").toUpperCase());
}

export function getCurrency() {
  try {
    return localStorage.getItem("nh_currency") || "NGN";
  } catch (e) {
    return "NGN";
  }
}

export function setCurrency(c) {
  const code = String(c || "NGN").toUpperCase();
  if (!isSupportedCurrency(code)) return false;
  let saved = true;
  try {
    localStorage.setItem("nh_currency", code);
  } catch (e) {
    saved = false;
  }
  document.dispatchEvent(
    new CustomEvent("currency:changed", { detail: code })
  );
  return saved;
}

/**
 * Convert an NGN amount to another currency using DEMO rates.
 * @param {number} amountNGN - amount in NGN (source of truth)
 * @param {string} toCurrency - NGN | USD | GBP | EUR
 * @returns {number} converted amount, rounded
 */
export function convertPrice(amountNGN, toCurrency = "NGN") {
  const code = String(toCurrency || "NGN").toUpperCase();
  const rate = DEMO_RATES[code] || 1;
  return Math.round(Number(amountNGN || 0) * rate);
}

/**
 * Format an NGN price in the requested currency.
 * Keeps existing signature: formatPrice(ngn, currency?)
 * If currency is omitted, uses the user's saved currency.
 * For NGN: ₦6,500,000 (en-NG). For others: $4,225 etc. (en-US).
 */
export function formatPrice(ngn, currency) {
  const cur = String(currency || getCurrency() || "NGN").toUpperCase();
  const v = convertPrice(ngn, cur);
  if (cur === "NGN") return "₦" + v.toLocaleString("en-NG");
  return (SYMBOLS[cur] || "") + v.toLocaleString("en-US");
}

export function formatPriceShort(ngn) {
  return formatPrice(ngn);
}

/**
 * Format with explicit currency code and demo-rate note, for places
 * where the user should know the conversion is demo-only.
 * Returns { text, code, note }
 */
export function formatPriceWithCurrency(ngn, currency) {
  const cur = String(currency || getCurrency() || "NGN").toUpperCase();
  return {
    text: formatPrice(ngn, cur),
    code: cur,
    note: cur === "NGN" ? "" : DEMO_RATES_NOTE,
  };
}
