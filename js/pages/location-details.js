// pages/location-details.js — PROMPT 7: Location details
// Reads location from query params: ?id=lagos | ?state=Lagos |
// ?neighbourhood=Ikoyi&state=Lagos | ?lga=Eti-Osa | ?city=Lekki
// MPA: standard links, no SPA router. No fallback to Lagos for unknown ids.
// Displays: name, state, description where available, available properties,
// categories, sample price overview, neighbourhood info,
// nearby locations. No unsupported claims about crime/security/electricity/
// internet/market averages.

import { PROPERTIES, LOCATIONS, NIGERIAN_STATES } from "../data/index.js";
import { initPage, propertyCard } from "../components/index.js";
import {
  getParams,
  formatPrice,
  resolveLocationFromParams,
  getPriceOverview,
  getPropertyCategories,
  getNeighbourhoodCounts,
  getNearbyLocations,
  getMarkers,
  buildGoogleMapsLink,
} from "../utils/index.js";
import { MAP_CONFIG, mapActivationSteps } from "../config/map.js";

initPage("explore");

const $ = (id) => document.getElementById(id);
const params = getParams();
const resolved = resolveLocationFromParams(params, PROPERTIES, LOCATIONS, NIGERIAN_STATES);

if (!resolved.found) {
  document.title = "Location not found — NaijaHomes";
  const nf = $("notFound");
  if (nf) nf.hidden = false;
  const txt = $("notFoundText");
  if (txt) {
    if (resolved.source === "empty") txt.textContent = "No location was given in the URL. Choose a location from Explore.";
    else txt.textContent = `We could not find a location for "${resolved.name}"${resolved.state ? ` in ${resolved.state}` : ""}. Check the link or browse Explore.`;
  }
} else {
  const detailMain = $("detailMain");
  if (detailMain) detailMain.hidden = false;
  document.title = `${resolved.name} — NaijaHomes`;
  const isState = resolved.level === "state";
  const isNeighbourhood = resolved.level === "neighbourhood";
  const isLGA = resolved.level === "lga";
  const isCity = resolved.level === "city";

  // --- Breadcrumbs: Nigeria › State › LGA › City › Neighbourhood ---
  const crumbs = $("crumbs");
  if (crumbs) {
    const parts = [`<a href="index.html">Home</a>`, `<a href="explore.html">Explore</a>`];
    if (resolved.state) parts.push(`<a href="location-details.html?state=${encodeURIComponent(resolved.state)}">${resolved.state}</a>`);
    if (resolved.lga) parts.push(`<a href="location-details.html?lga=${encodeURIComponent(resolved.lga)}&state=${encodeURIComponent(resolved.state)}">${resolved.lga}</a>`);
    if (resolved.city && resolved.level !== "city") parts.push(`<a href="location-details.html?city=${encodeURIComponent(resolved.city)}&state=${encodeURIComponent(resolved.state)}">${resolved.city}</a>`);
    parts.push(`<span aria-current="page">${resolved.name}</span>`);
    crumbs.innerHTML = parts.join("<span>›</span>");
  }

  // --- Hero ---
  const levelEl = $("locLevel");
  if (levelEl) levelEl.textContent = `Location — ${resolved.level === "state" ? "State" : resolved.level === "neighbourhood" ? "Neighbourhood" : resolved.level === "lga" ? "LGA" : resolved.level === "city" ? "City / Area" : resolved.level}`;
  const titleEl = $("locTitle");
  if (titleEl) titleEl.textContent = resolved.name;
  const taglineEl = $("locTagline");
  if (taglineEl) {
    if (resolved.locationGuide?.tagline) taglineEl.textContent = resolved.locationGuide.tagline;
    else if (isNeighbourhood) taglineEl.textContent = `${resolved.neighbourhood}, ${resolved.city}, ${resolved.state} — ${resolved.lga} LGA`;
    else if (isLGA) taglineEl.textContent = `${resolved.lga} LGA, ${resolved.state}`;
    else if (isCity) taglineEl.textContent = `${resolved.city}, ${resolved.state}`;
    else taglineEl.textContent = `${resolved.name} — Nigeria`;
  }
  const descEl = $("locDesc");
  if (descEl) {
    if (resolved.locationGuide?.description) descEl.textContent = resolved.locationGuide.description;
    else if (resolved.properties.length) descEl.textContent = `This page shows the ${resolved.properties.length} sample listing${resolved.properties.length === 1 ? "" : "s"} available for ${resolved.name} in the sample data. No description is available in the sample data beyond the listings below.`;
    else descEl.textContent = `No description available in sample data. This location has no listings in the sample data yet.`;
  }

  // --- Hierarchy ---
  const hierBox = $("hierarchyBox");
  if (hierBox) {
    const rows = [
      ["Country", "Nigeria"],
      ["State", resolved.state || "—"],
      ["LGA", resolved.lga || (isState ? "See neighbourhoods below" : "—")],
      ["City / Area", resolved.city || (isState ? "See neighbourhoods below" : "—")],
      ["Neighbourhood", resolved.neighbourhood || (isState ? "See neighbourhoods below" : "—")],
      ["Estate / Street", "Not provided in sample data"],
    ];
    hierBox.innerHTML = `<b>Hierarchy:</b> Nigeria › ${resolved.state || "—"}${resolved.lga ? ` › ${resolved.lga}` : ""}${resolved.city ? ` › ${resolved.city}` : ""}${resolved.neighbourhood ? ` › ${resolved.neighbourhood}` : ""} › Estate / Street: Not provided in sample data<br><span style="color:#77818A">Full hierarchy: ` + rows.map(([k, v]) => `${k}: ${v}`).join(" • ") + `</span>`;
  }

  // --- Actions ---
  const actions = $("locActions");
  if (actions) {
    actions.innerHTML = `<a class="btn btn-primary" href="rent.html?state=${encodeURIComponent(resolved.state)}">Listings in ${resolved.state}</a><a class="btn btn-ghost" href="explore.html">Back to Explore</a>${resolved.properties.length ? `<a class="btn btn-ghost" href="property-details.html?id=${resolved.properties[0].id}">View first property</a>` : ""}`;
  }

  // --- Price overview ---
  const ov = getPriceOverview(resolved.properties);
  const priceEl = $("priceOverview");
  if (priceEl) {
    const fmt = (v) => (v == null ? "—" : formatPrice(v));
    priceEl.innerHTML = `
      <div class="price-stat"><span>Total listings</span><b>${ov.count}</b></div>
      <div class="price-stat"><span>For Rent</span><b>${ov.rentCount}</b></div>
      <div class="price-stat"><span>For Sale</span><b>${ov.saleCount}</b></div>
      <div class="price-stat"><span>Rent — Avg listed (sample)</span><b>${fmt(ov.rentAvg)}${ov.rentAvg != null ? " / yr" : ""}</b></div>
      <div class="price-stat"><span>Rent — Lowest listed</span><b>${fmt(ov.rentMin)}</b></div>
      <div class="price-stat"><span>Rent — Highest listed</span><b>${fmt(ov.rentMax)}</b></div>
      <div class="price-stat"><span>Sale — Avg listed (sample)</span><b>${fmt(ov.saleAvg)}</b></div>
      <div class="price-stat"><span>Sale — Range</span><b>${ov.saleMin != null ? `${fmt(ov.saleMin)} — ${fmt(ov.saleMax)}` : "—"}</b></div>`;
  }
  const priceNote = $("priceNote");
  if (priceNote) {
    priceNote.textContent = ov.hasData
      ? `Based on ${ov.count} synthetic sample record${ov.count === 1 ? "" : "s"}. Rent average excludes sale listings. Sale average excludes rent listings. These are sample prices, NOT market averages or actual property prices in ${resolved.name}.`
      : `No listings in the sample data for ${resolved.name}, so no price overview can be shown. This does not mean there are no properties in ${resolved.name} in the real market.`;
  }

  // --- Categories ---
  const cats = getPropertyCategories(resolved.properties);
  const catBody = $("catBody");
  if (catBody) {
    if (!cats.byType.length) catBody.innerHTML = `<tr><td colspan="2">No categories — no listings in sample data.</td></tr>`;
    else catBody.innerHTML = cats.byType.map((c) => `<tr><td>${c.type}</td><td>${c.count} listing${c.count === 1 ? "" : "s"}</td></tr>`).join("") + `<tr><td><b>For Rent</b></td><td>${cats.rent}</td></tr><tr><td><b>For Sale</b></td><td>${cats.sale}</td></tr>`;
  }
  const catNote = $("catNote");
  if (catNote) catNote.textContent = "Categories are counted from synthetic sample records only.";

  // --- Neighbourhood info ---
  const neighGrid = $("neighGrid");
  const neighIntro = $("neighIntro");
  if (isState) {
    const neighs = getNeighbourhoodCounts(resolved.properties);
    if (neighIntro) neighIntro.textContent = `${resolved.name} has ${neighs.length} neighbourhood${neighs.length === 1 ? "" : "s"} with listings in the sample data. Each card links to that neighbourhood's details page.`;
    if (neighGrid) {
      if (!neighs.length) neighGrid.innerHTML = `<p style="font-size:13px;color:#77818A">No neighbourhoods with listings in the sample data for ${resolved.name} yet.</p>`;
      else neighGrid.innerHTML = neighs.map((n) => `<a class="neigh-card" href="location-details.html?neighbourhood=${encodeURIComponent(n.neighbourhood)}&state=${encodeURIComponent(n.state)}"><b>${n.neighbourhood}</b><span>${n.city}, ${n.state} • ${n.lga} LGA • ${n.count} listing${n.count === 1 ? "" : "s"}</span></a>`).join("");
    }
  } else if (isNeighbourhood) {
    // Show other neighbourhoods in same LGA/state as context, plus this neighbourhood's own listing(s)
    const inState = getNeighbourhoodCounts(PROPERTIES.filter((p) => p.state === resolved.state));
    if (neighIntro) neighIntro.textContent = `${resolved.name} is in ${resolved.city}, ${resolved.state} (${resolved.lga} LGA). It has ${resolved.properties.length} listing${resolved.properties.length === 1 ? "" : "s"} in the sample data. Below are other neighbourhoods in ${resolved.state} with listings.`;
    if (neighGrid) neighGrid.innerHTML = inState.map((n) => `<a class="neigh-card" href="location-details.html?neighbourhood=${encodeURIComponent(n.neighbourhood)}&state=${encodeURIComponent(n.state)}"><b>${n.neighbourhood}${n.neighbourhood === resolved.neighbourhood ? " (this location)" : ""}</b><span>${n.city}, ${n.state} • ${n.lga} LGA • ${n.count} listing${n.count === 1 ? "" : "s"}</span></a>`).join("");
  } else {
    const inState = getNeighbourhoodCounts(PROPERTIES.filter((p) => p.state === resolved.state));
    if (neighIntro) neighIntro.textContent = `${resolved.name} (${resolved.level}) in ${resolved.state}. Below are neighbourhoods in ${resolved.state} with listings.`;
    if (neighGrid) neighGrid.innerHTML = inState.map((n) => `<a class="neigh-card" href="location-details.html?neighbourhood=${encodeURIComponent(n.neighbourhood)}&state=${encodeURIComponent(n.state)}"><b>${n.neighbourhood}</b><span>${n.city}, ${n.state} • ${n.lga} LGA • ${n.count} listing${n.count === 1 ? "" : "s"}</span></a>`).join("");
  }

  // --- Map ---
  const mapStepsEl = $("mapSteps");
  if (mapStepsEl) mapStepsEl.innerHTML = mapActivationSteps().map((s) => `<li>${s}</li>`).join("");
  const mapEmbed = $("mapEmbed");
  const mapNote = $("mapNote");
  if (mapEmbed) {
    if (resolved.properties.length && typeof resolved.properties[0].lat === "number") {
      const first = resolved.properties[0];
      mapEmbed.src = `https://www.google.com/maps?q=${first.lat},${first.lng}&z=13&output=embed`;
      if (mapNote) mapNote.innerHTML = `Map preview for ${resolved.name} — Google Maps embed using real coordinates of the first listing (${first.lat}, ${first.lng}). This is a static embed preview, not an interactive marker map. Interactive markers require activation (provider: ${MAP_CONFIG.provider || "null"}). <a href="${buildGoogleMapsLink(first.lat, first.lng)}" target="_blank" rel="noopener">Open in Google Maps ↗</a>`;
    } else {
      mapEmbed.src = `https://www.google.com/maps?q=${encodeURIComponent(resolved.name + ", Nigeria")}&z=6&output=embed`;
      if (mapNote) mapNote.textContent = `Map preview for ${resolved.name} — no listing coordinates available, so the embed shows a general search for the location name. No coordinates are fabricated.`;
    }
  }

  // --- Listings + area tabs ---
  const listingsTitle = $("listingsTitle");
  if (listingsTitle) listingsTitle.textContent = `Available properties in ${resolved.name} (${resolved.properties.length})`;
  const tabs = $("areaTabs");
  let activeArea = "";
  function renderListings(area = "") {
    let list = [...resolved.properties];
    if (area) list = list.filter((p) => p.neighbourhood === area);
    const grid = $("locListings");
    if (grid) grid.innerHTML = list.map(propertyCard).join("");
    const empty = $("locEmpty");
    if (empty) empty.style.display = list.length ? "none" : "block";
    if (grid) grid.style.display = list.length ? "" : "none";
  }
  if (tabs) {
    if (isState) {
      const areas = [...new Set(resolved.properties.map((p) => p.neighbourhood))].sort();
      tabs.innerHTML = `<button class="pill active" data-area="">All areas (${resolved.properties.length})</button>` + areas.map((a) => `<button class="pill" data-area="${a}">${a}</button>`).join("");
      tabs.addEventListener("click", (e) => {
        const b = e.target.closest("[data-area]");
        if (!b) return;
        tabs.querySelectorAll(".pill").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        activeArea = b.dataset.area;
        renderListings(activeArea);
      });
    } else {
      tabs.innerHTML = `<button class="pill active" data-area="">All in ${resolved.name} (${resolved.properties.length})</button>`;
    }
  }
  renderListings("");

  // --- Nearby ---
  const nearby = getNearbyLocations(resolved, PROPERTIES, NIGERIAN_STATES);
  const nearbyGrid = $("nearbyGrid");
  const nearbyNote = $("nearbyNote");
  if (isNeighbourhood) {
    if (nearbyNote) nearbyNote.textContent = nearby.neighbourhoods.length ? `Nearby neighbourhoods in the same LGA / state with listings in the sample data.` : `No nearby neighbourhoods with listings in the sample data.`;
    if (nearbyGrid) {
      if (!nearby.neighbourhoods.length) nearbyGrid.innerHTML = `<p style="font-size:13px;color:#77818A">No nearby locations with listings in the sample data.</p>`;
      else nearbyGrid.innerHTML = nearby.neighbourhoods.map((n) => `<a class="neigh-card" href="location-details.html?neighbourhood=${encodeURIComponent(n.neighbourhood)}&state=${encodeURIComponent(n.state)}"><b>${n.neighbourhood}</b><span>${n.city}, ${n.state} • ${n.lga} LGA • ${n.count} listing${n.count === 1 ? "" : "s"}</span></a>`).join("");
    }
  } else if (isState) {
    if (nearbyNote) nearbyNote.textContent = `Other states with listings in the sample data.`;
    if (nearbyGrid) {
      if (!nearby.states.length) nearbyGrid.innerHTML = `<p style="font-size:13px;color:#77818A">No nearby states with listings.</p>`;
      else nearbyGrid.innerHTML = nearby.states.map((s) => `<a class="neigh-card" href="location-details.html?state=${encodeURIComponent(s.name)}"><b>${s.name}</b><span>${s.count} listing${s.count === 1 ? "" : "s"} in sample data</span></a>`).join("");
    }
  } else {
    if (nearbyNote) nearbyNote.textContent = `Nearby neighbourhoods with listings in the sample data.`;
    if (nearbyGrid) {
      if (!nearby.neighbourhoods.length) nearbyGrid.innerHTML = `<p style="font-size:13px;color:#77818A">No nearby locations with listings in the sample data.</p>`;
      else nearbyGrid.innerHTML = nearby.neighbourhoods.map((n) => `<a class="neigh-card" href="location-details.html?neighbourhood=${encodeURIComponent(n.neighbourhood)}&state=${encodeURIComponent(n.state)}"><b>${n.neighbourhood}</b><span>${n.city}, ${n.state} • ${n.lga} LGA • ${n.count} listing${n.count === 1 ? "" : "s"}</span></a>`).join("");
    }
  }
}
