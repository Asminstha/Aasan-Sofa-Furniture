import { productImages } from "./images";

export type ProductCategory =
  | "Chesterfield"
  | "L-Shape"
  | "Modular"
  | "Home Decor";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  startingPrice: number | null;
  priceUnit: string;
  materials: string[];
  configurable: boolean;
  images: string[];
  featured: boolean;
  dimensionsNote: string;
}

export const products: Product[] = [
  {
    id: "royal-chesterfield-01",
    slug: "royal-chesterfield",
    name: "Royal Chesterfield Collection",
    category: "Chesterfield",
    categoryLabel: "01 — Chesterfield",
    shortDescription:
      "Deep button-tufted upholstery over a reinforced Sal wood subframe.",
    description:
      "Traditional deep button-tufted upholstery configurations, built over a reinforced local Sal wood internal subframe. A timeless silhouette constructed on our own workshop floor, finished with meticulous hand-tufting for a look that anchors any living room.",
    startingPrice: 6000,
    priceUnit: "per seat",
    materials: ["fabric", "velvet", "leather"],
    configurable: true,
    images: productImages["royal-chesterfield"],
    featured: true,
    dimensionsNote:
      "Configured to your seat count and layout. Exact dimensions confirmed at quotation.",
  },
  {
    id: "modern-l-shape-01",
    slug: "modern-l-shape",
    name: "Modern L-Shape Corner Sofa",
    category: "L-Shape",
    categoryLabel: "02 — L-Shape",
    shortDescription:
      "Made-to-measure lounge configurations that maximize corner space.",
    description:
      "Made-to-measure structural lounge configurations designed to maximize corner layout footprints efficiently. Built for contemporary Nepalese living rooms where every square foot counts, without compromising on comfort or presence.",
    startingPrice: 6000,
    priceUnit: "per seat",
    materials: ["fabric", "velvet", "leather"],
    configurable: true,
    images: productImages["modern-l-shape"],
    featured: true,
    dimensionsNote:
      "Corner footprint adapts to your room. Share your space measurements for an exact configuration.",
  },
  {
    id: "modular-sectional-01",
    slug: "modular-sectional",
    name: "Flexible Modular Sectionals",
    category: "Modular",
    categoryLabel: "03 — Modular",
    shortDescription:
      "Moveable components for interchangeable, ever-changing floor plans.",
    description:
      "Moveable components designed for interchangeable adjustments to match changing contemporary floor plans. Reconfigure your seating as your space — or your needs — evolve, without replacing the furniture itself.",
    startingPrice: 6000,
    priceUnit: "per seat",
    materials: ["fabric", "velvet", "leather"],
    configurable: true,
    images: productImages["modular-sectional"],
    featured: true,
    dimensionsNote:
      "Modular units sized per section. Final piece count depends on your chosen layout.",
  },
  {
    id: "home-decor-extras-01",
    slug: "home-decor-extras",
    name: "Home Decor Extras",
    category: "Home Decor",
    categoryLabel: "04 — Home Decor",
    shortDescription:
      "Anti-slip slipcovers, high-density padding, and custom linens.",
    description:
      "Anti-slip jacquard protective sofa slipcovers, high-density comfort padding, and luxury custom linens, distributed via strategic local partnerships — the finishing details that keep your furniture protected and personal.",
    startingPrice: null,
    priceUnit: "",
    materials: [],
    configurable: false,
    images: productImages["home-decor-extras"],
    featured: false,
    dimensionsNote: "Sizing varies by piece. Ask our team for available options.",
  },
];

export const categories: { id: "All" | ProductCategory; label: string }[] = [
  { id: "All", label: "All" },
  { id: "Chesterfield", label: "Chesterfield" },
  { id: "L-Shape", label: "L-Shape" },
  { id: "Modular", label: "Modular" },
  { id: "Home Decor", label: "Home Decor" },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
