import type { IndustryConfig } from "../types";

/**
 * EXAMPLE CONFIG — demonstrates reusing this template for a salon/spa business.
 * Swap the placeholder details for a real client, then point
 * `src/config/activeIndustry.ts` at this file to go live with it.
 */
export const salonIndustry: IndustryConfig = {
  id: "salon-example",

  business: {
    legalName: "Glow Studio Salon & Spa Pvt. Ltd.",
    shortName: "Glow Studio",
    tagline: "Look After Yourself, Properly.",
    positioning: "Care That Shows.",
    supportingCopy:
      "A modern salon and spa offering hair, skin, and wellness treatments in the heart of Lalitpur.",
    heroEyebrow: "Salon & Spa · Lalitpur, Nepal",
    primaryCtaLabel: "Book Your Visit",
    address: {
      line1: "Jhamsikhel",
      line2: "Lalitpur, Nepal",
      note: "Walk-ins welcome, appointments recommended on weekends.",
      full: "Jhamsikhel, Lalitpur, Nepal",
    },
    phone: {
      primary: "+977 981-0000000",
      primaryRaw: "9779810000000",
    },
    email: "hello@glowstudio.example",
    social: {
      facebook: "https://www.facebook.com/example",
      instagram: "https://instagram.com/example",
      instagramHandle: "@glowstudio",
    },
  },

  seo: {
    siteName: "Glow Studio Salon & Spa",
    defaultTitle: "Glow Studio Salon & Spa | Hair, Skin & Wellness in Lalitpur",
    defaultDescription:
      "A modern salon and spa in Jhamsikhel, Lalitpur offering hair, skin, and wellness treatments.",
    siteUrl: "https://www.glowstudio.example",
    keywords: [
      "salon Lalitpur",
      "spa Kathmandu",
      "hair salon Jhamsikhel",
      "skin treatment Nepal",
    ],
    schemaType: "HairSalon",
    schemaLocality: "Lalitpur",
    schemaCountry: "NP",
  },

  theme: {
    colors: {
      ivory: "#F8F3F1",
      ivoryDeep: "#F0E5E1",
      char: "#241C1E",
      charSoft: "#332728",
      clay: "#B15E63",
      clayDeep: "#8F454A",
      clayLight: "#D18C90",
      brass: "#A98F6B",
      brassLight: "#CBB593",
      beige: "#E8D9D2",
      line: "#DFC9C3",
      ink: "#241C1E",
      inkSoft: "#5C4A4B",
    },
    fontDisplay: '"Fraunces", ui-serif, Georgia, serif',
    fontBody: '"Manrope", ui-sans-serif, system-ui, sans-serif',
    fontImportUrl:
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap",
  },

  terminology: {
    catalogLabel: "Services",
    catalogItemLabel: "Treatment",
    customPageLabel: "Custom Treatments",
    customPageSlug: "custom-furniture",
  },

  nav: [
    { label: "Home", to: "/" },
    { label: "Services", to: "/collection" },
    { label: "Custom Treatments", to: "/custom-furniture" },
    { label: "Booking Calculator", to: "/configurator" },
    { label: "Gallery", to: "/gallery" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],

  features: {
    gallery: true,
    testimonials: true,
    materialsShowcase: true,
    updatesBand: true,
    customPage: true,
  },

  quote: {
    enabled: true,
    toolLabel: "Booking Calculator",
    toolSlug: "configurator",
    heroTitle: "Plan your visit, session by session.",
    heroDescription:
      "Choose a service category, number of sessions, and treatment level — your estimate updates instantly. Confirm your booking on WhatsApp.",

    variantLabel: "Service Category",
    variants: [
      { id: "hair", label: "Hair" },
      { id: "skin", label: "Skin" },
      { id: "spa", label: "Spa & Massage" },
      { id: "bridal", label: "Bridal Package" },
    ],

    quantityLabel: "Number of sessions",
    quantityUnitLabel: "session",
    quantityMin: 1,
    quantityMax: 10,
    quantityDefault: 1,
    baseRatePerUnit: 2500,

    optionGroupLabel: "Treatment Level",
    options: [
      {
        id: "essential",
        label: "Essential",
        description: "Core treatment with standard products.",
        type: "multiplier",
        value: 1.0,
        swatch: "#D18C90",
      },
      {
        id: "signature",
        label: "Signature",
        description: "Extended treatment with premium products.",
        type: "multiplier",
        value: 1.35,
        swatch: "#B15E63",
      },
      {
        id: "luxe",
        label: "Luxe",
        description: "Full experience with senior stylist/therapist.",
        type: "flatAdd",
        value: 3500,
        swatch: "#5C2E30",
      },
    ],

    fulfillmentLabel: "Location",
    fulfillment: [
      {
        id: "studio",
        label: "In-Studio",
        fee: 0,
        description: "Visit us at Jhamsikhel.",
      },
      {
        id: "home",
        label: "Home Visit",
        fee: 2000,
        description: "Our team comes to you, within Kathmandu Valley.",
      },
    ],

    currencyCode: "NPR",
    currencyLocale: "en-IN",
  },
};
