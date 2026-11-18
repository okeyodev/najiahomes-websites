// utils/storage.js - LocalStorage keys. Demo only, not secure auth. Keys: nh_currency, nh_saved, nh_compare, nh_recent, nh_inspections, nh_user, nh_searches, nh_messages
// PROMPT 8: Compare max is 4 (was 3). Saved searches stored as { id, name, criteria, createdAt, alertsEnabled: false } in nh_searches.
// No backend notification service exists, so alertsEnabled is always false.
// Old flat searches (saved by earlier rent.js as { ...state, savedAt, label }) are migrated on read.
export const COMPARE_MAX = 4;
export function storageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (e) { return fallback; }
}
export function storageSet(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch (e) {
    return false;
  }
}
export function getSaved() { return storageGet("nh_saved", []); }
export function toggleSaved(id) {
  let s = getSaved();
  s = s.includes(id) ? s.filter((x) => x !== id) : [...s, id];
  storageSet("nh_saved", s);
  document.dispatchEvent(new CustomEvent("saved:changed"));
  return s.includes(id);
}
export function isSaved(id) { return getSaved().includes(id); }
export function getCompare() { return storageGet("nh_compare", []); }
export function toggleCompare(id) {
  let c = getCompare();
  if (c.includes(id)) c = c.filter((x) => x !== id);
  else {
    if (c.length >= COMPARE_MAX) return { error: "You can compare up to " + COMPARE_MAX + " properties. Remove one first." };
    c = [...c, id];
  }
  storageSet("nh_compare", c);
  document.dispatchEvent(new CustomEvent("compare:changed"));
  return { added: c.includes(id) };
}
export function isCompared(id) { return getCompare().includes(id); }
export function setCompare(ids) {
  const clean = [...new Set((ids || []).map((s) => String(s).trim()).filter(Boolean))].slice(0, COMPARE_MAX);
  storageSet("nh_compare", clean);
  document.dispatchEvent(new CustomEvent("compare:changed"));
  return clean;
}
export function addRecent(id) {
  let r = storageGet("nh_recent", []);
  r = [id, ...r.filter((x) => x !== id)].slice(0, 8);
  storageSet("nh_recent", r);
}
export function getRecent() { return storageGet("nh_recent", []); }
export function getInspections() {
  const inspections = storageGet("nh_inspections", []);
  return Array.isArray(inspections) ? inspections : [];
}
export function addInspection(obj) {
  const all = getInspections();
  all.unshift({
    ...obj,
    id: `INSP-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  });
  return storageSet("nh_inspections", all) ? all[0] : null;
}
export function getUser() {
  const rememberedUser = storageGet("nh_user", null);
  if (rememberedUser) return rememberedUser;
  try {
    const raw = sessionStorage.getItem("nh_user");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}
export function setUser(user, remember = true) {
  try {
    if (remember) {
      localStorage.setItem("nh_user", JSON.stringify(user));
      sessionStorage.removeItem("nh_user");
    } else {
      sessionStorage.setItem("nh_user", JSON.stringify(user));
      localStorage.removeItem("nh_user");
    }
    return true;
  } catch (e) {
    return false;
  }
}
export function logout() {
  let succeeded = true;
  try { localStorage.removeItem("nh_user"); } catch (e) { succeeded = false; }
  try { sessionStorage.removeItem("nh_user"); } catch (e) { succeeded = false; }
  return succeeded;
}
function migrateSearch(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (raw.criteria && typeof raw.criteria === "object" && raw.id && raw.name) {
    return { id: String(raw.id), name: String(raw.name), criteria: raw.criteria, createdAt: raw.createdAt || raw.savedAt || new Date().toISOString(), alertsEnabled: false };
  }
  const keep = ["q", "state", "lga", "neighbourhood", "type", "minPrice", "maxPrice", "beds", "baths", "furnishing", "condition", "electricity", "water", "security", "parking", "frequency", "verified", "amenities"];
  const criteria = {};
  for (const k of keep) {
    const v = raw[k];
    if (v == null) continue;
    if (typeof v === "string" && v.trim() === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (k === "verified" && !v) continue;
    criteria[k] = v;
  }
  return { id: "SS-" + Math.random().toString(36).slice(2, 9).toUpperCase(), name: raw.label || "Saved search", criteria, createdAt: raw.savedAt || new Date().toISOString(), alertsEnabled: false };
}
export function getSavedSearches() {
  const raw = storageGet("nh_searches", []);
  if (!Array.isArray(raw)) return [];
  const migrated = raw.map(migrateSearch).filter(Boolean);
  if (migrated.length !== raw.length || raw.some((r) => !r.criteria)) storageSet("nh_searches", migrated);
  return migrated;
}
export function saveSavedSearch(search) {
  const all = getSavedSearches();
  all.unshift(search);
  storageSet("nh_searches", all);
  document.dispatchEvent(new CustomEvent("searches:changed"));
  return search;
}
export function deleteSavedSearch(id) {
  const all = getSavedSearches().filter((s) => s.id !== id);
  storageSet("nh_searches", all);
  document.dispatchEvent(new CustomEvent("searches:changed"));
  return all;
}
export function renameSavedSearch(id, name) {
  const all = getSavedSearches().map((s) => (s.id === id ? { ...s, name: String(name || "").trim() || s.name } : s));
  storageSet("nh_searches", all);
  document.dispatchEvent(new CustomEvent("searches:changed"));
  return all;
}
export function clearDemoData() {
  ["nh_saved", "nh_compare", "nh_inspections", "nh_searches", "nh_recent", "nh_messages"].forEach((k) => { try { localStorage.removeItem(k); } catch (e) {} });
}
