// pages/register.js — creates a local profile only; passwords are never saved.
import { initPage } from "../components/index.js";
import { setUser, showToast } from "../utils/index.js";

initPage("rent");

const form = document.getElementById("regForm");
const error = document.getElementById("regError");
const fields = ["firstName", "lastName", "email", "phone", "password", "confirmPassword", "terms"]
  .map((name) => form.elements.namedItem(name));

form.querySelectorAll("[data-toggle-password]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.togglePassword);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "Hide" : "Show";
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
    button.setAttribute("aria-pressed", String(show));
  });
});

form.addEventListener("input", (event) => {
  event.target.removeAttribute("aria-invalid");
  error.hidden = true;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const firstName = String(data.get("firstName") || "").trim();
  const lastName = String(data.get("lastName") || "").trim();
  const email = String(data.get("email") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const password = String(data.get("password") || "");
  const confirmPassword = String(data.get("confirmPassword") || "");
  const phoneDigits = phone.replace(/\D/g, "");
  const errors = [];
  const invalidate = (name, message) => {
    form.elements.namedItem(name).setAttribute("aria-invalid", "true");
    errors.push(message);
  };

  fields.forEach((field) => field.removeAttribute("aria-invalid"));
  if (firstName.length < 2) invalidate("firstName", "Enter a first name with at least 2 characters.");
  if (lastName.length < 2) invalidate("lastName", "Enter a last name with at least 2 characters.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalidate("email", "Enter a valid email address.");
  if (!/^[+\d\s().-]+$/.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    invalidate("phone", "Enter a valid phone number with 10 to 15 digits.");
  }
  if (password.length < 8) invalidate("password", "Password must be at least 8 characters.");
  if (confirmPassword !== password) invalidate("confirmPassword", "Passwords do not match.");
  if (!form.elements.namedItem("terms").checked) invalidate("terms", "Accept the Terms and Privacy Policy to continue.");
  if (errors.length) {
    error.textContent = errors.join(" ");
    error.hidden = false;
    error.focus();
    return;
  }

  const user = {
    firstName,
    lastName,
    email,
    phone,
    city: String(data.get("city") || ""),
    rememberMe: true,
    createdAt: new Date().toISOString(),
  };
  if (!setUser(user, true)) {
    error.textContent = "Your browser could not save the demo profile. Check storage settings and try again.";
    error.hidden = false;
    error.focus();
    return;
  }

  form.hidden = true;
  document.getElementById("regSuccess").hidden = false;
  showToast("Demo profile created");
});
