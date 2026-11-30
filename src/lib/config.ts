import raw from "@/config/business.config.json";

// NOTE: NEXT_PUBLIC_* variables must be referenced literally so Next.js can inline them in the browser bundle.
const digits = (v: string) => v.replace(/\D/g, "");

export const config = {
  ...raw,
  contact: {
    ...raw.contact,
    phone: process.env.NEXT_PUBLIC_PHONE || raw.contact.phone,
    whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || raw.contact.whatsapp),
    email: process.env.NEXT_PUBLIC_EMAIL || raw.contact.email,
  },
  website: {
    ...raw.website,
    url: (process.env.NEXT_PUBLIC_SITE_URL || raw.website.url).replace(/\/$/, ""),
  },
};

export type Config = typeof config;
export type Product = (typeof raw.products.items)[number];

export const telHrefFor = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const telHref = telHrefFor(config.contact.phone);

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${config.location.area}, ${config.location.city} ${config.location.pincode}`
)}&output=embed`;

export const mapsLink =
  config.location.googleMapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${config.location.area}, ${config.location.city} ${config.location.pincode}`
  )}`;
