"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/animations";

/**
 * Contextual cursor label (desktop, fine pointer, motion allowed only).
 *
 * It stays hidden over normal content (the native cursor is kept for
 * usability) and grows into a lime label over elements that opt in with
 * `data-cursor="View"`, `data-cursor="Drag"`, etc. Those elements hide the
 * native cursor themselves (`pointer-fine:cursor-none`).
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const hide = useRef<() => void>(() => {});
  const pathname = usePathname();

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
      const el = ref.current!;
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 1 });
      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      let active: Element | null = null;
      let placed = false;

      const show = (target: Element) => {
        if (label.current) label.current.textContent = target.getAttribute("data-cursor");
        gsap.to(el, { scale: 1, duration: 0.6, ease: EASE.out, overwrite: "auto" });
      };
      hide.current = () => {
        active = null;
        gsap.to(el, { scale: 0, duration: 0.4, ease: "power3.out", overwrite: "auto" });
      };

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (!placed) {
          // Jump to the first position instead of gliding in from the corner.
          gsap.set(el, { x: e.clientX, y: e.clientY });
          placed = true;
        }
        xTo(e.clientX);
        yTo(e.clientY);
        const target = (e.target as Element | null)?.closest?.("[data-cursor]") ?? null;
        if (target === active) return;
        active = target;
        if (target) show(target);
        else hide.current();
      };
      const down = () => active && gsap.to(el, { scale: 0.85, duration: 0.2 });
      const up = () => active && gsap.to(el, { scale: 1, duration: 0.4, ease: EASE.out });
      const leave = () => hide.current();

      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", up);
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerdown", down);
        window.removeEventListener("pointerup", up);
        document.documentElement.removeEventListener("pointerleave", leave);
        hide.current = () => {};
      };
    });

    return () => mm.revert();
  });

  // A navigation swaps the content under the cursor.
  useEffect(() => {
    hide.current();
  }, [pathname]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none invisible fixed top-0 left-0 z-[89] grid size-24 place-items-center rounded-full bg-lime text-brand-ink"
    >
      <span ref={label} className="eyebrow font-semibold" />
    </div>
  );
}
