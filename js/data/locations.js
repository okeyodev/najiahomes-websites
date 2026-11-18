// js/data/locations.js — Location guides for NaijaHomes
// PROMPT 4: 8 states - Lagos, Abuja, Oyo, Rivers, Ogun, Enugu, Edo, Kano
// SAMPLE DATA - Demonstration only. Counts and averages are derived from
// the SAMPLE properties in js/data/properties.js. Avg = average LISTED price
// of rent properties in that state in the sample dataset (sale excluded).
// For Lagos, Kano etc. where a monthly property exists, its listed monthly
// price is included as listed - see README_PROMPT4.md for the note.
// Do NOT treat these as market averages.

export const LOCATIONS = [
  {
    "id": "lagos",
    "name": "Lagos",
    "tagline": "Nigeria commercial capital - Lekki, Ikoyi, Yaba & Ikeja",
    "image": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    "count": 8,
    "avg": 5327857,
    "areas": [
      "Lekki Phase 1",
      "Ikoyi",
      "Yaba",
      "Ajah",
      "Chevron",
      "Ikeja GRA",
      "Surulere",
      "Epe"
    ],
    "description": "From luxury Ikoyi apartments to affordable Yaba flats, Lagos offers the widest choice. Expect strong demand in Lekki and Ikoyi - book inspections early.",
    "state": "Lagos",
    "isSampleData": true
  },
  {
    "id": "abuja",
    "name": "Abuja",
    "tagline": "Planned capital - Wuse 2, Maitama, Gwarinpa & Katampe",
    "image": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    "count": 5,
    "avg": 9525000,
    "areas": [
      "Wuse 2",
      "Gwarinpa",
      "Katampe",
      "Maitama",
      "Jahi"
    ],
    "description": "Abuja is calm, green and well-planned. Wuse 2 and Maitama suit professionals, while Gwarinpa offers family space at a better price.",
    "state": "Abuja",
    "isSampleData": true
  },
  {
    "id": "oyo",
    "name": "Oyo",
    "tagline": "Ibadan - Bodija, Akobo, Jericho & Oluyole",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    "count": 4,
    "avg": 2500000,
    "areas": [
      "Bodija",
      "Akobo",
      "Jericho",
      "Oluyole"
    ],
    "description": "Ibadan offers spacious family homes at more accessible prices. Bodija and Jericho GRA are established, Akobo is growing fast.",
    "state": "Oyo",
    "isSampleData": true
  },
  {
    "id": "rivers",
    "name": "Rivers",
    "tagline": "Port Harcourt - GRA, Trans-Amadi, Woji & Eliozu",
    "image": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
    "count": 4,
    "avg": 3600000,
    "areas": [
      "GRA Phase 2",
      "Trans-Amadi",
      "Woji",
      "Eliozu"
    ],
    "description": "Port Harcourt mixes oil-city premium in GRA with affordable family areas in Woji and Eliozu. Check power and water arrangements carefully.",
    "state": "Rivers",
    "isSampleData": true
  },
  {
    "id": "ogun",
    "name": "Ogun",
    "tagline": "Abeokuta, Mowe, Ota & Sagamu - Gateway to Lagos",
    "image": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    "count": 4,
    "avg": 1433333,
    "areas": [
      "Ibara",
      "Mowe",
      "Ota",
      "Sagamu"
    ],
    "description": "Ogun is the commuter belt for Lagos. Mowe and Ota suit Lagos workers, Ibara GRA in Abeokuta suits families wanting calm.",
    "state": "Ogun",
    "isSampleData": true
  },
  {
    "id": "enugu",
    "name": "Enugu",
    "tagline": "Coal City - Independence Layout, New Haven & Trans-Ekulu",
    "image": "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
    "count": 4,
    "avg": 2400000,
    "areas": [
      "Independence Layout",
      "New Haven",
      "Trans-Ekulu",
      "Emene"
    ],
    "description": "Enugu is green and calm. Independence Layout and New Haven are premium, Trans-Ekulu and Emene offer family value.",
    "state": "Enugu",
    "isSampleData": true
  },
  {
    "id": "edo",
    "name": "Edo",
    "tagline": "Benin City - GRA, Ugbowo, Ekenwan & Sapele Road",
    "image": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    "count": 4,
    "avg": 1916667,
    "areas": [
      "GRA Benin",
      "Ugbowo",
      "Ekenwan",
      "Sapele Road"
    ],
    "description": "Benin City mixes GRA premium with affordable student and family areas in Ugbowo. Check road access in rainy season.",
    "state": "Edo",
    "isSampleData": true
  },
  {
    "id": "kano",
    "name": "Kano",
    "tagline": "Kano - Nassarawa GRA, Bompai & Kano Municipal",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    "count": 3,
    "avg": 1522667,
    "areas": [
      "Nassarawa GRA",
      "Bompai",
      "Kano Municipal"
    ],
    "description": "Kano offers large compounds and family space. Nassarawa GRA is established premium, Bompai suits workers, Municipal offers monthly options.",
    "state": "Kano",
    "isSampleData": true
  }
];

export function getLocationById(id) {
  return LOCATIONS.find((l) => l.id === id) || null;
}

export function getLocationByState(state) {
  const s = String(state || "").trim().toLowerCase();
  return LOCATIONS.find((l) => l.state.toLowerCase() === s) || null;
}


// ------------------------------------------------------------------
// PROMPT 7: Nigeria — 36 states + Federal Capital Territory
// ------------------------------------------------------------------
// NIGERIAN_STATES is the complete list of 36 states + FCT.
// It contains ONLY id + name + display name + alias. It does NOT contain
// descriptions, taglines, images, areas, counts, averages, or any
// neighbourhood-level statistics for states without listings.
// Counts, LGAs, cities, neighbourhoods and price overviews are DERIVED
// from PROPERTIES at runtime (see js/utils/locations.js), never hardcoded.
// For states without listings, the UI shows "No listings yet in sample data"
// and "No description available in sample data" — no description is invented.
// PROPERTIES uses state = "Abuja" for the FCT. NIGERIAN_STATES maps that to
// the FCT entry (id "fct-abuja", alias "abuja") so filtering still works.
// ------------------------------------------------------------------

export const NIGERIAN_STATES = [
  { id: "abia", name: "Abia", displayName: "Abia", alias: "" },
  { id: "adamawa", name: "Adamawa", displayName: "Adamawa", alias: "" },
  { id: "akwa-ibom", name: "Akwa Ibom", displayName: "Akwa Ibom", alias: "" },
  { id: "anambra", name: "Anambra", displayName: "Anambra", alias: "" },
  { id: "bauchi", name: "Bauchi", displayName: "Bauchi", alias: "" },
  { id: "bayelsa", name: "Bayelsa", displayName: "Bayelsa", alias: "" },
  { id: "benue", name: "Benue", displayName: "Benue", alias: "" },
  { id: "borno", name: "Borno", displayName: "Borno", alias: "" },
  { id: "cross-river", name: "Cross River", displayName: "Cross River", alias: "" },
  { id: "delta", name: "Delta", displayName: "Delta", alias: "" },
  { id: "ebonyi", name: "Ebonyi", displayName: "Ebonyi", alias: "" },
  { id: "edo", name: "Edo", displayName: "Edo", alias: "" },
  { id: "ekiti", name: "Ekiti", displayName: "Ekiti", alias: "" },
  { id: "enugu", name: "Enugu", displayName: "Enugu", alias: "" },
  { id: "gombe", name: "Gombe", displayName: "Gombe", alias: "" },
  { id: "imo", name: "Imo", displayName: "Imo", alias: "" },
  { id: "jigawa", name: "Jigawa", displayName: "Jigawa", alias: "" },
  { id: "kaduna", name: "Kaduna", displayName: "Kaduna", alias: "" },
  { id: "kano", name: "Kano", displayName: "Kano", alias: "" },
  { id: "katsina", name: "Katsina", displayName: "Katsina", alias: "" },
  { id: "kebbi", name: "Kebbi", displayName: "Kebbi", alias: "" },
  { id: "kogi", name: "Kogi", displayName: "Kogi", alias: "" },
  { id: "kwara", name: "Kwara", displayName: "Kwara", alias: "" },
  { id: "lagos", name: "Lagos", displayName: "Lagos", alias: "" },
  { id: "nasarawa", name: "Nasarawa", displayName: "Nasarawa", alias: "" },
  { id: "niger", name: "Niger", displayName: "Niger", alias: "" },
  { id: "ogun", name: "Ogun", displayName: "Ogun", alias: "" },
  { id: "ondo", name: "Ondo", displayName: "Ondo", alias: "" },
  { id: "osun", name: "Osun", displayName: "Osun", alias: "" },
  { id: "oyo", name: "Oyo", displayName: "Oyo", alias: "" },
  { id: "plateau", name: "Plateau", displayName: "Plateau", alias: "" },
  { id: "rivers", name: "Rivers", displayName: "Rivers", alias: "" },
  { id: "sokoto", name: "Sokoto", displayName: "Sokoto", alias: "" },
  { id: "taraba", name: "Taraba", displayName: "Taraba", alias: "" },
  { id: "yobe", name: "Yobe", displayName: "Yobe", alias: "" },
  { id: "zamfara", name: "Zamfara", displayName: "Zamfara", alias: "" },
  { id: "fct-abuja", name: "Federal Capital Territory", displayName: "Federal Capital Territory (Abuja)", alias: "abuja" },
];

export function getNigerianStateById(id) {
  const s = String(id || "").trim().toLowerCase();
  if (!s) return null;
  return NIGERIAN_STATES.find((x) => x.id === s || x.alias.toLowerCase() === s || x.name.toLowerCase() === s || x.displayName.toLowerCase() === s) || null;
}

export function getNigerianStateByName(name) {
  const s = String(name || "").trim().toLowerCase();
  if (!s) return null;
  return NIGERIAN_STATES.find((x) => x.name.toLowerCase() === s || x.displayName.toLowerCase() === s || x.alias.toLowerCase() === s) || null;
}

// PROPERTIES uses "Abuja" for the FCT. Convert a NIGERIAN_STATES name/id to the
// value used in PROPERTIES for filtering. For FCT this returns "Abuja".
export function stateNameForProperties(stateEntryOrName) {
  if (!stateEntryOrName) return "";
  const entry = typeof stateEntryOrName === "string" ? getNigerianStateById(stateEntryOrName) || getNigerianStateByName(stateEntryOrName) : stateEntryOrName;
  if (entry && entry.id === "fct-abuja") return "Abuja";
  if (entry) return entry.name;
  return String(stateEntryOrName);
}

// Display name for a PROPERTIES state value. "Abuja" -> "Federal Capital Territory (Abuja)".
export function displayNameForStateValue(stateValue) {
  const entry = getNigerianStateByName(stateValue);
  if (entry) return entry.displayName;
  return String(stateValue || "");
}
