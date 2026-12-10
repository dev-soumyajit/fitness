"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/animations";
import { programs, programsIntro } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* Asymmetric editorial grid for three programs: card 2 rises beside the
   heading, card 3 runs full width as a cinematic panel. Extra programs fall
   back to a three-up row. */
const layout = [
  { card: "md:col-span-2 lg:col-span-7 lg:row-start-2 aspect-[4/5] sm:aspect-[16/11]", sizes: "(min-width: 1024px) 56vw, 100vw" },
  { card: "lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-end aspect-[4/5]", sizes: "(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw" },
  { card: "lg:col-span-12 aspect-[4/5] md:aspect-auto md:min-h-[26rem] lg:min-h-0 lg:aspect-[21/8]", sizes: "(min-width: 768px) 92vw, 100vw" },
  { card: "lg:col-span-4 aspect-[4/5] lg:aspect-[3/4]", sizes: "(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw" },
];
const layoutFor = (i: number) => layout[Math.min(i, layout.length - 1)];

export function TrainingPrograms({ index = 4 }: { index?: number }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-program-card]");
        gsap.set(cards, { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(cards.map((c) => c.querySelector("[data-card-media]")), { scale: 1.25 });

        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.4,
              ease: EASE.inOut,
              stagger: 0.12,
              // Remove the clip afterwards so keyboard focus rings aren't clipped.
              clearProps: "clipPath",
            });
            gsap.to(
              batch.map((c) => c.querySelector("[data-card-media]")),
              { scale: 1, duration: 2, ease: EASE.out, stagger: 0.12 },
            );
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={programsIntro.eyebrow} className="relative bg-ink py-28 sm:py-36 lg:py-44">
      <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
        <div className="flex flex-col gap-8 pb-8 md:col-span-2 lg:col-span-7 lg:row-start-1 lg:pb-4">
          <SectionHeading
            index={index}
            eyebrow={programsIntro.eyebrow}
            title={programsIntro.headline}
            titleClassName="lg:text-[clamp(3rem,7vw,7.5rem)]"
          />
          <div className="flex max-w-lg flex-col items-start gap-4">
            <p className="type-lead text-bone/75">{programsIntro.body}</p>
            {programsIntro.disclaimer && programs.some((p) => p.status === "proposed") && (
              <p className="flex flex-wrap items-center gap-3 text-xs leading-relaxed text-mute">
                <PlaceholderTag label="Proposed" />
                {programsIntro.disclaimer}
              </p>
            )}
          </div>
        </div>

        {programs.map((program, i) => (
          <ProgramCard
            key={program.slug}
            program={program}
            index={i}
            sizes={layoutFor(i).sizes}
            className={cn(layoutFor(i).card)}
          />
        ))}
      </div>
    </section>
  );
}
