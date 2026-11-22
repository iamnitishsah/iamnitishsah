"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "./useInView";

// Counts a metric up from 0 the first time it scrolls into view.
// "95.1%" → prefix "", number 95.1, suffix "%". Non-numeric values render as-is.
export default function Metric({ value }) {
  const m = /^([^\d]*)(\d[\d,]*\.?\d*)(.*)$/.exec(value);
  const [ref, inView] = useInView({ once: true, threshold: 0.4 });
  const reduced = useReducedMotion();
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : 0;
  const decimals = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const [n, setN] = useState(null);

  useEffect(() => {
    if (!m || !inView || reduced) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      setN(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, target]);

  if (!m) return <span ref={ref}>{value}</span>;
  const shown = n ?? target;
  const text = m[2].includes(",")
    ? Math.round(shown).toLocaleString("en-US")
    : shown.toFixed(decimals);
  return (
    <span ref={ref}>
      {m[1]}
      {text}
      {m[3]}
    </span>
  );
}
