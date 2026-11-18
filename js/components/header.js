// components/header.js — MOBILE FIX 360-768 + Prompt 2 premium header.
// FIXES:
// 1) Sticky: header has NO backdrop-filter / transform / filter (those break sticky and create a containing block).
//    See css/layout.css .site-header.
// 2) Overflow: header-inner uses min-width:0, logo shrinks, desktop buttons hide on mobile (they live in drawer).
// 3) + 4) Drawer is NOT inside <header>. It is appended to <body> (portal), so position:fixed is viewport-relative.
//    Old bug: fixed drawer inside a header with backdrop-filter was positioned relative to the header,
//    so it appeared beside the page / behind the page / clipped by hero.
// 5) Drawer HAS real links: Home, Rent, Explore Locations, Compare, Saved, About, Contact, Sign In / Register,
//    My Account, Book an Inspection, currency. All are <a href="...">, not buttons, not empty.
// Standard <a> links, no router.
import {
  getSaved,
  getCompare,
  getCurrency,
  setCurrency,
  getUser,
  showToast,
} from "../utils/index.js";
import { CONTACT_WHATSAPP_PHONE } from "../config/contact.js";

export function renderHeader(active = "") {
  const savedCount = getSaved().length;
  const cmpCount = getCompare().length;
  const user = getUser();
  const firstName = user?.firstName
    ? String(user.firstName).replace(
        /[&<>"']/g,
        (character) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[character],
      )
    : "Guest";
  const contactPhone = String(CONTACT_WHATSAPP_PHONE || "").trim();
  const contactTel = contactPhone
    ? `tel:${contactPhone.replace(/[^\d+]/g, "")}`
    : "";
  const el = document.getElementById("site-header");
  if (!el) return;

  const isActive = (k) => (active === k ? "active" : "");
  const ariaCur = (k) => (active === k ? ' aria-current="page"' : "");

  // --- Only topbar + header bar live inside <header>. NO drawer here. ---
  el.innerHTML = `
  <div class="topbar"><div class="container topbar-inner"><span>Marketplace demonstration &nbsp;•&nbsp; Synthetic sample listings &nbsp;•&nbsp; No live bookings</span><span><a href="about.html">About this demo</a> &nbsp; <a href="contact.html">Contact</a>${contactPhone ? ` &nbsp; <a href="${contactTel}">${contactPhone}</a>` : ""}</span></div></div>
  <div class="container header-inner">
    <a class="logo" href="index.html" aria-label="NaijaHomes home"><span class="logo-mark" aria-hidden="true">⌂</span><span>NaijaHomes<small>Marketplace Demo • Nigeria</small></span></a>
    <nav class="nav" aria-label="Main">
      <a href="index.html" class="${isActive("home")}"${ariaCur("home")}>Home</a>
      <a href="rent.html" class="${isActive("rent")}"${ariaCur("rent")}>Listings</a>
      <a href="explore.html" class="${isActive("explore")}"${ariaCur("explore")}>Explore Locations</a>
      <a href="compare.html" class="${isActive("compare")}"${ariaCur("compare")}>Compare</a>
      <a href="about.html" class="${isActive("about")}"${ariaCur("about")}>About</a>
      <a href="contact.html" class="${isActive("contact")}"${ariaCur("contact")}>Contact</a>
    </nav>
    <div class="header-actions">
      <select class="currency-select" id="currencySelect" aria-label="Currency"><option value="NGN">NGN ₦</option><option value="USD">USD $</option><option value="GBP">GBP £</option><option value="EUR">EUR €</option></select>
      <a class="icon-btn hide-m" href="saved.html" aria-label="Saved properties, ${savedCount} saved">♡<span class="count" id="savedCount">${savedCount}</span></a>
      <a class="icon-btn hide-m" href="compare.html" aria-label="Compare, ${cmpCount} in compare">⇄<span class="count" id="compareCount">${cmpCount}</span></a>
      ${user ? `<a class="btn btn-primary btn-sm" href="account.html">Hi, ${firstName}</a>` : `<a class="btn btn-ghost btn-sm hide-m" href="login.html">Sign In</a><a class="btn btn-primary btn-sm" href="register.html">Register</a>`}
      <button class="hamburger" id="hamburgerBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileDrawer">☰</button>
    </div>
  </div>`;

  // --- Drawer + overlay: appended to <body>, NOT inside <header> ---
  // Remove any stale drawer from a previous render (e.g. re-render after currency change)
  document.getElementById("mobileDrawer")?.remove();
  document.getElementById("drawerOverlay")?.remove();

  const overlay = document.createElement("div");
  overlay.id = "drawerOverlay";
  overlay.className = "drawer-overlay";
  overlay.setAttribute("aria-hidden", "true");

  const drawer = document.createElement("aside");
  drawer.id = "mobileDrawer";
  drawer.className = "mobile-drawer";
  drawer.setAttribute("aria-label", "Mobile navigation");
  drawer.setAttribute("aria-hidden", "true");
  drawer.innerHTML = `
    <div class="drawer-head">
      <a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true">⌂</span><span>NaijaHomes<small>Marketplace Demo</small></span></a>
      <button class="drawer-close" id="drawerClose" type="button" aria-label="Close menu">×</button>
    </div>
    <nav class="drawer-nav" aria-label="Mobile menu">
      <a href="index.html">Home</a>
      <a href="rent.html">Listings</a>
      <a href="explore.html">Explore Locations</a>
      <a href="compare.html">Compare (${cmpCount})</a>
      <a href="saved.html">Saved properties (${savedCount})</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </nav>
    <div class="drawer-section">
      <p class="drawer-label">Your list</p>
      <a href="saved.html">Saved properties (${savedCount})</a>
      <a href="account.html">My Account</a>
      <a href="book-inspection.html">Book an Inspection</a>
    </div>
    <div class="drawer-section">
      <p class="drawer-label">Account</p>
      ${user ? `<a href="account.html">Hi, ${firstName} — My Account</a><a href="login.html">Sign In (different account)</a>` : `<a href="login.html">Sign In</a><a href="register.html">Register — Create Account</a>`}
    </div>
    <div class="drawer-section">
      <p class="drawer-label">Currency</p>
      <select class="select" id="currencySelectMobile" aria-label="Currency in menu"><option value="NGN">NGN ₦ — Naira</option><option value="USD">USD $ — Dollar</option><option value="GBP">GBP £ — Pound</option><option value="EUR">EUR € — Euro</option></select>
    </div>
    <div class="drawer-foot">${contactPhone ? `<a href="${contactTel}">${contactPhone}</a> • ` : ""}<a href="contact.html">Contact us</a></div>`;

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  // --- Currency sync (header + drawer) ---
  const sel = document.getElementById("currencySelect");
  const selM = document.getElementById("currencySelectMobile");
  if (sel) {
    sel.value = getCurrency();
    sel.addEventListener("change", () => {
      setCurrency(sel.value);
      showToast("Currency changed to " + sel.value);
      location.reload();
    });
  }
  if (selM) {
    selM.value = getCurrency();
    selM.addEventListener("change", () => {
      setCurrency(selM.value);
      showToast("Currency changed to " + selM.value);
      location.reload();
    });
  }

  // --- Drawer open / close ---
  const ham = document.getElementById("hamburgerBtn");
  const closeBtn = document.getElementById("drawerClose");
  function openDrawer() {
    drawer.classList.add("open");
    overlay.classList.add("open");
    document.body.classList.add("drawer-open");
    drawer.setAttribute("aria-hidden", "false");
    overlay.setAttribute("aria-hidden", "false");
    ham?.setAttribute("aria-expanded", "true");
    closeBtn?.focus();
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    document.body.classList.remove("drawer-open");
    drawer.setAttribute("aria-hidden", "true");
    overlay.setAttribute("aria-hidden", "true");
    ham?.setAttribute("aria-expanded", "false");
  }
  ham?.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", () => {
    closeDrawer();
    ham?.focus();
  });
  overlay?.addEventListener("click", () => {
    closeDrawer();
    ham?.focus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeDrawer();
      ham?.focus();
    }
  });
  // Close on link click, but let the link navigate normally (no preventDefault)
  drawer
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeDrawer));
}
