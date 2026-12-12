/* =========================================================
   CLINIC SETTINGS: fill these in and the whole site updates.
   ========================================================= */
export const CLINIC = {
  phone: "+91 6366651951",
  secondaryPhone: "+91 6366651303",
  whatsapp: "",    // e.g. "919876543210"     (country code + number, digits only)
  address: "Ganesh Colony, Hubballi, 4th Cross Road, Adarsh Nagar, Hubli-580024, Karnataka",
  hours: "11 AM–4 PM, 5 PM–8 PM",
  mapsQuery: "",   // what to search on Google Maps, usually the address or "Koti Ayurvedalaya, City"
  instagram: "",   // full Instagram profile link
  facebook: "",    // full Facebook page link

  splashMs: 2400,     // how long the splash screen stays (milliseconds)
  popupDelayMs: 15000, // delay from page opening to the automatic appointment popup
};

export const digits = (s) => (s || "").replace(/\D/g, "");

const toTelHref = (phone) => {
  const tel = digits(phone);
  return tel ? "tel:+" + (tel.length === 10 ? "91" + tel : tel) : null;
};
export const telHref = toTelHref(CLINIC.phone);
export const phoneContacts = [CLINIC.phone, CLINIC.secondaryPhone]
  .filter(Boolean)
  .map((number) => ({ number, href: toTelHref(number) }));

const waNumber = digits(CLINIC.whatsapp);
export const hasWhatsApp = Boolean(waNumber);
export const waUrl = (text) =>
  "https://wa.me/" + waNumber + (text ? "?text=" + encodeURIComponent(text) : "");

export const mapsQuery = CLINIC.mapsQuery || CLINIC.address;
export const mapsHref = mapsQuery
  ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQuery)
  : null;
export const mapsEmbed = mapsQuery
  ? "https://www.google.com/maps?q=" + encodeURIComponent(mapsQuery) + "&output=embed"
  : null;
