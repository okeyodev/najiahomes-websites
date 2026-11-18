// pages/property-details.js — PROMPT 6: Property details + inspection discovery
// Reads id from URL, retrieves property from central dataset, renders gallery,
// overview, finance (from chargesBreakdown ONLY, no invented %), verification
// (only what dataset evidences), agent (from dataset phone/email, no invented
// contacts), similar (location + price + type scoring), share/report.
// If id is missing or not found, shows not-found state. No hardcoded property.

import { PROPERTIES } from "../data/index.js";
import { initPage, propertyCard, verificationBadge, mountContactForm } from "../components/index.js";
import { CONTACT_WHATSAPP_PHONE } from "../config/contact.js";
import {
  getParams,
  formatPrice,
  toggleSaved,
  isSaved,
  toggleCompare,
  isCompared,
  addRecent,
  showToast,
  getUpfrontCosts,
  calcMonthlyEquivalent,
  categorizeImages,
  getSimilarProperties,
  buildWhatsAppLink,
  parseVerificationDetails,
  affordabilityVerdict,
} from "../utils/index.js";

initPage("rent");

const $ = (id) => document.getElementById(id);
const params = getParams();
const rawId = (params.get("id") || "").trim();
const p = rawId
  ? PROPERTIES.find((x) => x.id === rawId) || PROPERTIES.find((x) => x.id.toLowerCase() === rawId.toLowerCase())
  : null;

if (!p) {
  document.title = "Property not found — NaijaHomes";
  const nf = $("notFound");
  if (nf) nf.hidden = false;
  const txt = $("notFoundText");
  if (txt) txt.textContent = rawId
    ? `We could not find a property with reference "${rawId}". Check the link or browse the listings.`
    : "No property reference was given in the URL. Choose a listing from the listings page.";
  // Do not render detail main
} else {
  const detailMain = $("detailMain");
  if (detailMain) detailMain.hidden = false;
  mountContactForm($("propertyEnquiryMount"), {
    propertyReference: p.id,
    lockPropertyReference: true,
  });
  addRecent(p.id);
  document.title = `Sample property: ${p.title} — NaijaHomes`;
  const pageDescription = `Synthetic sample listing for ${p.title} in ${p.neighbourhood}, ${p.state}. Details and prices are not live or verified.`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", pageDescription);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", pageDescription);
  if (p.images?.[0]) {
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", p.images[0]);
  }

  // --- Breadcrumbs ---
  const crumbs = $("crumbs");
  if (crumbs) crumbs.innerHTML = `<a href="index.html">Home</a><span>›</span><a href="rent.html">Rent</a><span>›</span><a href="rent.html?state=${encodeURIComponent(p.state)}">${p.state}</a><span>›</span><a href="rent.html?neighbourhood=${encodeURIComponent(p.neighbourhood)}">${p.neighbourhood}</a><span>›</span><span aria-current="page">${p.title}</span>`;

  // --- Header: badges, title, location, ref, price ---
  const badges = $("detailBadges");
  if (badges) badges.innerHTML = `${verificationBadge(p)}<span class="badge">${p.available || ""}</span><span class="badge">${p.category === "sale" ? "For Sale" : "For Rent"}</span><span class="badge">${p.type}</span>`;
  const titleEl = $("detailTitle");
  if (titleEl) titleEl.textContent = p.title;
  const locEl = $("detailLocation");
  if (locEl) locEl.textContent = `📍 ${p.neighbourhood}, ${p.city}, ${p.state} • ${p.size} • ${p.condition}`;
  const refEl = $("detailRef");
  if (refEl) {
    const d = new Date(p.listingDate);
    const dateStr = Number.isNaN(d.getTime()) ? p.listingDate : d.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });
    refEl.textContent = `Ref: ${p.id} • Listed ${dateStr} • ${p.lga} LGA • ${p.furnishing}`;
  }
  const priceLabel = $("priceLabel");
  if (priceLabel) priceLabel.textContent = p.category === "sale" ? "SALE PRICE" : "RENT";
  const priceEl = $("detailPrice");
  if (priceEl) priceEl.textContent = formatPrice(p.price);
  const priceSub = $("priceSub");
  if (priceSub) priceSub.textContent = p.category === "sale" ? "One-off sale price" : `${p.frequency} • ${p.beds} beds • ${p.baths} baths`;

  // --- Gallery ---
  const images = Array.isArray(p.images) && p.images.length ? p.images : [];
  const catInfo = categorizeImages(images);
  let currentIdx = 0;
  const mainImg = $("mainImg");
  const galCounter = $("galCounter");
  const thumbsEl = $("thumbs");
  const galCats = $("galCats");
  const galCatNote = $("galCatNote");
  let activeCat = "All photos";

  function renderThumbs(container, activeIdx) {
    if (!container) return;
    container.innerHTML = images.map((src, i) => `<button type="button" data-i="${i}" class="${i === activeIdx ? "active" : ""}" aria-label="View photo ${i + 1} of ${images.length}" aria-current="${i === activeIdx ? "true" : "false"}"><img src="${src}" alt="${p.title} — photo ${i + 1}"></button>`).join("");
  }
  function showImg(i, { fromLightbox = false } = {}) {
    if (!images.length) return;
    currentIdx = ((i % images.length) + images.length) % images.length;
    if (mainImg) {
      mainImg.src = images[currentIdx];
      mainImg.alt = `${p.title} — photo ${currentIdx + 1} of ${images.length}`;
    }
    if (galCounter) galCounter.textContent = `${currentIdx + 1} / ${images.length}`;
    renderThumbs(thumbsEl, currentIdx);
    // Lightbox sync
    const lbImg = $("lbImg");
    if (lbImg) {
      lbImg.src = images[currentIdx];
      lbImg.alt = `${p.title} — photo ${currentIdx + 1} of ${images.length}`;
    }
    const lbCounter = $("lbCounter");
    if (lbCounter) lbCounter.textContent = `Photo ${currentIdx + 1} of ${images.length}`;
    const lbThumbs = $("lbThumbs");
    if (lbThumbs) renderThumbs(lbThumbs, currentIdx);
    const lbTitle = $("lbTitle");
    if (lbTitle) lbTitle.textContent = `${p.title} — All photos`;
  }
  function renderCats() {
    if (!galCats) return;
    const allBtn = `<button class="chip" type="button" data-cat="All photos" aria-pressed="${activeCat === "All photos" ? "true" : "false"}">All photos (${catInfo.allCount})</button>`;
    const others = catInfo.categories.map((c) => `<button class="chip" type="button" data-cat="${c.name}" aria-pressed="${activeCat === c.name ? "true" : "false"}">${c.name} (0)</button>`).join("");
    galCats.innerHTML = allBtn + others;
    if (galCatNote) {
      if (activeCat === "All photos") galCatNote.textContent = catInfo.note;
      else galCatNote.textContent = `No photos are categorised as ${activeCat} in the sample data. Showing all ${images.length} photos below. Categories are not labelled per photo in the dataset.`;
    }
  }
  renderCats();
  renderThumbs(thumbsEl, 0);
  showImg(0);
  $("galPrev")?.addEventListener("click", () => showImg(currentIdx - 1));
  $("galNext")?.addEventListener("click", () => showImg(currentIdx + 1));
  thumbsEl?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]");
    if (b) showImg(Number(b.dataset.i));
  });
  galCats?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCat = b.dataset.cat;
    renderCats();
    // Do not filter images — categories are not in the data. Keep showing all.
    showImg(currentIdx);
  });

  // Lightbox
  const lightbox = $("lightbox");
  function openLightbox() {
    if (!lightbox) return;
    lightbox.hidden = false;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    showImg(currentIdx);
    $("lbClose")?.focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    $("viewAllBtn")?.focus();
  }
  $("viewAllBtn")?.addEventListener("click", openLightbox);
  mainImg?.addEventListener("click", openLightbox);
  $("lbClose")?.addEventListener("click", closeLightbox);
  $("lbPrev")?.addEventListener("click", () => showImg(currentIdx - 1));
  $("lbNext")?.addEventListener("click", () => showImg(currentIdx + 1));
  $("lbThumbs")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]");
    if (b) showImg(Number(b.dataset.i));
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  // Keyboard + swipe
  document.addEventListener("keydown", (e) => {
    const lbOpen = lightbox && !lightbox.hidden;
    if (!lbOpen) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showImg(currentIdx - 1);
    if (e.key === "ArrowRight") showImg(currentIdx + 1);
  });
  let touchX = null;
  lightbox?.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox?.addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showImg(currentIdx + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  // --- Overview ---
  const overview = $("overviewGrid");
  if (overview) {
    const items = [
      ["Bedrooms", `${p.beds}`],
      ["Bathrooms", `${p.baths}`],
      ["Toilets", `${p.toilets ?? "-"}`],
      ["Size", p.size],
      ["Property type", p.type],
      ["Furnishing", p.furnishing],
      ["Condition", p.condition],
      ["Category", p.category === "sale" ? "For Sale" : "For Rent"],
      ["Rental frequency", p.frequency],
      ["Availability", p.available || p.availabilityStatus || ""],
      ["LGA", p.lga],
      ["Monthly payment", p.monthlyPaymentOffered ? "Offered by landlord" : "Not offered — per-year only"],
    ];
    overview.innerHTML = items.map(([k, v]) => `<div class="overview-item"><span>${k}</span><b>${v}</b></div>`).join("");
  }

  // --- Description ---
  const desc = $("desc");
  if (desc) desc.textContent = p.description;

  // --- Amenities ---
  const amenGrid = $("amenGrid");
  if (amenGrid) amenGrid.innerHTML = (p.amenities || []).map((a) => `<div class="amen">✓ ${a}</div>`).join("");

  // --- Utilities ---
  const utilBox = $("utilBox");
  if (utilBox) {
    const rows = [
      ["⚡ Power / Electricity", p.electricity || p.utilities?.power || ""],
      ["💧 Water", p.water || p.utilities?.water || ""],
      ["🌐 Internet", p.internet || p.utilities?.internet || ""],
      ["🛡 Security", p.security || ""],
      ["🅿 Parking", p.parking || ""],
    ];
    utilBox.innerHTML = rows.map(([k, v]) => `<div class="calc-row"><span>${k}</span><b>${v}</b></div>`).join("");
  }

  // --- Finance: uses chargesBreakdown ONLY ---
  const upfront = getUpfrontCosts(p);
  const financeBody = $("financeBody");
  if (financeBody && upfront) {
    const baseLabel = p.category === "sale" ? "Sale price" : `Base rent (${p.frequency})`;
    const baseRow = `<tr><td><b>${baseLabel}</b></td><td>${p.category === "sale" ? "One-off sale price" : "Rent as listed"}</td><td><span class="refund-pill no">Non-refundable</span></td><td class="num"><b>${formatPrice(upfront.basePrice)}</b></td></tr>`;
    const chargeRows = upfront.breakdown.map((c) => `<tr><td><b>${c.label}</b></td><td>${c.note || ""}</td><td><span class="refund-pill ${c.refundable ? "yes" : "no"}">${c.refundable ? "Refundable" : "Non-refundable"}</span></td><td class="num">${formatPrice(Number(c.amount || 0))}</td></tr>`).join("");
    financeBody.innerHTML = baseRow + chargeRows;
  }
  const financeTotal = $("financeTotal");
  if (financeTotal && upfront) financeTotal.textContent = upfront.formatted.total;
  const financeTotalNote = $("financeTotalNote");
  if (financeTotalNote && upfront) financeTotalNote.textContent = p.category === "sale" ? "Sale price + disclosed charges" : "Rent + disclosed charges";
  const financeRefundNote = $("financeRefundNote");
  if (financeRefundNote && upfront) {
    // finance.js nonRefundableTotal is breakdown-only. Total non-refundable = base + breakdown non-refundable.
    const totalNonRefundable = Number(upfront.basePrice || 0) + Number(upfront.nonRefundableTotal || 0);
    const fmtTotalNonRefund = formatPrice(totalNonRefundable);
    financeRefundNote.innerHTML = `Of the total, <b>${upfront.formatted.refundableTotal} is refundable</b> (caution deposit, if no damage at move-out) and <b>${fmtTotalNonRefund} is non-refundable</b> (rent/sale price + fees + non-refundable charges). Charges total (breakdown only): ${upfront.formatted.chargesTotal}. Breakdown non-refundable: ${upfront.formatted.nonRefundableTotal}. No other charge is claimed.`;
  }
  const priceBox = $("priceBox");
  if (priceBox && upfront) {
    const monthly = calcMonthlyEquivalent(p);
    const monthlyLine = monthly.monthly != null
      ? `<div style="font-size:13px;color:#77818A;margin-top:6px">Monthly equivalent: <b>${formatPrice(monthly.monthly)}</b> — ${monthly.note}</div>`
      : `<div style="font-size:13px;color:#77818A;margin-top:6px">Sale property — no monthly equivalent.</div>`;
    priceBox.innerHTML = `<div style="font-size:13px;color:#77818A">TOTAL UPFRONT COST</div><div style="font-size:26px;font-weight:900;color:#142B3B">${upfront.formatted.total}</div><div style="font-size:13px;color:#77818A">${p.category === "sale" ? "Sale price" : "Rent"} ${formatPrice(p.price)} ${p.category === "sale" ? "" : "/ " + p.frequency} • ${p.beds} beds • ${p.baths} baths • ${p.furnishing}</div>${monthlyLine}<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${(p.amenities || []).slice(0, 4).map((a) => `<span class="badge">${a}</span>`).join("")}</div>`;
  }

  // --- Affordability calculator (uses actual property price) ---
  const affordIntro = $("affordIntro");
  const affordResult = $("affordResult");
  const incomeInput = $("incomeInput");
  const affordBox = $("affordBox");
  if (p.category === "sale") {
    if (affordIntro) affordIntro.textContent = "This is a sale property, so a rental affordability calculator does not apply. See Total upfront cost above.";
    if (incomeInput) incomeInput.disabled = true;
    if (affordResult) affordResult.innerHTML = `<div class="calc-verdict" style="background:#EEF1F3;color:#5A6570">Sale property — affordability calculator is for rentals only.</div>`;
  } else {
    const monthly = calcMonthlyEquivalent(p);
    if (affordIntro) affordIntro.textContent = `This listing is ${formatPrice(p.price)} ${p.frequency}. Monthly equivalent for display: ${monthly.monthly != null ? formatPrice(monthly.monthly) : "—"}. ${monthly.note}`;
    function renderAfford() {
      if (!affordResult) return;
      const income = Number(incomeInput?.value || 0);
      if (!income || income <= 0) {
        affordResult.innerHTML = `<p style="font-size:13px;color:#77818A;margin-top:10px">Enter your monthly income to see whether the monthly equivalent fits the 30% guideline.</p>`;
        return;
      }
      const v = affordabilityVerdict(monthly.monthly, income);
      if (!v) return;
      affordResult.innerHTML = `<div class="calc-verdict ${v.verdict}"><b>${v.verdict === "affordable" ? "Fits the 30% guideline" : v.verdict === "tight" ? "Slightly over the guideline" : "Over the 30% guideline"}</b><br>${v.message}</div><div class="calc-row"><span>Monthly income</span><b>${formatPrice(v.income)}</b></div><div class="calc-row"><span>30% guideline</span><b>${formatPrice(v.threshold)} / month</b></div><div class="calc-row"><span>Monthly equivalent</span><b>${formatPrice(v.monthly)} / month</b></div><div class="calc-row"><span>Total upfront cost</span><b>${upfront ? upfront.formatted.total : ""}</b></div><div class="calc-row" style="border:0"><span>Upfront as months of income</span><b>${upfront ? (upfront.total / income).toFixed(1) : ""} months</b></div>`;
    }
    incomeInput?.addEventListener("input", renderAfford);
    renderAfford();
  }

  // --- Location ---
  const locInfo = $("locationInfo");
  if (locInfo) {
    locInfo.innerHTML = `<div class="overview-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="overview-item"><span>Address (sample)</span><b>${p.address}</b></div><div class="overview-item"><span>Neighbourhood</span><b>${p.neighbourhood}</b></div><div class="overview-item"><span>LGA / City</span><b>${p.lga} / ${p.city}</b></div><div class="overview-item"><span>State</span><b>${p.state}</b></div></div>`;
  }
  const mapFrame = $("mapFrame");
  if (mapFrame) mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(p.neighbourhood + ", " + p.state)}&z=13&output=embed`;
  const mapPin = $("mapPin");
  if (mapPin) mapPin.textContent = `📍 ${p.neighbourhood}, ${p.state} — neighbourhood level`;

  // --- Verification: only what dataset evidences ---
  const verifyCard = $("verifyCard");
  if (verifyCard) {
    const vd = parseVerificationDetails(p);
    const statusLabel = vd.status === "verified" ? "Verified" : vd.status === "pending" ? "Pending verification" : vd.status === "unverified" ? "Unverified" : "Not verified";
    const statusClass = vd.status === "verified" ? "badge-verified" : vd.status === "pending" ? "badge-new" : "badge-danger";
    verifyCard.innerHTML = `<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="badge ${statusClass}">${statusLabel}</span><span style="font-size:13px;color:#77818A">Checked label: "${vd.checked}"${vd.date ? ` • Date: ${vd.date}` : ""}</span></div>
      <p style="font-size:14px;color:#3A434B;margin:12px 0 6px">The badge reflects <strong>only</strong> the single checked label in the dataset. It does not mean all four checks below were done.</p>
      ${vd.rows.map((r) => `<div class="verify-row"><span class="badge verify-badge ${r.status === "supported" ? "supported" : "not-evidenced"}">${r.status === "supported" ? "✓ Supported" : "○ Not separately evidenced"}</span><div><b>${r.label}</b><p>${r.evidence}</p></div></div>`).join("")}
      <p style="font-size:13px;color:#77818A;margin:12px 0 0">${vd.disclaimer} ${vd.status !== "verified" ? "This listing is " + statusLabel.toLowerCase() + " — treat it with extra caution and verify the property and agent in person before any payment." : ""}</p>`;
  }

  // --- Agent: sample profiles contain no real direct-contact details ---
  const agentBox = $("agentBox");
  if (agentBox) {
    const initials = (p.agent?.name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    agentBox.innerHTML = `<div class="agent-avatar" aria-hidden="true">${initials}</div><div style="min-width:0"><b>${p.agent?.name || "Agent"} ${p.agent?.verified ? "✓ Verified agent" : ""}</b><span>${p.agent?.agency || ""}</span><span>${p.agent?.listingsCount != null ? `${p.agent.listingsCount} listings on NaijaHomes` : ""}</span><span>${p.agent?.phone || ""}</span><span>${p.agent?.email || ""}</span></div>`;
  }
  const agentNote = $("agentNote");
  if (agentNote) agentNote.textContent = "This is a synthetic sample profile. No real agent is connected; enquiries use only the configured demonstration contact. No rating or response time is claimed.";
  const wa = buildWhatsAppLink(
    { name: "NaijaHomes demonstration contact", phone: CONTACT_WHATSAPP_PHONE },
    p,
    "I understand this is synthetic sample data and would like information about the marketplace demonstration.",
  );
  const waBtn = $("whatsappBtn");
  if (waBtn) {
    if (wa.available) {
      waBtn.href = wa.url;
      waBtn.textContent = `💬 WhatsApp demo contact (${wa.phoneDisplay})`;
    } else {
      waBtn.textContent = "💬 WhatsApp not available for this agent";
      waBtn.href = "#";
      waBtn.setAttribute("aria-disabled", "true");
      waBtn.style.opacity = "0.6";
    }
  }
  const callBtn = $("callBtn");
  if (callBtn) {
    if (p.agent?.phone) { callBtn.href = `tel:${p.agent.phone.replace(/[^+\\d]/g, "")}`; callBtn.textContent = `📞 Call ${p.agent.phone}`; }
    else callBtn.hidden = true;
  }
  const emailBtn = $("emailBtn");
  if (emailBtn) {
    if (p.agent?.email) { emailBtn.href = `mailto:${p.agent.email}?subject=${encodeURIComponent(`Enquiry: ${p.title} (${p.id})`)}`; emailBtn.textContent = `✉ Email ${p.agent.email}`; }
    else emailBtn.hidden = true;
  }
  const bookBtn = $("bookBtn");
  if (bookBtn) bookBtn.href = `book-inspection.html?id=${encodeURIComponent(p.id)}`;

  // --- Favourite / Compare ---
  const saveBtn = $("saveBtnDetail");
  function refreshSave() {
    if (!saveBtn) return;
    const s = isSaved(p.id);
    saveBtn.textContent = s ? "♥ Saved" : "♡ Save";
    saveBtn.setAttribute("aria-pressed", String(s));
  }
  refreshSave();
  saveBtn?.addEventListener("click", () => {
    toggleSaved(p.id);
    refreshSave();
    showToast(isSaved(p.id) ? "Saved to your list" : "Removed from saved");
  });
  const cmpBtn = $("compareBtnDetail");
  function refreshCmp() {
    if (!cmpBtn) return;
    const c = isCompared(p.id);
    cmpBtn.textContent = c ? "✓ Compared" : "⇄ Compare";
    cmpBtn.setAttribute("aria-pressed", String(c));
  }
  refreshCmp();
  cmpBtn?.addEventListener("click", () => {
    const res = toggleCompare(p.id);
    if (res.error) { showToast(res.error); return; }
    refreshCmp();
    showToast(res.added ? "Added to compare (max 4)" : "Removed from compare");
  });

  // --- Share ---
  const shareModal = $("shareModal");
  const shareLink = $("shareLink");
  function openShare() {
    if (!shareModal || !shareLink) return;
    shareLink.value = window.location.href;
    shareModal.hidden = false;
    shareModal.classList.add("open");
    $("shareStatus").textContent = "";
    shareLink.focus();
    shareLink.select();
  }
  function closeShare() {
    if (!shareModal) return;
    shareModal.hidden = true;
    shareModal.classList.remove("open");
  }
  $("shareBtn")?.addEventListener("click", openShare);
  $("shareClose")?.addEventListener("click", closeShare);
  shareModal?.addEventListener("click", (e) => { if (e.target === shareModal) closeShare(); });
  $("copyLinkBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      $("shareStatus").textContent = "Link copied to clipboard.";
      showToast("Link copied");
    } catch {
      shareLink?.select();
      document.execCommand("copy");
      $("shareStatus").textContent = "Link copied to clipboard.";
    }
  });
  $("shareNativeBtn")?.addEventListener("click", async () => {
    if (navigator.share) {
      try { await navigator.share({ title: p.title, text: `${p.title} — ${formatPrice(p.price)}`, url: window.location.href }); }
      catch { /* user cancelled */ }
    } else {
      $("shareStatus").textContent = "Device sharing is not available in this browser. Use Copy link.";
    }
  });

  // --- Report ---
  const reportModal = $("reportModal");
  function openReport() {
    if (!reportModal) return;
    reportModal.hidden = false;
    reportModal.classList.add("open");
    $("reportStatus").textContent = "";
  }
  function closeReport() {
    if (!reportModal) return;
    reportModal.hidden = true;
    reportModal.classList.remove("open");
  }
  $("reportBtn")?.addEventListener("click", openReport);
  $("reportClose")?.addEventListener("click", closeReport);
  $("reportCancel")?.addEventListener("click", closeReport);
  reportModal?.addEventListener("click", (e) => { if (e.target === reportModal) closeReport(); });
  $("reportSubmit")?.addEventListener("click", () => {
    const reason = $("reportReason")?.value || "";
    $("reportStatus").textContent = `Thank you. Your report (“${reason}”) was recorded in this demonstration. No report is sent to a backend in the sample site.`;
    showToast("Report recorded (demo)");
    setTimeout(closeReport, 1400);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeShare(); closeReport(); }
  });

  // --- Similar: location + price + type ---
  const similar = getSimilarProperties(PROPERTIES, p, 3);
  const similarGrid = $("similarGrid");
  if (similarGrid) {
    similarGrid.innerHTML = similar.map(propertyCard).join("");
    // Add reason lines under each card
    similar.forEach((s, idx) => {
      const card = similarGrid.children[idx];
      if (card) {
        const div = document.createElement("div");
        div.className = "similar-reason";
        div.textContent = `Why similar: ${s._similarReasons.join(" • ")}`;
        card.appendChild(div);
      }
    });
  }
  const similarNote = $("similarNote");
  if (similarNote) similarNote.textContent = `Based on location, price range and property type. Showing ${similar.length} of ${PROPERTIES.length - 1} other listings, ranked by similarity.`;
}
