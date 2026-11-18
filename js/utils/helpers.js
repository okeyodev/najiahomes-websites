// utils/helpers.js — small shared helpers
export function getParams() { return new URLSearchParams(location.search); }
export function parseNum(v) {
  const n = parseInt(String(v || "").replace(/[^0-9]/g, ""), 10);
  return isNaN(n) ? 0 : n;
}
export function parseMoneyString(str) { return parseNum(str); }
