// pages/book-inspection.js — Local-only demonstration booking flow.
import { PROPERTIES } from "../data/index.js";
import { initPage } from "../components/index.js";
import {
  getParams,
  formatPrice,
  getInspections,
  addInspection,
  showToast,
} from "../utils/index.js";

initPage("rent");

const $ = (id) => document.getElementById(id);
const params = getParams();
const propertyId = (params.get("id") || "").trim();
const property = propertyId
  ? PROPERTIES.find((item) => item.id.toLowerCase() === propertyId.toLowerCase())
  : null;
const bookingContent = $("bookingContent");
const notFound = $("bookingNotFound");

if (!property) {
  document.title = "Property not found — NaijaHomes";
  bookingContent.hidden = true;
  notFound.hidden = false;
  $("bookingNotFoundText").textContent = propertyId
    ? `We could not find a property with reference "${propertyId}". Please choose a listing first.`
    : "A property reference is required. Choose a listing before requesting an inspection.";
} else {
  document.title = `Request an inspection — ${property.title}`;
  const detailsLink = `property-details.html?id=${encodeURIComponent(property.id)}`;
  $("bookingBackLink").href = detailsLink;
  $("confirmationBackLink").href = detailsLink;

  const summary = $("bookProp");
  const image = document.createElement("img");
  image.src = property.images?.[0] || "";
  image.alt = property.title;
  image.loading = "lazy";
  const text = document.createElement("div");
  const title = document.createElement("h2");
  title.textContent = property.title;
  const location = document.createElement("p");
  location.textContent = `${property.neighbourhood}, ${property.city}, ${property.state}`;
  const price = document.createElement("p");
  price.textContent = `${formatPrice(property.price)} ${property.category === "sale" ? "— for sale" : `— ${property.frequency || "for rent"}`}`;
  const reference = document.createElement("p");
  reference.textContent = `Property reference: ${property.id}`;
  text.append(title, location, price, reference);
  if (property.agent?.name || property.agent?.agency) {
    const agent = document.createElement("p");
    agent.textContent = `Agent: ${[property.agent.name, property.agent.agency].filter(Boolean).join(" · ")}`;
    text.append(agent);
  }
  const link = document.createElement("a");
  link.href = detailsLink;
  link.textContent = "View property details";
  text.append(link);
  summary.append(image, text);

  const methodSelect = $("bookingMethod");
  if (property.virtualInspectionSupported === true) {
    const virtualOption = document.createElement("option");
    virtualOption.value = "virtual";
    virtualOption.textContent = "Virtual inspection — live video call";
    methodSelect.append(virtualOption);
    $("methodNote").textContent = "Virtual booking is available for this listing.";
  }

  const dateInput = $("bookingDate");
  const today = new Date();
  const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  dateInput.min = localToday;

  function renderMine() {
    const list = getInspections().filter((item) => item.propertyId === property.id);
    const target = $("myInspections");
    target.replaceChildren();
    if (!list.length) {
      const empty = document.createElement("p");
      empty.textContent = "No requests for this property have been saved on this device.";
      target.append(empty);
      return;
    }
    list.slice(0, 5).forEach((item) => {
      const row = document.createElement("p");
      row.className = "saved-booking";
      row.textContent = `${item.date} at ${item.time} · ${item.method === "virtual" ? "Virtual" : "Physical"} · ${item.id}`;
      target.append(row);
    });
  }
  renderMine();

  const form = $("bookForm");
  const errorBox = $("formError");
  const requiredFields = [...form.querySelectorAll("[required]")];
  requiredFields.forEach((field) => {
    field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
    field.addEventListener("change", () => field.removeAttribute("aria-invalid"));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const date = String(data.get("date") || "");
    const time = String(data.get("time") || "");
    const method = String(data.get("method") || "");
    const errors = [];
    const invalidate = (fieldName, message) => {
      const field = form.elements.namedItem(fieldName);
      field?.setAttribute("aria-invalid", "true");
      errors.push(message);
    };

    requiredFields.forEach((field) => field.removeAttribute("aria-invalid"));
    if (name.length < 3) invalidate("name", "Enter your full name (at least 3 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalidate("email", "Enter a valid email address.");
    const phoneDigits = phone.replace(/\D/g, "");
    if (!/^[+\d\s().-]+$/.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
      invalidate("phone", "Enter a valid phone number with 10 to 15 digits.");
    }
    if (!date) invalidate("date", "Choose a preferred inspection date.");
    else if (date < localToday) invalidate("date", "Choose today or a future date.");
    if (!time) invalidate("time", "Choose a preferred inspection time.");
    if (!["physical", ...(property.virtualInspectionSupported === true ? ["virtual"] : [])].includes(method)) {
      invalidate("method", "Choose an inspection method available for this property.");
    }
    if (errors.length) {
      errorBox.textContent = errors.join(" ");
      errorBox.hidden = false;
      errorBox.focus();
      return;
    }

    errorBox.hidden = true;
    const savedBooking = addInspection({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyReference: property.id,
      name,
      phone,
      email,
      date,
      time,
      method,
      message: String(data.get("message") || "").trim(),
    });
    if (!savedBooking) {
      errorBox.textContent = "Your browser could not save this demo request. Check local storage settings and try again.";
      errorBox.hidden = false;
      errorBox.focus();
      return;
    }

    $("confirmationText").textContent =
      `Thanks, ${name}. Your request for ${property.title} on ${date} at ${time} (${method === "virtual" ? "virtual" : "physical"} inspection) has been saved in this browser.`;
    $("confirmationReference").textContent = savedBooking.id;
    form.hidden = true;
    $("bookConfirmation").hidden = false;
    $("bookConfirmation").focus();
    showToast(`Demo request saved — ${savedBooking.id}`);
    renderMine();
  });
}
