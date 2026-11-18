// pages/home.js — index.html
import {
  PROPERTIES,
  LOCATIONS,
  NIGERIAN_STATES,
  stateNameForProperties,
} from "../data/index.js";
import { initPage, propertyCard } from "../components/index.js";
import { formatPrice, calcRental, affordability } from "../utils/index.js";
initPage("home");
document.getElementById("homeSampleCount").textContent = PROPERTIES.length;
document.getElementById("homeStateCount").textContent = new Set(PROPERTIES.map((property) => property.state)).size;
document.getElementById("homeRentalCount").textContent = PROPERTIES.filter((property) => property.category === "rent").length;
document.getElementById("homeSaleCount").textContent = PROPERTIES.filter((property) => property.category === "sale").length;
const stateSelect = document.getElementById("hero-state");
if (stateSelect) {
  stateSelect.innerHTML += NIGERIAN_STATES.map((state) =>
    `<option value="${stateNameForProperties(state)}">${state.displayName}</option>`,
  ).join("");
}
const browseAllLink = document.getElementById("browseAllLink");
if (browseAllLink) {
  browseAllLink.textContent = `Browse all ${PROPERTIES.length} sample listings →`;
}
const grid = document.getElementById("featuredGrid");
function renderFeatured(filter = "all") {
  const list = PROPERTIES.filter((p) =>
    filter === "all" ? p.featured : p.state === filter,
  );
  grid.innerHTML = list.slice(0, 6).map(propertyCard).join("");
}
renderFeatured();
document.getElementById("homeTabs")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  document
    .querySelectorAll("#homeTabs .pill")
    .forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  renderFeatured(b.dataset.filter);
});
const locEl = document.getElementById("homeLocations");
if (locEl)
  locEl.innerHTML = LOCATIONS.slice(0, 4)
    .map(
      (l) =>
        `<a class="loc-card" href="location-details.html?id=${l.id}"><img src="${l.image}" alt="${l.name}" loading="lazy"><div><h3>${l.name}</h3><p>${l.count} sample listings • Sample listed rent mean ${formatPrice(l.avg)} / yr</p></div></a>`,
    )
    .join("");
function doCalc() {
  const rent = +document.getElementById("calcRent").value || 0;
  const svc = +document.getElementById("calcService").value || 0;
  const caution = +document.getElementById("calcCaution").value || 0;
  const agencyPct = +document.getElementById("calcAgency").value || 10;
  const r = calcRental(rent, svc, agencyPct, 5, caution);
  document.getElementById("calcResult").innerHTML =
    `<div class="calc-row"><span>Annual rent</span><b>${formatPrice(r.rent)}</b></div><div class="calc-row"><span>Agency (${agencyPct}%)</span><b>${formatPrice(r.agency)}</b></div><div class="calc-row"><span>Legal (5%)</span><b>${formatPrice(r.legal)}</b></div><div class="calc-row"><span>Service</span><b>${formatPrice(r.service)}</b></div><div class="calc-row"><span>Caution (refundable)</span><b>${formatPrice(r.caution)}</b></div><div class="calc-row total"><span>Total move-in</span><b>${formatPrice(r.total)}</b></div><div class="calc-row"><span>≈ Monthly equivalent</span><b>${formatPrice(r.monthly)} / mo</b></div>`;
}
document.getElementById("calcBtn")?.addEventListener("click", doCalc);
doCalc();
function doAfford() {
  const inc = +document.getElementById("affordIncome").value || 0;
  if (!inc) return;
  const a = affordability(inc);
  const fits = PROPERTIES.filter((p) => p.price <= a.maxRentYear).length;
  document.getElementById("affordResult").innerHTML =
    `<div class="notice success">Comfortable max: <b>${formatPrice(a.maxRentMonth)} / month</b> — about <b>${formatPrice(a.maxRentYear)} / year</b>. ${fits} listings fit this budget.</div><a class="btn btn-ghost btn-block" style="margin-top:10px" href="rent.html?maxPrice=${a.maxRentYear}">See listings in my budget →</a>`;
}
document.getElementById("affordBtn")?.addEventListener("click", doAfford);
