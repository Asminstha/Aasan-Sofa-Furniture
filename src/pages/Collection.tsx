import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import ProductCard from "../components/ProductCard";
import Marquee from "../components/Marquee";
import PageHero from "../components/PageHero";

import { categories, products, type ProductCategory } from "../data/products";
import { img } from "../data/images";

export default function Collection() {
  const [active, setActive] = useState<"All" | ProductCategory>("All");

  const filtered = useMemo(
    () =>
      active === "All" ? products : products.filter((p) => p.category === active),
    [active]
  );

  return (
    <PageTransition>
      <Seo
        title="Sofa Collection — Chesterfield, L-Shape & Modular"
        description="Browse Aasan's factory-direct sofa collection: Royal Chesterfield, Modern L-Shape corner sofas, Flexible Modular Sectionals, and Home Decor extras."
        path="/collection"
      />

      <PageHero
        image={img("sectionalGray", { w: 2200, q: 85 })}
        imageAlt="Modern modular sectional sofa in a contemporary living room"
        eyebrow="The Collection"
        title="Explore every configuration we build."
        description="Each piece is constructed to order on our workshop floor in Balaju. Filter by framework, then configure your own combination."
      />

      <Marquee
        items={["Chesterfield", "L-Shape", "Modular", "Home Decor"]}
        variant="light"
        speed={22}
      />

      <section className="py-14 sm:py-20">
        <div className="container-aasan">
          <div
            role="tablist"
            aria-label="Filter by category"
            className="flex flex-wrap gap-3"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active === cat.id}
                onClick={() => setActive(cat.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
                  active === cat.id
                    ? "bg-char text-ivory"
                    : "border border-line text-ink-soft hover:border-clay hover:text-clay"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <p className="py-20 text-center text-ink-soft">
              No products found in this category yet.
            </p>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
