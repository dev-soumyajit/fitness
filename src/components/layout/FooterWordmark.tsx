"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/animations";
import { site } from "@/lib/content";
import { useLenis } from "@/components/animations/SmoothScroll";

/** Oversized footer wordmark, fitted to the full width; letters rise on scroll. */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const text = site.wordmark.join(" ");

  // Fit the wordmark exactly to the container width (text scales linearly).
  useEffect(() => {
    const container = ref.current;
    const el = word.current;
    if (!container || !el) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const ratio = el.scrollWidth / 100;
      el.style.fontSize = `${Math.floor((container.clientWidth / ratio) * 100) / 100}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(container);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const scrollTrigger = { trigger: ref.current, start: "top 95%", once: true };
        gsap.from("[data-letter]", {
          yPercent: 105,
          duration: 1.3,
          stagger: 0.045,
          ease: EASE.out,
          scrollTrigger,
        });
        gsap.from("[data-wordmark-dot]", { scale: 0, duration: 1, delay: 0.5, ease: EASE.out, scrollTrigger });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-label={site.name} role="img" className="relative select-none">
      <span
        ref={word}
        aria-hidden
        className="inline-flex items-end overflow-hidden font-display text-[17vw] leading-[0.8] font-bold tracking-[-0.065em] whitespace-nowrap text-bone uppercase"
      >
        {text.split("").map((char, i) =>
          char === " " ? (
            <span key={i} className="relative inline-block w-[0.2em]">
              <span
                data-wordmark-dot
                className="absolute bottom-[0.1em] left-[0.02em] block size-[0.14em] bg-lime"
              />
            </span>
          ) : (
            <span key={i} data-letter className="inline-block pb-[0.03em] last:tracking-normal">
              {char}
            </span>
          ),
        )}
      </span>
    </div>
  );
}

export function BackToTop() {
  const lenis = useLenis();
  return (
    <button
      type="button"
      onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0 }))}
      className="group eyebrow inline-flex items-center gap-3 text-bone transition-colors hover:text-lime"
    >
      Back to top
      <span className="grid size-9 place-items-center overflow-hidden rounded-full border border-line-strong transition-colors duration-300 group-hover:border-lime">
        <ArrowUp
          className="size-3.5 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </button>
  );
}
