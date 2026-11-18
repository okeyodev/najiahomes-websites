// pages/compare.js - PROMPT 8: Comparison interface.
// - Max 4, no duplicates, individual removal, clear all.
// - Rows: image, location, type, price, rental frequency, beds, baths, size,
//   furnishing, condition, electricity, water, security, parking, amenities,
//   disclosed charges (from chargesBreakdown ONLY), verification status.
// - Missing = "Not disclosed", Negative = "No / Not included" (amber).
// - Empty state + picker to add properties + share comparison (native + copy fallback).
// - URL ?ids=PROP001,PROP002 shows a shared comparison without overwriting
//   localStorage until the user taps "Save this comparison".
import { PROPERTIES } from "../data/index.js";
import { initPage, verificationBadge } from "../components/index.js";
import {
  getCompare,
  setCompare,
  toggleCompare,
  storageSet,
  formatPrice,
  showToast,
  buildCompareRows,
  parseCompareIds,
  buildComparePath,
  shareLink,
  getSaved,
  COMPARE_MAX,
} from "../utils/index.js";

initPage("compare");
const $ = (id) => document.getElementById(id);
const sharedIds = parseCompareIds(window.location.search);
let displayIds = sharedIds.length ? sharedIds : [...getCompare()];
let isSharedView = sharedIds.length > 0 && JSON.stringify([...sharedIds].sort()) !== JSON.stringify([...getCompare()].sort());

function propById(id) { return PROPERTIES.find((p) => p.id === id); }
function currentList() { return displayIds.map(propById).filter(Boolean); }

function renderBanner() {
  const banner = $("sharedCompareBanner");
  if (!banner) return;
  if (!isSharedView) { banner.hidden = true; return; }
  banner.hidden = false;
  const txt = $("sharedCompareText");
  if (txt) txt.textContent = `Someone shared a comparison of ${currentList().length} propert${currentList().length === 1 ? "y" : "ies"} with you: ${currentList().map((p) => p.title).join(", ")}. This does not overwrite your saved comparison until you save it.`;
}

function renderPicker() {
  const sel = $("comparePicker");
  if (!sel) return;
  const inCompare = new Set(displayIds);
  const saved = getSaved();
  const savedFirst = PROPERTIES.filter((p) => !inCompare.has(p.id)).sort((a, b) => {
    const aSaved = saved.includes(a.id) ? 0 : 1;
    const bSaved = saved.includes(b.id) ? 0 : 1;
    if (aSaved !== bSaved) return aSaved - bSaved;
    return a.title.localeCompare(b.title);
  });
  sel.innerHTML = `<option value="">Choose a property…</option>` + savedFirst.map((p) => `<option value="${p.id}">${saved.includes(p.id) ? "★ Saved — " : ""}${p.title} — ${formatPrice(p.price)} • ${p.neighbourhood}, ${p.state}</option>`).join("");
}

function render() {
  renderBanner();
  renderPicker();
  const list = currentList();
  const countText = $("compareCountText");
  if (countText) countText.textContent = `${list.length} in compare (max ${COMPARE_MAX})`;
  const hint = $("compareHint");
  if (hint) hint.textContent = list.length >= COMPARE_MAX ? `Comparison is full (${COMPARE_MAX} of ${COMPARE_MAX}). Remove one to add another.` : `Add up to ${COMPARE_MAX} properties. Duplicates are prevented. ${list.length ? `${COMPARE_MAX - list.length} slot${COMPARE_MAX - list.length === 1 ? "" : "s"} left.` : ""}`;
  const wrap = $("compareWrap");
  const empty = $("compareEmpty");
  if (!list.length) {
    if (wrap) wrap.innerHTML = "";
    if (empty) empty.style.display = "block";
    return;
  }
  if (empty) empty.style.display = "none";
  const rows = buildCompareRows(list);
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const cellHtml = (row, p, cell) => {
    if (row.label === "Photo") {
      return `<td><img class="compare-photo" src="${esc(cell.raw || "")}" alt="${esc(p.title)}"><br><a class="btn btn-ghost btn-sm" href="property-details.html?id=${p.id}" style="margin-top:8px">View property</a></td>`;
    }
    if (row.label === "Property") {
      return `<td><b><a href="property-details.html?id=${p.id}">${esc(p.title)}</a></b><br><span style="color:#77818A">${esc(p.neighbourhood)}, ${esc(p.state)}</span><br><span style="font-size:12px;color:#77818A">Ref: ${esc(p.id)}</span></td>`;
    }
    if (row.label === "Disclosed charges") {
      if (cell.kind === "missing") return `<td class="missing">Not disclosed</td>`;
      const lines = (cell.breakdown || []).map((l) => `<li>${esc(l.label)}: <b>${esc(l.formatted)}</b>${l.refundable ? " (refundable)" : ""}${l.note ? ` — <span style="color:#77818A">${esc(l.note)}</span>` : ""}</li>`).join("");
      return `<td><ul class="charges-lines">${lines}</ul><div class="charges-total">Charges total: ${formatPrice(cell.chargesTotal)}<br>Total upfront (rent/sale + charges): ${formatPrice(cell.total)}</div><p style="font-size:12px;color:#77818A;margin:6px 0 0">Totals are sums of disclosed amounts. No percentages are invented.</p></td>`;
    }
    if (row.label === "Verification status") {
      return `<td class="${cell.kind === "missing" ? "missing" : cell.kind === "negative" ? "negative" : ""}">${esc(cell.text)}<br>${verificationBadge(p)}</td>`;
    }
    if (row.label === "Amenities") {
      if (cell.kind === "missing") return `<td class="missing">Not disclosed</td>`;
      return `<td>${(cell.raw || []).map((a) => `<span style="display:inline-block;background:#F8F7F3;border:1px solid #EFEDE6;border-radius:999px;padding:4px 8px;margin:2px;font-size:12px">${esc(a)}</span>`).join("")}</td>`;
    }
    const cls = cell.kind === "missing" ? "missing" : cell.kind === "negative" ? "negative" : "";
    return `<td class="${cls}">${esc(cell.text)}</td>`;
  };
  const head = `<thead><tr><th>Feature</th>${list.map((p) => `<th>${esc(p.id)} • ${esc(p.neighbourhood)}<br><button class="btn btn-ghost btn-sm" data-remove="${p.id}" type="button" style="margin-top:8px">Remove</button></th>`).join("")}</tr></thead>`;
  const body = `<tbody>${rows.map((row) => `<tr><th>${esc(row.label)}</th>${list.map((p, i) => cellHtml(row, p, row.cells[i])).join("")}</tr>`).join("")}<tr><th>Actions</th>${list.map((p) => `<td><a class="btn btn-primary btn-sm" href="property-details.html?id=${p.id}">View</a> <a class="btn btn-ghost btn-sm" href="book-inspection.html?id=${p.id}">Book Inspection</a> <button class="btn btn-ghost btn-sm" data-remove="${p.id}" type="button">Remove</button></td>`).join("")}</tr></tbody>`;
  if (wrap) wrap.innerHTML = `<div class="compare-table-wrap"><table class="compare-table">${head}${body}</table></div><p style="font-size:13px;color:#77818A;margin-top:10px">Disclosed charges are sums of each listing\u2019s chargesBreakdown. Refundable charges (e.g. caution deposit) are marked refundable. No agency/legal percentages are assumed.</p>`;
}

function persistIfNotShared() {
  if (isSharedView) return;
  storageSet("nh_compare", [...displayIds]);
}

document.addEventListener("click", (e) => {
  const rm = e.target.closest("[data-remove]");
  if (rm) {
    const id = rm.dataset.remove;
    displayIds = displayIds.filter((x) => x !== id);
    if (!isSharedView) {
      const res = toggleCompare(id);
      // toggleCompare already removed if it was in storage; but displayIds is source of truth — ensure storage matches
      storageSet("nh_compare", [...displayIds]);
    } else {
      // In shared view, removal only affects display until saved
    }
    showToast("Removed from compare");
    render();
    return;
  }
});

$("addPickerBtn")?.addEventListener("click", () => {
  const sel = $("comparePicker");
  const id = sel?.value || "";
  if (!id) { showToast("Choose a property first"); return; }
  if (displayIds.includes(id)) { showToast("This property is already in your comparison"); return; }
  if (displayIds.length >= COMPARE_MAX) { showToast(`You can compare up to ${COMPARE_MAX} properties. Remove one first.`); return; }
  displayIds = [...displayIds, id];
  persistIfNotShared();
  showToast("Added to compare");
  render();
});

$("clearCompareBtn")?.addEventListener("click", () => {
  if (!displayIds.length) { showToast("Comparison is already empty"); return; }
  if (!confirm("Clear the entire comparison?")) return;
  displayIds = [];
  isSharedView = false;
  storageSet("nh_compare", []);
  showToast("Comparison cleared");
  render();
});

$("shareCompareBtn")?.addEventListener("click", async () => {
  if (!displayIds.length) { showToast("Add a property to compare before sharing"); return; }
  const path = buildComparePath(displayIds);
  const url = window.location.origin + "/" + path;
  const r = await shareLink({ title: "Property comparison on NaijaHomes", text: `Comparing ${displayIds.length} properties on NaijaHomes`, url });
  if (r.outcome === "native") showToast("Shared via device");
  else if (r.outcome === "clipboard") showToast("Comparison link copied to clipboard");
  else if (r.outcome === "cancelled") showToast("Share cancelled");
  else showToast("Could not share — copy the link from the address bar");
});

$("saveSharedCompareBtn")?.addEventListener("click", () => {
  setCompare(displayIds);
  isSharedView = false;
  showToast("Comparison saved to your list");
  render();
});

$("clearSharedCompareBtn")?.addEventListener("click", () => {
  displayIds = [...getCompare()];
  isSharedView = false;
  showToast("Showing your saved comparison");
  render();
});

document.addEventListener("compare:changed", () => {
  if (!isSharedView) { displayIds = [...getCompare()]; render(); }
});
render();
