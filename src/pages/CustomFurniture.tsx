import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import ImageReveal from "../components/ImageReveal";
import PageHero from "../components/PageHero";
import WhatsAppButton from "../components/WhatsAppButton";

import { processSteps } from "../data/faq";
import { factoryImage, aboutImage, img } from "../data/images";

const materials = [
  {
    title: "Reinforced Sal Wood Subframes",
    copy: "Locally sourced Sal wood forms the internal structure of every piece — chosen for its strength and durability.",
  },
  {
    title: "High-Density Comfort Padding",
    copy: "Premium density metrics applied across every cushion for lasting shape retention and everyday comfort.",
  },
  {
    title: "Anti-Slip Jacquard Slipcovers",
    copy: "Protective, decorative slipcovers available as a finishing extra, sourced through strategic local partnerships.",
  },
  {
    title: "Luxury Custom Linens",
    copy: "Tailored linen options to match your interior palette, available on request.",
  },
];

export default function CustomFurniture() {
  return (
    <PageTransition>
      <Seo
        title="Custom Furniture — Bespoke Sofas Built to Order"
        description="Aasan builds bespoke, standard, and modular furniture directly on our workshop floor in Kathmandu — configured to your layout, seat count, and material preferences."
        path="/custom-furniture"
        image={factoryImage}
      />

      <PageHero
        image={img("chesterfield", { w: 2200, q: 85 })}
        imageAlt="Handcrafted Chesterfield sofa detail"
        eyebrow="Custom Furniture"
        title="Bespoke, standard, and modular — all built to order."
        description="We construct furniture directly on our workshop floor, which means every piece can be configured to your layout, seat count, and material preference — without the retail markup of pre-made stock."
      />

      <section className="py-20 sm:py-28">
        <div className="container-aasan grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              What "factory-direct" actually means
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Most furniture passes through several markups before it reaches
              a showroom floor. Aasan Sofa &amp; Furniture removes those
              layers — we source raw materials, build frames, and finish
              upholstery in Nepaltar, Balaju, all under one roof. This vertical
              setup lets us keep baseline pricing accessible while still using
              premium density metrics and construction standards.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Because every piece is built to order, small adjustments — an
              extra seat, a longer chaise, a different finish — are simply
              part of the build, not a special request.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                variant="inline"
                label="Discuss Your Custom Piece"
                message="Hello Aasan Sofa & Furniture, I'd like to discuss a custom furniture piece."
              />
            </div>
          </div>
          <ImageReveal
            src={aboutImage}
            alt="Modern sectional sofa built by Aasan Sofa & Furniture"
            className="aspect-[4/5] rounded-2xl"
          />
        </div>
      </section>

      {/* Materials */}
      <section className="bg-ivory-deep py-20 sm:py-28">
        <div className="container-aasan">
          <SectionHeading
            eyebrow="Materials & Craft"
            title="What goes into every build."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-line bg-ivory p-6"
              >
                <span className="font-display text-2xl text-clay">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-medium text-ink">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {m.copy}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process recap */}
      <section className="py-20 sm:py-28">
        <div className="container-aasan">
          <SectionHeading
            eyebrow="Process"
            title="How your custom piece comes together."
          />
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <div key={step.id} className="border-t border-line/70 pt-6">
                <span className="font-display text-2xl text-clay">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {step.copy}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link
              to="/configurator"
              className="inline-flex items-center gap-2.5 rounded-full bg-char px-7 py-4 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-clay"
            >
              Start Your Configuration
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
