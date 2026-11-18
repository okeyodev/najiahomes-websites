// components/index.js — barrel + initPage used by every page. Prompt 2: includes pagination + modal.
// Note: modal.js re-exports ui.js, so it is NOT re-exported here with export * (would make openModal/closeModal ambiguous). Import it directly if needed: import { openModal } from "../components/modal.js";
export * from "./header.js";
export * from "./footer.js";
export * from "./property-card.js";
export * from "./ui.js";
export * from "./pagination.js";
export * from "./contact-form.js";
import { renderHeader } from "./header.js";
import { renderFooter } from "./footer.js";
import { bindCardActions } from "./property-card.js";
import { initModals } from "./ui.js";
export function initPage(active) {
  renderHeader(active);
  renderFooter();
  bindCardActions();
  initModals();
}
