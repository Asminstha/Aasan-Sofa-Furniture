import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";

export default function NotFound() {
  return (
    <PageTransition>
      <Seo
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
        path="/404"
      />
      <section className="flex min-h-[80vh] items-center justify-center pt-24">
        <div className="container-aasan text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-[clamp(4rem,10vw,8rem)] font-medium leading-none text-clay/20"
          >
            404
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-2xl font-medium text-ink sm:text-3xl"
          >
            This page seems to have moved.
          </motion.h1>
          <p className="mx-auto mt-3 max-w-sm text-ink-soft">
            Let's get you back to browsing our collection.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-char px-7 py-4 text-sm font-semibold text-ivory transition-colors hover:bg-clay"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
