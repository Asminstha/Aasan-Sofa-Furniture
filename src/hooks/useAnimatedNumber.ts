import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { quote } from "../data/config";

export function useAnimatedNumber(target: number, duration = 0.6) {
  const [display, setDisplay] = useState(target);
  const prev = useRef(target);

  useEffect(() => {
    const controls = animate(prev.current, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    prev.current = target;
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return display;
}

/** Formats a number using the active industry's currency code/locale. */
export function formatCurrency(value: number) {
  return `${quote.currencyCode} ${value.toLocaleString(quote.currencyLocale)}`;
}
