# NaijaHomes — Nigerian Property Marketplace Demonstration

HTML5, CSS3 and Vanilla JavaScript ES modules in a multi-page application (MPA). No SPA framework, build step or client-side router.

> **Current status:** This `.0.12` snapshot contains 123 synthetic sample listings: at least three distinct examples for each of Nigeria's 36 states and the Federal Capital Territory. No listing, price, address, agent, availability or verification is real. Historical milestone notes below may describe older inventory counts and are not the current project inventory.

## Run locally

```bash
# from the project root
python -m http.server 8000
# open http://localhost:8000/index.html
npm.cmd test
```

Use HTTP rather than `file://`; the page scripts use ES modules.

## Current project structure

- **Pages (14 HTML files):** `index.html`, `rent.html`, `property-details.html`, `explore.html`, `location-details.html`, `compare.html`, `saved.html`, `book-inspection.html`, `login.html`, `register.html`, `account.html`, `about.html`, `contact.html`, and `design-system.html`.
- **`css/`:** `style.css` imports shared tokens, base styles, layout, components, page styles and responsive overrides. Keep responsive overrides last.
- **`js/components/`:** shared header, footer, modal, pagination, property card, enquiry form and component exports.
- **`js/data/`:** central property records and the Nigerian state/FCT list.
- **`js/pages/`:** one ES module per page.
- **`js/utils/`:** search, storage, location, finance, currency, sharing and other pure helpers.
- **`js/config/`:** contact and map configuration.
- **`assets/`:** directory placeholders only; photos and fonts currently load from external providers.
- **`tests/marketplace.test.js`:** built-in Node tests for state coverage, dataset integrity and search discoverability.

Each HTML page has shared header/footer mounts, a semantic `<main>`, and its own module. Query parameters carry property and search context (for example `property-details.html?id=PROP001`).

## Functionality and integration status

| Area | Current status |
|---|---|
| Search, filters, sorting, pagination, property details, comparison, location exploration, calculators and gallery | Browser-side functionality over the synthetic dataset |
| Currency selector | Browser-side conversion using demonstration rates; not a live FX feed |
| Saved homes, comparison list, saved searches and account preferences | Stored in this browser only |
| Registration and sign-in | Mock UI only; accepts valid-looking credentials and does not authenticate a user |
| Contact and inspection forms | Validate and save local demonstration records; nothing is sent to staff or an agent |
| WhatsApp | Opens a prefilled external link to the configured demo contact number; confirm and replace the destination before launch |
| Maps, photos and fonts | External Google Maps embeds, Unsplash images and Google Fonts; network/provider availability applies |
| Payments, email/SMS/push notifications, real listing verification, agent routing and reviews | Not implemented; require backend and provider configuration |

All sample properties are marked unverified and not live. The property record itself is the current frontend data source; do not treat its prices or location averages as market research. No structured data is emitted because the underlying listings are synthetic.

## Production integration requirements

Provide backend services and documented API contracts for property search/details and availability; property/media storage and secure uploads; accounts, authentication and authorization; saved properties/searches; inspection scheduling and request status; verified agent profiles and contact routing; enquiry storage and CRM/email delivery; verification evidence and audit history; moderated reviews/ratings; live currency rates; map provider keys; and email/SMS/push notifications. If payments are added, use a compliant payment provider and server-side transaction verification.

Before handling real data, add server-side input validation and output encoding, authentication and per-resource authorization, secure session/cookie handling, HTTPS-only API access, CSRF/CORS controls as appropriate, rate limiting, abuse monitoring, privacy notices and retention/deletion controls, and file type/size/content validation with malware scanning for uploads. Never store plaintext passwords or payment credentials in browser storage.

## SEO and launch gate

Pages have page-specific titles, descriptions and basic social previews. This demo is marked `noindex,nofollow` and should not be indexed as live property inventory. Before production, replace synthetic content, configure the canonical domain and social preview URLs, publish legal/privacy pages, remove the no-index directives from approved public pages, and add structured data only for verified live records.

## Validation

Run `npm.cmd test` in Windows PowerShell (or `node --test`) for the state coverage and dataset integrity checks. The application has no bundler or third-party test dependency; browser smoke tests should be run using a local HTTP server.

## Historical implementation notes

The following milestone notes are retained as project history. Counts, file inventories and completion statements in those appendices may refer to an earlier snapshot; use the current status above as authoritative.

## Inspection booking and communication

- `book-inspection.html?id=PROP001` requires a valid property ID. It shows the sample listing and saves valid requests in browser LocalStorage (`nh_inspections`) with a generated booking reference. The confirmation is a demonstration only: it is not delivered to an agent and does not reserve or confirm a real appointment.
- The current dataset does not identify any listing as supporting a virtual inspection, so the booking form offers physical inspection only. A listing must explicitly set `virtualInspectionSupported: true` before a virtual method is offered.
- Contact and property-enquiry forms are shared via `js/components/contact-form.js`. Form submissions are saved in LocalStorage (`nh_messages`) and are not sent to staff.
- Property enquiry WhatsApp links open a prefilled message to the configured demo contact number in `js/config/contact.js`; sample agent numbers are not used. Verify and replace that destination with a business-controlled number before production.
- Production booking/enquiry requires an authenticated or otherwise protected backend endpoint, server-side validation, durable storage, booking-slot availability and conflict handling, agent routing/notifications, and a real confirmation lifecycle. Production contact forms also need secure handling, rate limiting, privacy/retention controls, and an email or CRM integration. Replace demonstration phone numbers, sample listings and contact details with verified business data.

## Renter authentication and account demo

- Login and registration are mock frontend flows. They validate form input but accept any valid identifier/password combination; this does not authenticate a real user.
- Only the renter profile is saved under `nh_user`. Password and confirmation fields are never written to LocalStorage or SessionStorage. Unchecked “Remember me” stores the demo profile in SessionStorage; when checked, the profile is stored in LocalStorage. Sign out removes the profile from both.
- Account activity (saved properties, searches, inspection requests) remains separate from the profile. The account page reads the existing marketplace demo data and saves city/currency preferences in the local profile and currency setting.
- Forgot password displays that recovery is unavailable in this demo. No recovery email or request is sent.
- Production requires secure server-side authentication, strong password hashing (never client-side or plaintext storage), protected session management, email verification, password recovery, access control/authorization for every account resource, and HTTPS-secured API communication. Also add server-side input validation, rate limiting, secure cookie/session settings, and privacy/retention controls before handling real user data.

## Verification

Open each HTML file directly via the local server:
index, rent, property-details?id=PROP001, compare, explore, location-details?id=lagos, saved, book-inspection?id=PROP001, login, register, account, about, contact — all should render header/footer and their own content, with no 404 for `css/style.css` or `js/pages/*.js`.


## Prompt 2 — Design System & Reusable Components

### Design tokens — css/variables.css
Full token scale, brand palette unchanged:
- Colours: primary #142B3B, primary-dark #0F2230, secondary #203D50, bg #F8F7F3, bg-card #FFFFFF, text #252B30, text-muted #77818A, border #E7E9E8, accent #C5A46D, success #28745B, warning, error, info.
- Typography: --font-body Inter, --font-heading Manrope, sizes --fs-xs 12px to --fs-hero 56px, weights 400-900, line-heights 1.15 / 1.6 / 1.75.
- Spacing: --space-1 4px to --space-16 64px. Radii: --radius-xs 8px to --radius-pill 999px. Shadows: sm, base, md, lg, modal.
- Containers: sm 640, md 768, lg 1024, base 1280, xl 1440. Transitions: fast 150ms, base 200ms, slow 300ms.
- Breakpoints documented: 360, 390, 768, 1024, 1440, 1920 (CSS vars cannot be used in media queries, so responsive.css uses literals).

### Typography — css/typography.css
- H1 page heading 32px Black, H2 section 32px ExtraBold, H3 card title 16px Bold, price 21px Black (price-large 26px), body 14px, label 12px Bold uppercase, supporting 14px muted, meta 13px muted, buttons 14px Bold. Mobile: H1 30px, H2 26px at 768px, H1 hero 32px at 390px.

### Components — css/components.css + js/components/
1 Desktop header, 2 Mobile header, 3 Main navigation, 4 Mobile navigation drawer, 5 Footer, 6 Primary buttons, 7 Secondary buttons, 8 Icon buttons, 9 Property cards, 10 Featured property cards, 11 Location cards, 12 Search inputs, 13 Dropdowns, 14 Filter chips, 15 Form controls, 16 Badges, 17 Breadcrumbs, 18 Modal windows, 19 Confirmation dialogs, 20 Toast notifications, 21 Loading indicators (spinner + skeleton), 22 Empty states, 23 Pagination, 24 Section headings.
- Header: logo, Home, Rent, Explore Locations, Compare, About, Contact, Saved (icon + count), currency selector, Sign In, Register. Mobile: hamburger opens drawer with overlay, close button, Escape to close, same links + counts + currency, body scroll lock.
- Property card: image, title, location, price + frequency, beds, baths, type, verification badge, favourite (save), compare, View Property link. Featured variant has gold border + Featured flag.
- Pagination: pagination({page, totalPages, baseUrl, params}) + paginate(items, page, perPage). Pure function, builds MPA links.
- Modal: openModal(id), closeModal(id), initModals(). Confirm: confirmDialog({title, message, confirmText, cancelText, danger}) returns Promise<boolean>.
- All pages use the same header, footer and card. No page has its own copy.

### Test page — design-system.html
Open design-system.html to see all 24 components on one page. It is a test page, not the homepage. It uses real PROPERTIES data for cards and real LOCATIONS for location cards, and demo buttons for modal, confirm, toast, pagination.

### Responsive — css/responsive.css
Tested at 360, 390, 768, 1024, 1440, 1920. At 768px nav hides, hamburger shows, topbar hides, cards stack to 1 column, filters unstick. At 390px container padding 14px, location grid 1 column, newsletter stacks. At 360px header actions collapse to hamburger + currency, card body tightens, toast shrinks. No control overflows: grids use min-width 0, inputs use min-width 0, buttons wrap.

### Verification — Prompt 2
- 14 HTML pages (13 + design-system.html), all use shared header/footer, css/style.css, no inline module scripts.
- All CSS imports and JS imports resolve. All 24 components present in css/components.css.
- Breakpoints 360, 390, 768, 1024, 1440, 1920 present in responsive.css.


## Mobile Fix — 360px / 390px / 768px (header sticky, overflow, hamburger drawer)

### What was wrong
- Header used `backdrop-filter: blur()` on `.site-header`. That creates a containing block for `position:fixed` descendants and breaks `position:sticky` in some mobile browsers.
- Drawer + overlay were rendered *inside* `<header>`, so the fixed drawer was positioned relative to the header, not the viewport. It appeared beside the page, behind the page, or clipped by the hero.
- Old mobile nav was `display:none` / `display:block` inside the header, so opening it expanded the header and looked like the menu moved back into the hero.
- Header overflowed at 360px: logo + currency (110px) + Register button + 2 icon buttons + hamburger + gaps = ~452px > 360px.
- Hero stats, hero float, search card (negative margin -28px + hero `overflow:hidden` clipped it), newsletter input (no `min-width:0`), and grids with fixed `280px + 1fr` all pushed the page sideways.

### Fixes (no content hidden)
- **1. Sticky:** `.site-header { position: sticky; top: 0; z-index: 1000; background: #fff; }` — NO `backdrop-filter`, NO `transform`, NO `filter` on the header. Topbar is hidden at ≤768px so the sticky header stays short.
- **2. Overflow:** Fixed at the source, NOT with `overflow-x:hidden` (which would hide content and can break sticky). Every flex/grid child got `min-width:0`, grids use `minmax(0,1fr)`, `flex-wrap: wrap` on hero stats / hero float / topbar / price-row, `overflow-wrap: break-word` on headings/prices, search-card margin changed from `-28px` to `+28px` and hero `overflow` changed from `hidden` to `visible` so the search card is not clipped. At ≤768px desktop header buttons are hidden (they live in the drawer), currency shrinks to 72-88px, logo subtitle hides at ≤390px, cards stack to 1 column with column actions, newsletter stacks.
- **3 + 4. Drawer:** `header.js` now appends drawer + overlay to `document.body` (portal), NOT inside `<header>`. Drawer is `position:fixed; right:0; top:0; bottom:0; width:min(340px,88vw); transform:translateX(105%) -> 0; z-index:2001`, overlay is `position:fixed; inset:0; z-index:2000`. Drawer sits OVER the page, never behind it, never beside it. Open: hamburger → drawer + overlay `.open`, `body.drawer-open` locks scroll, focus moves to ×. Close: ×, overlay click, Esc, or any drawer link (link still navigates).
- **5. Drawer links:** Real `<a href>` links, all visible: Home, Rent, Explore Locations, Compare (count), Saved (count), About, Contact, Saved, My Account, Book an Inspection, Sign In / Register (or Hi + My Account when logged in), Currency selector, phone + Contact in footer. Counted and checked by `mobile-test.html`.

### How to verify
- Open `mobile-test.html` in Chrome DevTools Device Toolbar at 360, 390, 768. It runs live checks: header `position:sticky`, no `backdrop-filter`, no horizontal overflow, no element wider than viewport, drawer is child of `<body>`, drawer `position:fixed` + z-index above header, drawer has 10+ links including all required links.
- Manual: at 360, page must not move sideways; scroll — header stays; tap ☰ — drawer slides over page with links; tap link / × / overlay / Esc — drawer closes; scroll to bottom — nothing cut off.

### Files changed in this fix
- `css/global.css` — overflow-safe base, no `overflow-x:hidden`
- `css/layout.css` — sticky header without backdrop-filter, drawer portal styles, hero/search/newsletter overflow fixes
- `css/responsive.css` — 360 / 390 / 768 fixes: header collapses, topbar hidden, cards stack, newsletter stacks
- `css/components.css` — Prompt 2 components + overflow-safe patches (price-row wrap, card min-width, etc.)
- `js/components/header.js` — drawer portalled to body, real links, open/close/focus/Esc
- `mobile-test.html` — NEW live verification page
- `css/style.css`, `js/components/index.js`, `js/components/property-card.js`, `js/components/ui.js` — restored to Prompt 2 canonical versions (the previous zip had _1 duplicates; this zip has only canonical names)

### Verification (static, before zip)
- Header CSS has `position:sticky` + `top:0`, no `backdrop-filter` on `.site-header`.
- `header.js` contains `document.body.appendChild(overlay)` + `document.body.appendChild(drawer)` and does NOT put drawer inside `<header>`.
- No `overflow-x:hidden` on `html`/`body` in `global.css` / `layout.css` / `responsive.css`.
- Drawer HTML contains all required hrefs.
- Breakpoints 360, 390, 768, 1024, 1440, 1920 present in `responsive.css`.
- All HTML pages use `#site-header` + `#site-footer` + `css/style.css`.


## Footer Fix — 360px / 390px / 768px (footer left edge aligns with all containers)

### What was wrong
- Footer is rendered by `js/components/footer.js` as:
  `<div class="container footer-grid">…</div>` + `<div class="container footer-bottom">…</div>`
  The footer element itself is the `.container`, not a child of it.
- `.footer-grid` had `padding: 48px 0 28px` and `.footer-bottom` had `padding: 18px 0`.
  Those shorthands set `padding-left: 0` and `padding-right: 0`, wiping out `.container`'s
  `20px` (desktop / 768px), `14px` (390px), `12px` (360px).
  So at 360 / 390 / 768 the footer content touched the left screen edge while every other
  `.container` was inset — the footer was not on the same straight line.
- Same pattern in `.topbar-inner { padding: 9px 0 }` (fixed too, even though topbar is hidden on mobile).
- `.container` itself used `padding: 0 20px` shorthand in `global.css` and `padding: 0 14px` / `0 12px`
  in `responsive.css`. At 390 / 360 that shorthand would also wipe the footer's `48px` top / `28px` bottom
  if it won the cascade, because `padding: 0 14px` includes `padding-top: 0`.

### Fix (no content hidden, no extra wrapper, no change to footer markup)
- **One owner for horizontal padding:** `.container` owns ONLY `padding-left` / `padding-right`.
  - `global.css`: `.container { padding-left: 20px; padding-right: 20px; }`
  - `responsive.css` 390px: `.container { padding-left: 14px; padding-right: 14px; }`
  - `responsive.css` 360px: `.container { padding-left: 12px; padding-right: 12px; }`
- **Footer / topbar own ONLY vertical padding:**
  - `.footer-grid { padding-top: 48px; padding-bottom: 28px; }` — no left/right
  - `.footer-bottom { padding-top: 18px; padding-bottom: 18px; }` — no left/right
  - `.topbar-inner { padding-top: 9px; padding-bottom: 9px; }` — no left/right
- Result, left edge / padding-left:
  - 360px: footer `12px` = main containers `12px`
  - 390px: footer `14px` = main containers `14px`
  - 768px: footer `20px` = main containers `20px`
  - Desktop: footer `20px` = main containers `20px`
  - Footer keeps `48px` top / `28px` bottom and footer-bottom keeps `18px` top — nothing is squashed.
- `footer.js` markup is unchanged. No new wrapper, no inline styles, no `margin-left` hack.

### How to verify
- Open `mobile-test.html` at 360, 390, 768. New checks 6–6g run live:
  6 footer grid exists, 6b footer-grid left == main container left (diff ≤1px),
  6c footer-bottom left == main left, 6d footer padding-left == main padding-left,
  6e padding-left is 12px / 14px / 20px for 360 / 390 / 768,
  6f–6g footer keeps 48px / 18px top padding.
- Manual: scroll to footer, compare footer logo x with the heading / header logo x above — they line up.
  At 360 the footer is 12px from the edge, not 0px.

### Files changed in this fix
- `css/global.css` — `.container` padding → left/right only
- `css/layout.css` — `.footer-grid`, `.footer-bottom`, `.topbar-inner` padding → top/bottom only + comments
- `css/responsive.css` — `.container` at 390 / 360 → left/right only
- `mobile-test.html` — new footer alignment checks 6–6g
- All other files are the Mobile Fix build, unchanged except this footer fix.


---

## Prompt 4 — Property Data Structure + Search Engine (Full Project Build)

This section is the ONLY addition to the uploaded README.md in this full-project zip.
All content above is preserved verbatim from the uploaded README.md.
See `README_PROMPT4.md` for full Prompt 4 documentation.

### What changed in Prompt 4

- `js/data/properties.js` — Replaced 18 listings with **36 sample properties** across **8 states**: Lagos (8), Abuja (5), Oyo / Ibadan (4), Rivers / Port Harcourt (4), Ogun (4), Enugu (4), Edo / Benin City (4), Kano (3). 31 rent + 5 sale. Every property has `isSampleData: true`. Full field set: id, slug, title, description, state, LGA, city, neighbourhood, address, lat/lng, type, category, price in NGN, frequency, beds, baths, toilets, size, furnishing, condition, amenities, electricity, water, security, parking, internet, verification, availability, image gallery, property-specific `chargesBreakdown`, agent, listing date.
- `js/data/locations.js` — Replaced 6 locations with **8 states** (added Ogun + Kano). Counts and averages now match the 36-property sample dataset.
- `js/utils/currency.js` — Central currency, NGN source of truth. Supports NGN, USD, GBP, EUR. `DEMO_RATES` are demonstration rates only, NOT live market rates.
- `js/utils/search.js` — NEW. Reusable search, filter, sort engine. Dataset stays separate from engine. All filters work together. See `README_PROMPT4.md` for API.
- `js/utils/finance.js` — NEW. Monthly equivalent (display only unless landlord offers monthly), disclosed upfront costs from property-specific fees, refundable vs non-refundable separation. NO universal agency / legal / caution percentages.
- `js/utils/index.js` — Updated barrel to also export `search.js` + `finance.js`.

### What did NOT change in Prompt 4

- No pages rebuilt. No MPA architecture changed. No listings interface built in this stage.
- All 14 HTML pages, all CSS, all other JS (components, pages, calculators, storage, helpers, toast) are byte-for-byte the same as uploaded, only reorganised into the `css/` + `js/` + `assets/` structure described in the original README.
- `README.md` above is preserved. This appendix + `README_PROMPT4.md` are the only README additions.
- `js/utils/calculators.js` `calcRental()` remains for old pages only. New code must use `js/utils/finance.js`.

### How to run this full project

```bash
# From the unzipped folder (where index.html is):
python3 -m http.server 8000
# open http://localhost:8000/index.html
```

Use a local server, not file:// — ES modules require http.

Demo login: any valid email or phone number and a password of 8+ characters. Credentials are not stored.

### How to verify Prompt 4

```bash
node test-prompt4.mjs
# Expected: 32 passed, 0 failed
```

### File counts in this full-project zip

- 14 HTML pages at root
- 11 CSS files in `css/` + `css/pages/`
- 31 JS files in `js/` (main + data 3 + utils 7 + components 7 + pages 14)
- 3 asset placeholder READMEs in `assets/`
- `README.md` (original + this appendix), `README_PROMPT4.md`, `test-prompt4.mjs`, `package.json`
- Total: 62 files (including READMEs, test, package)

All files are in this ONE zip. No separate Prompt 4-only zip is needed.


---

## Prompt 5 — Property Listings and Search Results Page (rent.html)

This section is the ONLY addition to the README.md in this Prompt 5 full-project zip.
All content above is preserved verbatim (original README + Prompt 4 appendix).
See `README_PROMPT5.md` for full Prompt 5 documentation.

### What changed in Prompt 5

- `rent.html` — Complete rewrite. Breadcrumb, heading, sample-data note, search bar, toolbar (count, sort, grid/list, map), active filter chips, map placeholder, filter sidebar on desktop / drawer on mobile, results, pagination, no-results, recently viewed.
- `js/pages/rent.js` — Complete rewrite. URL is source of truth (`rent.html?location=Lagos&bedrooms=3&minPrice=1000000`). All 15+ filters work together via the shared search engine. Pagination 12 per page. Active chips removable. Drawer, view switch, map toggle, save search. No SPA routing, `history.replaceState` with standard query params.
- `js/utils/search.js` — Added `condition`, `water`, `security`, `parking` filters. Fixed keyword search to NOT include agent name/agency (Lekki now 3, not 4). Added `verified`, `bedrooms`, `bathrooms`, `neighborhood`, `rentalFrequency` aliases, `beds-desc` / `name` sorts, new helpers for neighbourhoods / conditions / furnishing / frequencies / cities.
- `js/components/property-card.js` — FIX: Verification badge now reflects real `verificationStatus` (32 verified, 3 pending, 1 unverified). Before, every card showed “Verified”.
- `css/pages/rent.css` — NEW. All listings-page styles. Sidebar on desktop, left drawer + overlay on mobile (≤1024px). Grid / list view. Pagination. Map placeholder styling.
- `css/style.css` — Added `@import "./pages/rent.css";` only.
- `README_PROMPT5.md` + `test-prompt5.mjs` — New docs + tests.

### What did NOT change in Prompt 5

- No property details page work. `property-details.html` is unchanged and will be rebuilt in a later prompt.
- No map provider configured. Map button shows a clearly labelled placeholder, not a fake interactive map. No accurate positions claimed.
- Dataset unchanged: 36 sample properties, 8 states, all `isSampleData: true`.
- All other pages, CSS, and JS are unchanged except the files listed above.

### How to verify Prompt 5

```bash
python3 -m http.server 8000
# open http://localhost:8000/rent.html
# try: rent.html?location=Lagos&bedrooms=3&minPrice=1000000
# try: rent.html?q=Lekki&sort=price-asc
# try: rent.html?amenities=Swimming%20Pool,Gym&verified=1
node test-prompt5.mjs
# Expected: 75 passed, 0 failed
node test-prompt4.mjs
# Expected: 32 passed, 0 failed
```

### File counts in this Prompt 5 full-project zip

- 14 HTML pages, 12 CSS files (11 + rent.css), 31 JS files, 3 asset READMEs
- `README.md` (original + Prompt 4 + Prompt 5 appendices), `README_PROMPT4.md`, `README_PROMPT5.md`, `test-prompt4.mjs`, `test-prompt5.mjs`, `package.json`
- Total: 67 files. All files are in this ONE zip.


---

## Prompt 6 — Property Details and Inspection Discovery Page (property-details.html)

This section is the ONLY addition to the README.md in this Prompt 6 full-project zip.
All content above is preserved verbatim (original README + Prompt 4 + Prompt 5 appendices).
See `README_PROMPT6.md` for full Prompt 6 documentation.

### What changed in Prompt 6

- `property-details.html` — Complete rewrite. Breadcrumbs, title, location, ref, verification, price, favourite/compare/share/report, gallery, overview, description, amenities, utilities, finance, calculator, location, verification detail, agent, CTAs, similar, lightbox, share/report modals, not-found state.
- `js/pages/property-details.js` — Complete rewrite. Reads id from URL, no hardcoded property. Uses `getUpfrontCosts` / `calcMonthlyEquivalent` only. Gallery + lightbox + keyboard + swipe. Finance, verification, agent, similar, share/report.
- `js/utils/gallery.js` — NEW pure helpers: `categorizeImages`, `phoneToWhatsApp`, `buildWhatsAppLink`, `parseVerificationDetails`, `getSimilarProperties`, `affordabilityVerdict`.
- `css/pages/details.css` — Complete rewrite/expansion. Gallery, lightbox, overview, finance, calculator, verification, agent, location, modals, responsive.
- `js/utils/index.js` — Added `export * from "./gallery.js";` only.
- `README_PROMPT6.md` + `test-prompt6.mjs` — New docs + tests.

### What did NOT change in Prompt 6

- No other page rebuilt. Dataset unchanged: 36 sample properties, all `isSampleData: true`.
- No 360 tour or video invented. No photo categories invented. No contact details invented. No verification check invented beyond the checked label.
- `css/style.css` already imports `details.css`, so no change needed there.

### How to verify Prompt 6

```bash
python3 -m http.server 8000
# open http://localhost:8000/property-details.html?id=PROP001
# try: ?id=PROP010 (inspection in label)  ?id=PROP004 (sale)  ?id=PROP999 (not found)
node test-prompt6.mjs
# Expected: 120 passed, 0 failed
node test-prompt5.mjs
# Expected: 75 passed, 0 failed
node test-prompt4.mjs
# Expected: 32 passed, 0 failed
```

### File counts in this Prompt 6 full-project zip

- 14 HTML pages, 12 CSS files, 32 JS files (31 + gallery.js), 3 asset READMEs
- `README.md` (original + Prompt 4 + 5 + 6), `README_PROMPT4.md`, `README_PROMPT5.md`, `README_PROMPT6.md`, `test-prompt4.mjs`, `test-prompt5.mjs`, `test-prompt6.mjs`, `package.json`
- Total: 71 files. All files are in this ONE zip.


---

## Prompt 7 — Interactive Map and Nigerian Location Exploration (explore.html + location-details.html)

This section is the ONLY addition to the README.md in this Prompt 7 full-project zip.
All content above is preserved verbatim (original README + Prompt 4 + 5 + 6 appendices).
See `README_PROMPT7.md` for full Prompt 7 documentation.

### What changed in Prompt 7

- `js/data/locations.js` — EXTENDED. Keeps 8 LOCATIONS guides verbatim, adds NIGERIAN_STATES (36 states + FCT = 37, id + name + displayName + alias only), plus FCT helpers.
- `js/utils/locations.js` — NEW pure helpers: counts, price overview, categories, hierarchy, markers, Google Maps links, nearby, resolveLocationFromParams, explore filters.
- `js/config/map.js` — NEW: MAP_CONFIG provider null, isMapConfigured, activation steps for Leaflet / Google / Mapbox.
- `css/pages/explore.css` — NEW styles for explore + location-details only.
- `explore.html` + `js/pages/explore.js` — Complete rewrite. Search, state select (37), category chips, map/list layout, placeholder + embed + marker list + preview, state grid, neighbourhood grid, property previews.
- `location-details.html` + `js/pages/location-details.js` — Complete rewrite. Resolves from query params, no Lagos fallback, hierarchy, price overview (sample only), categories, neighbourhood info, no-claim box, map placeholder + embed, listings + tabs, nearby.
- `js/utils/index.js` — Added locations.js export only.
- `css/style.css` — Added explore.css import only.
- `README_PROMPT7.md` + `test-prompt7.mjs` — New docs + tests.

### What did NOT change in Prompt 7

- No other page rebuilt. Dataset PROPERTIES unchanged (36 sample properties).
- No interactive map provider faked. No API key invented. Placeholder + activation docs shown.
- No property coordinates fabricated. Markers only for properties with real numeric lat/lng.
- No neighbourhood statistics, crime, security, electricity, internet or market-average claims published.
- No descriptions/taglines/images/areas invented for 29 states without listings. No Estate/Street invented.

### Zip contents — Prompt 7 only

Per Prompt 7 request, this zip contains ONLY the Prompt 7 README + test. Prompt 4-6 per-prompt READMEs/tests are NOT included. Main README.md is preserved plus this Prompt 7 appendix.

### How to verify Prompt 7

```bash
python3 -m http.server 8000
# open http://localhost:8000/explore.html
# open http://localhost:8000/explore.html?state=Lagos
# open http://localhost:8000/location-details.html?state=Lagos
# open http://localhost:8000/location-details.html?neighbourhood=Ikoyi&state=Lagos
# open http://localhost:8000/location-details.html?state=Abia
node test-prompt7.mjs
# Expected: 128 passed, 0 failed
```

### File counts in this Prompt 7 full-project zip

- 14 HTML pages, 13 CSS files, 34 JS files (32 + locations.js utils + map config), 3 asset READMEs
- `README.md` (original + Prompt 4 + 5 + 6 + 7), `README_PROMPT7.md`, `test-prompt7.mjs`, `package.json`
- Total: 70 files. All files are in this ONE zip. Prompt 4-6 per-prompt READMEs/tests excluded per Prompt 7 instruction.


---

## Prompt 8 — Property Comparison, Favourites and Saved Searches (saved.html + compare.html)

This section is the ONLY addition to the README.md in this Prompt 8 full-project zip.
All content above is preserved verbatim (original README + Prompt 4 + 5 + 6 + 7 appendices).
See `README_PROMPT8.md` for full Prompt 8 documentation.

### What changed in Prompt 8

- `js/utils/compare.js` — NEW pure helpers: COMPARE_MAX via storage, missing vs negative, disclosed charges via `getUpfrontCosts` ONLY, `buildCompareRows`, `parseCompareIds`, share paths, `canAddToCompare`.
- `js/utils/share.js` — NEW: `shareLink` (native `navigator.share` with copy-link fallback), property/compare/saved-list URL builders, `copyToClipboard`.
- `js/utils/saved-searches.js` — NEW pure helpers: `cleanCriteria`, `buildSavedSearchLabel`, `describeSavedSearch`, `savedSearchToQueryString`, `savedSearchToRentUrl`, `createSavedSearch`, `sameCriteria`. Shape `{ id, name, criteria, createdAt, alertsEnabled: false }`.
- `css/pages/saved-compare.css` — NEW styles for saved + compare + saved searches only.
- `saved.html` + `js/pages/saved.js` — Complete rewrite. Saved grid with Share, Compare saved, Share saved list, shared-list banner, saved searches list with Rerun/Rename/Delete, no reload on clear.
- `compare.html` + `js/pages/compare.js` — Complete rewrite. Max 4, no duplicates, individual removal, clear all, picker, URL `?ids=` shared view, share comparison, 19-row table, missing vs negative legend.
- `js/utils/storage.js` — Compare max 3 → 4, `setCompare`, saved-search helpers with migration of old flat searches.
- `js/utils/index.js` — Added compare/share/saved-searches exports.
- `js/components/property-card.js` — Max 4 message, `showShare` Share button, `data-share` handler via `shareLink`.
- `js/pages/rent.js` — Save search now uses `createSavedSearch` + `cleanCriteria` + dedupe, prompts for name, toast says “No alerts will be sent.”
- `rent.html` — Note changed to “stored on this device, no alerts are sent.”
- `js/pages/property-details.js` — Compare toast max 3 → 4.
- `css/style.css` — Added saved-compare.css import only.
- `README_PROMPT8.md` + `test-prompt8.mjs` — New docs + tests.

### What did NOT change in Prompt 8

- No other page rebuilt. Dataset PROPERTIES unchanged (36 sample properties).
- No backend, no account sync, no real alerts. Everything is localStorage on this device.
- No property data invented. Missing shows “Not disclosed”, not a guessed value.
- No percentages invented for charges. Totals are sums of disclosed amounts.

### Zip contents — Prompt 8 only

Per Prompt 8 request, this zip contains ONLY the Prompt 8 README + test. Prompt 4-7 per-prompt READMEs/tests are NOT included. Main README.md is preserved plus this Prompt 8 appendix.

### How to verify Prompt 8

```bash
python3 -m http.server 8000
# open http://localhost:8000/rent.html
# save a property (heart), save a search (filters -> Save This Search)
# open http://localhost:8000/saved.html
# open http://localhost:8000/compare.html
# open http://localhost:8000/compare.html?ids=PROP001,PROP002
# open http://localhost:8000/saved.html?saved=PROP001,PROP002
# refresh saved.html / compare.html — saved, compare, searches persist
node test-prompt8.mjs
# Expected: 142 passed, 0 failed
```

### File counts in this Prompt 8 full-project zip

- 14 HTML pages, 14 CSS files, 39 JS files, 3 asset READMEs
- `README.md` (original + Prompt 4 + 5 + 6 + 7 + 8), `README_PROMPT8.md`, `test-prompt8.mjs`, `package.json`
- Total: 74 files. All files are in this ONE zip. Prompt 4-7 per-prompt READMEs/tests excluded per Prompt 8 instruction.
