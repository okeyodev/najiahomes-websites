import assert from "node:assert/strict";
import test from "node:test";
import { NIGERIAN_STATES, stateNameForProperties } from "../js/data/locations.js";
import { PROPERTIES } from "../js/data/properties.js";
import { searchProperties } from "../js/utils/search.js";

test("every Nigerian state and the FCT has at least three diverse sample listings", () => {
  for (const state of NIGERIAN_STATES) {
    const propertyState = stateNameForProperties(state);
    const listings = PROPERTIES.filter((property) => property.state === propertyState);

    assert.ok(
      listings.length >= 3,
      `${state.displayName} has only ${listings.length} sample listings`,
    );
    assert.ok(new Set(listings.map((property) => property.type)).size >= 2);
    assert.ok(new Set(listings.map((property) => property.price)).size >= 3);
    assert.ok(new Set(listings.map((property) => property.neighbourhood)).size >= 3);
  }
});

test("sample property identifiers are unique and records are explicitly non-live", () => {
  assert.equal(new Set(PROPERTIES.map((property) => property.id)).size, PROPERTIES.length);
  assert.equal(new Set(PROPERTIES.map((property) => property.slug)).size, PROPERTIES.length);

  for (const property of PROPERTIES) {
    assert.equal(property.isSampleData, true, `${property.id} must be marked sample data`);
    assert.equal(property.verificationStatus, "unverified");
    assert.equal(property.availabilityStatus, "sample");
    assert.equal(property.agent?.verified, false);
  }
});

test("each state's records are discoverable through the property search engine", () => {
  for (const state of NIGERIAN_STATES) {
    const propertyState = stateNameForProperties(state);
    assert.ok(
      searchProperties(PROPERTIES, { state: propertyState }).length >= 3,
      `${state.displayName} is missing from state search`,
    );
  }
});
