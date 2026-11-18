// js/utils/compare.js — PROMPT 8: Pure helpers for property comparison.
// No DOM. No invented percentages. Disclosed charges come from
// property.chargesBreakdown via finance.js getUpfrontCosts ONLY.
// Missing vs negative:
//  - Missing = listing did not include the information -> "Not disclosed" (grey)
//  - Negative = listing explicitly says it is not available -> e.g. "No parking", "Not included" (amber)
//  - Value = normal listing value.
// COMPARE_MAX is 4 (Prompt 8). Storage enforces the same limit.

import { getUpfrontCosts } from "./finance.js";
import { formatPrice } from "./currency.js";
import { COMPARE_MAX } from "./storage.js";

// COMPARE_MAX lives in storage.js (single source, 4).

export function isMissingValue(v) {
  if (v == null) return true;
  if (typeof v === "string" && v.trim() === "") return true;
  if (Array.isArray(v) && v.length === 0) return true;
  return false;
}

// Negative = explicit "No ...", "None", "Not included", "Not available", "No parking" etc.
export function isNegativeValue(v) {
  if (typeof v !== "string") return false;
  const s = v.trim().toLowerCase();
  if (s === "none" || s === "no" || s === "not included" || s === "not available" || s === "n/a") return true;
  if (s.startsWith("no ") || s.startsWith("not ") || s.startsWith("without ")) return true;
  return false;
}

export function formatCompareCell(value) {
  if (isMissingValue(value)) return { text: "Not disclosed", kind: "missing", raw: value };
  if (typeof value === "number") return { text: String(value), kind: "value", raw: value };
  if (isNegativeValue(value)) return { text: String(value), kind: "negative", raw: value };
  return { text: String(value), kind: "value", raw: value };
}

export function verificationLabel(p) {
  const s = String(p?.verificationStatus || p?.verification?.status || "").toLowerCase();
  if (s === "verified") return { text: "Verified", kind: "value" };
  if (s === "pending") return { text: "Pending verification", kind: "negative" };
  if (s === "unverified") return { text: "Unverified", kind: "negative" };
  return { text: "Not disclosed", kind: "missing" };
}

export function amenitiesCell(p) {
  const list = Array.isArray(p?.amenities) ? p.amenities : [];
  if (!list.length) return { text: "Not disclosed", kind: "missing", raw: [] };
  return { text: list.join(", "), kind: "value", raw: list };
}

// Disclosed charges: breakdown lines + totals, from getUpfrontCosts ONLY.
// Returns { lines: [{label, amount, refundable}], chargesTotal, total, basePrice }
export function disclosedChargesCell(p) {
  const costs = getUpfrontCosts(p);
  if (!costs) return { text: "Not disclosed", kind: "missing", breakdown: [], chargesTotal: 0, total: 0 };
  if (!costs.breakdown || !costs.breakdown.length) return { text: "Not disclosed", kind: "missing", breakdown: [], chargesTotal: 0, total: costs.basePrice };
  const lines = costs.breakdown.map((c) => ({
    label: c.label,
    amount: Number(c.amount || 0),
    refundable: Boolean(c.refundable),
    note: c.note || "",
    formatted: formatPrice(Number(c.amount || 0)),
  }));
  return { text: lines.map((l) => `${l.label}: ${l.formatted}${l.refundable ? " (refundable)" : ""}`).join(" • "), kind: "value", breakdown: lines, chargesTotal: costs.chargesTotal, total: costs.total, basePrice: costs.basePrice };
}

// Build the full compare table data for a list of properties.
// Each row: { label, cells: [{text, kind, ...}] }
export function buildCompareRows(properties = []) {
  const list = properties || [];
  const row = (label, fn) => ({ label, cells: list.map((p) => fn(p)) });
  return [
    row("Photo", (p) => ({ text: (p.images && p.images[0]) || "", kind: "value", raw: p.images?.[0] || "", isImage: true, alt: p.title })),
    row("Property", (p) => ({ text: `${p.title} — ${p.neighbourhood}, ${p.city}, ${p.state}`, kind: "value", raw: p.title, propertyId: p.id })),
    row("Location", (p) => formatCompareCell(`${p.neighbourhood}, ${p.city}, ${p.state} • ${p.lga} LGA`)),
    row("Property type", (p) => formatCompareCell(p.type)),
    row("Price", (p) => ({ text: formatPrice(p.price), kind: "value", raw: p.price })),
    row("Rental frequency", (p) => {
      if (p.category === "sale") return { text: "For Sale — one-off price", kind: "value", raw: "sale" };
      return formatCompareCell(p.frequency || p.rentalFrequency);
    }),
    row("Bedrooms", (p) => formatCompareCell(p.beds)),
    row("Bathrooms", (p) => formatCompareCell(p.baths)),
    row("Size", (p) => formatCompareCell(p.size)),
    row("Furnishing", (p) => formatCompareCell(p.furnishing)),
    row("Condition", (p) => formatCompareCell(p.condition)),
    row("Electricity", (p) => formatCompareCell(p.electricity)),
    row("Water", (p) => formatCompareCell(p.water)),
    row("Security", (p) => formatCompareCell(p.security)),
    row("Parking", (p) => formatCompareCell(p.parking)),
    row("Amenities", (p) => amenitiesCell(p)),
    row("Disclosed charges", (p) => disclosedChargesCell(p)),
    row("Verification status", (p) => verificationLabel(p)),
    row("Availability", (p) => formatCompareCell(p.available || p.availability)),
  ];
}

// Parse ?ids=PROP001,PROP002 — dedupe, max 4, ignore empties.
export function parseCompareIds(searchString) {
  const sp = new URLSearchParams(searchString || "");
  const raw = sp.get("ids") || sp.get("compare") || "";
  if (!raw) return [];
  const seen = new Set();
  const out = [];
  for (const part of raw.split(",")) {
    const id = part.trim();
    if (!id) continue;
    const key = id.toUpperCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(id);
  }
  return out.slice(0, COMPARE_MAX);
}

// Parse ?saved=PROP001,PROP002 for shared saved lists — same rules, max 50 for sharing.
export function parseSharedSavedIds(searchString) {
  const sp = new URLSearchParams(searchString || "");
  const raw = sp.get("saved") || "";
  if (!raw) return [];
  const seen = new Set();
  const out = [];
  for (const part of raw.split(",")) {
    const id = part.trim();
    if (!id) continue;
    const key = id.toUpperCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(id);
  }
  return out.slice(0, 50);
}

export function buildCompareSharePath(ids = []) {
  const clean = [...new Set((ids || []).map((s) => String(s).trim()).filter(Boolean))].slice(0, COMPARE_MAX);
  if (!clean.length) return "compare.html";
  return `compare.html?ids=${clean.map(encodeURIComponent).join(",")}`;
}

export function buildSavedSharePath(ids = []) {
  const clean = [...new Set((ids || []).map((s) => String(s).trim()).filter(Boolean))];
  if (!clean.length) return "saved.html";
  return `saved.html?saved=${clean.map(encodeURIComponent).join(",")}`;
}

export function canAddToCompare(currentIds = [], id) {
  const list = currentIds || [];
  if (list.includes(id)) return { ok: false, reason: "already-added", message: "This property is already in your comparison." };
  if (list.length >= COMPARE_MAX) return { ok: false, reason: "max-reached", message: `You can compare up to ${COMPARE_MAX} properties. Remove one first.` };
  return { ok: true, reason: "", message: "" };
}
