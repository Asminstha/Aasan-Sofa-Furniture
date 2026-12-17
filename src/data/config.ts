// ============================================================================
// CONFIG ADAPTER
//
// This file no longer hardcodes business data — it derives everything from
// the active industry config (`src/config/activeIndustry.ts`), which is the
// real source of truth. Kept as a thin adapter so existing component imports
// (`business`, `whatsapp`, `seo`) don't need to change across the app.
//
// To swap this whole site to a different business, edit
// `src/config/activeIndustry.ts` — not this file.
// ============================================================================

import { industry } from "../config/activeIndustry";
import type { FulfillmentOption, PricingOption } from "../config/types";

export const business = industry.business;

// WhatsApp — the entire "checkout" and enquiry system routes here.
export const whatsapp = {
  number: business.phone.primaryRaw,
  baseUrl: `https://wa.me/${business.phone.primaryRaw}`,
  buildLink: (message: string) =>
    `https://wa.me/${business.phone.primaryRaw}?text=${encodeURIComponent(
      message
    )}`,
};

export const seo = {
  siteName: industry.seo.siteName,
  defaultTitle: industry.seo.defaultTitle,
  defaultDescription: industry.seo.defaultDescription,
  siteUrl: industry.seo.siteUrl,
  keywords: industry.seo.keywords,
};

export const terminology = industry.terminology;

// The generic quote-building config — powers the Configurator/Order
// Builder/Booking Calculator page, whatever this industry calls it.
export const quote = industry.quote;

export interface QuoteResult {
  base: number;
  optionCost: number;
  fulfillmentFee: number;
  total: number;
  option: PricingOption;
  fulfillmentOption: FulfillmentOption;
}

export function calculateQuote({
  quantity,
  optionId,
  fulfillmentId,
}: {
  quantity: number;
  optionId: string;
  fulfillmentId: string;
}): QuoteResult {
  const option =
    quote.options.find((o) => o.id === optionId) ?? quote.options[0];
  const fulfillmentOption =
    quote.fulfillment.find((f) => f.id === fulfillmentId) ??
    quote.fulfillment[0];

  const base = quantity * quote.baseRatePerUnit;
  let optionCost = 0;
  let subtotal = base;

  if (option.type === "multiplier") {
    subtotal = base * option.value;
    optionCost = subtotal - base;
  } else {
    optionCost = option.value;
    subtotal = base + option.value;
  }

  const total = subtotal + fulfillmentOption.fee;

  return {
    base: Math.round(base),
    optionCost: Math.round(optionCost),
    fulfillmentFee: fulfillmentOption.fee,
    total: Math.round(total),
    option,
    fulfillmentOption,
  };
}

export function formatQuoteCurrency(value: number) {
  return `${quote.currencyCode} ${value.toLocaleString(quote.currencyLocale)}`;
}
