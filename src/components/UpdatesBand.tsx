import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { whatsapp, business } from "../data/config";
import { useToast } from "./Toast";

export default function UpdatesBand() {
  const [phone, setPhone] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = `Hello ${business.legalName}, please add me to your updates list. My number is ${phone || "—"}.`;
    showToast("Opening WhatsApp to confirm your subscription…");
    window.open(whatsapp.buildLink(message), "_blank", "noopener,noreferrer");
    setPhone("");
  };

  return (
    <section className="border-y border-line/70 bg-ivory-deep py-16 sm:py-20">
      <div className="container-aasan grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">
            Stay In The Loop
          </p>
          <h2 className="mt-3 text-balance font-display text-2xl font-medium text-ink sm:text-3xl">
            Get new collection drops &amp; offers on WhatsApp.
          </h2>
          <p className="mt-2 max-w-md text-sm text-ink-soft">
            No spam, no backend database — just an occasional message from our
            team when something new is worth seeing.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="updates-phone" className="sr-only">
            WhatsApp number
          </label>
          <input
            id="updates-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your WhatsApp number"
            className="w-full rounded-full border border-line bg-ivory px-5 py-3.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-clay sm:w-64"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-full bg-char px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-clay"
          >
            <Send className="h-4 w-4" />
            Subscribe
          </button>
        </motion.form>
      </div>
    </section>
  );
}
