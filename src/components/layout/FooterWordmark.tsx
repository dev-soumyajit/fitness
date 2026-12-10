"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/animations";
import { site } from "@/lib/content";
import { useLenis } from "@/components/animations/SmoothScroll";

const wordClass =
  "inline-flex items-end overflow-x-visible overflow-y-clip pt-[0.1em] font-display leading-[0.8] font-bold tracking-[-0.065em] whitespace-nowrap uppercase";

function Letters({ text, dot = true }: { text: string; dot?: boolean }) {
  return text.split("").map((char, i) =>
    char === " " ? (
      <span key={i} className="relative inline-block w-[0.2em]">
        {dot && (
          <span data-wordmark-dot className="absolute bottom-[0.1em] left-[0.02em] block size-[0.14em] bg-lime" />
        )}
      </span>
    ) : (
      <span key={i} data-letter className="inline-block pb-[0.03em] last:tracking-normal">
        {char}
      </span>
    ),
  );
}

/** Brand colours from the Tusked logo (elephant blue, Africa green). */
const FRINGES = [
  { color: "#0f61c6", dir: -1 },
  { color: "#1cbf53", dir: 1 },
];

/**
 * Oversized footer wordmark, fitted to the full width, in soft focus: the
 * whole word stays slightly blurred and always readable, with faint blue and
 * green fringes (the logo's colours) like a lens's chromatic edge. As the
 * footer scrolls in, the colours start split apart and heavily blurred, then
 * converge and settle. Letters rise on entry. No hover needed.
 */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const base = useRef<HTMLSpanElement>(null);
  const text = site.wordmark.join(" ");

  // Fit the wordmark exactly to the container width (text scales linearly).
  useEffect(() => {
    const container = ref.current;
    const el = base.current;
    if (!container || !el) return;
    const fit = () => {
      container.style.setProperty("--wm-size", "100px");
      const ratio = el.scrollWidth / 100;
      container.style.setProperty("--wm-size", `${Math.floor((container.clientWidth / ratio) * 100) / 100}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(container);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const el = ref.current!;
      const settled = { "--wm-blur": "0.016em", "--wm-split": "0.024em" };
      const mm = gsap.matchMedia();

      mm.add(MQ.reduce, () => {
        gsap.set(el, settled);
      });

      mm.add(MQ.motion, () => {
        const scrollTrigger = { trigger: el, start: "top 95%", once: true };
        gsap.from("[data-letter]", { yPercent: 105, duration: 1.3, stagger: 0.045, ease: EASE.out, scrollTrigger });
        gsap.from("[data-wordmark-dot]", { scale: 0, duration: 1, delay: 0.5, ease: EASE.out, scrollTrigger });
        // Colours converge and the blur settles as the footer arrives.
        gsap.fromTo(
          el,
          { "--wm-blur": "0.09em", "--wm-split": "0.12em" },
          {
            ...settled,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  const sized = { fontSize: "var(--wm-size, 17vw)" };

  return (
    <div
      ref={ref}
      aria-label={site.name}
      role="img"
      className="relative isolate select-none"
      style={
        {
          "--wm-blur": "0.016em",
          "--wm-split": "0.024em",
          // Gentle fade towards the bottom so the word settles into the page.
          maskImage: "linear-gradient(to bottom, #000 50%, rgb(0 0 0 / 0.4) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 50%, rgb(0 0 0 / 0.4) 100%)",
        } as React.CSSProperties
      }
    >
      {/* Colour fringes, offset left (blue) and right (green) */}
      {FRINGES.map((f) => (
        <span
          key={f.color}
          aria-hidden
          className={`${wordClass} absolute top-0 left-0 -z-10 mix-blend-screen`}
          style={{
            ...sized,
            color: f.color,
            opacity: 0.9,
            transform: `translateX(calc(var(--wm-split) * ${f.dir}))`,
            filter: "blur(max(calc(var(--wm-blur) * 1.2), 2px))",
          }}
        >
          <Letters text={text} dot={false} />
        </span>
      ))}

      {/* The word itself, softly out of focus */}
      <span
        ref={base}
        aria-hidden
        className={`${wordClass} text-bone`}
        style={{ ...sized, filter: "blur(max(var(--wm-blur), 1.5px))" }}
      >
        <Letters text={text} />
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
