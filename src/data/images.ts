// ============================================================================
// IMAGE SOURCES
// Placeholder imagery sourced from Unsplash (free license) for development.
// Swap these for local factory/product photography by replacing the URLs —
// the `img()` helper keeps consistent sizing/quality params across the site.
// ============================================================================

const IDS = {
  chesterfield: "photo-1573866926487-a1865558a9cf", // brown leather chesterfield sofa
  sectionalGray: "photo-1757862351841-c6f7ac0b0201", // modern gray sectional + tv
  lShapeWindow: "photo-1758448511322-8bfc73daf606", // L-shape sofa, large window
  cozyBrown: "photo-1757416654883-c73c67b3382b", // cozy brown sectional / game room
  cozyTv: "photo-1763827657709-b1bbc3c4945b", // cozy living room sofas + tv
};

export function img(
  id: keyof typeof IDS,
  { w = 1600, q = 80 }: { w?: number; q?: number } = {}
) {
  return `https://images.unsplash.com/${IDS[id]}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const heroImage = img("lShapeWindow", { w: 2200, q: 85 });
export const factoryImage = img("cozyBrown", { w: 1800, q: 82 });
export const aboutImage = img("sectionalGray", { w: 1800, q: 82 });
export const deliveryBgImage = img("cozyTv", { w: 1800, q: 78 });

export const productImages = {
  "royal-chesterfield": [
    img("chesterfield", { w: 1800 }),
    img("chesterfield", { w: 1200 }),
    img("cozyBrown", { w: 1200 }),
  ],
  "modern-l-shape": [
    img("lShapeWindow", { w: 1800 }),
    img("lShapeWindow", { w: 1200 }),
    img("sectionalGray", { w: 1200 }),
  ],
  "modular-sectional": [
    img("sectionalGray", { w: 1800 }),
    img("sectionalGray", { w: 1200 }),
    img("cozyTv", { w: 1200 }),
  ],
  "home-decor-extras": [
    img("cozyTv", { w: 1800 }),
    img("cozyBrown", { w: 1200 }),
  ],
};

export const spaceScenes = {
  compact: img("sectionalGray", { w: 1400 }),
  family: img("cozyBrown", { w: 1400 }),
  luxury: img("chesterfield", { w: 1400 }),
  apartment: img("lShapeWindow", { w: 1400 }),
};
