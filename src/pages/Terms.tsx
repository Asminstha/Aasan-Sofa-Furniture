import { motion } from "framer-motion";
import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { business } from "../data/config";

export default function Terms() {
  return (
    <PageTransition>
      <Seo
        title="Terms & Conditions"
        description="Terms and Conditions for Aasan Sofa & Furniture Pvt. Ltd."
        path="/terms"
      />
      <section className="bg-ivory-deep pb-16 pt-36 sm:pt-44">
        <div className="container-aasan">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-clay"
          >
            Legal
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-[clamp(2rem,4vw,3rem)] font-medium text-ink"
          >
            Terms &amp; Conditions
          </motion.h1>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="container-aasan max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-sm leading-relaxed text-ink-soft"
          >
            <p>
              All prices shown on this website — including the Sofa
              Configurator — are estimates only. Final pricing is confirmed
              by {business.legalName} based on exact measurements, materials,
              and finish requirements at the time of quotation.
            </p>
            <p>
              Orders and enquiries are finalized through direct communication
              on WhatsApp, phone, or email. No payment is processed through
              this website.
            </p>
            <p>
              Complimentary delivery, assembly, and placement apply within
              Kathmandu Valley. Deliveries outside the valley are managed
              through country-wide logistics and may carry additional
              charges, as confirmed at the time of order.
            </p>
            <p>
              For any questions regarding an order or quotation, please
              contact us directly at {business.phone.primary} or{" "}
              <a href={`mailto:${business.email}`} className="text-clay hover:underline">
                {business.email}
              </a>
              .
            </p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
