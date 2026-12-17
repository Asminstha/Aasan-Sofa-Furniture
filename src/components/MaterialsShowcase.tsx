import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { quote } from "../data/config";

export default function MaterialsShowcase() {
  const [active, setActive] = useState(quote.options[0]?.id ?? "");
  const option = quote.options.find((o) => o.id === active) ?? quote.options[0];

  if (!option) return null;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div className="flex flex-col gap-4">
        {quote.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setActive(opt.id)}
            aria-pressed={active === opt.id}
            className={`flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
              active === opt.id
                ? "border-clay bg-clay/10"
                : "border-line hover:border-ink-soft"
            }`}
          >
            {opt.swatch && (
              <span
                className="h-12 w-12 shrink-0 rounded-full border border-black/10 shadow-inner"
                style={{ backgroundColor: opt.swatch }}
                aria-hidden="true"
              />
            )}
            <div>
              <p className="font-display text-lg font-medium text-ink">
                {opt.label}
              </p>
              <p className="text-xs text-ink-soft">{opt.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-line">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative flex aspect-[4/3] flex-col justify-end p-8"
            style={{ backgroundColor: option.swatch ?? "#2A2521" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-char/85 via-char/20 to-transparent" />
            <div className="relative z-10">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brass-light">
                {option.label}
              </span>
              {option.detail && (
                <p className="mt-3 max-w-md text-balance font-display text-xl leading-snug text-ivory">
                  {option.detail}
                </p>
              )}
              {option.care && (
                <p className="mt-4 text-xs text-ivory/70">
                  <span className="font-semibold text-ivory/90">Care: </span>
                  {option.care}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
