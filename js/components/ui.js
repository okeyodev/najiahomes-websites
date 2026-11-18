// components/ui.js — Prompt 2 shared UI: empty, loading, breadcrumb, section heading, modal, confirm, toast helpers.
import { showToast } from "../utils/index.js";
export { showToast };
export function emptyState(
  title,
  text,
  ctaText,
  ctaHref,
  icon = "\uD83C\uDFE0",
) {
  return `<div class="empty"><div class="empty-icon" aria-hidden="true">${icon}</div><h3>${title}</h3><p style="color:#77818A">${text}</p>${ctaText ? `<a class="btn btn-primary" href="${ctaHref}">${ctaText}</a>` : ""}</div>`;
}
export function loadingState(text = "Loading\u2026") {
  return `<div class="loading"><div class="spinner" aria-hidden="true"></div><div>${text}</div></div>`;
}
export function skeletonCards(n = 3) {
  return `<div class="cards">${Array.from({ length: n })
    .map(
      () =>
        `<div class="skeleton-card"><div class="skeleton-img"></div><div class="skeleton-body"><div class="skeleton" style="width:60%"></div><div class="skeleton" style="width:90%"></div><div class="skeleton" style="width:75%"></div></div></div>`,
    )
    .join("")}</div>`;
}
export function breadcrumb(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb">${items.map((it) => (it.href ? `<a href="${it.href}">${it.label}</a><span aria-hidden="true">\u203A</span>` : `<span aria-current="page">${it.label}</span>`)).join("")}</nav>`;
}
export function sectionHeading(eyebrow, title, text, actionsHtml = "") {
  return `<div class="section-heading"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}${actionsHtml ? `<div class="section-actions" style="margin-top:12px">${actionsHtml}</div>` : ""}</div>`;
}
export function sectionHead(eyebrow, title, actionsHtml = "") {
  return `<div class="section-head"><div><span class="eyebrow">${eyebrow}</span><h2 class="section-title">${title}</h2></div>${actionsHtml ? `<div class="section-actions">${actionsHtml}</div>` : ""}</div>`;
}
// Modal + Confirm
export function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("open");
  el.querySelector("button, [href], input, select, textarea")?.focus();
  document.body.style.overflow = "hidden";
}
export function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("open");
  document.body.style.overflow = "";
}
export function initModals() {
  document
    .querySelectorAll("[data-modal-close]")
    .forEach((b) =>
      b.addEventListener("click", () => closeModal(b.dataset.modalClose)),
    );
  document.querySelectorAll(".modal-backdrop").forEach((bd) =>
    bd.addEventListener("click", (e) => {
      if (e.target === bd) {
        bd.classList.remove("open");
        document.body.style.overflow = "";
      }
    }),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document
        .querySelectorAll(".modal-backdrop.open")
        .forEach((bd) => bd.classList.remove("open"));
      document.body.style.overflow = "";
    }
  });
}
// Confirmation dialog — returns Promise<boolean>. Reuses one modal element.
export function confirmDialog({
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  danger = false,
} = {}) {
  return new Promise((resolve) => {
    let wrap = document.getElementById("confirmDialog");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "confirmDialog";
      wrap.className = "modal-backdrop";
      wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="confirmTitle"><div class="modal-head"><h3 id="confirmTitle"></h3><button class="modal-close" data-confirm="cancel" aria-label="Close">\u00D7</button></div><p id="confirmMsg" style="color:#3A434B"></p><div class="modal-actions"><button class="btn btn-ghost" data-confirm="cancel"></button><button class="btn" data-confirm="ok"></button></div></div>`;
      document.body.appendChild(wrap);
    }
    wrap.querySelector("#confirmTitle").textContent = title;
    wrap.querySelector("#confirmMsg").textContent = message;
    const cancelBtn = wrap.querySelector('[data-confirm="cancel"]');
    const okBtn = wrap.querySelector('[data-confirm="ok"]');
    cancelBtn.textContent = cancelText;
    okBtn.textContent = confirmText;
    okBtn.className = "btn " + (danger ? "btn-danger" : "btn-primary");
    const done = (v) => {
      wrap.classList.remove("open");
      document.body.style.overflow = "";
      resolve(v);
    };
    const onClick = (e) => {
      const b = e.target.closest("[data-confirm]");
      if (!b) return;
      wrap.removeEventListener("click", onClick);
      done(b.dataset.confirm === "ok");
    };
    wrap.addEventListener("click", onClick);
    wrap.classList.add("open");
    document.body.style.overflow = "hidden";
  });
}
