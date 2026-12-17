# Aasan Sofa & Furniture — Website

A fully responsive, animated, multi-page marketing website for **Aasan Sofa & Furniture Pvt. Ltd.**, built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**. No backend — all enquiries route to **WhatsApp**.

This codebase is also a **multi-industry template** — see [Multi-Industry Template Architecture](#multi-industry-template-architecture) below if you're reusing it for a different business.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (via `@tailwindcss/vite`, config lives in `src/index.css` `@theme`)
- **Framer Motion** — page transitions, scroll reveals, preloader, micro-interactions
- **React Router v7** — client-side multi-page routing
- **react-helmet-async** — per-page SEO meta tags + JSON-LD structured data
- **lucide-react** — icon set
- **localStorage** — configurator persistence (no backend required)

## Pages

| Route | Purpose |
|---|---|
| `/` | Home — hero, marquee, stats (count-up), trust points, featured collection, "find your fit", materials showcase, gallery teaser, testimonials carousel, WhatsApp updates band, process, FAQ, CTA |
| `/collection` | Filterable product catalog with category marquee |
| `/collection/:slug` | Product detail with gallery + WhatsApp enquiry |
| `/configurator` | **Interactive sofa builder** — layout, seats, material, delivery, live price, WhatsApp checkout |
| `/custom-furniture` | Bespoke furniture / materials / process |
| `/gallery` | Room inspiration masonry gallery with lightbox modal |
| `/about` | Company story, values, address |
| `/contact` | Contact form (routes to WhatsApp), phone/email, embedded map |
| `/privacy-policy`, `/terms` | Legal pages |

## Consistent Page Theming

Every content page (Home, Collection, Configurator, Custom Furniture, Gallery, About, Contact) now opens with the same shared **`PageHero`** component — a full-bleed background photo, dark gradient overlay, eyebrow label, animated headline, and optional description, all fading/sliding in with the same easing curve. This keeps the visual language identical site-wide while still letting each page use its own themed photo. Privacy/Terms use a lighter text-only variant of the same type rhythm, since legal pages don't need imagery.

## Notable Interactive Components

- **`Marquee`** — infinite scrolling brand-value ticker, pauses on hover, respects reduced-motion
- **`TestimonialCarousel`** — auto-rotating customer reviews with manual nav + dot indicators
- **`MaterialsShowcase`** — tabbed fabric/velvet/leather comparison with animated swatch panel
- **`ParallaxImage`** — scroll-linked parallax effect on the workshop photo (Home)
- **`CountUp`** — numbers animate up when scrolled into view (stats strip)
- **`UpdatesBand`** — WhatsApp opt-in form (no backend, opens a pre-filled WhatsApp message)
- **Gallery lightbox** — masonry grid + modal with keyboard (Esc) and prev/next navigation

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
npm run lint        # oxlint
```

## Editing Content

Everything content-related lives in `src/data/`:

- **`config.ts`** — business info, phone/email/address, WhatsApp number, pricing formula, SEO defaults. Start here if any business detail changes.
- **`products.ts`** — the product catalog (name, description, price, images, materials).
- **`images.ts`** — image URLs. Currently pulls placeholder photography from Unsplash. To use your own photos: drop files into `public/images/`, then update the `IDS`/`img()` mapping (or replace URLs directly) in this file. No other file needs to change.
- **`faq.ts`** — FAQs, nav links, process steps, "find your fit" space cards.

## WhatsApp Integration (No Backend)

All forms and CTAs build a `https://wa.me/<number>?text=<encoded message>` link (see `whatsapp.buildLink()` in `src/data/config.ts`) and open it in a new tab. The Configurator additionally persists the user's in-progress selection to `localStorage` so it survives a page refresh.

To add a real backend later: the `pricingConfig` / `calculatePrice()` logic in `config.ts` is already isolated, so you can swap the WhatsApp `buildLink` call for an API request without touching any page component.

## SEO / AEO / GEO

- Per-page title, meta description, canonical URL, Open Graph + Twitter cards via `src/components/Seo.tsx`
- `FurnitureStore` JSON-LD on every page + `Product` JSON-LD on product detail pages (schema.org structured data helps both classic SEO and AI answer engines / AEO)
- `public/robots.txt` and `public/sitemap.xml` included, update the domain in both once you have a live URL
- FAQ content is written in natural question/answer form to surface well in AI answer engines and voice search (GEO)
- Target keywords are centralized in `seo.keywords` in `config.ts`

## Multi-Industry Template Architecture

This entire site is driven by one config object — **`src/config/activeIndustry.ts`** — so it can be repointed at a completely different business without touching component code.

### How it works

Every piece of business-identity data flows from a single `IndustryConfig` object (typed in `src/config/types.ts`):

- **`business`** — name, tagline, hero headline/CTA copy, address, phone, email, socials
- **`seo`** — meta defaults, keywords, and the **schema.org `@type`** used for structured data (`FurnitureStore`, `Restaurant`, `HairSalon`, etc. — this directly affects how Google and AI answer engines classify the business)
- **`theme`** — the full color palette + fonts, applied to the page at runtime via CSS custom properties (see below)
- **`terminology`** — the words used for the catalog ("Collection" vs "Menu" vs "Services") and the bespoke/custom page
- **`nav`** — the nav bar and footer links, generated from this array
- **`quote`** — a generic quote-building engine (see next section) that powers whatever the business calls its `/configurator` page

Two fully worked example configs live alongside the real one:

- `src/config/industries/furniture.ts` — the live Aasan config
- `src/config/industries/restaurant.ts` — an example catering business (guest-count-based pricing)
- `src/config/industries/salon.ts` — an example salon/spa (session-count-based pricing)

**To launch a new business:** copy `furniture.ts` to a new file, fill in real data, then change one import in `activeIndustry.ts`. Everything — nav labels, hero copy, CTA button text, schema.org type, and the entire quote tool — updates automatically.

### The generic quote engine

The Configurator page doesn't know anything about sofas. It's built around four generic concepts, defined once in `QuoteConfig`:

| Generic concept | Furniture (Aasan) | Catering (example) | Salon (example) |
|---|---|---|---|
| **Variant** (style/category) | Layout — L-Shape, Chesterfield… | Event Type — Wedding, Corporate… | Service Category — Hair, Skin… |
| **Quantity** | Seats | Guests | Sessions |
| **Option group** (price modifier) | Material — Fabric/Velvet/Leather | Menu Tier | Treatment Level |
| **Fulfillment** (flat fee) | Delivery zone | Service Type (venue/delivery) | Location (studio/home visit) |

`calculateQuote()` in `src/data/config.ts` handles the math (multiplier or flat-add options + a flat fulfillment fee) for any of these — swapping industries never requires touching the pricing logic itself, only the config values.

### Runtime theme switching

Tailwind v4's compiled utilities (`bg-clay`, `text-ink`, etc.) resolve to `var(--color-clay)`, `var(--color-ink)` at build time rather than static hex values. `src/config/applyTheme.ts` takes advantage of this: on mount, it writes the active industry's palette onto `:root` as CSS custom properties, which instantly re-themes every utility class site-wide — no rebuild step, no CSS duplication per industry. This was verified by temporarily switching to the salon config and confirming the whole site (nav, buttons, hero, configurator) re-themed correctly from a single import change.

### What's still per-project content (by design)

Not everything is config-driven, and that's intentional — some things are genuinely per-business creative content, not structural logic:

- **`src/data/products.ts`, `images.ts`, `gallery.ts`, `testimonials.ts`** — the actual catalog, photos, and social proof. Every business needs different items here; there's no useful way to make a "generic sofa/dish/haircut" schema.
- **Marketing body copy** on About, Custom Furniture, and the lower sections of Home (trust points, "find your fit" cards, process steps) — these are written specifically for Aasan's story and should be rewritten per client, the same way you'd rewrite any brand's website copy.
- **Route paths** (`/collection`, `/configurator`, `/custom-furniture`) stay fixed across industries even though their **labels** change — this avoids a much larger dynamic-routing rebuild for a cosmetic URL difference. If a client specifically needs different URLs, that's a small, isolated change in `App.tsx`.

## Deployment (Free, Serverless)

This is a static site, deploy the `dist/` folder (after `npm run build`) to any static host:

- **Vercel**: `vercel --prod` (auto-detects Vite)
- **Netlify**: drag-and-drop `dist/` or connect the repo
- **GitHub Pages**: push `dist/` to a `gh-pages` branch

No environment variables or server are required for the current feature set.

## Accessibility & Performance Notes

- Reduced-motion users get animations disabled globally (`prefers-reduced-motion`)
- All interactive elements have visible focus states and aria labeling
- Images use `loading="lazy"` (except the hero, which is `fetchPriority="high"`)
- Custom cursor and some decorative motion auto-disable on touch/coarse-pointer devices

## Known Placeholder to Production Swap List

1. Replace Unsplash URLs in `src/data/images.ts` with real product/factory photography.
2. Update `seo.siteUrl` in `config.ts` and the URLs in `public/sitemap.xml` once a real domain is live.
3. Confirm/replace the Google Maps embed query string in `src/pages/Contact.tsx` if the exact map pin needs adjusting.
4. Swap the placeholder favicon (`public/favicon.svg`) for the real Aasan logo mark.
