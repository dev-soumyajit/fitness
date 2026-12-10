"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/animations";
import { trainer } from "@/lib/content";
import { images } from "@/lib/images";
import { Eyebrow } from "@/components/ui/SectionHeading";

const WORD = "RUGI";

/**
 * Zoom-through transition: a full-screen ink panel with the trainer's name cut
 * out of it, so her photo shows through the letters. Scrolling zooms the
 * camera into the final "I" until the letter fills the screen and the photo
 * takes over. The mask is SVG and its transform is re-rendered each frame, so
 * edges stay crisp at any scale. Reduced motion shows the final state.
 */
export function ZoomPortal() {
  const root = useRef<HTMLElement>(null);
  const maskId = `portal-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const photo = images[trainer.image];

  useGSAP(
    () => {
      const section = root.current!;
      const svg = section.querySelector<SVGSVGElement>("[data-portal-ink]")!;
      const words = gsap.utils.toArray<SVGTextElement>("[data-portal-word]", section);
      const geom = { ox: 0, oy: 0, s: 40 };
      const canvas = document.createElement("canvas");

      /* Centre the caps vertically and find the middle of the last letter's
         stem: that is where the camera flies in. */
      const measure = () => {
        const W = svg.clientWidth;
        const H = svg.clientHeight;
        const text = words[0];
        if (!W || !H || !text) return;
        const cs = getComputedStyle(text);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const m = ctx.measureText("I");
        const capH = m.actualBoundingBoxAscent || parseFloat(cs.fontSize) * 0.7;
        const stemW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight || parseFloat(cs.fontSize) * 0.12;
        for (const t of words) {
          t.removeAttribute("dominant-baseline");
          t.setAttribute("y", String(H / 2 + capH / 2));
        }
        try {
          const ext = text.getExtentOfChar(WORD.length - 1);
          geom.ox = ext.x + ext.width / 2;
        } catch {
          geom.ox = W / 2;
        }
        geom.oy = H / 2;
        geom.s = 1.35 * Math.max(W / stemW, H / capH);
      };

      const mm = gsap.matchMedia();

      mm.add(MQ.reduce, () => {
        gsap.set(svg, { autoAlpha: 0 });
        gsap.set("[data-portal-intro]", { autoAlpha: 0 });
        gsap.set("[data-portal-caption]", { autoAlpha: 1 });
      });

      mm.add(MQ.motion, () => {
        measure();
        ScrollTrigger.addEventListener("refreshInit", measure);
        // Web fonts change the glyph metrics; re-measure once they're ready.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        const desktop = window.matchMedia(MQ.desktop).matches;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * (desktop ? 1.7 : 1.25)}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tl.to("[data-portal-intro]", { autoAlpha: 0, y: -24, duration: 0.12 }, 0.02)
          .to(
            words,
            {
              scale: () => geom.s,
              svgOrigin: () => `${geom.ox} ${geom.oy}`,
              duration: 0.72,
              ease: "power3.in",
            },
            0.06,
          )
          .fromTo("[data-portal-photo]", { scale: 1.18 }, { scale: 1, duration: 0.8, ease: "power2.out" }, 0.06)
          // Safety: remove the ink layer once the letter has filled the screen.
          .to(svg, { autoAlpha: 0, duration: 0.05 }, 0.74)
          .fromTo(
            "[data-portal-caption]",
            { autoAlpha: 0, y: 40 },
            { autoAlpha: 1, y: 0, duration: 0.16, ease: "power2.out" },
            0.8,
          )
          .to({}, { duration: 0.06 });

        return () => ScrollTrigger.removeEventListener("refreshInit", measure);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label={trainer.eyebrow}
      className="relative isolate h-[100svh] overflow-hidden bg-ink"
    >
      {/* Destination scene */}
      <div data-portal-photo className="absolute inset-0 -z-10 will-change-transform">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "58% 26%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
      </div>

      {/* Ink panel with the name cut out of it */}
      <svg data-portal-ink aria-hidden className="absolute inset-0 size-full">
        <defs>
          <mask id={maskId}>
            <rect width="100%" height="100%" fill="white" />
            <text
              data-portal-word
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="central"
              fill="black"
              className="font-display font-bold"
              style={{ fontSize: "min(40vw, 72svh)", letterSpacing: "-0.03em" }}
            >
              {WORD}
            </text>
          </mask>
        </defs>
        <rect width="100%" height="100%" className="fill-ink" mask={`url(#${maskId})`} />
        {/* Hairline around the letters; stays 1px at any zoom. */}
        <text
          data-portal-word
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          fill="none"
          stroke="rgb(245 243 238 / 0.35)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          className="font-display font-bold"
          style={{ fontSize: "min(40vw, 72svh)", letterSpacing: "-0.03em" }}
        >
          {WORD}
        </text>
      </svg>

      {/* Before the zoom */}
      <div data-portal-intro className="pointer-events-none absolute inset-x-0 top-0 pt-28 sm:pt-32">
        <div className="shell">
          <Eyebrow accent>{trainer.eyebrow}</Eyebrow>
        </div>
      </div>
      <div
        data-portal-intro
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-3"
      >
        <span className="eyebrow text-bone/60">Keep scrolling</span>
        <span className="relative block h-10 w-px overflow-hidden bg-line-strong">
          <span className="animate-scroll-line absolute inset-0 bg-lime" />
        </span>
      </div>

      {/* After the zoom */}
      <div data-portal-caption data-reveal-hidden className="absolute inset-x-0 bottom-0 pb-28 lg:pb-20">
        <div className="shell">
          <p className="eyebrow text-lime">{trainer.role}</p>
          <h2 className="type-display mt-5 text-[clamp(2.75rem,8vw,8rem)]">
            Rugiatu <span className="text-outline-bone">“Rugi”</span> Turay
          </h2>
          <p className="type-lead mt-5 max-w-xl text-bone/80">
            {trainer.qualifications
              .slice(0, 2)
              .map((q) => q.label)
              .join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
