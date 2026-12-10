"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/animations";
import { why } from "@/lib/content";
import { cn, pad } from "@/lib/utils";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* Graphic: a field of identical dots with a single highlighted one: "built for one". */
function DotField() {
  const cols = 10;
  const rows = 6;
  const highlight = 2 * cols + 6;
  return (
    <div aria-hidden className="grid w-full max-w-[19rem] grid-cols-10 gap-3">
      {Array.from({ length: cols * rows }, (_, i) => (
        <span key={i} data-dot className="relative block aspect-square">
          <span
            className={cn(
              "absolute inset-[30%] rounded-full",
              i === highlight ? "animate-pulse-dot bg-lime" : "bg-bone/20",
            )}
          />
        </span>
      ))}
    </div>
  );
}

/* Graphic: steadily rising bars: compounding progress (decorative, not data). */
function ProgressBars() {
  const bars = 16;
  return (
    <div aria-hidden className="flex h-40 w-full items-end gap-[3%] sm:h-48">
      {Array.from({ length: bars }, (_, i) => {
        const h = 14 + Math.round(Math.pow(i / (bars - 1), 1.6) * 86);
        return (
          <span
            key={i}
            data-bar
            className={cn("block flex-1 origin-bottom", i === bars - 1 ? "bg-lime" : "bg-bone/15")}
            style={{ height: `${h}%` }}
          />
        );
      })}
    </div>
  );
}

function PillarText({ i, className }: { i: number; className?: string }) {
  const pillar = why.pillars[i];
  return (
    <div className={cn("relative flex flex-col gap-4", className)}>
      <span className="eyebrow text-lime tabular-nums">{pad(i + 1)}</span>
      <h3 className="type-h3 max-w-[14ch] text-balance">{pillar.title}</h3>
      <p className="max-w-sm text-[0.9375rem] leading-relaxed text-bone/70">{pillar.body}</p>
    </div>
  );
}

function Block({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <article
      data-block
      className={cn("relative flex min-h-[26rem] flex-col overflow-hidden lg:min-h-[32rem]", className)}
    >
      {children}
    </article>
  );
}

export function WhyTuskedFit({ index = 5 }: { index?: number }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-block]", {
          y: 60,
          autoAlpha: 0,
          duration: 1.2,
          ease: EASE.out,
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-blocks]", start: "top 80%", once: true },
        });
        gsap.from("[data-bar]", {
          scaleY: 0,
          duration: 1.2,
          ease: EASE.out,
          stagger: 0.045,
          scrollTrigger: { trigger: "[data-bars]", start: "top 85%", once: true },
        });
        gsap.from("[data-dot]", {
          autoAlpha: 0,
          scale: 0,
          duration: 0.8,
          ease: EASE.soft,
          stagger: { each: 0.012, from: "random" },
          scrollTrigger: { trigger: "[data-dots]", start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const outline = "text-outline-bone pointer-events-none absolute font-display font-bold leading-none tracking-[-0.06em] opacity-[0.07]";

  return (
    <section ref={root} aria-label={why.eyebrow} className="relative bg-charcoal py-28 sm:py-36 lg:py-44">
      <div className="shell">
        <SectionHeading
          index={index}
          eyebrow={why.eyebrow}
          title={why.headline}
          className="max-w-5xl"
        />

        <div data-blocks className="mt-16 grid gap-4 sm:mt-20 lg:grid-cols-12">
          {/* 01: typographic + graphic */}
          <Block className="justify-between border border-line bg-ink p-7 sm:p-10 lg:col-span-5">
            <span aria-hidden className={cn(outline, "-right-4 -bottom-10 text-[14rem]")}>01</span>
            <div data-dots>
              <DotField />
            </div>
            <PillarText i={0} className="mt-16" />
          </Block>

          {/* 02: photography */}
          <Block className="justify-end lg:col-span-7">
            <ImageReveal
              image="whyGuidance"
              className="!absolute inset-0"
              parallax={6}
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <PillarText i={1} className="p-7 sm:p-10" />
          </Block>

          {/* 03: graphic */}
          <Block className="justify-between gap-12 border border-line bg-ink p-7 sm:p-10 lg:col-span-7">
            <span aria-hidden className={cn(outline, "-top-8 -right-4 text-[14rem]")}>03</span>
            <PillarText i={2} />
            <div data-bars>
              <ProgressBars />
              <div className="eyebrow mt-4 flex justify-between text-mute">
                <span>Week 01</span>
                <span className="text-bone">Consistency compounds</span>
              </div>
            </div>
          </Block>

          {/* 04: photography */}
          <Block className="justify-end lg:col-span-5">
            <ImageReveal
              image="whyMovement"
              className="!absolute inset-0"
              parallax={6}
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
            <PillarText i={3} className="p-7 sm:p-10" />
          </Block>
        </div>
      </div>
    </section>
  );
}
