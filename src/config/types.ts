// ============================================================================
// INDUSTRY CONFIG TYPES
// This is the abstraction layer that lets this codebase serve as a template
// for any local-service or product business, not just furniture.
//
// One business = one file in `src/config/industries/`, implementing
// `IndustryConfig`. Switching the whole site to a different business is a
// one-line change in `src/config/activeIndustry.ts`.
// ============================================================================

export interface BusinessInfo {
  legalName: string;
  shortName: string;
  tagline: string;
  positioning: string;
  supportingCopy: string;
  /** Small uppercase label above the hero headline, e.g. "Factory-Direct · Kathmandu, Nepal" */
  heroEyebrow: string;
  /** Primary hero CTA button label, e.g. "Build Your Sofa" / "Book Your Visit" */
  primaryCtaLabel: string;
  address: {
    line1: string;
    line2: string;
    note: string;
    full: string;
  };
  phone: {
    primary: string;
    primaryRaw: string;
    alternate?: string;
    alternateRaw?: string;
  };
  email: string;
  social: {
    facebook?: string;
    instagram?: string;
    instagramHandle?: string;
  };
}

export interface SeoConfig {
  siteName: string;
  defaultTitle: string;
  defaultDescription: string;
  siteUrl: string;
  keywords: string[];
  /**
   * A valid schema.org type. This directly affects how AI answer engines
   * and Google interpret the business — pick the closest match:
   * FurnitureStore, Restaurant, HairSalon, MedicalClinic, RealEstateAgent,
   * ProfessionalService, LocalBusiness (generic fallback), etc.
   */
  schemaType: string;
  schemaLocality: string;
  schemaCountry: string;
}

export interface ThemeConfig {
  colors: {
    ivory: string;
    ivoryDeep: string;
    char: string;
    charSoft: string;
    clay: string;
    clayDeep: string;
    clayLight: string;
    brass: string;
    brassLight: string;
    beige: string;
    line: string;
    ink: string;
    inkSoft: string;
  };
  fontDisplay: string;
  fontBody: string;
  /** Google Fonts URL, or empty string to rely on system fonts only. */
  fontImportUrl: string;
}

/** A single selectable pricing option within an option group (e.g. one material, one menu tier). */
export interface PricingOption {
  id: string;
  label: string;
  description: string;
  type: "multiplier" | "flatAdd";
  value: number;
  /** Optional hex color swatch, shown as a small circle in the picker UI. */
  swatch?: string;
  /** Longer-form copy for the showcase panel, shown when this option is active. */
  detail?: string;
  /** Optional care/maintenance note, shown in the showcase panel. */
  care?: string;
}

/** A fulfillment/logistics choice that adds a flat fee (delivery, booking type, dine-in vs takeaway). */
export interface FulfillmentOption {
  id: string;
  label: string;
  fee: number;
  description: string;
}

/** A style/category variant with no price effect on its own (sofa layout, service package, menu style). */
export interface VariantOption {
  id: string;
  label: string;
}

/**
 * Generic quote-building engine config. This single shape can express:
 *  - Furniture: variant = layout, quantity = seats, options = material, fulfillment = delivery zone
 *  - Restaurant/Catering: variant = event type, quantity = guests, options = menu tier, fulfillment = dine-in/delivery
 *  - Salon/Spa: variant = service category, quantity = sessions, options = treatment tier, fulfillment = in-studio/home visit
 *  - Clinic/Consulting: variant = consultation type, quantity = sessions, options = plan tier, fulfillment = in-person/remote
 */
export interface QuoteConfig {
  enabled: boolean;
  toolLabel: string; // e.g. "Configurator", "Order Builder", "Booking Calculator"
  toolSlug: string; // route slug, e.g. "configurator"
  heroTitle: string;
  heroDescription: string;

  variantLabel: string; // e.g. "Layout", "Package", "Service Type"
  variants: VariantOption[];

  quantityLabel: string; // e.g. "Seats", "Guests", "Sessions"
  quantityUnitLabel: string; // e.g. "seat", "guest", "session" (singular, used in summaries)
  quantityMin: number;
  quantityMax: number;
  quantityDefault: number;
  baseRatePerUnit: number;

  optionGroupLabel: string; // e.g. "Material", "Menu Tier", "Treatment Level"
  options: PricingOption[];

  fulfillmentLabel: string; // e.g. "Delivery", "Booking Type", "Location"
  fulfillment: FulfillmentOption[];

  currencyCode: string; // "NPR"
  currencyLocale: string; // "en-IN"
}

export interface NavLinkConfig {
  label: string;
  to: string;
}

/** Toggle which optional page sections/pages this business needs. */
export interface FeatureToggles {
  gallery: boolean;
  testimonials: boolean;
  materialsShowcase: boolean;
  updatesBand: boolean;
  customPage: boolean;
}

export interface TerminologyConfig {
  /** "Collection" / "Menu" / "Services" — used as the catalog page title */
  catalogLabel: string;
  /** "Sofa" / "Dish" / "Service" — singular item noun */
  catalogItemLabel: string;
  /** "Custom Furniture" / "Catering Packages" / "Custom Treatments" — the bespoke/about-the-craft page */
  customPageLabel: string;
  customPageSlug: string;
}

export interface IndustryConfig {
  id: string;
  business: BusinessInfo;
  seo: SeoConfig;
  theme: ThemeConfig;
  terminology: TerminologyConfig;
  nav: NavLinkConfig[];
  features: FeatureToggles;
  quote: QuoteConfig;
}
