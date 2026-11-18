// pages/login.js — mock sign-in; credentials are validated but never persisted.
import { initPage } from "../components/index.js";
import { setUser, showToast } from "../utils/index.js";

initPage("rent");

const form = document.getElementById("loginForm");
const error = document.getElementById("loginError");
const identifierField = form.elements.namedItem("identifier");
const passwordField = form.elements.namedItem("password");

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

document.getElementById("forgotPassword").addEventListener("click", (event) => {
  event.preventDefault();
  const feedback = document.getElementById("forgotFeedback");
  feedback.textContent = "Password recovery is not available in this demo. No recovery request was sent.";
  feedback.hidden = false;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const identifier = String(data.get("identifier") || "").trim();
  const password = String(data.get("password") || "");
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
  const phoneDigits = identifier.replace(/\D/g, "");
  const phoneValid = /^[+\d\s().-]+$/.test(identifier) && phoneDigits.length >= 10 && phoneDigits.length <= 15;
  const errors = [];

  identifierField.removeAttribute("aria-invalid");
  passwordField.removeAttribute("aria-invalid");
  if (!emailValid && !phoneValid) {
    identifierField.setAttribute("aria-invalid", "true");
    errors.push("Enter a valid email address or phone number.");
  }
  if (password.length < 8) {
    passwordField.setAttribute("aria-invalid", "true");
    errors.push("Password must be at least 8 characters.");
  }
  if (errors.length) {
    error.textContent = errors.join(" ");
    error.hidden = false;
    error.focus();
    return;
  }

  const email = emailValid ? identifier : "";
  const user = {
    firstName: email ? (email.split("@")[0].replace(/[^a-zA-Z]/g, " ").trim().split(/\s+/)[0] || "Renter") : "Renter",
    lastName: "",
    email,
    phone: phoneValid && !emailValid ? identifier : "",
    loginIdentifier: identifier,
    rememberMe: form.elements.namedItem("remember").checked,
    signedInAt: new Date().toISOString(),
  };
  if (!setUser(user, user.rememberMe)) {
    error.textContent = "Your browser could not save the demo profile. Check storage settings and try again.";
    error.hidden = false;
    error.focus();
    return;
  }

  showToast("Demo sign-in successful");
  location.href = "account.html";
});
