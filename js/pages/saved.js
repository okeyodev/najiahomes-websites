// pages/saved.js - PROMPT 8: Saved properties + saved searches + share + compare saved.
// - Add/remove favourites via heart on any card (toggleSaved).
// - View all saved, open details (card links), compare saved, share saved links.
// - Saved searches: list, rerun, rename, delete. No alerts sent.
// - Shared list (?saved=PROP001,PROP002) shows a banner with Save all.
// - Persistence: localStorage (nh_saved, nh_searches, nh_compare). No reload needed.
import { PROPERTIES } from "../data/index.js";
import { initPage, propertyCard, bindCardActions } from "../components/index.js";
import {
  getSaved,
  getCompare,
  setCompare,
  storageSet,
  showToast,
  getSavedSearches,
  deleteSavedSearch,
  renameSavedSearch,
  getParams,
  parseSharedSavedIds,
  buildSavedListPath,
  shareLink,
  buildPropertyUrl,
  savedSearchToRentUrl,
  describeSavedSearch,
  COMPARE_MAX,
} from "../utils/index.js";

initPage("rent");
bindCardActions(document);

const $ = (id) => document.getElementById(id);
const params = getParams();
const sharedIds = parseSharedSavedIds(window.location.search);
let sharedList = sharedIds.map((id) => PROPERTIES.find((p) => p.id === id)).filter(Boolean);

function propById(id) { return PROPERTIES.find((p) => p.id === id); }

function renderSharedBanner() {
  const banner = $("sharedBanner");
  if (!banner) return;
  if (!sharedList.length) { banner.hidden = true; return; }
  banner.hidden = false;
  const txt = $("sharedText");
  if (txt) txt.textContent = `Someone shared ${sharedList.length} saved propert${sharedList.length === 1 ? "y" : "ies"} with you: ${sharedList.map((p) => p.title).join(", ")}. These are not yet in your saved list.`;
}

function renderSaved() {
  const ids = getSaved();
  const list = ids.map(propById).filter(Boolean);
  const grid = $("savedGrid");
  const empty = $("savedEmpty");
  if (grid) {
    if (!list.length) grid.innerHTML = "";
    else grid.innerHTML = list.map((p) => propertyCard(p, { showShare: true })).join("");
  }
  if (empty) empty.style.display = list.length ? "none" : "block";
  const countText = $("savedCountText");
  if (countText) countText.textContent = `${list.length} saved`;
  const cmpText = $("compareCountText");
  if (cmpText) cmpText.textContent = `${getCompare().length} in compare (max ${COMPARE_MAX})`;
}

function renderSearches() {
  const list = getSavedSearches();
  const grid = $("savedSearchesGrid");
  const empty = $("savedSearchesEmpty");
  if (grid) {
    if (!list.length) grid.innerHTML = "";
    else grid.innerHTML = list.map((s) => {
      const desc = describeSavedSearch(s);
      const date = new Date(s.createdAt);
      const dateStr = Number.isNaN(date.getTime()) ? s.createdAt : date.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" });
      return `<article class="saved-search-card"><h3>${s.name}</h3><ul>${desc.map((d) => `<li>${d}</li>`).join("")}</ul><p class="meta">Saved ${dateStr} • Stored on this device • No alerts will be sent</p><div class="saved-extra"><a class="btn btn-primary btn-sm" href="${savedSearchToRentUrl(s)}">▶ Rerun search</a><button class="btn btn-ghost btn-sm" data-rename-search="${s.id}" type="button">Rename</button><button class="btn btn-ghost btn-sm" data-delete-search="${s.id}" type="button">Delete</button></div></article>`;
    }).join("");
  }
  if (empty) empty.style.display = list.length ? "none" : "block";
}

function renderAll() { renderSharedBanner(); renderSaved(); renderSearches(); }

// Compare saved: take first 4 saved, set compare, go to compare.html
$("compareSavedBtn")?.addEventListener("click", () => {
  const ids = getSaved().slice(0, COMPARE_MAX);
  if (!ids.length) { showToast("No saved properties to compare yet"); return; }
  setCompare(ids);
  showToast(`Added ${ids.length} saved propert${ids.length === 1 ? "y" : "ies"} to compare`);
  window.location.href = "compare.html";
});

// Share saved list: native share with copy fallback, link is saved.html?saved=ids
$("shareSavedListBtn")?.addEventListener("click", async () => {
  const ids = getSaved();
  if (!ids.length) { showToast("No saved properties to share yet"); return; }
  const path = buildSavedListPath(ids);
  const url = window.location.origin + "/" + path;
  const r = await shareLink({ title: "My saved properties on NaijaHomes", text: `${ids.length} saved propert${ids.length === 1 ? "y" : "ies"} on NaijaHomes`, url });
  if (r.outcome === "native") showToast("Shared via device");
  else if (r.outcome === "clipboard") showToast("Saved-list link copied to clipboard");
  else if (r.outcome === "cancelled") showToast("Share cancelled");
  else showToast("Could not share — copy the link from the address bar");
});

// Save shared list to my list
$("saveSharedBtn")?.addEventListener("click", () => {
  const current = new Set(getSaved());
  let added = 0;
  for (const p of sharedList) {
    if (!current.has(p.id)) { current.add(p.id); added += 1; }
  }
  storageSet("nh_saved", [...current]);
  showToast(added ? `Saved ${added} propert${added === 1 ? "y" : "ies"} to your list` : "All shared properties are already in your list");
  renderAll();
});

// Clear all saved (no reload)
$("clearSaved")?.addEventListener("click", () => {
  if (!getSaved().length) { showToast("Saved list is already empty"); return; }
  if (!confirm("Clear all saved properties?")) return;
  storageSet("nh_saved", []);
  showToast("Saved list cleared");
  renderAll();
});

// Clear all saved searches
$("clearSearchesBtn")?.addEventListener("click", () => {
  if (!getSavedSearches().length) { showToast("No saved searches to clear"); return; }
  if (!confirm("Clear all saved searches?")) return;
  storageSet("nh_searches", []);
  showToast("Saved searches cleared");
  renderAll();
});

// Rename / delete saved search (delegated)
document.addEventListener("click", (e) => {
  const del = e.target.closest("[data-delete-search]");
  if (del) {
    const id = del.dataset.deleteSearch;
    const s = getSavedSearches().find((x) => x.id === id);
    if (s && !confirm(`Delete saved search "${s.name}"?`)) return;
    deleteSavedSearch(id);
    showToast("Saved search deleted");
    renderAll();
    return;
  }
  const ren = e.target.closest("[data-rename-search]");
  if (ren) {
    const id = ren.dataset.renameSearch;
    const s = getSavedSearches().find((x) => x.id === id);
    if (!s) return;
    const next = window.prompt("Rename saved search", s.name);
    if (next == null) return;
    const trimmed = next.trim();
    if (!trimmed) { showToast("Name cannot be empty"); return; }
    renameSavedSearch(id, trimmed);
    showToast("Saved search renamed");
    renderAll();
    return;
  }
});

document.addEventListener("saved:changed", renderAll);
document.addEventListener("compare:changed", renderAll);
document.addEventListener("searches:changed", renderAll);
renderAll();
