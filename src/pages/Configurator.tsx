import { useMemo } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, Send } from "lucide-react";

import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import PageHero from "../components/PageHero";

import { quote, calculateQuote, formatQuoteCurrency, whatsapp, business } from "../data/config";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useAnimatedNumber } from "../hooks/useAnimatedNumber";
import { useToast } from "../components/Toast";
import { heroImage } from "../data/images";

interface ConfigState {
  variantId: string;
  quantity: number;
  optionId: string;
  fulfillmentId: string;
  name: string;
  notes: string;
}

const defaultState: ConfigState = {
  variantId: quote.variants[0]?.id ?? "",
  quantity: quote.quantityDefault,
  optionId: quote.options[0]?.id ?? "",
  fulfillmentId: quote.fulfillment[0]?.id ?? "",
  name: "",
  notes: "",
};

export default function Configurator() {
  const [config, setConfig] = useLocalStorage<ConfigState>(
    "quote_builder_state_v1",
    defaultState
  );
  const { showToast } = useToast();

  const result = useMemo(
    () =>
      calculateQuote({
        quantity: config.quantity,
        optionId: config.optionId,
        fulfillmentId: config.fulfillmentId,
      }),
    [config.quantity, config.optionId, config.fulfillmentId]
  );

  const animatedTotal = useAnimatedNumber(result.total);

  const variantLabel =
    quote.variants.find((v) => v.id === config.variantId)?.label ?? "";

  const update = <K extends keyof ConfigState>(key: K, value: ConfigState[K]) =>
    setConfig({ ...config, [key]: value });

  const adjustQuantity = (delta: number) => {
    const next = Math.min(
      quote.quantityMax,
      Math.max(quote.quantityMin, config.quantity + delta)
    );
    update("quantity", next);
  };

  const buildMessage = () => {
    const lines = [
      `Hello ${business.legalName}, I'd like to request a quotation for the following:`,
      ``,
      `${quote.variantLabel}: ${variantLabel}`,
      `${quote.quantityLabel}: ${config.quantity}`,
      `${quote.optionGroupLabel}: ${result.option.label}`,
      `${quote.fulfillmentLabel}: ${result.fulfillmentOption.label}`,
      `Estimated Total: ${formatQuoteCurrency(result.total)}`,
    ];
    if (config.name.trim()) lines.push(``, `Name: ${config.name.trim()}`);
    if (config.notes.trim()) lines.push(``, `Notes: ${config.notes.trim()}`);
    return lines.join("\n");
  };

  const handleSend = () => {
    const href = whatsapp.buildLink(buildMessage());
    showToast("Opening WhatsApp with your details…");
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <PageTransition>
      <Seo
        title={`${quote.toolLabel} — Build Your Own Quote`}
        description={quote.heroDescription}
        path={`/${quote.toolSlug}`}
        image={heroImage}
      />

      <PageHero
        image={heroImage}
        imageAlt={quote.toolLabel}
        eyebrow={quote.toolLabel}
        title={quote.heroTitle}
        description={quote.heroDescription}
      />

      <section className="py-16 sm:py-24">
        <div className="container-aasan grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* ---------- Quote builder controls ---------- */}
          <div className="space-y-12">
            {/* Variant */}
            <div>
              <h2 className="font-display text-lg font-medium text-ink">
                1. Choose a {quote.variantLabel.toLowerCase()}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {quote.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => update("variantId", variant.id)}
                    aria-pressed={config.variantId === variant.id}
                    className={`rounded-xl border px-4 py-5 text-sm font-semibold transition-all ${
                      config.variantId === variant.id
                        ? "border-clay bg-clay/10 text-clay"
                        : "border-line text-ink-soft hover:border-ink-soft"
                    }`}
                  >
                    {variant.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h2 className="font-display text-lg font-medium text-ink">
                2. {quote.quantityLabel}
              </h2>
              <div className="mt-5 flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => adjustQuantity(-1)}
                  aria-label={`Decrease ${quote.quantityUnitLabel} count`}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-clay hover:text-clay disabled:opacity-40"
                  disabled={config.quantity <= quote.quantityMin}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <motion.span
                  key={config.quantity}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-16 text-center font-display text-4xl font-medium text-ink"
                >
                  {config.quantity}
                </motion.span>
                <button
                  type="button"
                  onClick={() => adjustQuantity(1)}
                  aria-label={`Increase ${quote.quantityUnitLabel} count`}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-clay hover:text-clay disabled:opacity-40"
                  disabled={config.quantity >= quote.quantityMax}
                >
                  <Plus className="h-4 w-4" />
                </button>
                <span className="text-sm text-ink-soft">
                  {quote.quantityUnitLabel}
                  {config.quantity === 1 ? "" : "s"} ({quote.quantityMin}–
                  {quote.quantityMax} available)
                </span>
              </div>
            </div>

            {/* Option group (material / menu tier / treatment level) */}
            <div>
              <h2 className="font-display text-lg font-medium text-ink">
                3. Select {quote.optionGroupLabel.toLowerCase()}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {quote.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => update("optionId", opt.id)}
                    aria-pressed={config.optionId === opt.id}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      config.optionId === opt.id
                        ? "border-clay bg-clay/10"
                        : "border-line hover:border-ink-soft"
                    }`}
                  >
                    {opt.swatch && (
                      <span
                        className="mb-3 block h-8 w-8 rounded-full border border-black/10"
                        style={{ backgroundColor: opt.swatch }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="block text-sm font-semibold text-ink">
                      {opt.label}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-ink-soft">
                      {opt.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Fulfillment (delivery / booking type / location) */}
            <div>
              <h2 className="font-display text-lg font-medium text-ink">
                4. {quote.fulfillmentLabel}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {quote.fulfillment.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => update("fulfillmentId", f.id)}
                    aria-pressed={config.fulfillmentId === f.id}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      config.fulfillmentId === f.id
                        ? "border-clay bg-clay/10"
                        : "border-line hover:border-ink-soft"
                    }`}
                  >
                    <span className="block text-sm font-semibold text-ink">
                      {f.label}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-ink-soft">
                      {f.description}
                    </span>
                    <span className="mt-2 block text-xs font-semibold text-clay">
                      {f.fee === 0 ? "Free" : `+${formatQuoteCurrency(f.fee)}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Contact info */}
            <div>
              <h2 className="font-display text-lg font-medium text-ink">
                5. Your details (optional)
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={config.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your name"
                  className="rounded-lg border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-clay"
                />
                <input
                  type="text"
                  value={config.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  placeholder="Notes"
                  className="rounded-lg border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-clay"
                />
              </div>
            </div>
          </div>

          {/* ---------- Sticky summary ---------- */}
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-2xl border border-line bg-ivory-deep p-7">
              <h2 className="font-display text-xl font-medium text-ink">
                Your Summary
              </h2>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">{quote.variantLabel}</dt>
                  <dd className="font-medium text-ink">{variantLabel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">{quote.quantityLabel}</dt>
                  <dd className="font-medium text-ink">{config.quantity}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">{quote.optionGroupLabel}</dt>
                  <dd className="font-medium text-ink">{result.option.label}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">{quote.fulfillmentLabel}</dt>
                  <dd className="font-medium text-ink">
                    {result.fulfillmentOption.label}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-2 border-t border-line/70 pt-5 text-sm">
                <div className="flex justify-between text-ink-soft">
                  <span>
                    Base ({config.quantity} × {formatQuoteCurrency(quote.baseRatePerUnit)})
                  </span>
                  <span>{formatQuoteCurrency(result.base)}</span>
                </div>
                {result.optionCost > 0 && (
                  <div className="flex justify-between text-ink-soft">
                    <span>{quote.optionGroupLabel} upgrade</span>
                    <span>+{formatQuoteCurrency(result.optionCost)}</span>
                  </div>
                )}
                {result.fulfillmentFee > 0 && (
                  <div className="flex justify-between text-ink-soft">
                    <span>{quote.fulfillmentLabel}</span>
                    <span>+{formatQuoteCurrency(result.fulfillmentFee)}</span>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-line/70 pt-5">
                <span className="font-display text-lg text-ink">
                  Estimated Total
                </span>
                <span className="font-display text-3xl font-medium text-clay">
                  {formatQuoteCurrency(animatedTotal)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                This is an estimate. Final pricing is confirmed by our team.
              </p>

              <button
                type="button"
                onClick={handleSend}
                className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1fb457]"
              >
                <Send className="h-4 w-4" />
                Send to WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
