// pages/account.js — local renter profile and marketplace activity dashboard.
import { PROPERTIES } from "../data/index.js";
import { initPage } from "../components/index.js";
import {
  getUser,
  setUser,
  getSaved,
  getCompare,
  getInspections,
  getSavedSearches,
  savedSearchToRentUrl,
  describeSavedSearch,
  getCurrency,
  setCurrency,
  showToast,
  logout,
  clearDemoData,
} from "../utils/index.js";

initPage("rent");
const $ = (id) => document.getElementById(id);
let user = getUser();

function addProfileRow(container, label, value) {
  const row = document.createElement("p");
  row.className = "account-profile-row";
  const name = document.createElement("span");
  name.textContent = label;
  const detail = document.createElement("strong");
  detail.textContent = value || "—";
  row.append(name, detail);
  container.append(row);
}

function showEmpty(container, message, linkText, href) {
  const paragraph = document.createElement("p");
  paragraph.textContent = `${message} `;
  if (linkText && href) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = linkText;
    paragraph.append(link);
  }
  container.append(paragraph);
}

function renderProfile() {
  const profile = $("accProfile");
  profile.replaceChildren();
  const fields = $("preferencesFields");
  const guestNotice = $("accountGuestNotice");
  const logoutButton = $("logoutBtn");
  if (!user) {
    $("welcomeTitle").textContent = "Your renter account";
    $("welcomeSub").textContent = "Sign in to manage your profile and preferences.";
    guestNotice.hidden = false;
    fields.disabled = true;
    logoutButton.hidden = true;
    showEmpty(profile, "No renter profile is signed in.", "Sign in", "login.html");
    return;
  }

  $("welcomeTitle").textContent = `Welcome, ${user.firstName || "Renter"}`;
  $("welcomeSub").textContent = "Your renter profile and activity are stored locally for this demonstration.";
  guestNotice.hidden = true;
  fields.disabled = false;
  logoutButton.hidden = false;
  addProfileRow(profile, "First name", user.firstName);
  addProfileRow(profile, "Last name", user.lastName);
  addProfileRow(profile, "Email", user.email);
  addProfileRow(profile, "Phone", user.phone);
  addProfileRow(profile, "Preferred city", user.city);

  const citySelect = $("accountCity");
  if (user.city && ![...citySelect.options].some((option) => option.value === user.city)) {
    const option = document.createElement("option");
    option.value = user.city;
    option.textContent = user.city;
    citySelect.append(option);
  }
  citySelect.value = user.city || "Lagos";
  $("accountCurrency").value = getCurrency();
}

renderProfile();

const saved = getSaved();
const savedProperties = (Array.isArray(saved) ? saved : [])
  .map((id) => PROPERTIES.find((property) => property.id === id))
  .filter(Boolean);
const compared = getCompare();
const compareList = Array.isArray(compared) ? compared : [];
const inspections = getInspections();
const searches = getSavedSearches();

$("kpiSaved").textContent = savedProperties.length;
$("kpiCompare").textContent = compareList.length;
$("kpiInsp").textContent = inspections.length;
$("kpiSearch").textContent = searches.length;

const savedContainer = $("accSaved");
if (!savedProperties.length) {
  showEmpty(savedContainer, "No saved homes yet.", "Browse rentals", "rent.html");
} else {
  savedProperties.forEach((property) => {
    const row = document.createElement("div");
    row.className = "account-list-row";
    const image = document.createElement("img");
    image.src = property.images?.[0] || "";
    image.alt = "";
    image.loading = "lazy";
    const content = document.createElement("div");
    const title = document.createElement("a");
    title.href = `property-details.html?id=${encodeURIComponent(property.id)}`;
    title.textContent = property.title;
    const location = document.createElement("p");
    location.textContent = `${property.neighbourhood}, ${property.state}`;
    content.append(title, location);
    row.append(image, content);
    savedContainer.append(row);
  });
}

const searchesContainer = $("accSearches");
if (!searches.length) {
  showEmpty(searchesContainer, "No saved searches yet.", "Explore rentals", "rent.html");
} else {
  searches.slice(0, 10).forEach((search) => {
    const row = document.createElement("div");
    row.className = "account-list-row account-search-row";
    const content = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = search.name;
    const summary = document.createElement("p");
    summary.textContent = describeSavedSearch(search).join(" · ");
    const link = document.createElement("a");
    link.href = savedSearchToRentUrl(search);
    link.textContent = "Run this search →";
    content.append(title, summary, link);
    row.append(content);
    searchesContainer.append(row);
  });
}

const inspectionsContainer = $("accInsp");
if (!inspections.length) {
  showEmpty(inspectionsContainer, "No inspection requests yet.", "Browse properties", "rent.html");
} else {
  inspections.slice(0, 10).forEach((inspection) => {
    const row = document.createElement("div");
    row.className = "account-list-row account-inspection-row";
    const title = document.createElement("strong");
    title.textContent = inspection.propertyTitle || "Property inspection";
    const method = inspection.method || inspection.mode || "physical";
    const details = document.createElement("p");
    details.textContent = `${inspection.date || "Date not set"} · ${inspection.time || "Time not set"} · ${method === "virtual" ? "Virtual" : "Physical"} · Ref ${inspection.id || "—"}`;
    const status = document.createElement("p");
    status.className = "account-demo-note";
    status.textContent = "Demo request saved on this device — not sent to an agent.";
    row.append(title, details, status);
    if (inspection.propertyId && PROPERTIES.some((property) => property.id === inspection.propertyId)) {
      const link = document.createElement("a");
      link.href = `property-details.html?id=${encodeURIComponent(inspection.propertyId)}`;
      link.textContent = "View property";
      row.append(link);
    }
    inspectionsContainer.append(row);
  });
}

$("accountPreferencesForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const error = $("preferencesError");
  const success = $("preferencesSuccess");
  error.hidden = true;
  success.hidden = true;
  if (!user) {
    error.textContent = "Sign in to save account preferences.";
    error.hidden = false;
    return;
  }

  const previousCurrency = getCurrency();
  const updatedUser = {
    ...user,
    city: $("accountCity").value,
    currency: $("accountCurrency").value,
  };
  if (!setUser(updatedUser, user.rememberMe !== false)) {
    error.textContent = "Your browser could not save these preferences. Check storage settings and try again.";
    error.hidden = false;
    return;
  }
  if (!setCurrency(updatedUser.currency)) {
    setUser(user, user.rememberMe !== false);
    $("accountCity").value = user.city || "Lagos";
    $("accountCurrency").value = previousCurrency;
    error.textContent = "Your browser could not save the currency preference. Please try again.";
    error.hidden = false;
    return;
  }

  user = updatedUser;
  $("currencySelect").value = updatedUser.currency;
  $("currencySelectMobile").value = updatedUser.currency;
  $("preferencesSuccess").textContent = "Your city and currency preferences have been saved on this device.";
  $("preferencesSuccess").hidden = false;
  $("preferencesSuccess").focus();
  $("welcomeSub").textContent = "Your renter profile and activity are stored locally for this demonstration.";
  showToast("Preferences saved");
  renderProfile();
});

$("logoutBtn").addEventListener("click", () => {
  const error = $("logoutError");
  error.hidden = true;
  if (!logout()) {
    error.textContent = "The browser could not clear the demo sign-in. Please check storage settings and try again.";
    error.hidden = false;
    return;
  }
  showToast("Signed out of the demo account");
  location.href = "index.html";
});

$("clearDataBtn").addEventListener("click", () => {
  if (!confirm("Clear saved properties, comparisons, inspection requests, searches and messages from this device? Your demo profile and currency preference will remain.")) return;
  clearDemoData();
  showToast("Saved demo activity cleared");
  location.reload();
});
