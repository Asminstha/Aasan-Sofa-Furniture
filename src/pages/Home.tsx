import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Hammer, ShieldCheck, Truck } from "lucide-react";

import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import FAQAccordion from "../components/FAQAccordion";
import WhatsAppButton from "../components/WhatsAppButton";
import Marquee from "../components/Marquee";
import TestimonialCarousel from "../components/TestimonialCarousel";
import ParallaxImage from "../components/ParallaxImage";
import MaterialsShowcase from "../components/MaterialsShowcase";
import UpdatesBand from "../components/UpdatesBand";
import CountUp from "../components/CountUp";

import { products } from "../data/products";
import { faqs, processSteps, spaceOptions } from "../data/faq";
import { testimonials } from "../data/testimonials";
import { business, seo, terminology } from "../data/config";
import { heroImage, factoryImage, spaceScenes } from "../data/images";

const marqueeItems = [
  "Factory Direct",
  "Custom Sofas",
  "Free Kathmandu Delivery",
  "Handbuilt Frames",
  "Modular Configurations",
  "Made in Balaju",
];

const trustPoints = [
  {
    icon: Hammer,
    title: "Built On Our Own Floor",
    copy: "Every piece is constructed in our Balaju workshop — not sourced from a third-party retailer.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Density Metrics",
    copy: "Reinforced Sal wood subframes and high-density comfort padding for lasting structure.",
  },
  {
    icon: Truck,
    title: "Delivery, Assembly & Placement",
    copy: "Complimentary within Kathmandu Valley, with managed logistics available country-wide.",
  },
];

export default function Home() {
  return (
    <PageTransition>
      <Seo
        title="Factory-Direct Sofa & Furniture Manufacturer in Kathmandu"
        description={seo.defaultDescription}
        path="/"
        image={heroImage}
      />

      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-char">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Modern L-shape sofa in a bright, contemporary living room"
            className="h-full w-full object-cover opacity-75"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-char via-char/50 to-char/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-char/70 via-char/10 to-transparent" />
        </div>

        <div className="container-aasan relative z-10 w-full pb-20 pt-40 sm:pb-28">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-brass-light"
          >
            {business.heroEyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl text-balance font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1.03] text-ivory"
          >
            {business.positioning}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 max-w-lg text-balance text-base leading-relaxed text-ivory/80 sm:text-lg"
          >
            {business.supportingCopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/configurator"
              className="group inline-flex items-center gap-2.5 rounded-full bg-clay px-7 py-4 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-clay-deep"
            >
              {business.primaryCtaLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/collection"
              className="inline-flex items-center gap-2.5 rounded-full border border-ivory/30 px-7 py-4 text-sm font-semibold tracking-wide text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
            >
              View {terminology.catalogLabel}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-8 w-px bg-ivory/40"
          />
        </motion.div>
      </section>

      <Marquee items={marqueeItems} variant="dark" />

      {/* ================= STATS STRIP ================= */}
      <section className="border-b border-line/70 bg-ivory-deep">
        <div className="container-aasan grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="text-center sm:text-left"
          >
            <p className="font-display text-3xl font-medium text-ink sm:text-4xl">
              100%
            </p>
            <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
              Factory Direct
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-center sm:text-left"
          >
            <p className="font-display text-3xl font-medium text-ink sm:text-4xl">
              <CountUp to={3} suffix="+" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
              Signature Collections
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-center sm:text-left"
          >
            <p className="font-display text-3xl font-medium text-ink sm:text-4xl">
              0
            </p>
            <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
              Retail Markup
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="text-center sm:text-left"
          >
            <p className="font-display text-3xl font-medium text-ink sm:text-4xl">
              <CountUp to={6000} prefix="NPR " />
            </p>
            <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
              Starting Price / Seat
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= TRUST / ABOUT SNAPSHOT ================= */}
      <section className="py-24 sm:py-32">
        <div className="container-aasan grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <ParallaxImage
            src={factoryImage}
            alt="Craftsmanship inside the Aasan Sofa & Furniture workshop"
            className="aspect-[4/5] rounded-2xl lg:order-2"
          />
          <div className="lg:order-1">
            <SectionHeading
              eyebrow="Why Aasan"
              title="Skip the showroom markup. Go straight to the maker."
              description="Aasan Sofa & Furniture is a vertically integrated manufacturer — we source materials, build frames, and finish upholstery on one workshop floor in Balaju, Kathmandu. That means better pricing, tighter quality control, and furniture made specifically for your space."
            />
            <div className="mt-10 space-y-7">
              {trustPoints.map((point, i) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-clay/10 text-clay">
                    <point.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-ink">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {point.copy}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURED COLLECTION ================= */}
      <section className="bg-ivory-deep py-24 sm:py-32">
        <div className="container-aasan">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="The Collection"
              title="Three frameworks. Endless configurations."
              description="Every collection is built to order — choose your layout, seat count, and material."
            />
            <Link
              to="/collection"
              className="group hidden shrink-0 items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-clay sm:flex"
            >
              View full collection
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.filter((p) => p.featured).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="mt-10 flex sm:hidden">
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink"
            >
              View full collection <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FIND YOUR FIT ================= */}
      <section className="py-24 sm:py-32">
        <div className="container-aasan">
          <SectionHeading
            eyebrow="Find Your Fit"
            title="Furniture that matches how you actually live."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {spaceOptions.map((space, i) => (
              <motion.div
                key={space.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className="aspect-[3/4]">
                  <img
                    src={spaceScenes[space.id as keyof typeof spaceScenes]}
                    alt={space.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-char/90 via-char/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-lg font-medium text-ivory">
                    {space.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory/75">
                    {space.copy}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MATERIALS ================= */}
      <section className="bg-ivory-deep py-24 sm:py-32">
        <div className="container-aasan">
          <SectionHeading
            eyebrow="Materials"
            title="Choose the finish that fits your life."
            description="Every collection is available in three material tiers — tap to compare."
          />
          <div className="mt-14">
            <MaterialsShowcase />
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="bg-char py-24 text-ivory sm:py-32">
        <div className="container-aasan">
          <SectionHeading
            eyebrow="How It Works"
            title="From configuration to your living room."
            description="A simple, no-backend process — everything routes to a real conversation with our team."
            className="[&_h2]:text-ivory [&_p]:text-ivory/70"
          />
          <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border-t border-ivory/15 pt-6"
              >
                <span className="font-display text-3xl text-brass-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-medium text-ivory">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">
                  {step.copy}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Link
              to="/configurator"
              className="inline-flex items-center gap-2.5 rounded-full bg-ivory px-7 py-4 text-sm font-semibold tracking-wide text-char transition-colors hover:bg-brass-light"
            >
              Start Configuring <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= GALLERY TEASER ================= */}
      <section className="bg-char py-20 text-ivory sm:py-28">
        <div className="container-aasan">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Lookbook"
              title="See it in real Kathmandu homes."
              description="A closer look at finished installations across our three collections."
              className="[&_h2]:text-ivory [&_p]:text-ivory/70"
            />
            <Link
              to="/gallery"
              className="hidden shrink-0 items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:border-ivory sm:flex"
            >
              View Gallery
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[spaceScenes.luxury, spaceScenes.apartment, spaceScenes.compact, spaceScenes.family].map(
              (src, i) => (
                <motion.div
                  key={src + i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="aspect-square overflow-hidden rounded-xl"
                >
                  <Link to="/gallery" aria-label="View gallery">
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </Link>
                </motion.div>
              )
            )}
          </div>
          <div className="mt-8 flex sm:hidden">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-sm font-semibold text-ivory"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-24 sm:py-32">
        <div className="container-aasan">
          <SectionHeading
            eyebrow="Customer Stories"
            title="What Kathmandu homes are saying."
            align="center"
            className="mx-auto"
          />
          <div className="mx-auto mt-14 max-w-2xl">
            <TestimonialCarousel items={testimonials} />
          </div>
        </div>
      </section>

      <UpdatesBand />

      {/* ================= FAQ ================= */}
      <section className="py-24 sm:py-32">
        <div className="container-aasan grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Questions"
            title="Everything you need to know."
            description="Can't find your answer here? Message us directly on WhatsApp."
          />
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="relative overflow-hidden bg-clay py-24 sm:py-32">
        <div className="container-aasan relative z-10 text-center">
          <SectionHeading
            title="Ready to build your sofa?"
            align="center"
            className="mx-auto [&_h2]:text-ivory"
          />
          <p className="mx-auto mt-4 max-w-md text-balance text-ivory/85">
            Configure your layout and materials, then send it straight to our
            team — no forms, no waiting.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/configurator"
              className="rounded-full bg-char px-7 py-4 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-char-soft"
            >
              Open Configurator
            </Link>
            <WhatsAppButton
              variant="inline"
              label="Chat With Us"
              className="!bg-ivory !text-char hover:!bg-ivory-deep"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
