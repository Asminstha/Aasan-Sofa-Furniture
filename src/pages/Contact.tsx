import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import PageHero from "../components/PageHero";
import { FacebookIcon, InstagramIcon } from "../components/BrandIcons";

import { business, whatsapp } from "../data/config";
import { useToast } from "../components/Toast";
import { deliveryBgImage } from "../data/images";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const { showToast } = useToast();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      `Hello Aasan Sofa & Furniture, I'd like to get in touch.`,
      ``,
      `Name: ${form.name || "—"}`,
      `Phone: ${form.phone || "—"}`,
      `Message: ${form.message || "—"}`,
    ].join("\n");
    showToast("Opening WhatsApp with your message…");
    window.open(whatsapp.buildLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <PageTransition>
      <Seo
        title="Contact Us"
        description="Get in touch with Aasan Sofa & Furniture in Nepaltar, Balaju, Kathmandu. Call, WhatsApp, or visit our workshop for a custom sofa quotation."
        path="/contact"
        image={deliveryBgImage}
      />

      <PageHero
        image={deliveryBgImage}
        imageAlt="Cozy living room ready for delivery and placement"
        eyebrow="Contact"
        title="Let's talk about your space."
        description="Reach us on WhatsApp, phone, or email — or visit our workshop in Balaju."
      />

      <section className="py-16 sm:py-24">
        <div className="container-aasan grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1fr]">
          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-ink">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full rounded-lg border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-clay"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-ink">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-2 w-full rounded-lg border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-clay"
                placeholder="98XXXXXXXX"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-2 w-full resize-none rounded-lg border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-clay"
                placeholder="Tell us about your space or requirements…"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1fb457] sm:w-auto sm:px-8"
            >
              <Send className="h-4 w-4" />
              Send via WhatsApp
            </button>
            <p className="text-xs text-ink-soft">
              Submitting opens WhatsApp with your message pre-filled — nothing
              is stored on a server.
            </p>
          </form>

          {/* Contact details */}
          <div className="space-y-8">
            <div className="rounded-2xl border border-line bg-ivory-deep p-7">
              <h2 className="font-display text-xl font-medium text-ink">
                Visit the Workshop
              </h2>
              <div className="mt-5 space-y-4 text-sm text-ink-soft">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                  <div>
                    <p className="font-medium text-ink">{business.address.full}</p>
                    <p className="mt-1 text-xs">{business.address.note}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-clay" />
                  <a href={`tel:${business.phone.primaryRaw}`} className="hover:text-clay">
                    {business.phone.primary}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-clay" />
                  <a href={`tel:${business.phone.alternateRaw}`} className="hover:text-clay">
                    {business.phone.alternate}{" "}
                    <span className="text-xs">(alternate)</span>
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-clay" />
                  <a href={`mailto:${business.email}`} className="break-all hover:text-clay">
                    {business.email}
                  </a>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-clay hover:text-clay"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-clay hover:text-clay"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Aasan Sofa & Furniture location map"
                src="https://www.google.com/maps?q=Nepaltar+Balaju+Tarakeshwar+Kathmandu+Nepal&output=embed"
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
