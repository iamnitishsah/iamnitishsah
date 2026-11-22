"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Tracks whether an element is on screen. `once` keeps it true after first reveal.
export function useInView({ once = false, threshold = 0.15, rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold, rootMargin]);

  return [ref, inView];
}

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false
  );
}

// Steps through `script` (array of { ms, ... }) in a loop while `active`.
// With reduced motion it parks on the last step so the diagram shows its end state.
export function useLoop(script, active, reduced) {
  const [i, setI] = useState(0);
  const idx = reduced ? script.length - 1 : i;
  useEffect(() => {
    if (!active || reduced) return undefined;
    const t = setTimeout(() => setI((v) => (v + 1) % script.length), script[i].ms);
    return () => clearTimeout(t);
  }, [i, active, reduced, script]);
  return [idx, script[idx]];
}
