"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MQ } from "@/lib/animations";

const LenisContext = createContext<Lenis | null>(null);

/** Access the Lenis instance (null when smooth scrolling is disabled). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis
 * share one animation frame. Native scrolling is kept for users who prefer
 * reduced motion; touch devices keep native touch scrolling (Lenis only
 * smooths wheel input).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia(MQ.reduce).matches) return;

    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      autoRaf: false,
      // Anchor offsets come from each target's CSS scroll-margin-top.
      anchors: true,
    });

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // eslint-disable-next-line react-hooks/set-state-in-effect -- expose the instance created by this effect
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
