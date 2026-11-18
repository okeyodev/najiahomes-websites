// js/utils/share.js — PROMPT 8: Share helpers.
// Native sharing where available, with copy-link fallback.
// Pure URL builders are testable; navigator calls are isolated.

export function buildPropertyPath(id) {
  if (!id) return "rent.html";
  return `property-details.html?id=${encodeURIComponent(id)}`;
}

export function buildPropertyUrl(id, origin) {
  const path = buildPropertyPath(id);
  if (origin) return origin.replace(/\/$/, "") + "/" + path;
  if (typeof window !== "undefined" && window.location?.origin) return window.location.origin + "/" + path;
  return path;
}

export function buildComparePath(ids = []) {
  const clean = [...new Set((ids || []).map((s) => String(s).trim()).filter(Boolean))].slice(0, 4);
  if (!clean.length) return "compare.html";
  return `compare.html?ids=${clean.map(encodeURIComponent).join(",")}`;
}

export function buildSavedListPath(ids = []) {
  const clean = [...new Set((ids || []).map((s) => String(s).trim()).filter(Boolean))];
  if (!clean.length) return "saved.html";
  return `saved.html?saved=${clean.map(encodeURIComponent).join(",")}`;
}

export function canNativeShare() {
  try {
    return typeof navigator !== "undefined" && typeof navigator.share === "function";
  } catch { return false; }
}

export async function copyToClipboard(text) {
  const t = String(text || "");
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(t);
      return { ok: true, method: "clipboard" };
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = t;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    return { ok: true, method: "execCommand" };
  } catch (e) {
    return { ok: false, method: "none", error: e };
  }
}

// Try native share, fall back to copy. Returns { outcome: "native" | "clipboard" | "cancelled" | "failed" }
export async function shareLink({ title, text, url }) {
  const shareUrl = url || (typeof window !== "undefined" ? window.location.href : "");
  if (canNativeShare()) {
    try {
      await navigator.share({ title, text, url: shareUrl });
      return { outcome: "native" };
    } catch (e) {
      // User cancelled the native sheet -> not a failure.
      if (e && (e.name === "AbortError" || String(e).includes("Abort"))) return { outcome: "cancelled" };
      // Otherwise fall through to copy.
    }
  }
  const copied = await copyToClipboard(shareUrl);
  return { outcome: copied.ok ? "clipboard" : "failed" };
}

export function shareTextForProperty(p, formatPriceFn) {
  const price = formatPriceFn ? formatPriceFn(p.price) : String(p.price || "");
  return `${p.title} — ${price} • ${p.neighbourhood}, ${p.state}`;
}
