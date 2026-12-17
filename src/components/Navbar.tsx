import { useEffect, useState } from "react";
import { Link, NavLink as RouterNavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks } from "../data/faq";
import { business } from "../data/config";
import WhatsAppButton from "./WhatsAppButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-ivory/90 backdrop-blur-md border-b border-line/70"
          : "bg-transparent"
      }`}
    >
      <div
        className={`container-aasan flex items-center justify-between transition-all duration-500 ${
          solid ? "py-3.5" : "py-6"
        }`}
      >
        <Link
          to="/"
          className="flex items-center gap-2.5"
          aria-label={`${business.legalName} — Home`}
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              solid
                ? "border-clay text-clay"
                : "border-ivory/70 text-ivory"
            }`}
          >
            <span className="font-display text-sm font-semibold">
              {business.shortName.charAt(0)}
            </span>
          </span>
          <span
            className={`font-display text-lg font-medium tracking-wide transition-colors ${
              solid ? "text-ink" : "text-ivory"
            }`}
          >
            {business.shortName}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <RouterNavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative text-sm font-medium tracking-wide transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-clay after:transition-all after:duration-300 hover:after:w-full ${
                  solid ? "text-ink-soft hover:text-ink" : "text-ivory/85 hover:text-ivory"
                } ${isActive ? "after:w-full" : ""}`
              }
            >
              {link.label}
            </RouterNavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${business.phone.primaryRaw}`}
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
              solid ? "text-ink-soft hover:text-clay" : "text-ivory/85 hover:text-ivory"
            }`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {business.phone.primary}
          </a>
          <Link
            to="/configurator"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
              solid
                ? "bg-char text-ivory hover:bg-clay"
                : "bg-ivory text-char hover:bg-clay hover:text-ivory"
            }`}
          >
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
            solid ? "border-line text-ink" : "border-ivory/40 text-ivory"
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 bg-char/60 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-sm flex-col justify-between bg-ivory px-7 pb-8 pt-24 shadow-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                >
                  <RouterNavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      `block border-b border-line/60 py-4 font-display text-2xl ${
                        isActive ? "text-clay" : "text-ink"
                      }`
                    }
                  >
                    {link.label}
                  </RouterNavLink>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col gap-4">
              <WhatsAppButton variant="inline" label="WhatsApp Us" />
              <a
                href={`tel:${business.phone.primaryRaw}`}
                className="flex items-center gap-2 text-sm font-medium text-ink-soft"
              >
                <Phone className="h-4 w-4" /> {business.phone.primary}
              </a>
              <p className="text-xs leading-relaxed text-ink-soft/80">
                {business.address.full}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
