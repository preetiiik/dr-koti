/* =========================================================
   CLINIC SETTINGS: fill these in and the whole site updates.
   ========================================================= */
export const CLINIC = {
  phone: "+91 6366651951",
  secondaryPhone: "+91 6366651303",
  email: "kotiayurvedalaya@gmail.com",
  whatsapp: "",    // e.g. "919876543210"     (country code + number, digits only)
  address: "TF-33, Pride Icon, Gokul Rd, Chaitanya Nagar, Rajendra Nagar, Hubballi, Karnataka 580030",
  hours: "Monday to Saturday: 11 AM–4 PM, 5 PM–8 PM. Sunday: By Appointment.",
  mapsQuery: "Koti Ayurvedalaya",
  mapsPlaceUrl: "https://www.google.com/maps/place/Koti+Ayurvedalaya/@15.3498403,75.1105567,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb8d7521dfd83d5:0xace87f6ac04e2bc1!8m2!3d15.3498351!4d75.1131316!16s%2Fg%2F11p7hbr725?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  instagram: "https://www.instagram.com/koti_ayurvedalaya/?utm_source=qr&r=nametag",
  facebook: "",    // full Facebook page link
  twitter: "",     // full Twitter/X profile link
  youtube: "https://youtube.com/@drkotisayurvedalaya?si=kZTOEY5mrSb4lF5O",
  linkedin: "",    // full LinkedIn profile or page link

  splashMs: 5000,     // how long the splash screen stays (milliseconds)
  popupDelayMs: 90000, // delay after page load before the automatic appointment popup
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

const waNumber = digits(CLINIC.whatsapp || CLINIC.phone);
export const hasWhatsApp = Boolean(waNumber);
export const waUrl = (text) =>
  "https://wa.me/" + waNumber + (text ? "?text=" + encodeURIComponent(text) : "");

export const mapsQuery = CLINIC.mapsQuery || CLINIC.address;
export const mapsHref = CLINIC.mapsPlaceUrl || (mapsQuery
  ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQuery)
  : null);
export const mapsEmbed = mapsQuery
  ? "https://www.google.com/maps?q=" + encodeURIComponent(mapsQuery) + "&output=embed"
  : null;
