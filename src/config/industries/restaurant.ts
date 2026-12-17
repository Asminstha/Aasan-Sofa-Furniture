import type { IndustryConfig } from "../types";

/**
 * EXAMPLE CONFIG — demonstrates reusing this template for a catering business.
 * Swap the placeholder details for a real client, then point
 * `src/config/activeIndustry.ts` at this file to go live with it.
 */
export const restaurantIndustry: IndustryConfig = {
  id: "restaurant-example",

  business: {
    legalName: "Basera Kitchen & Catering Pvt. Ltd.",
    shortName: "Basera",
    tagline: "Home-Style Catering for Every Occasion.",
    positioning: "Real Food, Cooked for Your Guests.",
    supportingCopy:
      "Full-service catering for weddings, corporate events, and family gatherings across Kathmandu.",
    heroEyebrow: "Full-Service Catering · Kathmandu, Nepal",
    primaryCtaLabel: "Plan Your Event",
    address: {
      line1: "Kalanki, Kathmandu",
      line2: "Kathmandu, Nepal",
      note: "Kitchen visits by appointment only.",
      full: "Kalanki, Kathmandu, Nepal",
    },
    phone: {
      primary: "+977 980-0000000",
      primaryRaw: "9779800000000",
    },
    email: "hello@baserakitchen.example",
    social: {
      facebook: "https://www.facebook.com/example",
      instagram: "https://instagram.com/example",
      instagramHandle: "@baserakitchen",
    },
  },

  seo: {
    siteName: "Basera Kitchen & Catering",
    defaultTitle: "Basera Kitchen & Catering | Event Catering in Kathmandu",
    defaultDescription:
      "Full-service catering for weddings, corporate events, and family gatherings in Kathmandu, Nepal.",
    siteUrl: "https://www.baserakitchen.example",
    keywords: [
      "catering Kathmandu",
      "wedding catering Nepal",
      "event catering Kathmandu",
      "corporate catering Nepal",
    ],
    schemaType: "Restaurant",
    schemaLocality: "Kathmandu",
    schemaCountry: "NP",
  },

  theme: {
    colors: {
      ivory: "#FBF6EE",
      ivoryDeep: "#F3E9D8",
      char: "#26201A",
      charSoft: "#332B22",
      clay: "#B4531E",
      clayDeep: "#8F3F13",
      clayLight: "#D97A3F",
      brass: "#7A8C4A",
      brassLight: "#A3B679",
      beige: "#EADFC7",
      line: "#E1D2B4",
      ink: "#26201A",
      inkSoft: "#5C5142",
    },
    fontDisplay: '"Fraunces", ui-serif, Georgia, serif',
    fontBody: '"Manrope", ui-sans-serif, system-ui, sans-serif',
    fontImportUrl:
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap",
  },

  terminology: {
    catalogLabel: "Menu",
    catalogItemLabel: "Dish",
    customPageLabel: "Custom Catering",
    customPageSlug: "custom-catering",
  },

  nav: [
    { label: "Home", to: "/" },
    { label: "Menu", to: "/collection" },
    { label: "Custom Catering", to: "/custom-furniture" },
    { label: "Order Builder", to: "/configurator" },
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
    toolLabel: "Order Builder",
    toolSlug: "configurator",
    heroTitle: "Build your event menu, guest by guest.",
    heroDescription:
      "Choose an event type, guest count, and menu tier — your estimate updates instantly. Send it to our team on WhatsApp to confirm your date.",

    variantLabel: "Event Type",
    variants: [
      { id: "wedding", label: "Wedding" },
      { id: "corporate", label: "Corporate Event" },
      { id: "birthday", label: "Birthday / Family" },
      { id: "small-gathering", label: "Small Gathering" },
    ],

    quantityLabel: "Number of guests",
    quantityUnitLabel: "guest",
    quantityMin: 20,
    quantityMax: 500,
    quantityDefault: 100,
    baseRatePerUnit: 850,

    optionGroupLabel: "Menu Tier",
    options: [
      {
        id: "classic",
        label: "Classic Menu",
        description: "A well-rounded Nepali/Continental buffet spread.",
        type: "multiplier",
        value: 1.0,
        swatch: "#D9C9A0",
      },
      {
        id: "premium",
        label: "Premium Menu",
        description: "Expanded courses with live counters.",
        type: "multiplier",
        value: 1.4,
        swatch: "#B4531E",
      },
      {
        id: "luxury",
        label: "Luxury Menu",
        description: "Chef's tasting menu with premium ingredients.",
        type: "flatAdd",
        value: 45000,
        swatch: "#5C4A2E",
      },
    ],

    fulfillmentLabel: "Service Type",
    fulfillment: [
      {
        id: "venue",
        label: "At Your Venue",
        fee: 0,
        description: "Full setup, service staff, and cleanup included.",
      },
      {
        id: "delivery",
        label: "Delivery Only",
        fee: 3000,
        description: "Food delivered, no on-site service staff.",
      },
    ],

    currencyCode: "NPR",
    currencyLocale: "en-IN",
  },
};
