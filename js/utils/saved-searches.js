// js/utils/saved-searches.js — PROMPT 8: Pure helpers for saved searches.
// A saved search preserves: location, property type, price range, bedrooms,
// and relevant selected filters. It does NOT claim to send alerts.
// Stored in localStorage (nh_searches) as { id, name, criteria, createdAt, alertsEnabled: false }.
// No backend notification service exists, so alertsEnabled is always false.

import { formatPrice } from "./currency.js";

// Keep only the filter fields that define a search. Strip sort/view/page/map.
export function cleanCriteria(criteria = {}) {
  const c = criteria || {};
  const out = {};
  const keep = ["q", "state", "lga", "neighbourhood", "type", "minPrice", "maxPrice", "beds", "baths", "furnishing", "condition", "electricity", "water", "security", "parking", "frequency", "verified", "amenities"];
  for (const k of keep) {
    const v = c[k];
    if (v == null) continue;
    if (typeof v === "string" && v.trim() === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (k === "verified" && !v) continue;
    out[k] = v;
  }
  return out;
}

export function buildSavedSearchLabel(criteria = {}) {
  const c = cleanCriteria(criteria);
  const parts = [];
  if (c.state) parts.push(c.state);
  else if (c.q) parts.push(`"${c.q}"`);
  else parts.push("All Nigeria");
  if (c.neighbourhood) parts.push(c.neighbourhood);
  else if (c.lga) parts.push(c.lga + " LGA");
  if (c.type) parts.push(c.type);
  if (c.beds) parts.push(`${c.beds} bed${String(c.beds) === "1" ? "" : "s"}`);
  if (c.minPrice || c.maxPrice) {
    const min = c.minPrice ? formatPrice(Number(String(c.minPrice).replace(/[^0-9]/g, "")) || 0) : "";
    const max = c.maxPrice ? formatPrice(Number(String(c.maxPrice).replace(/[^0-9]/g, "")) || 0) : "";
    if (min && max) parts.push(`${min} – ${max}`);
    else if (min) parts.push(`From ${min}`);
    else if (max) parts.push(`Up to ${max}`);
  }
  return parts.join(" • ");
}

export function describeSavedSearch(search) {
  const c = search?.criteria || {};
  const lines = [];
  if (c.q) lines.push(`Keyword: "${c.q}"`);
  if (c.state) lines.push(`State: ${c.state}`);
  if (c.lga) lines.push(`LGA: ${c.lga}`);
  if (c.neighbourhood) lines.push(`Neighbourhood: ${c.neighbourhood}`);
  if (c.type) lines.push(`Type: ${c.type}`);
  if (c.minPrice || c.maxPrice) lines.push(`Price: ${c.minPrice || "Any"} – ${c.maxPrice || "Any"}`);
  if (c.beds) lines.push(`Bedrooms: ${c.beds}`);
  if (c.baths) lines.push(`Bathrooms: ${c.baths}`);
  if (c.furnishing) lines.push(`Furnishing: ${c.furnishing}`);
  if (c.condition) lines.push(`Condition: ${c.condition}`);
  if (c.electricity) lines.push(`Electricity: ${c.electricity}`);
  if (c.water) lines.push(`Water: ${c.water}`);
  if (c.security) lines.push(`Security: ${c.security}`);
  if (c.parking) lines.push(`Parking: ${c.parking}`);
  if (c.frequency) lines.push(`Frequency: ${c.frequency}`);
  if (c.verified) lines.push(`Verified only`);
  if (Array.isArray(c.amenities) && c.amenities.length) lines.push(`Amenities: ${c.amenities.join(", ")}`);
  if (!lines.length) lines.push("No filters — all listings");
  return lines;
}

export function savedSearchToQueryString(criteria = {}) {
  const c = cleanCriteria(criteria);
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(c)) {
    if (Array.isArray(v)) {
      if (v.length) qs.set(k, v.join(","));
    } else if (v === true) {
      qs.set(k, "1");
    } else {
      qs.set(k, String(v));
    }
  }
  return qs.toString();
}

export function savedSearchToRentUrl(search) {
  const qs = savedSearchToQueryString(search?.criteria || {});
  return qs ? `rent.html?${qs}` : "rent.html";
}

export function createSavedSearch(criteria, name) {
  const cleaned = cleanCriteria(criteria || {});
  const label = (name || "").trim() || buildSavedSearchLabel(cleaned);
  return {
    id: "SS-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    name: label,
    criteria: cleaned,
    createdAt: new Date().toISOString(),
    alertsEnabled: false,
  };
}

export function isValidSavedSearch(s) {
  return Boolean(s && typeof s.id === "string" && s.id && typeof s.name === "string" && s.name && s.criteria && typeof s.criteria === "object");
}

export function sameCriteria(a, b) {
  return JSON.stringify(cleanCriteria(a || {})) === JSON.stringify(cleanCriteria(b || {}));
}
