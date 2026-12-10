"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/animations";
import { transformation } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal } from "@/components/animations/Reveal";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";

const clamp = (v: number) => Math.min(100, Math.max(0, v));

function BeforeAfterSlider() {
  const root = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const before = images[transformation.before];
  const after = images[transformation.after];
  // Same placeholder photo on both sides: differentiate tonally so the
  // interaction reads, without implying a body change.
  const samePhoto = before.src === after.src;

  const fromPointer = useCallback((clientX: number) => {
    const rect = root.current!.getBoundingClientRect();
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  // Hint at interactivity once, when the slider scrolls into view.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const proxy = { v: 50 };
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
            onUpdate: () => {
              if (!dragging.current) setPos(proxy.v);
            },
          })
          .to(proxy, { v: 24, duration: 0.9, ease: "power3.inOut" })
          .to(proxy, { v: 72, duration: 1.1, ease: "power3.inOut" })
          .to(proxy, { v: 50, duration: 0.9, ease: "power3.inOut" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      data-cursor="Drag"
      className="relative aspect-[4/5] w-full cursor-ew-resize touch-pan-y overflow-hidden bg-charcoal select-none pointer-fine:motion-safe:cursor-none lg:aspect-[6/7]"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      {/* Before */}
      <Image
        src={before.src}
        alt={`Before: ${before.alt}`}
        fill
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="pointer-events-none object-cover"
        style={{
          objectPosition: before.position,
          filter: samePhoto ? "grayscale(1) brightness(0.55) contrast(1.15)" : undefined,
        }}
      />
      {/* After */}
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Image
          src={after.src}
          alt={`After: ${after.alt}`}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover"
          style={{ objectPosition: after.position }}
        />
      </div>

      {/* Labels */}
      <span className="eyebrow absolute top-5 left-5 bg-ink/70 px-2.5 py-1.5 text-bone backdrop-blur-sm">Before</span>
      <span className="eyebrow absolute top-5 right-5 bg-lime px-2.5 py-1.5 text-brand-ink">After</span>
      <PlaceholderTag
        show={!transformation.verified}
        label="Placeholder imagery"
        className="absolute bottom-5 left-5"
      />

      {/* Handle */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <span className="absolute inset-y-0 -left-px w-[2px] bg-bone" />
        <span
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% before`}
          onKeyDown={(e) => {
            const steps: Record<string, number> = { ArrowLeft: -5, ArrowRight: 5, ArrowDown: -5, ArrowUp: 5 };
            if (e.key in steps) {
              e.preventDefault();
              setPos((p) => clamp(p + steps[e.key]));
            } else if (e.key === "Home") {
              e.preventDefault();
              setPos(0);
            } else if (e.key === "End") {
              e.preventDefault();
              setPos(100);
            }
          }}
          className="pointer-events-auto absolute top-1/2 left-0 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bone text-ink shadow-[0_10px_40px_rgb(0_0_0/0.45)] transition-transform duration-300 hover:scale-110 focus-visible:scale-110"
        >
          <ChevronsLeftRight className="size-5" aria-hidden />
        </span>
      </div>
    </div>
  );
}

export function Transformation({ index = 7 }: { index?: number }) {
  return (
    <section aria-label={transformation.eyebrow} className="relative overflow-hidden bg-ink pb-28 sm:pb-36 lg:pb-44">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-7">
          <BeforeAfterSlider />
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <SectionHeading index={index} eyebrow={transformation.eyebrow} title={transformation.headline} />

          <Reveal className="mt-10 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3 border-b border-line pb-5">
              <span className="font-display text-lg font-semibold tracking-[-0.02em] uppercase">
                {transformation.clientName}
              </span>
              <PlaceholderTag show={!transformation.verified} />
            </div>
            <p className="type-lead text-bone/80">{transformation.story}</p>
            <p className="text-sm leading-relaxed text-mute">{transformation.description}</p>
            {!transformation.verified && (
              <p className="border border-dashed border-lime/50 p-4 text-xs leading-relaxed text-lime/90">
                {transformation.placeholderNotice}
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
