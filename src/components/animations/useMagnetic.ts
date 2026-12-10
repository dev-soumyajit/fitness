"use client";

import { type RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/animations";

/**
 * Subtle magnetic pull toward the cursor. Desktop (fine pointer) only, and
 * disabled for reduced motion. `inner` moves further for a layered feel.
 */
export function useMagnetic<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { strength = 0.28, inner }: { strength?: number; inner?: RefObject<HTMLElement | null> } = {},
) {
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const innerEl = inner?.current;
        const ixTo = innerEl ? gsap.quickTo(innerEl, "x", { duration: 0.6, ease: "power3.out" }) : null;
        const iyTo = innerEl ? gsap.quickTo(innerEl, "y", { duration: 0.6, ease: "power3.out" }) : null;

        const move = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          xTo(dx * strength);
          yTo(dy * strength);
          ixTo?.(dx * strength * 0.45);
          iyTo?.(dy * strength * 0.45);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
          ixTo?.(0);
          iyTo?.(0);
        };

        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });

      return () => mm.revert();
    },
    { dependencies: [strength] },
  );
}
