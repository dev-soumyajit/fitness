/**
 * Shared motion tokens. Keep easing restrained: long expo/power curves,
 * no elastic or bounce.
 */
export const EASE = {
  out: "expo.out",
  soft: "power3.out",
  inOut: "power3.inOut",
  linear: "none",
} as const;

export const DURATION = {
  fast: 0.5,
  base: 0.9,
  slow: 1.4,
  hero: 1.6,
} as const;

/** Media queries for gsap.matchMedia(). */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
  mobile: "(max-width: 1023px)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MQ.reduce).matches;
}

export function isFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MQ.finePointer).matches;
}

/* -------------------------------------------------------------------------- */
/* Page transition coordination                                                */
/* -------------------------------------------------------------------------- */
/*
 * Entrance animations (hero, page heroes) must not play underneath the
 * transition curtain. Components register a callback with whenPageRevealed();
 * it fires immediately when no transition is running, or as soon as the
 * curtain starts lifting.
 */
type Listener = () => void;

let covering = false;
const listeners = new Set<Listener>();

export function setPageCovered(value: boolean) {
  covering = value;
  if (!value) {
    const pending = Array.from(listeners);
    listeners.clear();
    pending.forEach((fn) => fn());
  }
}

export function whenPageRevealed(fn: Listener): () => void {
  if (!covering) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}
