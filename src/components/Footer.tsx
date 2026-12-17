import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { business } from "../data/config";
import { navLinks } from "../data/faq";
import { FacebookIcon, InstagramIcon } from "./BrandIcons";

export default function Footer() {
  return (
    <footer className="border-t border-line/70 bg-ivory-deep">
      <div className="container-aasan grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-clay text-clay">
              <span className="font-display text-sm font-semibold">{business.shortName.charAt(0)}</span>
            </span>
            <span className="font-display text-lg font-medium text-ink">
              {business.legalName}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            {business.supportingCopy}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={business.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${business.shortName} on Facebook`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-clay hover:text-clay"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={business.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${business.shortName} on Instagram`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-clay hover:text-clay"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-ink-soft">
            {navLinks
              .filter((link) => link.to !== "/")
              .map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-clay">
                    {link.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink">
            Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-ink-soft">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
              <a href={`tel:${business.phone.primaryRaw}`} className="transition-colors hover:text-clay">
                {business.phone.primary}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
              <a href={`mailto:${business.email}`} className="break-all transition-colors hover:text-clay">
                {business.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
              <span>{business.address.full}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink">
            Visit the Workshop
          </h3>
          <p className="mt-5 text-sm leading-relaxed text-ink-soft">
            {business.address.note}
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-block text-sm font-semibold text-clay underline-offset-4 hover:underline"
          >
            Get directions →
          </Link>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="container-aasan flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-soft/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {business.legalName}. All rights reserved.</p>
          <p>Designed and developed by <a href="https://www.asminstha.com.np" className="hover:text-clay">Asmin Shrestha</a></p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-clay">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-clay">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
