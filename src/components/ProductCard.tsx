import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "../data/products";
import { formatCurrency } from "../hooks/useAnimatedNumber";
import { business } from "../data/config";
import WhatsAppButton from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
  size?: "large" | "medium";
  index?: number;
}

export default function ProductCard({
  product,
  size = "medium",
  index = 0,
}: ProductCardProps) {
  const waMessage = `Hello ${business.legalName}, I'm interested in the ${product.name}. Please share details and quotation.`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col"
    >
      <Link
        to={`/collection/${product.slug}`}
        className="relative block overflow-hidden bg-ivory-deep"
        aria-label={`View ${product.name}`}
      >
        <div className={size === "large" ? "aspect-[4/3]" : "aspect-[4/5]"}>
          <img
            src={product.images[0]}
            alt={`${product.name} — ${product.categoryLabel} by ${business.shortName}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-soft backdrop-blur">
          {product.categoryLabel}
        </span>
        <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-ivory/90 text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-display text-xl font-medium text-ink">
          <Link to={`/collection/${product.slug}`} className="hover:text-clay">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
          <span className="text-sm font-semibold text-ink">
            {product.startingPrice
              ? <>From {formatCurrency(product.startingPrice)} {product.priceUnit && <span className="font-normal text-ink-soft">/ {product.priceUnit}</span>}</>
              : "Ask for pricing"}
          </span>
          <div className="flex items-center gap-2">
            {product.configurable && (
              <Link
                to="/configurator"
                className="rounded-full border border-line px-4 py-2 text-xs font-semibold uppercase tracking-wide text-ink transition-colors hover:border-clay hover:text-clay"
              >
                Configure
              </Link>
            )}
            <WhatsAppButton variant="inline" message={waMessage} label="Enquire" className="px-4 py-2 text-xs uppercase tracking-wide" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
