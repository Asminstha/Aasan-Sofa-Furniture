import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";

import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import ProductCard from "../components/ProductCard";
import WhatsAppButton from "../components/WhatsAppButton";

import { getProductBySlug, products } from "../data/products";
import { formatCurrency } from "../hooks/useAnimatedNumber";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return <Navigate to="/collection" replace />;
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);
  const waMessage = `Hello Aasan Sofa & Furniture, I'm interested in the ${product.name}. Please share more details and a quotation.`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: "Aasan Sofa & Furniture" },
    offers: product.startingPrice
      ? {
          "@type": "Offer",
          priceCurrency: "NPR",
          price: product.startingPrice,
          availability: "https://schema.org/InStock",
        }
      : undefined,
  };

  return (
    <PageTransition>
      <Seo
        title={product.name}
        description={product.shortDescription}
        path={`/collection/${product.slug}`}
        image={product.images[0]}
        structuredData={[productSchema]}
      />

      <section className="pb-24 pt-32 sm:pt-40">
        <div className="container-aasan">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-clay"
          >
            <ArrowLeft className="h-4 w-4" /> Back to collection
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Gallery */}
            <div>
              <motion.div
                key={activeImage}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="aspect-[4/3] overflow-hidden rounded-2xl bg-ivory-deep"
              >
                <img
                  src={product.images[activeImage]}
                  alt={`${product.name} by Aasan Sofa & Furniture — view ${activeImage + 1}`}
                  className="h-full w-full object-cover"
                />
              </motion.div>
              {product.images.length > 1 && (
                <div className="mt-4 flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      aria-label={`Show image ${i + 1}`}
                      className={`h-20 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                        activeImage === i ? "border-clay" : "border-transparent"
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">
                {product.categoryLabel}
              </span>
              <h1 className="mt-3 text-balance font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] text-ink">
                {product.name}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-ink-soft">
                {product.description}
              </p>

              <div className="mt-8 flex items-baseline gap-2 border-y border-line/70 py-6">
                {product.startingPrice ? (
                  <>
                    <span className="font-display text-3xl font-medium text-ink">
                      {formatCurrency(product.startingPrice)}
                    </span>
                    <span className="text-sm text-ink-soft">
                      / {product.priceUnit}
                    </span>
                  </>
                ) : (
                  <span className="font-display text-2xl font-medium text-ink">
                    Ask for pricing
                  </span>
                )}
              </div>

              {product.materials.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
                    Available Materials
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {product.materials.map((m) => (
                      <li
                        key={m}
                        className="flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm capitalize text-ink"
                      >
                        <Check className="h-3.5 w-3.5 text-clay" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-ink-soft">
                {product.dimensionsNote}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                {product.configurable && (
                  <Link
                    to="/configurator"
                    className="rounded-full bg-char px-7 py-4 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-clay"
                  >
                    Configure This Sofa
                  </Link>
                )}
                <WhatsAppButton
                  variant="inline"
                  message={waMessage}
                  label="Enquire on WhatsApp"
                  className="border border-line !bg-transparent !text-ink hover:!bg-ivory-deep"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line/70 bg-ivory-deep py-20 sm:py-28">
        <div className="container-aasan">
          <h2 className="font-display text-2xl font-medium text-ink">
            You may also like
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
