// js/utils/gallery.js — PROMPT 6: Pure helpers for property details page.
// No DOM, no data. All functions are pure so they can be unit-tested.
// - categorizeImages: sample data has NO per-photo categories, so we do NOT invent them.
// - getSimilarProperties: location + price + type scoring, no invented relevance.
// - buildWhatsAppLink: derives wa.me from the agent phone in the dataset. No invented numbers.
// - parseVerificationDetails: maps the single verification.checked label to the four
//   verification rows WITHOUT implying a check that was not evidenced.
// - affordabilityVerdict: 30% guideline only, not approval.

export function categorizeImages(images = []) {
  const list = Array.isArray(images) ? images : [];
  const categories = [
    "Living room",
    "Bedrooms",
    "Kitchen",
    "Bathrooms",
    "Exterior",
    "Compound",
    "Neighbourhood",
  ];
  return {
    // No per-photo category is stored in the dataset, so every category count is 0.
    // The UI shows "All photos" with the real count and explains this.
    allCount: list.length,
    categories: categories.map((name) => ({ name, count: 0 })),
    note: "Photo categories are not provided in the sample data, so all photos are shown together under All photos. No photo is labelled as Living room, Bedrooms, Kitchen, Bathrooms, Exterior, Compound or Neighbourhood.",
    hasCategories: false,
  };
}

export function phoneToWhatsApp(phone) {
  if (!phone) return "";
  let digits = String(phone).replace(/\D/g, "");
  // Nigerian numbers in the dataset are +234... — keep as-is.
  // If a number starts with 0 (local format), convert 0 -> 234.
  if (digits.startsWith("0")) digits = "234" + digits.slice(1);
  return digits;
}

export function buildWhatsAppLink(agent, property, context = "I would like to ask about availability and arrange an inspection.") {
  const phone = agent?.phone || "";
  const digits = phoneToWhatsApp(phone);
  if (!digits) return { available: false, url: "", phoneDisplay: "", digits: "" };
  const propertyUrl = property?.id
    ? new URL(`property-details.html?id=${encodeURIComponent(property.id)}`, window.location.href).href
    : "";
  const text = [
    `Hi ${agent?.name || "there"}, I'm enquiring about "${property?.title || "this property"}"`,
    property?.id ? `Property reference: ${property.id}.` : "",
    propertyUrl ? `Property link: ${propertyUrl}` : "",
    String(context || "").trim(),
  ].filter(Boolean).join("\n");
  const url = `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  return { available: true, url, phoneDisplay: phone, digits };
}

export function buildWhatsAppContactLink(phone, message) {
  const digits = phoneToWhatsApp(phone);
  if (!digits) return { available: false, url: "", digits: "" };
  return {
    available: true,
    digits,
    url: `https://wa.me/${digits}?text=${encodeURIComponent(message)}`,
  };
}

export function parseVerificationDetails(property) {
  const v = property?.verification || {};
  const status = String(property?.verificationStatus || v.status || "").toLowerCase();
  const checked = String(v.checked || "").trim();
  const date = v.date || (status === "verified" || status === "pending" ? property?.listingDate || "" : "");
  const lower = checked.toLowerCase();
  const hasId = lower.includes("id");
  const hasTitle = lower.includes("title") || lower.includes("c of o") || lower.includes("r of o") || lower.includes("c/o") || lower.includes("r/o");
  const hasInspection = lower.includes("inspection") && !lower.includes("pending");
  const inspectionPending = lower.includes("inspection") && lower.includes("pending");
  const isVerified = status === "verified";
  // Listing details are never separately evidenced by the dataset.
  // The dataset only provides ONE checked label per property, not four separate checks.
  return {
    status,
    checked: checked || "Not stated",
    date,
    badge: v.badge || "",
    rows: [
      {
        label: "Identity verified",
        status: isVerified && hasId ? "supported" : "not-evidenced",
        evidence: isVerified && hasId ? `Checked label mentions ID: "${checked}".` : `Checked label "${checked}" does not separately evidence an identity check.`,
      },
      {
        label: "Ownership or letting authorisation documents checked",
        status: isVerified && hasTitle ? "supported" : "not-evidenced",
        evidence: isVerified && hasTitle ? `Checked label mentions Title / C of O / R of O: "${checked}".` : `Checked label "${checked}" does not separately evidence an ownership / authorisation check.`,
      },
      {
        label: "Physical property inspection completed",
        status: isVerified && hasInspection ? "supported" : "not-evidenced",
        evidence: inspectionPending
          ? `Checked label says inspection is pending: "${checked}".`
          : isVerified && hasInspection
            ? `Checked label mentions inspection: "${checked}".`
            : `Checked label "${checked}" does not separately evidence a physical inspection.`,
      },
      {
        label: "Listing details verified",
        status: "not-evidenced",
        evidence: `The dataset does not provide a separate listing-details check. Do not treat the overall badge as proof of this check.`,
      },
    ],
    disclaimer: "The overall badge reflects only the single checked label in the dataset. Only rows marked Supported are evidenced. Rows marked Not separately evidenced were not proven by the dataset.",
  };
}

export function getSimilarProperties(all = [], current, limit = 3) {
  if (!current) return [];
  const price = Number(current.price || 0);
  const scored = (all || [])
    .filter((p) => p.id !== current.id)
    .map((p) => {
      let score = 0;
      const reasons = [];
      if (p.state === current.state) { score += 2; reasons.push("Same state"); }
      if (p.lga === current.lga) { score += 2; reasons.push("Same LGA"); }
      if (p.neighbourhood === current.neighbourhood) { score += 3; reasons.push("Same neighbourhood"); }
      if (p.type === current.type) { score += 2; reasons.push("Same type"); }
      if (p.beds === current.beds) { score += 1; reasons.push(`${p.beds} beds`); }
      if (p.furnishing === current.furnishing) { score += 1; reasons.push(p.furnishing); }
      if (price > 0) {
        const diff = Math.abs(Number(p.price) - price) / price;
        if (diff <= 0.3) { score += 2; reasons.push("Price within 30%"); }
        else if (diff <= 0.6) { score += 1; reasons.push("Price within 60%"); }
      }
      if (p.category === current.category) { score += 1; reasons.push(current.category === "sale" ? "For Sale" : "For Rent"); }
      return { p, score, reasons };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return new Date(b.p.listingDate || 0) - new Date(a.p.listingDate || 0);
    });
  return scored.slice(0, limit).map(({ p, score, reasons }) => ({ ...p, _similarScore: score, _similarReasons: reasons }));
}

export function affordabilityVerdict(monthlyEquivalent, monthlyIncome) {
  if (monthlyEquivalent == null || !monthlyIncome || Number(monthlyIncome) <= 0) return null;
  const monthly = Number(monthlyEquivalent);
  const income = Number(monthlyIncome);
  const threshold = Math.round(income * 0.3);
  const diff = threshold - monthly;
  let verdict = "over";
  let message = `At 30% of income (${threshold.toLocaleString("en-NG")} / month), this home is over the guideline by ${Math.abs(diff).toLocaleString("en-NG")} / month.`;
  if (monthly <= threshold) {
    verdict = "affordable";
    message = `At 30% of income (${threshold.toLocaleString("en-NG")} / month), the monthly equivalent fits with ${diff.toLocaleString("en-NG")} / month to spare.`;
  } else if (monthly <= threshold * 1.2) {
    verdict = "tight";
    message = `This home is slightly over the 30% guideline (over by ${Math.abs(diff).toLocaleString("en-NG")} / month) but within 20% above it.`;
  }
  return { monthly, income, threshold, diff, verdict, message };
}
