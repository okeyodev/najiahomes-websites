// js/config/map.js — PROMPT 7: Map provider configuration.
// ------------------------------------------------------------------
// CURRENT STATUS: NO interactive map provider is configured.
// provider: null means the explore + location-details pages show a
// clear map-integration placeholder, NOT a fake interactive map.
// The placeholder + the Google Maps embed preview + the "Open in Google Maps"
// links (which use real lat/lng from PROPERTIES) are the only map surfaces.
// ------------------------------------------------------------------
// HOW TO ACTIVATE A REAL INTERACTIVE MAP (pick ONE provider):
//
// Option A — Leaflet + OpenStreetMap (no API key, open tiles):
//   1. Set provider: "leaflet" below.
//   2. Add Leaflet CSS + JS to explore.html / location-details.html:
//      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
//      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
//   3. In js/pages/explore.js + js/pages/location-details.js, replace the
//      placeholder render with: L.map(...), L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"),
//      and L.marker([lat, lng]) for each marker from getMarkers(PROPERTIES).
//   4. Respect OpenStreetMap tile usage policy. No API key needed.
//
// Option B — Google Maps JavaScript API (needs API key + billing):
//   1. Set provider: "google" and apiKey: "YOUR_API_KEY" below.
//   2. Add <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap" async defer>
//      to explore.html / location-details.html.
//   3. In the page JS, create google.maps.Map + new google.maps.Marker for each
//      marker from getMarkers(PROPERTIES). Never hardcode coordinates.
//   4. Restrict the API key by HTTP referrer in Google Cloud Console.
//
// Option C — Mapbox GL JS (needs access token):
//   1. Set provider: "mapbox" and apiKey: "YOUR_MAPBOX_TOKEN" below.
//   2. Add Mapbox GL CSS + JS, then mapboxgl.Map + new mapboxgl.Marker.
//
// Until provider is set, pages MUST keep showing the placeholder. Do NOT
// draw fake pins on a static image and call it a map.
// ------------------------------------------------------------------

export const MAP_CONFIG = {
  provider: null, // null | "leaflet" | "google" | "mapbox"
  apiKey: "", // Set only when provider is "google" or "mapbox". Never commit a real key to a public repo.
  defaultCenter: { lat: 9.082, lng: 8.6753 }, // Nigeria centre (approx, for map initial view only)
  defaultZoom: 6,
  tileAttribution: "",
};

export function isMapConfigured() {
  if (!MAP_CONFIG.provider) return false;
  if ((MAP_CONFIG.provider === "google" || MAP_CONFIG.provider === "mapbox") && !MAP_CONFIG.apiKey) return false;
  return true;
}

export function mapActivationSteps() {
  return [
    "Choose a provider: Leaflet + OpenStreetMap (no key) or Google Maps / Mapbox (needs key).",
    "Set provider + apiKey (if needed) in js/config/map.js.",
    "Add the provider CSS/JS to explore.html and location-details.html.",
    "Render markers from getMarkers(PROPERTIES) — never hardcode coordinates.",
    "Keep the placeholder until the provider loads; do not draw fake pins on a static image.",
  ];
}
