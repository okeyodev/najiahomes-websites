// components/property-card.js — Prompt 2: property card + featured card. Single version for all pages.
// PROMPT 5 FIX: Verification badge now reflects the real verificationStatus.
// Before: every card showed "Verified" even for pending / unverified listings.
// Now: verified -> Verified (green), pending -> Pending verification (gold), unverified -> Unverified (red).
// Also shows condition and category (Rent / Sale) where useful. Favourite / compare / View link unchanged.
// Requirements: image, title, location, price, frequency, beds, baths, type, verification badge,
// favourite (save), compare, View property link. Hover + focus, no excessive animation.
import {
  getSaved,
  getCompare,
  toggleSaved,
  toggleCompare,
  isSaved,
  isCompared,
  formatPrice,
  showToast,
  shareLink,
  buildPropertyUrl,
  shareTextForProperty,
} from "../utils/index.js";

export function verificationBadge(p) {
  const status = String(
    p.verificationStatus || p.verification?.status || "",
  ).toLowerCase();
  if (status === "verified")
    return `<span class="badge badge-verified">✓ Verified</span>`;
  if (status === "pending")
    return `<span class="badge badge-new">◐ Pending verification</span>`;
  if (status === "unverified")
    return `<span class="badge badge-danger">Unverified</span>`;
  return `<span class="badge">Not verified</span>`;
}

export function propertyCard(p, opts = {}) {
  const featured = opts.featured || p.featured;
  const saved = isSaved(p.id);
  const cmp = isCompared(p.id);
  const status = String(
    p.verificationStatus || p.verification?.status || "",
  ).toLowerCase();
  const img = (p.images && p.images[0]) || "";
  const priceLabel = p.category === "sale" ? "Sale" : p.frequency || "";
  return `<article class="card ${featured ? "card-featured" : ""}">
    <div class="card-media"><a href="property-details.html?id=${p.id}" aria-label="View ${p.title}"><img src="${img}" alt="${p.title}" loading="lazy"></a>
      <div class="top-row">${verificationBadge(p)}<button class="save-btn ${saved ? "saved" : ""}" data-save="${p.id}" aria-label="${saved ? "Remove from saved" : "Save property"} ${p.title}" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button></div>
      ${featured ? `<span class="featured-flag">Featured</span>` : ""}
    </div>
    <div class="card-body">
      <div class="price-row"><div class="price">${formatPrice(p.price)} <small>${priceLabel}</small></div><span class="badge">${p.type}</span></div>
      <h3 class="card-title"><a href="property-details.html?id=${p.id}">${p.title}</a></h3>
      <div class="meta">📍 ${p.neighbourhood}, ${p.state} &nbsp;•&nbsp; ${p.available || p.availability || ""}</div>
      <div class="meta" style="margin-top:4px;font-size:12px;color:#77818A">${p.condition || ""}${p.condition && p.category ? " • " : ""}${p.category === "sale" ? "For Sale" : "For Rent"}</div>
      <div class="specs"><span>🛏 ${p.beds} Beds</span><span>🛁 ${p.baths} Baths</span><span>📐 ${p.size}</span><span>${p.furnishing}</span></div>
      <div class="card-actions"><a class="btn btn-primary" href="property-details.html?id=${p.id}">View Property</a><button class="btn btn-ghost" data-compare="${p.id}" aria-pressed="${cmp}">${cmp ? "✓ Compared" : "⇄ Compare"}</button>${opts.showShare ? `<button class="btn btn-ghost" data-share="${p.id}" data-share-title="${p.title}" data-share-text="${p.title} — ${formatPrice(p.price)}" type="button">↗ Share</button>` : ""}</div>
    </div>
  </article>`;
}
export function featuredPropertyCard(p) {
  return propertyCard(p, { featured: true });
}
export function locationCard(l) {
  return `<a class="loc-card" href="location-details.html?id=${l.id}"><img src="${l.image}" alt="${l.name}" loading="lazy"><div><h3>${l.name}</h3><p>${l.tagline}</p><p style="margin-top:6px"><b>${l.count} sample listings</b> • Sample listed rent mean ${formatPrice(l.avg)} / yr</p></div></a>`;
}
export function bindCardActions(container = document) {
  container.addEventListener("click", (e) => {
    const saveBtn = e.target.closest("[data-save]");
    if (saveBtn) {
      e.preventDefault();
      const id = saveBtn.dataset.save;
      const nowSaved = toggleSaved(id);
      saveBtn.classList.toggle("saved", nowSaved);
      saveBtn.textContent = nowSaved ? "♥" : "♡";
      saveBtn.setAttribute("aria-pressed", String(nowSaved));
      const c = document.getElementById("savedCount");
      if (c) c.textContent = getSaved().length;
      showToast(nowSaved ? "Saved to your list" : "Removed from saved");
      return;
    }
    const shareBtn = e.target.closest("[data-share]");
    if (shareBtn) {
      e.preventDefault();
      const id = shareBtn.dataset.share;
      const title = shareBtn.dataset.shareTitle || "Property on NaijaHomes";
      const text = shareBtn.dataset.shareText || title;
      const url = buildPropertyUrl(id);
      shareLink({ title, text, url }).then((r) => {
        if (r.outcome === "native") showToast("Shared via device");
        else if (r.outcome === "clipboard")
          showToast("Link copied to clipboard");
        else if (r.outcome === "cancelled") showToast("Share cancelled");
        else showToast("Could not share — copy the link from the address bar");
      });
      return;
    }
    const cmpBtn = e.target.closest("[data-compare]");
    if (cmpBtn) {
      e.preventDefault();
      const id = cmpBtn.dataset.compare;
      const res = toggleCompare(id);
      if (res.error) {
        showToast(res.error);
        return;
      }
      cmpBtn.textContent = res.added ? "✓ Compared" : "⇄ Compare";
      cmpBtn.setAttribute("aria-pressed", String(res.added));
      const c = document.getElementById("compareCount");
      if (c) c.textContent = getCompare().length;
      showToast(
        res.added ? "Added to compare (max 4)" : "Removed from compare",
      );
      return;
    }
  });
}
