# Aasan Sofa & Furniture — Version Changelog

Reference log of what shipped in each round of this project. Useful for your own records, or for handing off to another developer later.

---

## v1.0 — Initial Build
**The core website — all pages, no backend, WhatsApp-first.**

- Scaffolded React 19 + TypeScript + Vite + Tailwind CSS v4 project
- Built 9 pages: Home, Collection, Product Detail, Configurator, Custom Furniture, About, Contact, Privacy, Terms
- **Configurator v1** — layout / seat count / material / delivery zone picker with live price calculation, persisted to `localStorage`
- WhatsApp integration — every enquiry point builds a `wa.me` deep link with a pre-filled message; no server, no database
- Branded preloader (logo + tagline, session-gated)
- Core component library: Navbar (scroll-aware, animated mobile drawer), Footer, WhatsApp button, FAQ accordion, Toast notifications, Modal, product cards
- SEO foundation — per-page meta tags, Open Graph, `FurnitureStore` JSON-LD schema, `robots.txt`, `sitemap.xml`
- Design system — Fraunces/Manrope typography, ivory/clay/brass color palette, custom cursor, scroll progress bar

---

## v1.1 — Expanded Sections & Content
**More to see, more reasons to trust, more ways to engage.**

- New page: **Gallery** — room-inspiration masonry grid with a lightbox modal (prev/next navigation, Esc to close)
- New Home page sections:
  - Infinite scrolling marquee ticker
  - Stats strip with count-up-on-scroll animation
  - Materials Showcase — interactive Fabric/Velvet/Leather comparison panel
  - Gallery teaser strip linking to the new Gallery page
  - Testimonial carousel — auto-rotating customer reviews with manual controls
  - WhatsApp "Updates" opt-in band
- New reusable components: `Marquee`, `TestimonialCarousel`, `ParallaxImage`, `MaterialsShowcase`, `CountUp`, `UpdatesBand`
- Category marquee added to the Collection page
- Gallery added to nav, footer, and sitemap

---

## v1.2 — Consistent Theming & Imagery
**Every page now looks like it belongs to the same site.**

- Built a shared `PageHero` component (full-bleed image, gradient overlay, animated eyebrow/title/description) and applied it to every page that previously had a flat text-only header: Collection, Configurator, Custom Furniture, Gallery, Contact
- About page's hand-rolled hero rebuilt on the same shared component for true consistency
- Privacy/Terms given a matching lighter-weight animated header treatment
- All hero images sourced from the existing verified image set, recropped per page for variety

---

## v1.3 — Multi-Industry Template Refactor
**The site became a reusable template, not just a one-off build.**

- New `src/config/` architecture — a single `IndustryConfig` object now drives business info, SEO/schema.org type, theme colors, nav labels, terminology, and the entire pricing tool
- **Generic quote engine** — the Configurator was rebuilt around abstract concepts (variant / quantity / option group / fulfillment) instead of furniture-only fields (layout / seats / material / delivery), so the same code can express seat-based, guest-based, or session-based pricing
- **Runtime theme switching** — colors and fonts now apply via CSS custom properties at runtime, so changing the active industry re-themes the whole site with no rebuild
- Two fully worked example industry configs added: `restaurant.ts` (catering, guest-based pricing) and `salon.ts` (salon/spa, session-based pricing)
- Removed all hardcoded "Aasan Sofa & Furniture" strings from shared components (Navbar, Footer, Preloader, ProductCard, WhatsApp messages) — now sourced from config
- **Verified, not just claimed:** temporarily switched the live config to the salon example, rebuilt, and confirmed the entire site — nav, hero copy, CTA buttons, color palette, and quote tool labels — correctly re-themed to a coherent "Glow Studio" salon site, then reverted cleanly
- README expanded with a full architecture section documenting the config system and what remains intentionally per-project content

---

## Supporting Deliverables

- **Digital Storefront Proposal (PDF)** — 8-page client-facing sales pitch for presenting the website to the shop owner, covering the business case, feature walkthrough, and package options
- **README.md** — setup, deployment, content-editing, and template-architecture documentation, kept current with each version above

---

## What's Not Yet Built (Roadmap Ideas)

- Real product photography (currently placeholder Unsplash imagery, flagged for swap)
- A live domain + hosting deployment (currently local-build only)
- Optional backend (payments, admin dashboard, order tracking) — the config/pricing layer was deliberately structured to make this an additive change later, not a rebuild
