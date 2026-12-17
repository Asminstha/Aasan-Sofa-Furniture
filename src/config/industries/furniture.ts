import type { IndustryConfig } from "../types";

export const furnitureIndustry: IndustryConfig = {
  id: "furniture-aasan",

  business: {
    legalName: "Aasan Sofa & Furniture Pvt. Ltd.",
    shortName: "Aasan",
    tagline: "Factory Direct Furniture. Crafted for Your Space.",
    positioning: "Furniture Crafted Around Your Life.",
    supportingCopy:
      "Factory-direct sofas and furniture, thoughtfully crafted for modern Nepalese homes.",
    heroEyebrow: "Factory-Direct · Kathmandu, Nepal",
    primaryCtaLabel: "Build Your Sofa",
    address: {
      line1: "Nepaltar, Balaju, Tarakeshwar",
      line2: "Kathmandu, Nepal",
      note: "Approximately 300 meters from the Ring Road, near Astanarayan Hall.",
      full: "Nepaltar, Balaju, Tarakeshwar, Kathmandu, Nepal",
    },
    phone: {
      primary: "+977 981-5249787",
      primaryRaw: "9779815249787",
      alternate: "+977 980-1142225",
      alternateRaw: "9779801142225",
    },
    email: "saajhabazaar@gmail.com",
    social: {
      facebook:
        "https://www.facebook.com/p/Aasan-Sofa-Furniture-Pvt-Ltd-61565375206790/",
      instagram: "https://instagram.com/aasansofa",
      instagramHandle: "@aasansofa",
    },
  },

  seo: {
    siteName: "Aasan Sofa & Furniture",
    defaultTitle:
      "Aasan Sofa & Furniture Pvt. Ltd. | Factory-Direct Sofa Manufacturer, Kathmandu",
    defaultDescription:
      "Factory-direct sofa and furniture manufacturer in Kathmandu, Nepal. Custom Chesterfield, L-Shape, and modular sofas built on our workshop floor. Free Kathmandu Valley delivery.",
    siteUrl: "https://www.aasansofa.com",
    keywords: [
      "sofa manufacturer Nepal",
      "sofa furniture Kathmandu",
      "custom sofa Kathmandu",
      "L-shape sofa Nepal",
      "Chesterfield sofa Nepal",
      "modular sofa Nepal",
      "furniture manufacturer Kathmandu",
      "custom furniture Nepal",
      "factory direct furniture Nepal",
    ],
    schemaType: "FurnitureStore",
    schemaLocality: "Kathmandu",
    schemaCountry: "NP",
  },

  theme: {
    colors: {
      ivory: "#F6F1E7",
      ivoryDeep: "#EFE7D8",
      char: "#1B1815",
      charSoft: "#2A2521",
      clay: "#A6461F",
      clayDeep: "#8A3717",
      clayLight: "#C97645",
      brass: "#A9863E",
      brassLight: "#CDAE73",
      beige: "#E4D9C4",
      line: "#DCD0BA",
      ink: "#211D18",
      inkSoft: "#55504A",
    },
    fontDisplay: '"Fraunces", ui-serif, Georgia, serif',
    fontBody: '"Manrope", ui-sans-serif, system-ui, sans-serif',
    fontImportUrl:
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap",
  },

  terminology: {
    catalogLabel: "Collection",
    catalogItemLabel: "Sofa",
    customPageLabel: "Custom Furniture",
    customPageSlug: "custom-furniture",
  },

  nav: [
    { label: "Home", to: "/" },
    { label: "Collection", to: "/collection" },
    { label: "Custom Furniture", to: "/custom-furniture" },
    { label: "Configurator", to: "/configurator" },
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
    toolLabel: "Configurator",
    toolSlug: "configurator",
    heroTitle: "Build your sofa, seat by seat.",
    heroDescription:
      "Choose a layout, seat count, and material — your estimate updates instantly. When you're ready, send it straight to our team on WhatsApp.",

    variantLabel: "Layout",
    variants: [
      { id: "l-shape", label: "L-Shape" },
      { id: "chesterfield", label: "Chesterfield" },
      { id: "u-shape", label: "U-Shape" },
      { id: "modular", label: "Modular Sectional" },
    ],

    quantityLabel: "Number of seats",
    quantityUnitLabel: "seat",
    quantityMin: 2,
    quantityMax: 12,
    quantityDefault: 6,
    baseRatePerUnit: 6000,

    optionGroupLabel: "Material",
    options: [
      {
        id: "fabric",
        label: "Standard Fabric",
        description: "Durable woven upholstery in a soft neutral finish.",
        type: "multiplier",
        value: 1.0,
        swatch: "#C9BBA0",
        detail:
          "A durable woven upholstery finished in soft neutral tones — the practical, everyday choice for busy households.",
        care: "Vacuum weekly, spot clean spills immediately with a damp cloth.",
      },
      {
        id: "velvet",
        label: "Premium Velvet",
        description: "Rich, deep-pile velvet with a soft tactile finish.",
        type: "multiplier",
        value: 1.25,
        swatch: "#6E3B3B",
        detail:
          "A rich, deep-pile velvet with a soft tactile finish that catches light beautifully across every seam.",
        care: "Brush in the direction of the pile, avoid direct sunlight for long periods.",
      },
      {
        id: "leather",
        label: "Luxury Leather",
        description: "Supple top-grain leather for a refined, lasting feel.",
        type: "flatAdd",
        value: 15000,
        swatch: "#3A2A20",
        detail:
          "Supple top-grain leather that develops a natural patina over time — refined, resilient, and built to last.",
        care: "Wipe with a dry cloth weekly, condition every 6–12 months.",
      },
    ],

    fulfillmentLabel: "Delivery location",
    fulfillment: [
      {
        id: "valley",
        label: "Kathmandu Valley",
        fee: 0,
        description: "Complimentary home delivery, assembly & placement.",
      },
      {
        id: "outside",
        label: "Outside Kathmandu Valley",
        fee: 5000,
        description: "Managed logistics available country-wide across Nepal.",
      },
    ],

    currencyCode: "NPR",
    currencyLocale: "en-IN",
  },
};
