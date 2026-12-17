import { useEffect } from "react";
import { industry } from "./activeIndustry";

const CSS_VAR_MAP: Record<keyof typeof industry.theme.colors, string> = {
  ivory: "--color-ivory",
  ivoryDeep: "--color-ivory-deep",
  char: "--color-char",
  charSoft: "--color-char-soft",
  clay: "--color-clay",
  clayDeep: "--color-clay-deep",
  clayLight: "--color-clay-light",
  brass: "--color-brass",
  brassLight: "--color-brass-light",
  beige: "--color-beige",
  line: "--color-line",
  ink: "--color-ink",
  inkSoft: "--color-ink-soft",
};

/**
 * Applies the active industry's color palette and fonts to :root as CSS
 * custom properties, overriding the Tailwind @theme defaults in index.css.
 * Because Tailwind v4 utilities (bg-clay, text-ink, etc.) compile down to
 * `var(--color-clay)` / `var(--color-ink)`, changing these variables at
 * runtime re-themes every utility class site-wide with no rebuild —
 * this is what makes switching `activeIndustry.ts` a true one-line change.
 */
export function useApplyIndustryTheme() {
  useEffect(() => {
    const root = document.documentElement;
    const { colors, fontDisplay, fontBody, fontImportUrl } = industry.theme;

    (Object.keys(colors) as (keyof typeof colors)[]).forEach((key) => {
      root.style.setProperty(CSS_VAR_MAP[key], colors[key]);
    });
    root.style.setProperty("--font-display", fontDisplay);
    root.style.setProperty("--font-body", fontBody);

    if (fontImportUrl) {
      const existing = document.getElementById("industry-font-link");
      if (existing) existing.remove();
      const link = document.createElement("link");
      link.id = "industry-font-link";
      link.rel = "stylesheet";
      link.href = fontImportUrl;
      document.head.appendChild(link);
    }
  }, []);
}
