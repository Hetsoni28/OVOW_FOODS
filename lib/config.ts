// Canonical site URL used for metadata, JSON-LD, sitemap and robots.
// Set NEXT_PUBLIC_SITE_URL when a custom domain goes live.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ovowfoods.com").replace(/\/$/, "");

// Central company config — change these before going to production
export const COMPANY_CONFIG = {
  whatsapp: "917567566214", // Replace with real WhatsApp number (country code + number, no +)
  phone: "+91 75675 66214",  // Replace with real phone
  email: "hello@ovowfoods.com", // Replace with real email
  name: "OVOW FOODS",
  upiId: process.env.NEXT_PUBLIC_UPI_ID || "your-upi-id@bank",
  instagram: "https://instagram.com/ovowfoods",
  facebook: "https://www.facebook.com/share/1EWiUiZRps/",
  address: "Ahmedabad, Gujarat",
  // Google Maps listing (Google Business Profile) — exact kitchen location
  geo: { lat: 23.0825152, lng: 72.5397071 },
  mapsUrl: "https://maps.google.com/?cid=13937427341773247930",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=23.0825152,72.5397071",
  hours: "Open · Closes 4 am",
} as const;
