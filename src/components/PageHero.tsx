import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PageHeroProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  height?: "full" | "tall" | "medium";
  children?: ReactNode;
}

const heightMap = {
  full: "min-h-[100svh]",
  tall: "min-h-[65vh]",
  medium: "min-h-[48vh]",
};

export default function PageHero({
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  height = "medium",
  children,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex ${heightMap[height]} items-end overflow-hidden bg-char`}
    >
      <div className="absolute inset-0">
        <motion.img
          src={image}
          alt={imageAlt}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover opacity-70"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-char/55 to-char/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-char/60 via-char/5 to-transparent" />
      </div>

      <div className="container-aasan relative z-10 w-full pb-16 pt-36 sm:pb-20 sm:pt-44">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brass-light"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-balance font-display text-[clamp(2rem,4.5vw,3.6rem)] font-medium leading-[1.08] text-ivory"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.55 }}
            className="mt-5 max-w-lg text-balance text-sm leading-relaxed text-ivory/75 sm:text-base"
          >
            {description}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.55 }}
            className="mt-7"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
