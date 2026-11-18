// pages/rent.js — PROMPT 5: Property listings + search results page (rent.html)
// Uses central dataset (PROPERTIES), shared search engine (searchProperties),
// shared property card, and shared chrome (initPage).
// URL is the source of truth. Examples:
//   rent.html
//   rent.html?location=Lagos&bedrooms=3&minPrice=1000000
//   rent.html?q=Lekki&state=Lagos&type=Apartment&beds=3&minPrice=1000000&maxPrice=7000000&sort=price-asc&page=1&view=grid
// Aliases supported: location -> state or q, bedrooms/bedroom -> beds, bathrooms -> baths,
// neighborhood -> neighbourhood, rentalFrequency -> frequency, verified=1/true -> verified only.
// Filter changes update the URL with history.replaceState (standard query params, no SPA router).
// Refresh, share, back/forward all work because the page re-reads the URL on load and on popstate.
// All filters work together (AND) via the search engine. Pagination is 12 per page.

import { PROPERTIES } from "../data/index.js";
import { initPage, propertyCard } from "../components/index.js";
import {
  getParams,
  getRecent,
  storageGet,
  storageSet,
  showToast,
  searchProperties,
  getUniqueStates,
  getUniqueLGAs,
  getUniqueTypes,
  getUniqueAmenities,
  getUniqueNeighbourhoods,
  cleanCriteria,
  buildSavedSearchLabel,
  createSavedSearch,
  saveSavedSearch,
  getSavedSearches,
  sameCriteria,
} from "../utils/index.js";

initPage("rent");

const PAGE_SIZE = 12;
const sampleCount = document.getElementById("rentSampleCount");
if (sampleCount) sampleCount.textContent = String(PROPERTIES.length);

// ---------- URL parsing (pure, also testable) ----------
export function parseRentParams(searchString) {
  const sp = new URLSearchParams(searchString || "");
  const get = (name, fallback = "") => {
    const v = sp.get(name);
    return v == null ? fallback : v;
  };
  // Location alias: if location matches a state exactly, use it as state; otherwise as keyword
  const location = get("location");
  const states = getUniqueStates(PROPERTIES).map((s) => s.toLowerCase());
  let state = get("state") || get("State") || "";
  let q = get("q") || get("keyword") || "";
  if (location && !state && !q) {
    if (states.includes(location.trim().toLowerCase())) state = location;
    else q = location;
  } else if (location && state && !q) {
    // location + state both present: treat location as keyword if it is not the state
    if (!states.includes(location.trim().toLowerCase())) q = location;
  }
  // Neighbourhood alias (US spelling)
  const neighbourhood = get("neighbourhood") || get("neighborhood") || "";
  // Beds alias
  const beds = get("beds") || get("bedrooms") || get("bedroom") || "";
  const baths = get("baths") || get("bathrooms") || get("bathroom") || "";
  const frequency = get("frequency") || get("rentalFrequency") || "";
  // Amenities: comma-separated, e.g. amenities=Swimming Pool,Gym
  const amenitiesRaw = get("amenities") || "";
  const amenities = amenitiesRaw ? amenitiesRaw.split(",").map((s) => s.trim()).filter(Boolean) : [];
  // Verified: verified=1 / true / verified, or verificationStatus=verified
  const verifiedRaw = get("verified") || get("verificationStatus") || "";
  const verified = ["1", "true", "yes", "verified"].includes(String(verifiedRaw).trim().toLowerCase());
  const sort = get("sort") || get("sortBy") || "featured";
  const view = get("view") === "list" ? "list" : "grid";
  const pageRaw = parseInt(get("page") || "1", 10);
  const page = Number.isFinite(pageRaw) && pageRaw > 0 ? pageRaw : 1;
  const map = get("map") === "1" || get("map") === "true";
  return {
    q: q.trim(),
    state: state.trim(),
    lga: (get("lga") || "").trim(),
    neighbourhood: neighbourhood.trim(),
    type: (get("type") || "").trim(),
    minPrice: (get("minPrice") || "").trim(),
    maxPrice: (get("maxPrice") || "").trim(),
    beds: beds.trim(),
    baths: baths.trim(),
    furnishing: (get("furnishing") || "").trim(),
    condition: (get("condition") || "").trim(),
    electricity: (get("electricity") || "").trim(),
    water: (get("water") || "").trim(),
    security: (get("security") || "").trim(),
    parking: (get("parking") || "").trim(),
    amenities,
    frequency: frequency.trim(),
    verified,
    sort,
    view,
    page,
    map,
  };
}

function buildCriteria(state) {
  return {
    q: state.q || "",
    state: state.state || "",
    lga: state.lga || "",
    neighbourhood: state.neighbourhood || "",
    type: state.type || "",
    minPrice: state.minPrice || "",
    maxPrice: state.maxPrice || "",
    beds: state.beds || "",
    baths: state.baths || "",
    furnishing: state.furnishing || "",
    condition: state.condition || "",
    electricity: state.electricity || "",
    water: state.water || "",
    security: state.security || "",
    parking: state.parking || "",
    amenities: state.amenities || [],
    frequency: state.frequency || "",
    verified: state.verified ? true : "",
    sortBy: state.sort || "featured",
  };
}

function buildQueryString(state) {
  const qs = new URLSearchParams();
  if (state.q) qs.set("q", state.q);
  if (state.state) qs.set("state", state.state);
  if (state.lga) qs.set("lga", state.lga);
  if (state.neighbourhood) qs.set("neighbourhood", state.neighbourhood);
  if (state.type) qs.set("type", state.type);
  if (state.minPrice) qs.set("minPrice", state.minPrice);
  if (state.maxPrice) qs.set("maxPrice", state.maxPrice);
  if (state.beds) qs.set("beds", state.beds);
  if (state.baths) qs.set("baths", state.baths);
  if (state.furnishing) qs.set("furnishing", state.furnishing);
  if (state.condition) qs.set("condition", state.condition);
  if (state.electricity) qs.set("electricity", state.electricity);
  if (state.water) qs.set("water", state.water);
  if (state.security) qs.set("security", state.security);
  if (state.parking) qs.set("parking", state.parking);
  if (state.amenities && state.amenities.length) qs.set("amenities", state.amenities.join(","));
  if (state.frequency) qs.set("frequency", state.frequency);
  if (state.verified) qs.set("verified", "1");
  if (state.sort && state.sort !== "featured") qs.set("sort", state.sort);
  if (state.view && state.view !== "grid") qs.set("view", state.view);
  if (state.page && state.page > 1) qs.set("page", String(state.page));
  if (state.map) qs.set("map", "1");
  const s = qs.toString();
  return s ? "rent.html?" + s : "rent.html";
}

function updateURL(state, replace = true) {
  const url = buildQueryString(state);
  try {
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  } catch (e) { /* file:// or old browser: URL update is best-effort */ }
}

// ---------- State ----------
let state = parseRentParams(window.location.search);
let renderTimer = null;
let lastFiltered = [];

// ---------- DOM helpers ----------
const $ = (id) => document.getElementById(id);
const els = {
  topSearch: $("topSearch"),
  topQ: $("top-q"),
  topState: $("top-state"),
  topType: $("top-type"),
  topBeds: $("top-beds"),
  sortSelect: $("sortSelect"),
  gridBtn: $("gridViewBtn"),
  listBtn: $("listViewBtn"),
  mapBtn: $("mapToggleBtn"),
  mapPlaceholder: $("mapPlaceholder"),
  closeMapBtn: $("closeMapBtn"),
  openFiltersBtn: $("openFiltersBtn"),
  closeFiltersBtn: $("closeFiltersBtn"),
  filterSidebar: $("filterSidebar"),
  filtersOverlay: $("filtersOverlay"),
  filtersForm: $("filtersForm"),
  filterState: $("filterState"),
  filterLGA: $("filterLGA"),
  filterNeighbourhood: $("filterNeighbourhood"),
  neighbourhoodList: $("neighbourhoodList"),
  filterType: $("filterType"),
  filterMinPrice: $("filterMinPrice"),
  filterMaxPrice: $("filterMaxPrice"),
  priceError: $("priceError"),
  filterBeds: $("filterBeds"),
  filterBaths: $("filterBaths"),
  filterFurnishing: $("filterFurnishing"),
  filterCondition: $("filterCondition"),
  filterElectricity: $("filterElectricity"),
  filterWater: $("filterWater"),
  filterSecurity: $("filterSecurity"),
  filterParking: $("filterParking"),
  filterAmenities: $("filterAmenities"),
  filterFrequency: $("filterFrequency"),
  filterVerified: $("filterVerified"),
  activeChips: $("activeChips"),
  activeFilterCount: $("activeFilterCount"),
  resultCount: $("resultCount"),
  resultSummary: $("resultSummary"),
  rentGrid: $("rentGrid"),
  rentEmpty: $("rentEmpty"),
  emptyFilterCount: $("emptyFilterCount"),
  loadingState: $("loadingState"),
  pagination: $("pagination"),
  paginationInfo: $("paginationInfo"),
};

function setSelectOptions(select, values, current, allLabel) {
  if (!select) return;
  select.innerHTML = `<option value="">${allLabel}</option>` + values.map((v) => `<option value="${v}">${v}</option>`).join("");
  if (current && values.includes(current)) select.value = current;
  else select.value = "";
}

function populateStaticOptions() {
  const states = getUniqueStates(PROPERTIES);
  setSelectOptions(els.topState, states, state.state, "All States");
  setSelectOptions(els.filterState, states, state.state, "All States");
  const types = getUniqueTypes(PROPERTIES);
  setSelectOptions(els.topType, types, state.type, "All Types");
  setSelectOptions(els.filterType, types, state.type, "All Types");
  // Neighbourhood datalist
  const neighbourhoods = getUniqueNeighbourhoods(PROPERTIES);
  if (els.neighbourhoodList) els.neighbourhoodList.innerHTML = neighbourhoods.map((n) => `<option value="${n}"></option>`).join("");
  // Amenities checkboxes
  const amenities = getUniqueAmenities(PROPERTIES);
  if (els.filterAmenities) {
    els.filterAmenities.innerHTML = amenities.map((a) => {
      const checked = state.amenities.includes(a) ? "checked" : "";
      const safe = a.replace(/"/g, "&quot;");
      return `<label class="checkbox"><input type="checkbox" value="${safe}" ${checked}> ${a}</label>`;
    }).join("");
  }
  populateLGAOptions();
}

function populateLGAOptions() {
  const lgas = getUniqueLGAs(PROPERTIES, state.state || undefined);
  setSelectOptions(els.filterLGA, lgas, state.lga, "All LGAs");
  // If current LGA is not in the new list (because State changed), clear it
  if (state.lga && !lgas.includes(state.lga)) {
    state.lga = "";
    if (els.filterLGA) els.filterLGA.value = "";
  }
}

function applyChips(container, attr, val) {
  if (!container) return;
  container.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("active", String(c.dataset[attr]) === String(val || ""));
  });
}

function syncUIFromState() {
  if (els.topQ) els.topQ.value = state.q;
  if (els.topState) els.topState.value = state.state;
  if (els.topType) els.topType.value = state.type;
  if (els.topBeds) els.topBeds.value = state.beds;
  if (els.sortSelect) els.sortSelect.value = state.sort;
  if (els.filterState) els.filterState.value = state.state;
  if (els.filterLGA) els.filterLGA.value = state.lga;
  if (els.filterNeighbourhood) els.filterNeighbourhood.value = state.neighbourhood;
  if (els.filterType) els.filterType.value = state.type;
  if (els.filterMinPrice) els.filterMinPrice.value = state.minPrice;
  if (els.filterMaxPrice) els.filterMaxPrice.value = state.maxPrice;
  if (els.filterCondition) els.filterCondition.value = state.condition;
  if (els.filterElectricity) els.filterElectricity.value = state.electricity;
  if (els.filterWater) els.filterWater.value = state.water;
  if (els.filterSecurity) els.filterSecurity.value = state.security;
  if (els.filterParking) els.filterParking.value = state.parking;
  if (els.filterFrequency) els.filterFrequency.value = state.frequency;
  if (els.filterVerified) els.filterVerified.checked = !!state.verified;
  applyChips(els.filterBeds, "beds", state.beds);
  applyChips(els.filterBaths, "baths", state.baths);
  applyChips(els.filterFurnishing, "furn", state.furnishing);
  if (els.filterAmenities) {
    els.filterAmenities.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.checked = state.amenities.includes(cb.value);
    });
  }
  // View
  if (els.gridBtn) els.gridBtn.setAttribute("aria-pressed", state.view === "grid" ? "true" : "false");
  if (els.listBtn) els.listBtn.setAttribute("aria-pressed", state.view === "list" ? "true" : "false");
  if (els.rentGrid) els.rentGrid.classList.toggle("list-view", state.view === "list");
  // Map
  if (els.mapPlaceholder) els.mapPlaceholder.hidden = !state.map;
  if (els.mapBtn) {
    els.mapBtn.setAttribute("aria-pressed", state.map ? "true" : "false");
    els.mapBtn.textContent = state.map ? "✕ Close Map" : "🗺 Map";
  }
}

function readUIFromFilters() {
  // Called when any filter control changes. Reads sidebar + top bar into state.
  if (els.filterState) state.state = els.filterState.value;
  if (els.filterLGA) state.lga = els.filterLGA.value;
  if (els.filterNeighbourhood) state.neighbourhood = els.filterNeighbourhood.value.trim();
  if (els.filterType) state.type = els.filterType.value;
  if (els.filterMinPrice) state.minPrice = els.filterMinPrice.value.trim();
  if (els.filterMaxPrice) state.maxPrice = els.filterMaxPrice.value.trim();
  if (els.filterCondition) state.condition = els.filterCondition.value;
  if (els.filterElectricity) state.electricity = els.filterElectricity.value;
  if (els.filterWater) state.water = els.filterWater.value;
  if (els.filterSecurity) state.security = els.filterSecurity.value;
  if (els.filterParking) state.parking = els.filterParking.value;
  if (els.filterFrequency) state.frequency = els.filterFrequency.value;
  if (els.filterVerified) state.verified = els.filterVerified.checked;
  if (els.filterAmenities) {
    state.amenities = Array.from(els.filterAmenities.querySelectorAll('input[type="checkbox"]:checked')).map((cb) => cb.value);
  }
  // Beds / baths / furnishing are stored on chip click (state.beds etc.), not re-read here.
}

// ---------- Active chips ----------
function activeFilterList() {
  const list = [];
  if (state.q) list.push({ key: "q", label: `Search: ${state.q}` });
  if (state.state) list.push({ key: "state", label: `State: ${state.state}` });
  if (state.lga) list.push({ key: "lga", label: `LGA: ${state.lga}` });
  if (state.neighbourhood) list.push({ key: "neighbourhood", label: `Neighbourhood: ${state.neighbourhood}` });
  if (state.type) list.push({ key: "type", label: `Type: ${state.type}` });
  if (state.minPrice) list.push({ key: "minPrice", label: `Min ₦${Number(state.minPrice).toLocaleString("en-NG")}` });
  if (state.maxPrice) list.push({ key: "maxPrice", label: `Max ₦${Number(state.maxPrice).toLocaleString("en-NG")}` });
  if (state.beds) list.push({ key: "beds", label: `Beds: ${state.beds}` });
  if (state.baths) list.push({ key: "baths", label: `Baths: ${state.baths}` });
  if (state.furnishing) list.push({ key: "furnishing", label: `Furnishing: ${state.furnishing}` });
  if (state.condition) list.push({ key: "condition", label: `Condition: ${state.condition}` });
  if (state.electricity) list.push({ key: "electricity", label: `Electricity: ${state.electricity}` });
  if (state.water) list.push({ key: "water", label: `Water: ${state.water}` });
  if (state.security) list.push({ key: "security", label: `Security: ${state.security}` });
  if (state.parking) list.push({ key: "parking", label: `Parking: ${state.parking}` });
  (state.amenities || []).forEach((a) => list.push({ key: "amenity:" + a, label: `Amenity: ${a}` }));
  if (state.frequency) list.push({ key: "frequency", label: `Frequency: ${state.frequency}` });
  if (state.verified) list.push({ key: "verified", label: "Verified only" });
  return list;
}

function renderActiveChips() {
  const list = activeFilterList();
  if (els.activeFilterCount) els.activeFilterCount.textContent = list.length ? `(${list.length})` : "";
  if (!els.activeChips) return;
  if (!list.length) {
    els.activeChips.innerHTML = "";
    return;
  }
  els.activeChips.innerHTML = list.map((f) => `<span class="active-chip"><span>${f.label}</span><button type="button" data-remove="${f.key}" aria-label="Remove filter ${f.label}">×</button></span>`).join("") + `<button class="clear-chips" type="button" data-remove="__all">Clear all</button>`;
}

function removeFilter(key) {
  if (key === "__all") {
    clearAllFilters();
    return;
  }
  if (key.startsWith("amenity:")) {
    const val = key.slice("amenity:".length);
    state.amenities = (state.amenities || []).filter((a) => a !== val);
  } else if (key === "verified") state.verified = false;
  else state[key] = "";
  if (key === "state") {
    state.lga = "";
    populateLGAOptions();
  }
  state.page = 1;
  syncUIFromState();
  scheduleRender();
}

function clearAllFilters() {
  const keepSort = state.sort;
  const keepView = state.view;
  state = {
    q: "", state: "", lga: "", neighbourhood: "", type: "",
    minPrice: "", maxPrice: "", beds: "", baths: "", furnishing: "",
    condition: "", electricity: "", water: "", security: "", parking: "",
    amenities: [], frequency: "", verified: false,
    sort: keepSort, view: keepView, page: 1, map: false,
  };
  populateLGAOptions();
  syncUIFromState();
  renderActiveChips();
  updateURL(state);
  scheduleRender();
}

// ---------- Filters drawer (mobile) ----------
function openFilters() {
  if (els.filterSidebar) els.filterSidebar.classList.add("open");
  if (els.filtersOverlay) els.filtersOverlay.classList.add("open");
  document.body.classList.add("filters-open");
  if (els.openFiltersBtn) els.openFiltersBtn.setAttribute("aria-expanded", "true");
}
function closeFilters() {
  if (els.filterSidebar) els.filterSidebar.classList.remove("open");
  if (els.filtersOverlay) els.filtersOverlay.classList.remove("open");
  document.body.classList.remove("filters-open");
  if (els.openFiltersBtn) els.openFiltersBtn.setAttribute("aria-expanded", "false");
}

// ---------- Render ----------
function validatePrice() {
  const min = state.minPrice ? Number(state.minPrice) : null;
  const max = state.maxPrice ? Number(state.maxPrice) : null;
  const invalid = min != null && max != null && !Number.isNaN(min) && !Number.isNaN(max) && min > max;
  if (els.priceError) els.priceError.style.display = invalid ? "block" : "none";
  return !invalid;
}

function renderPagination(total, totalPages) {
  if (!els.pagination) return;
  if (total === 0 || totalPages <= 1) {
    els.pagination.innerHTML = "";
    if (els.paginationInfo) els.paginationInfo.textContent = total ? `Showing ${total} of ${total} properties` : "";
    return;
  }
  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - state.page) <= 1) pages.push(p);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }
  els.pagination.innerHTML =
    `<button type="button" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""} aria-label="Previous page">‹ Prev</button>` +
    pages.map((p) => p === "…" ? `<span aria-hidden="true" style="padding:0 4px">…</span>` : `<button type="button" data-page="${p}" ${p === state.page ? 'aria-current="page"' : ""}>${p}</button>`).join("") +
    `<button type="button" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""} aria-label="Next page">Next ›</button>`;
  const start = (state.page - 1) * PAGE_SIZE + 1;
  const end = Math.min(state.page * PAGE_SIZE, total);
  if (els.paginationInfo) els.paginationInfo.textContent = `Showing ${start}–${end} of ${total} properties • Page ${state.page} of ${totalPages}`;
}

function doRender() {
  if (!validatePrice()) {
    if (els.rentGrid) els.rentGrid.innerHTML = "";
    if (els.resultCount) els.resultCount.textContent = "0";
    if (els.resultSummary) els.resultSummary.textContent = "";
    if (els.rentEmpty) {
      els.rentEmpty.hidden = false;
      els.rentEmpty.querySelector("h3").textContent = "Check your price range";
      els.rentEmpty.querySelector("p").innerHTML = "Min price cannot be greater than max price. Adjust the price filters.";
    }
    renderPagination(0, 0);
    return;
  }
  const filtered = searchProperties(PROPERTIES, buildCriteria(state));
  lastFiltered = filtered;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;
  const start = (state.page - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);
  if (els.resultCount) els.resultCount.textContent = String(filtered.length);
  if (els.resultSummary) {
    const parts = [];
    if (state.state) parts.push(state.state);
    if (state.lga) parts.push(state.lga);
    if (els.rentGrid && els.rentGrid.classList.contains("list-view")) parts.push("List view");
    els.resultSummary.textContent = parts.length ? `• ${parts.join(" • ")}` : "";
  }
  renderActiveChips();
  if (els.rentEmpty) {
    if (els.emptyFilterCount) els.emptyFilterCount.textContent = String(activeFilterList().length);
    els.rentEmpty.hidden = filtered.length !== 0;
    if (filtered.length) {
      // Reset empty heading in case it was changed by price error
      const h = els.rentEmpty.querySelector("h3");
      if (h) h.textContent = "No sample listings match those filters";
    }
  }
  if (els.rentGrid) {
    els.rentGrid.innerHTML = pageItems.map(propertyCard).join("");
    // Scroll to top of results on page change (not on every filter keystroke)
    // The caller decides whether to scroll; pagination handler scrolls.
  }
  renderPagination(filtered.length, totalPages);
  updateURL(state);
}

function scheduleRender(showLoading = true) {
  if (renderTimer) clearTimeout(renderTimer);
  if (showLoading && els.loadingState && els.rentGrid) {
    els.loadingState.hidden = false;
    els.rentGrid.style.opacity = "0.45";
  }
  renderTimer = setTimeout(() => {
    if (els.loadingState) els.loadingState.hidden = true;
    if (els.rentGrid) els.rentGrid.style.opacity = "1";
    doRender();
  }, 180);
}

function applyFiltersAndRender(resetPage = true) {
  if (resetPage) state.page = 1;
  syncUIFromState();
  scheduleRender();
}

// ---------- Events ----------
// Top search: navigate with new q/state/type/beds, keep other filters where sensible
if (els.topSearch) {
  els.topSearch.addEventListener("submit", (e) => {
    e.preventDefault();
    state.q = els.topQ ? els.topQ.value.trim() : "";
    state.state = els.topState ? els.topState.value : "";
    state.type = els.topType ? els.topType.value : "";
    state.beds = els.topBeds ? els.topBeds.value : "";
    state.page = 1;
    populateLGAOptions();
    syncUIFromState();
    renderActiveChips();
    scheduleRender();
  });
  // Keep top selects in sync if user changes them without submitting (also updates sidebar)
  [els.topState, els.topType, els.topBeds].forEach((el) => {
    el?.addEventListener("change", () => {
      if (el === els.topState) { state.state = el.value; populateLGAOptions(); }
      if (el === els.topType) state.type = el.value;
      if (el === els.topBeds) state.beds = el.value;
      state.page = 1;
      syncUIFromState();
      scheduleRender(false);
    });
  });
  els.topQ?.addEventListener("input", (e) => {
    state.q = e.target.value.trim();
    state.page = 1;
    scheduleRender(false);
  });
}

// Sidebar controls: any change updates results
if (els.filterState) els.filterState.addEventListener("change", () => {
  state.state = els.filterState.value;
  state.lga = "";
  populateLGAOptions();
  state.page = 1;
  syncUIFromState();
  scheduleRender();
});
if (els.filterLGA) els.filterLGA.addEventListener("change", () => { state.lga = els.filterLGA.value; state.page = 1; scheduleRender(); });
if (els.filterNeighbourhood) els.filterNeighbourhood.addEventListener("change", () => { state.neighbourhood = els.filterNeighbourhood.value.trim(); state.page = 1; scheduleRender(); });
if (els.filterType) els.filterType.addEventListener("change", () => { state.type = els.filterType.value; state.page = 1; scheduleRender(); });
if (els.filterMinPrice) els.filterMinPrice.addEventListener("change", () => { state.minPrice = els.filterMinPrice.value.trim(); state.page = 1; scheduleRender(); });
if (els.filterMaxPrice) els.filterMaxPrice.addEventListener("change", () => { state.maxPrice = els.filterMaxPrice.value.trim(); state.page = 1; scheduleRender(); });
if (els.filterCondition) els.filterCondition.addEventListener("change", () => { state.condition = els.filterCondition.value; state.page = 1; scheduleRender(); });
if (els.filterElectricity) els.filterElectricity.addEventListener("change", () => { state.electricity = els.filterElectricity.value; state.page = 1; scheduleRender(); });
if (els.filterWater) els.filterWater.addEventListener("change", () => { state.water = els.filterWater.value; state.page = 1; scheduleRender(); });
if (els.filterSecurity) els.filterSecurity.addEventListener("change", () => { state.security = els.filterSecurity.value; state.page = 1; scheduleRender(); });
if (els.filterParking) els.filterParking.addEventListener("change", () => { state.parking = els.filterParking.value; state.page = 1; scheduleRender(); });
if (els.filterFrequency) els.filterFrequency.addEventListener("change", () => { state.frequency = els.filterFrequency.value; state.page = 1; scheduleRender(); });
if (els.filterVerified) els.filterVerified.addEventListener("change", () => { state.verified = els.filterVerified.checked; state.page = 1; scheduleRender(); });
if (els.filterAmenities) els.filterAmenities.addEventListener("change", () => {
  state.amenities = Array.from(els.filterAmenities.querySelectorAll('input[type="checkbox"]:checked')).map((cb) => cb.value);
  state.page = 1;
  scheduleRender();
});

// Chips: beds / baths / furnishing
els.filterBeds?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-beds]");
  if (!b) return;
  state.beds = b.dataset.beds;
  applyChips(els.filterBeds, "beds", state.beds);
  if (els.topBeds) els.topBeds.value = state.beds;
  state.page = 1;
  scheduleRender(false);
});
els.filterBaths?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-baths]");
  if (!b) return;
  state.baths = b.dataset.baths;
  applyChips(els.filterBaths, "baths", state.baths);
  state.page = 1;
  scheduleRender(false);
});
els.filterFurnishing?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-furn]");
  if (!b) return;
  state.furnishing = b.dataset.furn;
  applyChips(els.filterFurnishing, "furn", state.furnishing);
  state.page = 1;
  scheduleRender(false);
});

// Price quick chips
document.querySelectorAll("[data-max-price]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (els.filterMaxPrice) els.filterMaxPrice.value = btn.dataset.maxPrice;
    state.maxPrice = btn.dataset.maxPrice;
    state.page = 1;
    scheduleRender();
  });
});

// Apply / Clear
$("applyFilters")?.addEventListener("click", () => {
  readUIFromFilters();
  state.page = 1;
  closeFilters();
  scheduleRender();
});
$("clearFilters")?.addEventListener("click", () => clearAllFilters());
$("clearFiltersTop")?.addEventListener("click", () => clearAllFilters());
$("clearEmptyBtn")?.addEventListener("click", () => clearAllFilters());

// Active chips removal (delegated)
els.activeChips?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove]");
  if (!btn) return;
  removeFilter(btn.dataset.remove);
});

// Sort
els.sortSelect?.addEventListener("change", (e) => {
  state.sort = e.target.value;
  state.page = 1;
  scheduleRender(false);
});

// View switch
els.gridBtn?.addEventListener("click", () => {
  state.view = "grid";
  syncUIFromState();
  updateURL(state);
  if (els.rentGrid) els.rentGrid.classList.remove("list-view");
  // Re-render same page items (no filter change)
  doRender();
});
els.listBtn?.addEventListener("click", () => {
  state.view = "list";
  syncUIFromState();
  updateURL(state);
  if (els.rentGrid) els.rentGrid.classList.add("list-view");
  doRender();
});

// Map toggle
els.mapBtn?.addEventListener("click", () => {
  state.map = !state.map;
  syncUIFromState();
  updateURL(state);
  if (state.map) els.mapPlaceholder?.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
els.closeMapBtn?.addEventListener("click", () => {
  state.map = false;
  syncUIFromState();
  updateURL(state);
});

// Drawer
els.openFiltersBtn?.addEventListener("click", openFilters);
els.closeFiltersBtn?.addEventListener("click", closeFilters);
els.filtersOverlay?.addEventListener("click", closeFilters);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeFilters();
});

// Pagination (delegated)
els.pagination?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-page]");
  if (!btn || btn.disabled) return;
  state.page = Number(btn.dataset.page);
  doRender();
  document.querySelector(".rent-toolbar")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Save search — PROMPT 8: store { id, name, criteria, createdAt, alertsEnabled:false } in localStorage.
// No alerts are sent — no backend notification service exists. Rerun is via saved.html -> rent.html?filters.
$("saveSearchBtn")?.addEventListener("click", () => {
  const criteria = cleanCriteria(state);
  const existing = getSavedSearches();
  if (existing.some((s) => sameCriteria(s.criteria, criteria))) { showToast("This search is already saved"); return; }
  const defaultName = buildSavedSearchLabel(criteria);
  const name = window.prompt("Name this saved search", defaultName);
  if (name == null) return;
  const trimmed = name.trim();
  if (!trimmed) { showToast("Name cannot be empty"); return; }
  saveSavedSearch(createSavedSearch(criteria, trimmed));
  showToast("Search saved on this device. No alerts will be sent.");
});

// Back / forward: re-read URL and re-render
window.addEventListener("popstate", () => {
  state = parseRentParams(window.location.search);
  populateLGAOptions();
  syncUIFromState();
  scheduleRender(false);
});

// ---------- Init ----------
populateStaticOptions();
syncUIFromState();
renderActiveChips();
doRender();

// Recently viewed
const recents = getRecent().map((id) => PROPERTIES.find((p) => p.id === id)).filter(Boolean);
const recentEl = $("recentGrid");
if (recentEl) recentEl.innerHTML = recents.length ? recents.map(propertyCard).join("") : "<p style='color:#77818A'>You have not viewed any properties yet. Open a listing to see it here.</p>";
