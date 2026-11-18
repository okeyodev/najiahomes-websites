// js/utils/search.js — Reusable search, filter and sort engine
// PROMPT 4: Dataset stays in js/data/properties.js. This file has NO data,
// only pure functions. It can be reused by homepage, rent.html, location-details,
// compare, saved, or any future page.
// PROMPT 5: Added condition, water, security, parking filters. Fixed keyword
// search to NOT include agent name/agency (so searching "Lekki" does not return
// an Epe property just because its agent is Lekki-based). Added verified alias,
// beds-desc and name sorts for backward compatibility with the old rent page.
// All filters work TOGETHER (AND logic). Empty / missing criteria are ignored.
// Prices are compared in NGN (source of truth).

/**
 * Criteria shape (all optional):
 * {
 *   q / keyword: string,
 *   state: string,
 *   lga: string,
 *   neighbourhood: string,
 *   city: string,
 *   type: string | string[],
 *   category: "rent" | "sale",
 *   minPrice: number, maxPrice: number, // NGN
 *   beds: number | "4+" | string, // exact, or minimum if bedsMin is set
 *   bedsMin: number,
 *   baths: number | "4+" | string, bathsMin: number,
 *   furnishing: string,
 *   condition: string, // "Newly Built" | "Renovated" | "Well Maintained"
 *   electricity: string, // substring match, case-insensitive
 *   water: string, // substring
 *   security: string, // substring
 *   parking: string, // substring, e.g. "Parking for 3" or "Garage"
 *   amenities: string[], amenitiesMatch: "all" | "any" (default "all"),
 *   frequency: string, // "per year" | "per month" | "sale"
 *   verificationStatus: string, // "verified" | "pending" | "unverified"
 *   verified: boolean | "true" | "1" | "verified" // alias for verified only
 *   availabilityStatus: string,
 *   sortBy: "newest" | "oldest" | "price-asc" | "price-desc" | "featured" | "beds-desc" | "name"
 * }
 */

function norm(s) {
  return String(s || "").trim().toLowerCase();
}

function includes(haystack, needle) {
  return norm(haystack).includes(norm(needle));
}

function matchesKeyword(p, q) {
  const needle = norm(q);
  if (!needle) return true;
  const hay = [
    p.title, p.description, p.state, p.lga, p.city, p.neighbourhood,
    p.address, p.type, p.category, p.furnishing, p.condition,
    ...(p.amenities || []),
    p.electricity, p.water, p.security, p.internet, p.parking,
    // NOTE: agent name/agency intentionally NOT in keyword search,
    // so searching "Lekki" does not return an Epe property just because its agent is Lekki-based.
  ].join(" ").toLowerCase();
  // Support multi-word search: every word must appear somewhere
  return needle.split(/\s+/).every((w) => hay.includes(w));
}

function parseBeds(c) {
  let bedsExact = null;
  let bedsMin = c.bedsMin != null && c.bedsMin !== "" ? Number(c.bedsMin) : null;
  if (c.beds != null && c.beds !== "") {
    const bStr = String(c.beds).trim();
    if (bStr.endsWith("+")) bedsMin = Number(bStr.replace("+", ""));
    else bedsExact = Number(bStr);
  }
  // Alias: bedrooms / bedroom
  if (bedsExact == null && bedsMin == null) {
    const alias = c.bedrooms ?? c.bedroom;
    if (alias != null && alias !== "") {
      const aStr = String(alias).trim();
      if (aStr.endsWith("+")) bedsMin = Number(aStr.replace("+", ""));
      else bedsExact = Number(aStr);
    }
  }
  return { bedsExact, bedsMin };
}

function parseBaths(c) {
  let bathsExact = null;
  let bathsMin = c.bathsMin != null && c.bathsMin !== "" ? Number(c.bathsMin) : null;
  const raw = c.baths ?? c.bathrooms ?? c.bathroom;
  if (raw != null && raw !== "") {
    const bStr = String(raw).trim();
    if (bStr.endsWith("+")) {
      if (bathsMin == null) bathsMin = Number(bStr.replace("+", ""));
    } else {
      if (bathsMin == null) bathsExact = Number(bStr);
    }
  }
  return { bathsExact, bathsMin };
}

export function filterProperties(properties = [], criteria = {}) {
  const c = criteria || {};
  const q = c.q ?? c.keyword ?? c.location ?? "";
  const amenities = Array.isArray(c.amenities) ? c.amenities.filter(Boolean) : [];
  const amenitiesMatch = c.amenitiesMatch === "any" ? "any" : "all";
  const types = c.type
    ? (Array.isArray(c.type) ? c.type : [c.type]).map(norm).filter(Boolean)
    : [];

  const minPrice = c.minPrice !== "" && c.minPrice != null ? Number(c.minPrice) : null;
  const maxPrice = c.maxPrice !== "" && c.maxPrice != null ? Number(c.maxPrice) : null;

  const { bedsExact, bedsMin } = parseBeds(c);
  const { bathsExact, bathsMin } = parseBaths(c);

  // Verified alias: verified=true / "1" / "verified" means verificationStatus=verified
  let verificationStatus = c.verificationStatus ?? c.verification ?? "";
  if (c.verified != null && c.verified !== "" && c.verified !== false && c.verified !== "false" && c.verified !== "0") {
    if (c.verified === true || c.verified === "true" || c.verified === "1" || c.verified === 1 || norm(c.verified) === "verified") {
      verificationStatus = "verified";
    }
  }
  // Neighbourhood alias: neighborhood (US spelling)
  const neighbourhood = c.neighbourhood ?? c.neighborhood ?? "";
  const frequency = c.frequency ?? c.rentalFrequency ?? "";

  return (properties || []).filter((p) => {
    if (!matchesKeyword(p, q)) return false;
    if (c.state && norm(p.state) !== norm(c.state)) return false;
    if (c.lga && norm(p.lga) !== norm(c.lga)) return false;
    if (neighbourhood && !includes(p.neighbourhood, neighbourhood)) return false;
    if (c.city && !includes(p.city, c.city)) return false;
    if (types.length && !types.includes(norm(p.type))) return false;
    if (c.category && norm(p.category) !== norm(c.category)) return false;
    if (minPrice != null && !Number.isNaN(minPrice) && Number(p.price) < minPrice) return false;
    if (maxPrice != null && !Number.isNaN(maxPrice) && Number(p.price) > maxPrice) return false;
    if (bedsExact != null && !Number.isNaN(bedsExact) && Number(p.beds) !== bedsExact) return false;
    if (bedsMin != null && !Number.isNaN(bedsMin) && Number(p.beds) < bedsMin) return false;
    if (bathsExact != null && !Number.isNaN(bathsExact) && Number(p.baths) !== bathsExact) return false;
    if (bathsMin != null && !Number.isNaN(bathsMin) && Number(p.baths) < bathsMin) return false;
    if (c.furnishing && norm(p.furnishing) !== norm(c.furnishing)) return false;
    if (c.condition && norm(p.condition) !== norm(c.condition)) return false;
    if (c.electricity && !includes(p.electricity, c.electricity)) return false;
    if (c.water && !includes(p.water, c.water)) return false;
    if (c.security && !includes(p.security, c.security)) return false;
    if (c.parking && !includes(p.parking, c.parking)) return false;
    if (frequency && norm(p.frequency) !== norm(frequency)) return false;
    if (verificationStatus && norm(p.verificationStatus || p.verification?.status) !== norm(verificationStatus)) return false;
    if (c.availabilityStatus && norm(p.availabilityStatus) !== norm(c.availabilityStatus)) return false;
    if (amenities.length) {
      const pAmen = (p.amenities || []).map(norm);
      if (amenitiesMatch === "all") {
        if (!amenities.every((a) => pAmen.some((pa) => pa.includes(norm(a))))) return false;
      } else {
        if (!amenities.some((a) => pAmen.some((pa) => pa.includes(norm(a))))) return false;
      }
    }
    return true;
  });
}

export function sortProperties(properties = [], sortBy = "newest") {
  const list = [...(properties || [])];
  const byDate = (a, b) => new Date(b.listingDate || 0) - new Date(a.listingDate || 0);
  switch (String(sortBy || "newest")) {
    case "newest":
      return list.sort(byDate);
    case "oldest":
      return list.sort((a, b) => new Date(a.listingDate || 0) - new Date(b.listingDate || 0));
    case "price-asc":
      return list.sort((a, b) => Number(a.price) - Number(b.price));
    case "price-desc":
      return list.sort((a, b) => Number(b.price) - Number(a.price));
    case "featured":
      return list.sort((a, b) => {
        if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
        return byDate(a, b);
      });
    case "beds-desc":
      return list.sort((a, b) => Number(b.beds) - Number(a.beds) || Number(a.price) - Number(b.price));
    case "name":
      return list.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
    default:
      return list.sort(byDate);
  }
}

/**
 * Main entry: filter + sort in one call. This is what pages should use.
 * Example:
 *   searchProperties(PROPERTIES, { state: "Lagos", beds: 3, minPrice: 2000000, sortBy: "price-asc" })
 */
export function searchProperties(properties = [], criteria = {}) {
  const filtered = filterProperties(properties, criteria);
  return sortProperties(filtered, criteria.sortBy || criteria.sort || "newest");
}

// Convenience wrappers - all use the same engine
export function searchByKeyword(properties, keyword) {
  return filterProperties(properties, { q: keyword });
}
export function searchByState(properties, state) {
  return filterProperties(properties, { state });
}
export function searchByLGA(properties, lga) {
  return filterProperties(properties, { lga });
}
export function searchByNeighbourhood(properties, neighbourhood) {
  return filterProperties(properties, { neighbourhood });
}
export function getUniqueStates(properties = []) {
  return [...new Set((properties || []).map((p) => p.state))].sort();
}
export function getUniqueLGAs(properties = [], state) {
  const list = state ? (properties || []).filter((p) => norm(p.state) === norm(state)) : properties || [];
  return [...new Set(list.map((p) => p.lga))].sort();
}
export function getUniqueTypes(properties = []) {
  return [...new Set((properties || []).map((p) => p.type))].sort();
}
export function getUniqueAmenities(properties = []) {
  return [...new Set((properties || []).flatMap((p) => p.amenities || []))].sort();
}
export function getUniqueNeighbourhoods(properties = []) {
  return [...new Set((properties || []).map((p) => p.neighbourhood))].sort();
}
export function getUniqueConditions(properties = []) {
  return [...new Set((properties || []).map((p) => p.condition))].sort();
}
export function getUniqueFurnishings(properties = []) {
  return [...new Set((properties || []).map((p) => p.furnishing))].sort();
}
export function getUniqueFrequencies(properties = []) {
  return [...new Set((properties || []).map((p) => p.frequency))].sort();
}
export function getUniqueCities(properties = []) {
  return [...new Set((properties || []).map((p) => p.city))].sort();
}
