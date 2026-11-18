import { showToast } from "../utils/toast.js";
import { storageGet, storageSet } from "../utils/storage.js";

export function mountContactForm(container, {
  propertyReference = "",
  lockPropertyReference = false,
  showCategory = false,
} = {}) {
  container.innerHTML = `
    <form class="contact-enquiry-form" novalidate>
      <h3 class="contact-form-title">Send an enquiry</h3>
      <div class="notice error" data-error role="alert" tabindex="-1" hidden></div>
      ${showCategory ? `<div class="field"><label for="enquiryCategory">Enquiry category <span aria-hidden="true">*</span></label><select id="enquiryCategory" name="category" required><option value="">Choose a category</option><option value="General question">General question</option><option value="Listing enquiry">Listing enquiry</option><option value="Inspection booking">Inspection booking</option><option value="Account support">Account support</option><option value="Partnership">Partnership</option><option value="Other">Other</option></select></div>` : ""}
      <div class="grid-2">
        <div class="field"><label for="enquiryName">Name <span aria-hidden="true">*</span></label><input id="enquiryName" name="name" autocomplete="name" required placeholder="Full name"></div>
        <div class="field"><label for="enquiryEmail">Email <span aria-hidden="true">*</span></label><input id="enquiryEmail" name="email" type="email" autocomplete="email" required placeholder="you@example.com"></div>
      </div>
      <div class="grid-2">
        <div class="field"><label for="enquiryPhone">Phone <span class="optional-label">(optional)</span></label><input id="enquiryPhone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+234 800 000 0000"></div>
        <div class="field"><label for="enquiryReference">Property reference <span class="optional-label">(optional)</span></label><input id="enquiryReference" name="propertyReference" ${lockPropertyReference ? "readonly" : ""} placeholder="e.g. PROP001"></div>
      </div>
      <div class="field"><label for="enquiryMessage">Message <span aria-hidden="true">*</span></label><textarea id="enquiryMessage" name="message" rows="5" required placeholder="How can we help?"></textarea></div>
      <div class="notice success" data-success role="status" hidden></div>
      <button class="btn btn-primary btn-block" type="submit">Save demo enquiry</button>
      <p class="contact-demo-note">Demonstration form — enquiries are saved locally on this device and are not sent to staff.</p>
    </form>`;

  const form = container.querySelector("form");
  const referenceField = form.elements.namedItem("propertyReference");
  referenceField.value = propertyReference;
  const error = form.querySelector("[data-error]");
  const success = form.querySelector("[data-success]");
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
    const message = String(data.get("message") || "").trim();
    const category = String(data.get("category") || "").trim();
    const errors = [];
    const invalidate = (fieldName, text) => {
      form.elements.namedItem(fieldName)?.setAttribute("aria-invalid", "true");
      errors.push(text);
    };

    requiredFields.forEach((field) => field.removeAttribute("aria-invalid"));
    if (name.length < 3) invalidate("name", "Enter your name (at least 3 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalidate("email", "Enter a valid email address.");
    if (phone && (!/^[+\d\s().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 10 || phone.replace(/\D/g, "").length > 15)) {
      invalidate("phone", "Enter a valid phone number or leave the phone field blank.");
    }
    if (showCategory && !category) invalidate("category", "Choose an enquiry category.");
    if (message.length < 10) invalidate("message", "Message must be at least 10 characters.");
    if (errors.length) {
      error.textContent = errors.join(" ");
      error.hidden = false;
      success.hidden = true;
      error.focus();
      return;
    }

    const messages = storageGet("nh_messages", []);
    const allMessages = Array.isArray(messages) ? messages : [];
    allMessages.unshift({
      name,
      email,
      phone,
      propertyReference: String(data.get("propertyReference") || "").trim(),
      ...(showCategory ? { category, topic: category } : {}),
      message,
      at: new Date().toISOString(),
    });
    if (!storageSet("nh_messages", allMessages)) {
      error.textContent = "Your browser could not save this demo enquiry. Check local storage settings and try again.";
      error.hidden = false;
      success.hidden = true;
      error.focus();
      return;
    }

    error.hidden = true;
    success.textContent = "Your demo enquiry has been saved on this device. It has not been sent to staff.";
    success.hidden = false;
    showToast("Demo enquiry saved");
    form.reset();
    if (lockPropertyReference) referenceField.value = propertyReference;
  });
}
