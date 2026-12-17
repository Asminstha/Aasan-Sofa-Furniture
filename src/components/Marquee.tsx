interface MarqueeProps {
  items: string[];
  speed?: number;
  className?: string;
  variant?: "light" | "dark";
}

export default function Marquee({
  items,
  speed = 28,
  className = "",
  variant = "dark",
}: MarqueeProps) {
  const loopItems = [...items, ...items];

  return (
    <div
      className={`group relative overflow-hidden border-y ${
        variant === "dark"
          ? "border-ivory/10 bg-char"
          : "border-line/70 bg-ivory-deep"
      } ${className}`}
      aria-hidden="true"
    >
      <div
        className="flex w-max animate-[marquee_linear_infinite] gap-0 py-5 group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s` }}
      >
        {loopItems.map((item, i) => (
          <div key={i} className="flex shrink-0 items-center">
            <span
              className={`font-display text-xl font-medium tracking-tight sm:text-2xl ${
                variant === "dark" ? "text-ivory/85" : "text-ink"
              }`}
            >
              {item}
            </span>
            <span
              className={`mx-8 text-xl ${
                variant === "dark" ? "text-brass" : "text-clay"
              }`}
            >
              ✦
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[marquee_linear_infinite\\] { animation: none; }
        }
      `}</style>
    </div>
  );
}
