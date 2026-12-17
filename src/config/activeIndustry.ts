// ============================================================================
// ACTIVE INDUSTRY SWITCH
//
// This is the ONLY file you need to touch to repoint the entire site at a
// different business. Everything — theme colors, nav labels, schema.org
// type, the quote/configurator tool, terminology ("Collection" vs "Menu" vs
// "Services") — flows from whichever config is exported here.
//
// To launch a new business:
//   1. Copy `src/config/industries/furniture.ts` to a new file
//      (e.g. `src/config/industries/mybusiness.ts`) and fill in real data.
//   2. Import it below and change the export.
//   3. Replace the content-layer files: src/data/products.ts,
//      src/data/images.ts, src/data/faq.ts (FAQs only — nav now lives here),
//      src/data/testimonials.ts, src/data/gallery.ts.
//
// See `src/config/industries/restaurant.ts` and `salon.ts` for two more
// fully worked examples showing how differently the same components can
// behave (guest-based catering quotes vs. session-based salon bookings).
// ============================================================================

import { furnitureIndustry } from "./industries/furniture";
// import { restaurantIndustry } from "./industries/restaurant";
// import { salonIndustry } from "./industries/salon";

export const industry = furnitureIndustry;
