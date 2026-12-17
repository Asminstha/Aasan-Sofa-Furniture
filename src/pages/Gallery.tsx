import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import PageHero from "../components/PageHero";
import Modal from "../components/Modal";

import { galleryItems } from "../data/gallery";
import { factoryImage, img } from "../data/images";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;
  const active = activeIndex !== null ? galleryItems[activeIndex] : null;

  const go = (dir: 1 | -1) => {
    if (activeIndex === null) return;
    setActiveIndex(
      (activeIndex + dir + galleryItems.length) % galleryItems.length
    );
  };

  return (
    <PageTransition>
      <Seo
        title="Gallery — Room Inspiration"
        description="Browse room inspiration and finished installations from Aasan Sofa & Furniture — Chesterfield, L-Shape, and Modular sofas styled in real Kathmandu homes."
        path="/gallery"
        image={factoryImage}
      />

      <PageHero
        image={img("lShapeWindow", { w: 2200, q: 85 })}
        imageAlt="L-shape sofa styled in a bright apartment living room"
        eyebrow="Gallery"
        title="Room inspiration, straight from our workshop."
        description="A look at how each collection lives in a real space — tap any image for a closer look."
      />

      <section className="py-16 sm:py-24">
        <div className="container-aasan">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {galleryItems.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className={`group relative block w-full overflow-hidden rounded-xl bg-ivory-deep ${
                  item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
                aria-label={`View ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-char/80 via-char/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brass-light">
                    {item.room}
                  </p>
                  <p className="mt-1 font-display text-sm text-ivory">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Modal open={isOpen} onClose={() => setActiveIndex(null)} title={active?.title ?? "Gallery image"}>
        {active && (
          <div>
            <div className="relative overflow-hidden rounded-xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[60vh] w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-clay">
                  {active.room}
                </p>
                <h3 className="mt-1 font-display text-xl font-medium text-ink">
                  {active.title}
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-clay hover:text-clay"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-clay hover:text-clay"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
}
