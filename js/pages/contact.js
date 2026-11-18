// pages/contact.js — demo enquiry form and configured WhatsApp contact.
import { initPage, mountContactForm } from "../components/index.js";
import { PROPERTIES } from "../data/index.js";
import { CONTACT_WHATSAPP_PHONE } from "../config/contact.js";
import { buildWhatsAppContactLink, buildWhatsAppLink, getParams } from "../utils/index.js";

initPage("contact");
const params = getParams();
const propertyReference = (params.get("propertyReference") || params.get("id") || "").trim();
const property = PROPERTIES.find((item) => item.id.toLowerCase() === propertyReference.toLowerCase());
mountContactForm(document.getElementById("contactFormMount"), {
  propertyReference,
  lockPropertyReference: Boolean(propertyReference),
  showCategory: true,
});

const contactLink = document.getElementById("contactWhatsApp");
const whatsapp = property
  ? buildWhatsAppLink({ name: "NaijaHomes", phone: CONTACT_WHATSAPP_PHONE }, property, "I have a question for the NaijaHomes team.")
  : buildWhatsAppContactLink(
    CONTACT_WHATSAPP_PHONE,
    `Hello NaijaHomes, I have a question.${propertyReference ? ` Property reference: ${propertyReference}.` : ""}`,
  );
if (contactLink && whatsapp.available) {
  contactLink.href = whatsapp.url;
  contactLink.textContent = `Open WhatsApp to ${CONTACT_WHATSAPP_PHONE}`;
  contactLink.hidden = false;
  document.getElementById("contactWhatsAppUnavailable").hidden = true;
  contactLink.target = "_blank";
  contactLink.rel = "noopener";
} else if (contactLink) {
  contactLink.removeAttribute("href");
  contactLink.hidden = true;
  document.getElementById("contactWhatsAppUnavailable").hidden = false;
  contactLink.setAttribute("aria-disabled", "true");
}
