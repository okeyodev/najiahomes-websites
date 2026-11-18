// pages/design-system.js — Prompt 2 test page. Demonstrates all shared components.
import { PROPERTIES, LOCATIONS } from "../data/index.js";
import {
  initPage,
  propertyCard,
  featuredPropertyCard,
  locationCard,
  pagination,
  confirmDialog,
  openModal,
  closeModal,
  showToast,
} from "../components/index.js";
initPage("home");
document.getElementById("dsCards").innerHTML = PROPERTIES.slice(0, 3)
  .map((p) => propertyCard(p))
  .join("");
document.getElementById("dsFeatured").innerHTML = PROPERTIES.filter(
  (p) => p.featured,
)
  .slice(0, 2)
  .map((p) => featuredPropertyCard(p))
  .join("");
document.getElementById("dsLocations").innerHTML = LOCATIONS.slice(0, 4)
  .map((l) => locationCard(l))
  .join("");
document.getElementById("dsPagination").innerHTML = pagination({
  page: 2,
  totalPages: 5,
  baseUrl: "rent.html",
  params: { state: "Lagos" },
});
document
  .getElementById("dsOpenModal")
  .addEventListener("click", () => openModal("dsModal"));
document.getElementById("dsModalSave").addEventListener("click", () => {
  closeModal("dsModal");
  showToast("Saved from modal");
});
document.getElementById("dsConfirm").addEventListener("click", async () => {
  const ok = await confirmDialog({
    title: "Remove from saved?",
    message:
      "This will remove the property from your saved list. You can save it again later.",
    confirmText: "Remove",
    cancelText: "Keep it",
  });
  showToast(ok ? "Confirmed — removed" : "Cancelled — kept");
});
document
  .getElementById("dsConfirmDanger")
  .addEventListener("click", async () => {
    const ok = await confirmDialog({
      title: "Clear all demo data?",
      message:
        "This will clear saved, compare, inspections and searches on this device.",
      confirmText: "Clear all",
      cancelText: "Cancel",
      danger: true,
    });
    showToast(
      ok
        ? "Confirmed — would clear (demo, not actually cleared here)"
        : "Cancelled",
    );
  });
document
  .getElementById("dsToast")
  .addEventListener("click", () => showToast("This is a toast notification"));
document.getElementById("dsToastSuccess").addEventListener("click", () => {
  const t = document.querySelector(".toast");
  t.classList.add("success");
  showToast("Success — action completed");
  setTimeout(() => t.classList.remove("success"), 3400);
});
// Chips demo: toggle active
document.querySelectorAll(".chips .chip, .pill-tabs .pill").forEach((c) =>
  c.addEventListener("click", () => {
    const sibs = c.parentElement.querySelectorAll(".chip, .pill");
    sibs.forEach((s) => s.classList.remove("active"));
    c.classList.add("active");
  }),
);
