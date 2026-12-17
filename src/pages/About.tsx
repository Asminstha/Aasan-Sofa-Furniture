import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import ImageReveal from "../components/ImageReveal";
import PageHero from "../components/PageHero";

import { business } from "../data/config";
import { factoryImage, aboutImage } from "../data/images";

const values = [
  {
    title: "Vertical, Not Fragmented",
    copy: "Sourcing, construction, and finishing happen under one roof in Nepaltar, Balaju — giving us direct control over quality at every stage.",
  },
  {
    title: "Local Materials, Real Standards",
    copy: "Reinforced Sal wood subframes and premium density metrics are applied consistently, not selectively.",
  },
  {
    title: "Accessible Baseline Pricing",
    copy: "Removing the retail middle layer means premium custom modular options start around NPR 6,000 per seat.",
  },
  {
    title: "Country-Wide Reach",
    copy: "Complimentary delivery and assembly inside Kathmandu Valley, with managed logistics scaling across Nepal.",
  },
];

export default function About() {
  return (
    <PageTransition>
      <Seo
        title="About Aasan Sofa & Furniture"
        description="Aasan Sofa & Furniture Pvt. Ltd. is a factory-direct furniture manufacturer in Nepaltar, Balaju, Kathmandu — building bespoke, standard, and modular furniture on our own workshop floor."
        path="/about"
        image={factoryImage}
      />

      <PageHero
        image={factoryImage}
        imageAlt="Inside the Aasan Sofa & Furniture workshop"
        eyebrow="About Us"
        title="An established, factory-direct furniture maker in Kathmandu."
        height="tall"
      />

      <section className="py-24 sm:py-32">
        <div className="container-aasan grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="Built on one workshop floor, for Nepalese homes."
            />
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              {business.legalName} is headquartered in {business.address.line1},{" "}
              {business.address.line2}. We operate primarily on a
              wholesale-to-retail model, bypassing traditional retail supply
              chain markups by constructing bespoke, standard, and modular
              furniture directly on our workshop floor.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              This vertical business setup enables us to source local raw
              materials, apply premium density metrics, and scale country-wide
              shipping operations — all while maintaining accessible baseline
              consumer pricing.
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-ivory-deep p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
              <div>
                <p className="text-sm font-semibold text-ink">
                  {business.address.full}
                </p>
                <p className="mt-1 text-xs text-ink-soft">
                  {business.address.note}
                </p>
              </div>
            </div>
          </div>
          <ImageReveal
            src={aboutImage}
            alt="Modern furniture crafted by Aasan Sofa & Furniture"
            className="aspect-[4/5] rounded-2xl"
          />
        </div>
      </section>

      <section className="bg-ivory-deep py-24 sm:py-32">
        <div className="container-aasan">
          <SectionHeading
            eyebrow="What We Stand For"
            title="The principles behind every build."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-line bg-ivory p-7"
              >
                <h3 className="font-display text-xl font-medium text-ink">
                  {v.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                  {v.copy}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
