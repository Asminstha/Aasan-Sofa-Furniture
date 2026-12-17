import { motion } from "framer-motion";
import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { business } from "../data/config";

export default function Privacy() {
  return (
    <PageTransition>
      <Seo
        title="Privacy Policy"
        description="Privacy Policy for Aasan Sofa & Furniture Pvt. Ltd."
        path="/privacy-policy"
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
            Privacy Policy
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
              This website does not operate a backend server or database.
              Information you choose to share — such as your name, phone
              number, or configuration details — is only transmitted when you
              actively click a WhatsApp or email link, at which point it is
              sent directly to {business.legalName} via WhatsApp or email.
            </p>
            <p>
              We use your browser's local storage only to remember your sofa
              configurator selections between visits. This data stays on your
              device and is never transmitted anywhere unless you choose to
              send it via WhatsApp.
            </p>
            <p>
              We do not use tracking cookies, third-party advertising
              trackers, or sell any personal information to third parties.
            </p>
            <p>
              For questions about this policy, contact us at{" "}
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
