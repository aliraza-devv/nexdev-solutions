"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { formatMetric, parseMetric } from "@/lib/metric";

// Count-up that never puts a zero into the page's HTML. The server and the first
// browser render show the real number, so search engines and anyone without
// JavaScript read the right value. The number is reset to zero only while it is
// still just below the screen, where nobody can see it change, then counts up as
// it scrolls in. A number that is already on screen when it loads just stays put.
export function useCountUp<T extends HTMLElement = HTMLDivElement>(
  value: string,
  { duration = 0.8, delay = 0 }: { duration?: number; delay?: number } = {},
) {
  const ref = useRef<T>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const parts = parseMetric(value);
    if (!el || !parts) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let armed = false;
    let controls: ReturnType<typeof animate> | undefined;

    const near = new IntersectionObserver(
      ([entry]) => {
        if (armed || !entry.isIntersecting) return;
        if (entry.boundingClientRect.top < window.innerHeight) return;
        armed = true;
        setDisplay(formatMetric(parts, 0));
      },
      { rootMargin: "0px 0px 300px 0px" },
    );
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        seen.disconnect();
        if (!armed) return;
        controls = animate(0, parts.number, {
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (n) => setDisplay(formatMetric(parts, n)),
          onComplete: () => setDisplay(value),
        });
      },
      { threshold: 0.35 },
    );
    near.observe(el);
    seen.observe(el);

    return () => {
      near.disconnect();
      seen.disconnect();
      controls?.stop();
      setDisplay(value);
    };
  }, [value, duration, delay]);

  return { ref, display };
}
