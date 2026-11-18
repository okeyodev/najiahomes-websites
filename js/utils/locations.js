// js/utils/locations.js — PROMPT 7: Pure helpers for explore + location-details.
// No DOM, no data. All counts, LGAs, cities, neighbourhoods and price overviews
// are DERIVED from the PROPERTIES array passed in. Nothing is hardcoded.
// - No neighbourhood-level statistics are invented.
// - No claims about crime, security, electricity, internet or market averages.
// - Coordinates are only used where the property actually has lat/lng.
// - Estate/Street is "Not provided" because PROPERTIES has no such field.

function norm(s) { return String(s || "").trim().toLowerCase(); }
function same(a, b) { return norm(a) === norm(b); }

export function getStateCounts(properties = []) {
  const map = new Map();
  for (const p of properties || []) {
    const key = p.state || "";
    if (!key) continue;
    map.set(key, (map.get(key) || 0) + 1);
  }
  return [...map.entries()].map(([state, count]) => ({ state, count })).sort((a, b) => b.count - a.count || a.state.localeCompare(b.state));
}

export function getNeighbourhoodCounts(properties = []) {
  const map = new Map();
  for (const p of properties || []) {
    const key = `${p.state}|||${p.lga || ""}|||${p.city || ""}|||${p.neighbourhood || ""}`;
    if (!map.has(key)) {
      map.set(key, { state: p.state, lga: p.lga || "", city: p.city || "", neighbourhood: p.neighbourhood || "", count: 0, properties: [] });
    }
    const e = map.get(key);
    e.count += 1;
    e.properties.push(p);
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.neighbourhood.localeCompare(b.neighbourhood));
}

export function getLGACounts(properties = [], state) {
  const list = state ? (properties || []).filter((p) => same(p.state, state)) : (properties || []);
  const map = new Map();
  for (const p of list) {
    const key = p.lga || "";
    if (!key) continue;
    map.set(key, (map.get(key) || 0) + 1);
  }
  return [...map.entries()].map(([lga, count]) => ({ lga, count })).sort((a, b) => b.count - a.count || a.lga.localeCompare(b.lga));
}

export function getCityCounts(properties = [], state) {
  const list = state ? (properties || []).filter((p) => same(p.state, state)) : (properties || []);
  const map = new Map();
  for (const p of list) {
    const key = p.city || "";
    if (!key) continue;
    map.set(key, (map.get(key) || 0) + 1);
  }
  return [...map.entries()].map(([city, count]) => ({ city, count })).sort((a, b) => b.count - a.count || a.city.localeCompare(b.city));
}

// Price overview from the provided property records. Rent and sale are separate.
// Rent avg excludes sale. Sale avg excludes rent. Labels must say "listed price
// in sample data", never "market average".
export function getPriceOverview(properties = []) {
  const list = properties || [];
  const rent = list.filter((p) => p.category !== "sale");
  const sale = list.filter((p) => p.category === "sale");
  const nums = (arr) => arr.map((p) => Number(p.price || 0)).filter((n) => Number.isFinite(n) && n > 0);
  const rn = nums(rent);
  const sn = nums(sale);
  const avg = (a) => (a.length ? Math.round(a.reduce((s, v) => s + v, 0) / a.length) : null);
  return {
    count: list.length,
    rentCount: rent.length,
    saleCount: sale.length,
    rentMin: rn.length ? Math.min(...rn) : null,
    rentMax: rn.length ? Math.max(...rn) : null,
    rentAvg: avg(rn),
    saleMin: sn.length ? Math.min(...sn) : null,
    saleMax: sn.length ? Math.max(...sn) : null,
    saleAvg: avg(sn),
    hasData: list.length > 0,
  };
}

// Property categories from the provided records: counts by type + by category.
export function getPropertyCategories(properties = []) {
  const byType = new Map();
  for (const p of properties || []) {
    const t = p.type || "Other";
    byType.set(t, (byType.get(t) || 0) + 1);
  }
  return {
    byType: [...byType.entries()].map(([type, count]) => ({ type, count })).sort((a, b) => b.count - a.count || a.type.localeCompare(b.type)),
    rent: (properties || []).filter((p) => p.category !== "sale").length,
    sale: (properties || []).filter((p) => p.category === "sale").length,
  };
}

// Hierarchy for a property: Country -> State -> LGA -> City/Area -> Neighbourhood -> Estate/Street
// Estate/Street is NOT in the dataset, so it is marked as not provided, never invented.
export function getHierarchyForProperty(p) {
  if (!p) return [];
  return [
    { level: "Country", name: "Nigeria", value: "Nigeria" },
    { level: "State", name: p.state || "", value: p.state || "" },
    { level: "LGA", name: p.lga || "", value: p.lga || "" },
    { level: "City / Area", name: p.city || "", value: p.city || "" },
    { level: "Neighbourhood", name: p.neighbourhood || "", value: p.neighbourhood || "" },
    { level: "Estate / Street", name: "Not provided in sample data", value: "" },
  ];
}

export function hierarchyLabel(hierarchy = []) {
  return hierarchy.map((h) => h.name).filter(Boolean).join(" › ");
}

// Markers: only properties with real numeric lat/lng. Never fabricate coordinates.
export function getMarkers(properties = []) {
  return (properties || [])
    .filter((p) => typeof p.lat === "number" && typeof p.lng === "number" && Number.isFinite(p.lat) && Number.isFinite(p.lng))
    .map((p) => ({
      id: p.id,
      lat: p.lat,
      lng: p.lng,
      title: p.title,
      neighbourhood: p.neighbourhood,
      state: p.state,
      price: p.price,
      category: p.category,
      type: p.type,
    }));
}

export function buildGoogleMapsLink(lat, lng, label) {
  if (lat == null || lng == null || !Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) return "";
  const q = `${lat},${lng}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}`;
}

export function buildGoogleMapsSearchLink(query) {
  if (!query) return "";
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}`;
}

// Nearby: for a neighbourhood, other neighbourhoods in same LGA, then same city, then same state.
// For a state, other states with listings (same country). Returns { neighbourhoods, states }.
export function getNearbyLocations(resolved, properties = [], nigerianStates = []) {
  if (!resolved || !resolved.found) return { neighbourhoods: [], states: [] };
  const all = properties || [];
  if (resolved.level === "neighbourhood") {
    const sameLGA = getNeighbourhoodCounts(all.filter((p) => same(p.state, resolved.state) && same(p.lga, resolved.lga) && !same(p.neighbourhood, resolved.neighbourhood)));
    const sameState = getNeighbourhoodCounts(all.filter((p) => same(p.state, resolved.state) && !same(p.neighbourhood, resolved.neighbourhood)));
    const merged = [];
    const seen = new Set([norm(resolved.neighbourhood)]);
    for (const n of [...sameLGA, ...sameState]) {
      if (seen.has(norm(n.neighbourhood))) continue;
      seen.add(norm(n.neighbourhood));
      merged.push(n);
    }
    return { neighbourhoods: merged.slice(0, 6), states: [] };
  }
  if (resolved.level === "state") {
    // Exclude itself by exact state match. FCT's PROPERTIES state is "Abuja", so this works.
    const states = getStateCounts(all).filter((s) => !same(s.state, resolved.state)).map((s) => ({ name: s.state, count: s.count }));
    return { neighbourhoods: [], states: states.slice(0, 8) };
  }
  if (resolved.level === "lga") {
    const sameState = getNeighbourhoodCounts(all.filter((p) => same(p.state, resolved.state) && !same(p.lga, resolved.lga)));
    return { neighbourhoods: sameState.slice(0, 6), states: [] };
  }
  return { neighbourhoods: [], states: [] };
}

// Resolve a location from query params. Supports:
//  ?id=lagos (LOCATIONS id) | ?state=Lagos | ?state=Lagos&neighbourhood=Lekki Phase 1
//  ?neighbourhood=Ikoyi | ?lga=Eti-Osa | ?city=Lekki
// Returns { found, level, name, state, lga, city, neighbourhood, locationGuide, properties }
// locationGuide is the LOCATIONS entry only where one exists (8 states). Otherwise null.
export function resolveLocationFromParams(params, properties = [], locations = [], nigerianStates = []) {
  const get = (k) => {
    const v = params.get(k);
    return v == null ? "" : String(v).trim();
  };
  const id = get("id");
  const stateParam = get("state");
  const neighbourhoodParam = get("neighbourhood") || get("neighborhood");
  const lgaParam = get("lga");
  const cityParam = get("city");
  const all = properties || [];

  // 1) id -> LOCATIONS entry (legacy) or NIGERIAN_STATES entry
  if (id) {
    const guide = (locations || []).find((l) => norm(l.id) === norm(id) || norm(l.state) === norm(id));
    if (guide) {
      const stateForFilter = guide.state;
      const props = all.filter((p) => same(p.state, stateForFilter));
      return { found: true, level: "state", name: guide.name, state: guide.state, lga: "", city: "", neighbourhood: "", locationGuide: guide, properties: props, source: "id-guide" };
    }
    // NIGERIAN_STATES id (e.g. fct-abuja, abia) — may have no guide
    const st = (nigerianStates || []).find((s) => norm(s.id) === norm(id) || norm(s.alias) === norm(id) || norm(s.name) === norm(id) || norm(s.displayName) === norm(id));
    if (st) {
      const filterState = st.id === "fct-abuja" ? "Abuja" : st.name;
      const props = all.filter((p) => same(p.state, filterState));
      const guide2 = (locations || []).find((l) => same(l.state, filterState));
      return { found: true, level: "state", name: st.displayName, state: filterState, lga: "", city: "", neighbourhood: "", locationGuide: guide2 || null, properties: props, source: "id-state" };
    }
    // Unknown id -> not found (do NOT fall back to Lagos)
    return { found: false, level: "", name: id, state: "", lga: "", city: "", neighbourhood: "", locationGuide: null, properties: [], source: "id-unknown" };
  }

  // 2) neighbourhood + optional state
  if (neighbourhoodParam) {
    const props = all.filter((p) => same(p.neighbourhood, neighbourhoodParam) && (!stateParam || same(p.state, stateParam)));
    if (props.length) {
      const first = props[0];
      return { found: true, level: "neighbourhood", name: first.neighbourhood, state: first.state, lga: first.lga, city: first.city, neighbourhood: first.neighbourhood, locationGuide: null, properties: props, source: "neighbourhood" };
    }
    return { found: false, level: "neighbourhood", name: neighbourhoodParam, state: stateParam, lga: lgaParam, city: cityParam, neighbourhood: neighbourhoodParam, locationGuide: null, properties: [], source: "neighbourhood-unknown" };
  }

  // 3) lga + optional state
  if (lgaParam) {
    const props = all.filter((p) => same(p.lga, lgaParam) && (!stateParam || same(p.state, stateParam)));
    if (props.length) {
      const first = props[0];
      return { found: true, level: "lga", name: first.lga, state: first.state, lga: first.lga, city: "", neighbourhood: "", locationGuide: null, properties: props, source: "lga" };
    }
    return { found: false, level: "lga", name: lgaParam, state: stateParam, lga: lgaParam, city: cityParam, neighbourhood: "", locationGuide: null, properties: [], source: "lga-unknown" };
  }

  // 4) city + optional state
  if (cityParam) {
    const props = all.filter((p) => same(p.city, cityParam) && (!stateParam || same(p.state, stateParam)));
    if (props.length) {
      const first = props[0];
      return { found: true, level: "city", name: first.city, state: first.state, lga: "", city: first.city, neighbourhood: "", locationGuide: null, properties: props, source: "city" };
    }
    return { found: false, level: "city", name: cityParam, state: stateParam, lga: "", city: cityParam, neighbourhood: "", locationGuide: null, properties: [], source: "city-unknown" };
  }

  // 5) state only
  if (stateParam) {
    const st = (nigerianStates || []).find((s) => norm(s.name) === norm(stateParam) || norm(s.displayName) === norm(stateParam) || norm(s.alias) === norm(stateParam) || norm(s.id) === norm(stateParam));
    const filterState = st && st.id === "fct-abuja" ? "Abuja" : (st ? st.name : stateParam);
    const display = st ? st.displayName : stateParam;
    const props = all.filter((p) => same(p.state, filterState));
    const guide = (locations || []).find((l) => same(l.state, filterState));
    // State is a valid Nigerian state even with 0 listings — found, but empty.
    if (st) {
      return { found: true, level: "state", name: display, state: filterState, lga: "", city: "", neighbourhood: "", locationGuide: guide || null, properties: props, source: "state" };
    }
    return { found: false, level: "state", name: stateParam, state: stateParam, lga: "", city: "", neighbourhood: "", locationGuide: null, properties: [], source: "state-unknown" };
  }

  // 6) no params
  return { found: false, level: "", name: "", state: "", lga: "", city: "", neighbourhood: "", locationGuide: null, properties: [], source: "empty" };
}

// Explore filtering: search + state + category. Pure, testable.
export function filterExploreLocations(states, properties = [], criteria = {}) {
  const q = norm(criteria.q || criteria.search || "");
  const stateFilter = criteria.state || "";
  const category = criteria.category || "all";
  const counts = new Map(getStateCounts(properties || []).map((c) => [norm(c.state), c.count]));
  return (states || []).filter((s) => {
    // State filter
    if (stateFilter && norm(s.id) !== norm(stateFilter) && norm(s.name) !== norm(stateFilter) && norm(s.alias) !== norm(stateFilter) && norm(s.displayName) !== norm(stateFilter)) return false;
    // Category filter
    const filterState = s.id === "fct-abuja" ? "Abuja" : s.name;
    const count = counts.get(norm(filterState)) || 0;
    if (category === "with-listings" && count === 0) return false;
    if (category === "without-listings" && count > 0) return false;
    // Search: match state name, display name, alias, or any LGA/city/neighbourhood in that state
    if (q) {
      const hay = [s.name, s.displayName, s.alias].join(" ").toLowerCase();
      if (hay.includes(q)) return true;
      const inState = (properties || []).filter((p) => {
        const fs = s.id === "fct-abuja" ? "Abuja" : s.name;
        return same(p.state, fs);
      });
      const geoHay = inState.map((p) => [p.lga, p.city, p.neighbourhood].join(" ")).join(" ").toLowerCase();
      if (geoHay.includes(q)) return true;
      return false;
    }
    return true;
  });
}

export function filterExploreNeighbourhoods(properties = [], criteria = {}) {
  const q = norm(criteria.q || criteria.search || "");
  const stateFilter = criteria.state || "";
  let list = getNeighbourhoodCounts(properties || []);
  if (stateFilter) {
    // stateFilter may be a NIGERIAN_STATES id; map FCT -> Abuja
    const fs = norm(stateFilter) === "fct-abuja" ? "abuja" : norm(stateFilter);
    list = list.filter((n) => norm(n.state) === fs || norm(n.state) === norm(stateFilter));
    // Also handle display name "Federal Capital Territory (Abuja)" -> Abuja
    if (norm(stateFilter).includes("federal")) list = getNeighbourhoodCounts(properties || []).filter((n) => norm(n.state) === "abuja");
  }
  if (q) {
    list = list.filter((n) => [n.neighbourhood, n.city, n.lga, n.state].join(" ").toLowerCase().includes(q));
  }
  return list;
}
