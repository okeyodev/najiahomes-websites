// js/utils/index.js - barrel. Pages import from ../utils/index.js or from specific files.
// PROMPT 8: Added compare.js, share.js, saved-searches.js.
export * from "./currency.js";
export * from "./storage.js";
export * from "./calculators.js";
export * from "./helpers.js";
export * from "./toast.js";
export * from "./search.js";
export * from "./finance.js";
export * from "./gallery.js";
export * from "./locations.js";
export * from "./compare.js";
export * from "./share.js";
export * from "./saved-searches.js";
export const PropertyService = {
  async list() { const m = await import("../data/index.js"); return m.PROPERTIES; },
  async getById(id) { const m = await import("../data/index.js"); return m.PROPERTIES.find((p) => p.id === id); }
};
