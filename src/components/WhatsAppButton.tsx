import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { whatsapp, business, terminology } from "../data/config";

interface WhatsAppButtonProps {
  message?: string;
  variant?: "floating" | "inline";
  label?: string;
  className?: string;
}

export default function WhatsAppButton({
  message = `Hello ${business.legalName}, I'd like to know more about your ${terminology.catalogLabel.toLowerCase()}.`,
  variant = "floating",
  label = "Chat on WhatsApp",
  className = "",
}: WhatsAppButtonProps) {
  const href = whatsapp.buildLink(message);

  if (variant === "inline") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={`group inline-flex items-center gap-2.5 rounded-full bg-char px-6 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-clay ${className}`}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] md:bottom-8 md:right-8"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </motion.a>
  );
}
