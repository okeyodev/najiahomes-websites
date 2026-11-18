// pages/explore.js — PROMPT 7: Interactive map + Nigerian location exploration
// MPA: standard HTML navigation + query params. No SPA router.
// - Searchable location interface, state selection, location categories,
//   popular neighbourhoods, property counts (derived), map/list layout, previews.
// - Map: NO provider configured -> placeholder + Google Maps embed preview +
//   marker list. Markers use real lat/lng from PROPERTIES only.
// - Selecting a marker shows preview; selecting a property card highlights marker.
// - All counts derived from PROPERTIES. No neighbourhood stats invented.

import { PROPERTIES, LOCATIONS, NIGERIAN_STATES } from "../data/index.js";
import { initPage, propertyCard } from "../components/index.js";
import {
  getParams,
  formatPrice,
  getStateCounts,
  getNeighbourhoodCounts,
  getMarkers,
  getPriceOverview,
  filterExploreLocations,
  filterExploreNeighbourhoods,
  buildGoogleMapsLink,
  buildGoogleMapsSearchLink,
} from "../utils/index.js";
import { MAP_CONFIG, mapActivationSteps, isMapConfigured } from "../config/map.js";

initPage("explore");

const $ = (id) => document.getElementById(id);
const params = getParams();
let q = (params.get("q") || params.get("search") || "").trim();
let stateFilter = (params.get("state") || "").trim();
let category = (params.get("category") || "all").trim() || "all";
let selectedMarkerId = (params.get("marker") || params.get("property") || "").trim();
let selectedStateId = "";
// If state filter is a state name/id, map it to NIGERIAN_STATES id for selection
if (stateFilter) {
  const st = NIGERIAN_STATES.find((s) => s.name.toLowerCase() === stateFilter.toLowerCase() || s.displayName.toLowerCase() === stateFilter.toLowerCase() || s.alias.toLowerCase() === stateFilter.toLowerCase() || s.id === stateFilter.toLowerCase());
  if (st) selectedStateId = st.id;
}

// --- Populate state select: 36 + FCT ---
const stateSelect = $("stateSelect");
if (stateSelect) {
  stateSelect.innerHTML = `<option value="">All states (36 + FCT)</option>` + NIGERIAN_STATES.map((s) => `<option value="${s.id}" ${selectedStateId === s.id ? "selected" : ""}>${s.displayName}</option>`).join("");
  if (stateFilter && !selectedStateId) {
    // State filter was a name not matching NIGERIAN_STATES (should not happen) — keep it as search
    q = stateFilter;
  }
}

// --- Search input ---
const searchInput = $("exploreSearch");
if (searchInput) searchInput.value = q;

// --- Category chips ---
const catChips = $("catChips");
function syncChips() {
  catChips?.querySelectorAll("[data-cat]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === category)));
}
syncChips();

// --- Map placeholder ---
const mapSteps = $("mapSteps");
if (mapSteps) mapSteps.innerHTML = mapActivationSteps().map((s) => `<li>${s}</li>`).join("");
const mapConfigStatus = $("mapConfigStatus");
if (mapConfigStatus) mapConfigStatus.textContent = `provider: ${MAP_CONFIG.provider || "null"} • configured: ${isMapConfigured() ? "yes" : "no"}`;

// --- Markers ---
const markers = getMarkers(PROPERTIES);
const markerCount = $("markerCount");
if (markerCount) markerCount.textContent = `${markers.length} markers from sample listings`;

function markerForId(id) {
  return PROPERTIES.find((p) => p.id === id) || null;
}

function renderMapEmbed(property) {
  const embed = $("mapEmbed");
  const note = $("mapEmbedNote");
  if (!embed) return;
  if (property && typeof property.lat === "number" && typeof property.lng === "number") {
    embed.src = `https://www.google.com/maps?q=${property.lat},${property.lng}&z=13&output=embed`;
    if (note) note.textContent = `Map preview for ${property.neighbourhood}, ${property.state} — Google Maps embed using real coordinates (${property.lat}, ${property.lng}). This is a static embed preview, not an interactive marker map. Interactive markers require activation (see placeholder above). Full address is shared after booking an inspection.`;
  } else {
    embed.src = `https://www.google.com/maps?q=Nigeria&z=6&output=embed`;
    if (note) note.textContent = `Map preview for Nigeria — no property selected. Select a marker to preview its neighbourhood. Interactive markers require activation.`;
  }
}

function renderPinList() {
  const list = $("pinList");
  if (!list) return;
  // Filter pins by current search/state/category? Pins are properties; filter by state + search for sync.
  let pins = markers.map((m) => markerForId(m.id)).filter(Boolean);
  if (stateFilter) {
    const fs = stateFilter.toLowerCase() === "fct-abuja" ? "abuja" : stateFilter.toLowerCase();
    pins = pins.filter((p) => p.state.toLowerCase() === fs || p.state.toLowerCase() === stateFilter.toLowerCase());
  }
  if (q) {
    const qq = q.toLowerCase();
    pins = pins.filter((p) => [p.title, p.state, p.lga, p.city, p.neighbourhood].join(" ").toLowerCase().includes(qq));
  }
  if (!pins.length) {
    list.innerHTML = `<p style="font-size:13px;color:#77818A">No markers match the current search / state. Clear the search to see all ${markers.length} markers.</p>`;
    return;
  }
  list.innerHTML = pins.map((p) => `<button type="button" class="pin-btn ${selectedMarkerId === p.id ? "selected" : ""}" data-marker="${p.id}" role="option" aria-selected="${selectedMarkerId === p.id ? "true" : "false"}"><b>📍 ${p.title}</b><span>${p.neighbourhood}, ${p.state} • ${formatPrice(p.price)}${p.category === "sale" ? " (Sale)" : " / " + p.frequency}</span><span class="coords">Coords: ${p.lat}, ${p.lng} • <a href="${buildGoogleMapsLink(p.lat, p.lng)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Open in Google Maps ↗</a></span></button>`).join("");
}

function renderPreview() {
  const box = $("markerPreview");
  if (!box) return;
  const p = selectedMarkerId ? markerForId(selectedMarkerId) : null;
  if (!p) {
    box.innerHTML = `<h3>Select a marker</h3><p>Choose a marker above, or choose a property card on the right. The preview shows the matching property and links to its details page.</p><p><a class="btn btn-ghost" href="rent.html">Browse all rentals</a></p>`;
    renderMapEmbed(null);
    return;
  }
  box.innerHTML = `<h3>${p.title}</h3><p>📍 ${p.neighbourhood}, ${p.city}, ${p.state} • ${p.lga} LGA</p><p><b>${formatPrice(p.price)}</b>${p.category === "sale" ? " — For Sale" : " / " + p.frequency + " — For Rent"} • ${p.beds} beds • ${p.baths} baths • ${p.type}</p><p>Hierarchy: Nigeria › ${p.state} › ${p.lga} › ${p.city} › ${p.neighbourhood} › Estate / Street: Not provided in sample data</p><p>Coords: ${p.lat}, ${p.lng} • <a href="${buildGoogleMapsLink(p.lat, p.lng)}" target="_blank" rel="noopener">Open in Google Maps ↗</a></p><p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><a class="btn btn-primary" href="property-details.html?id=${p.id}">View Property</a><a class="btn btn-ghost" href="location-details.html?neighbourhood=${encodeURIComponent(p.neighbourhood)}&state=${encodeURIComponent(p.state)}">View ${p.neighbourhood}</a><a class="btn btn-ghost" href="book-inspection.html?id=${p.id}">Book Inspection</a></p>`;
  renderMapEmbed(p);
}

function renderStates() {
  const grid = $("stateGrid");
  const meta = $("exploreMeta");
  const empty = $("stateEmpty");
  if (!grid) return;
  let list = filterExploreLocations(NIGERIAN_STATES, PROPERTIES, { q, state: selectedStateId ? NIGERIAN_STATES.find((s) => s.id === selectedStateId)?.name || stateFilter : "", category: category === "neighbourhoods" ? "all" : category });
  // If category is neighbourhoods, states list still shows all states (neighbourhoods are below) — keep states as filtered by search/state.
  const counts = new Map(getStateCounts(PROPERTIES).map((c) => [c.state.toLowerCase(), c.count]));
  if (meta) {
    const withCount = NIGERIAN_STATES.filter((s) => (counts.get((s.id === "fct-abuja" ? "abuja" : s.name).toLowerCase()) || 0) > 0).length;
    meta.textContent = `Showing ${list.length} of 37 locations (36 states + FCT) • ${withCount} states with listings • ${PROPERTIES.length} sample listings • ${markers.length} markers with real coordinates.`;
  }
  if (!list.length) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;
  grid.innerHTML = list.map((s) => {
    const filterState = s.id === "fct-abuja" ? "Abuja" : s.name;
    const count = counts.get(filterState.toLowerCase()) || 0;
    const guide = LOCATIONS.find((l) => l.state.toLowerCase() === filterState.toLowerCase());
    const isSel = selectedStateId === s.id;
    const desc = guide ? guide.tagline : "No description available in sample data.";
    const avgLine = count > 0 ? (() => { const ov = getPriceOverview(PROPERTIES.filter((p) => p.state.toLowerCase() === filterState.toLowerCase())); return `Avg listed rent in sample: ${ov.rentAvg != null ? formatPrice(ov.rentAvg) : "—"} / yr (sample only)`; })() : "No listings yet in sample data.";
    return `<article class="state-card ${isSel ? "selected" : ""}"><h3>${s.displayName}</h3><p>${desc}</p><div class="meta"><b>${count} listing${count === 1 ? "" : "s"}</b> • ${avgLine}</div><p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><a class="btn btn-primary btn-sm" href="location-details.html?state=${encodeURIComponent(filterState)}">View ${s.displayName}</a>${count > 0 ? `<a class="btn btn-ghost btn-sm" href="rent.html?state=${encodeURIComponent(filterState)}">Listings in ${s.displayName}</a>` : ""}</p></article>`;
  }).join("");
}

function renderNeighbourhoods() {
  const grid = $("neighGrid");
  const note = $("neighNote");
  if (!grid) return;
  let list = filterExploreNeighbourhoods(PROPERTIES, { q, state: selectedStateId ? (selectedStateId === "fct-abuja" ? "Abuja" : NIGERIAN_STATES.find((s) => s.id === selectedStateId)?.name || "") : stateFilter });
  if (category === "neighbourhoods") {
    // In neighbourhoods mode, neighbourhoods are the primary list — already filtered.
  }
  if (note) note.textContent = `Showing ${list.length} neighbourhoods with listings (each has ${list.length ? "1 listing in sample data" : "no listings"}). Counts are from sample listings only. No neighbourhood is claimed as more popular — all have 1 listing in this sample.`;
  grid.innerHTML = list.map((n) => `<a class="neigh-card" href="location-details.html?neighbourhood=${encodeURIComponent(n.neighbourhood)}&state=${encodeURIComponent(n.state)}"><b>${n.neighbourhood}</b><span>${n.city}, ${n.state} • ${n.lga} LGA • ${n.count} listing${n.count === 1 ? "" : "s"}</span></a>`).join("");
  if (!list.length) grid.innerHTML = `<p style="font-size:13px;color:#77818A">No neighbourhoods match the current search / state.</p>`;
}

function renderPreviews() {
  const grid = $("propertyPreviews");
  const empty = $("previewEmpty");
  const note = $("previewNote");
  if (!grid) return;
  let list = [...PROPERTIES];
  if (selectedMarkerId) {
    const sel = markerForId(selectedMarkerId);
    if (sel) list = [sel, ...list.filter((p) => p.id !== sel.id && p.state === sel.state)].slice(0, 3);
  } else if (selectedStateId) {
    const st = NIGERIAN_STATES.find((s) => s.id === selectedStateId);
    const fs = st && st.id === "fct-abuja" ? "Abuja" : (st ? st.name : "");
    list = list.filter((p) => p.state.toLowerCase() === fs.toLowerCase());
  } else if (stateFilter) {
    const fs = stateFilter.toLowerCase() === "fct-abuja" ? "abuja" : stateFilter.toLowerCase();
    list = list.filter((p) => p.state.toLowerCase() === fs);
  }
  if (q) {
    const qq = q.toLowerCase();
    list = list.filter((p) => [p.title, p.state, p.lga, p.city, p.neighbourhood].join(" ").toLowerCase().includes(qq));
  }
  if (category === "with-listings") {
    // Previews already only show listings; keep as is.
  }
  const shown = list.slice(0, 6);
  if (note) note.textContent = `Showing ${shown.length} of ${list.length} matching listings. Select a state or neighbourhood to filter. All previews link to property details.`;
  if (!shown.length) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;
  grid.innerHTML = shown.map((p) => {
    const card = propertyCard(p);
    // Add marker-highlight hook: wrap with data attribute via string replace on article tag
    return card.replace(`<article class="card`, `<article data-preview-for="${p.id}" class="card${selectedMarkerId === p.id ? " card-featured" : ""}`);
  }).join("");
  // Highlight: if a preview card is clicked (except on buttons/links), select its marker
  grid.querySelectorAll("[data-preview-for]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      selectedMarkerId = card.dataset.previewFor;
      renderPinList();
      renderPreview();
      renderPreviews();
      // Scroll marker into view
      document.querySelector(`[data-marker="${selectedMarkerId}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  });
}

function renderAll() {
  syncChips();
  renderPinList();
  renderPreview();
  renderStates();
  renderNeighbourhoods();
  renderPreviews();
}

function updateURL() {
  const qs = new URLSearchParams();
  if (q) qs.set("q", q);
  if (selectedStateId) {
    const st = NIGERIAN_STATES.find((s) => s.id === selectedStateId);
    if (st) qs.set("state", st.id === "fct-abuja" ? "fct-abuja" : st.name);
  } else if (stateFilter) qs.set("state", stateFilter);
  if (category && category !== "all") qs.set("category", category);
  if (selectedMarkerId) qs.set("marker", selectedMarkerId);
  const url = qs.toString() ? `explore.html?${qs.toString()}` : "explore.html";
  history.replaceState(null, "", url);
}

// --- Events ---
searchInput?.addEventListener("input", (e) => { q = e.target.value.trim(); updateURL(); renderAll(); });
$("exploreSearchBtn")?.addEventListener("click", () => { q = searchInput?.value.trim() || ""; updateURL(); renderAll(); });
stateSelect?.addEventListener("change", (e) => {
  selectedStateId = e.target.value;
  const st = NIGERIAN_STATES.find((s) => s.id === selectedStateId);
  stateFilter = st ? (st.id === "fct-abuja" ? "fct-abuja" : st.name) : "";
  // Clear marker when state changes (marker may be outside new state)
  if (selectedMarkerId) {
    const m = markerForId(selectedMarkerId);
    if (m && stateFilter && m.state.toLowerCase() !== (st?.id === "fct-abuja" ? "abuja" : (st?.name || "").toLowerCase())) selectedMarkerId = "";
  }
  updateURL();
  renderAll();
});
catChips?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  category = b.dataset.cat;
  updateURL();
  renderAll();
});
$("clearExploreBtn")?.addEventListener("click", () => {
  q = ""; stateFilter = ""; selectedStateId = ""; category = "all"; selectedMarkerId = "";
  if (searchInput) searchInput.value = "";
  if (stateSelect) stateSelect.value = "";
  updateURL();
  renderAll();
});
$("pinList")?.addEventListener("click", (e) => {
  // Open in Google Maps link should not select marker
  if (e.target.closest("a")) return;
  const btn = e.target.closest("[data-marker]");
  if (!btn) return;
  selectedMarkerId = btn.dataset.marker;
  updateURL();
  renderAll();
  // Keep preview visible
  $("markerPreview")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
});

// Initial render: if marker in URL, ensure it exists
if (selectedMarkerId && !markerForId(selectedMarkerId)) selectedMarkerId = "";
renderAll();
