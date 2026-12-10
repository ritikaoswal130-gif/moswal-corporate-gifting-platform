/** Single source of truth for business details (footer, contact page, SEO, emails). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

const addressLine = "28A, Old Pune Mumbai Road, Shivajinagar";

export const business = {
  name: "M Oswal Marketing",
  legalName: "M. Oswal Marketing",
  tagline: "Premium corporate gifting solutions since 1989",
  foundingYear: 1989,
  email: "moswalm@gmail.com",
  phones: [
    { display: "+91 98225 13458", tel: "+919822513458" },
    { display: "+91 97622 92728", tel: "+919762292728" },
  ],
  whatsapp: "919822513458",
  address: {
    street: addressLine,
    locality: "Pune",
    region: "Maharashtra",
    postalCode: "411003",
    country: "IN",
    countryName: "India",
  },
} as const;

export const fullAddress = `${business.address.street}, ${business.address.locality} - ${business.address.postalCode}, ${business.address.region}, ${business.address.countryName}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `M Oswal Marketing, ${fullAddress}`
)}`;

export const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
  "Hello M Oswal Marketing, I would like to enquire about corporate gifts."
)}`;
