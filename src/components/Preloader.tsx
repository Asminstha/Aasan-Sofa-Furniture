import { AnimatePresence, motion } from "framer-motion";
import { business } from "../data/config";

interface PreloaderProps {
  visible: boolean;
}

export default function Preloader({ visible }: PreloaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-char"
          role="status"
          aria-label={`Loading ${business.legalName}`}
        >
          <div className="flex flex-col items-center gap-5 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brass/50">
                <span className="font-display text-2xl font-semibold text-brass-light">
                  {business.shortName.charAt(0)}
                </span>
              </span>
              <span className="font-display text-2xl font-medium tracking-wide text-ivory sm:text-3xl">
                {business.shortName}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-xs font-medium uppercase tracking-[0.25em] text-ivory/60 sm:text-sm"
            >
              {business.tagline}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 h-px w-32 origin-left bg-gradient-to-r from-transparent via-brass to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
