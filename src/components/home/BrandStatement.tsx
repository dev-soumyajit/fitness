"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/animations";
import { brandStatement } from "@/lib/content";
import { images, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/SectionHeading";

function Pill({ image, className }: { image: ImageKey; className?: string }) {
  const data = images[image];
  return (
    <span
      data-pill
      className={cn(
        "relative block shrink-0 overflow-hidden rounded-full bg-charcoal",
        "h-[22vw] w-[40vw] lg:h-[10.5vw] lg:w-[21vw]",
        className,
      )}
    >
      <Image
        src={data.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 21vw, 40vw"
        className="object-cover grayscale"
        style={{ objectPosition: data.position }}
      />
    </span>
  );
}

export function BrandStatement() {
  const root = useRef<HTMLDivElement>(null);
  const words = brandStatement.statement.split(" ");
  const [m1, m2, m3] = brandStatement.marquee;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Progressive word-by-word reveal, tied to scroll position.
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.15,
            scrollTrigger: {
              trigger: "[data-statement]",
              start: "top 78%",
              end: "bottom 52%",
              scrub: true,
            },
          },
        );
      });

      // Desktop: pinned horizontal statement. Pin length equals track overflow,
      // so scroll speed stays natural (no hijacking).
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-hscroll]",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none" }, 0)
          .fromTo(
            "[data-pill]",
            { rotate: -6, scale: 0.9 },
            { rotate: 4, scale: 1, ease: "none", stagger: 0.1 },
            0,
          )
          .fromTo("[data-hprogress]", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      });

      // Mobile: phrases glide in from alternating sides (no pinning).
      mm.add(`${MQ.motion} and ${MQ.mobile}`, () => {
        gsap.utils.toArray<HTMLElement>("[data-phrase]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { xPercent: i % 2 ? 18 : -18 },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: true },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const phrase =
    "block shrink-0 font-display text-[16.5vw] leading-[0.85] font-bold tracking-[-0.06em] uppercase lg:text-[11vw] lg:motion-safe:text-[12.5vw] lg:motion-safe:whitespace-nowrap";

  return (
    <div ref={root} className="relative bg-ink">
      {/* Statement */}
      <section aria-labelledby="statement-title" className="shell py-28 sm:py-36 lg:py-48">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3 lg:pt-4">
            <Eyebrow index={2} accent>
              {brandStatement.eyebrow}
            </Eyebrow>
          </div>
          <h2
            id="statement-title"
            data-statement
            className="type-display text-[clamp(2.75rem,7.4vw,8.75rem)] lg:col-span-9"
          >
            {words.map((word, i) => (
              <span key={i}>
                <span
                  data-word
                  className={cn(
                    "inline-block",
                    brandStatement.outlineWords.includes(word) && "text-outline-bone",
                    brandStatement.accentWords.includes(word) && "text-lime",
                  )}
                >
                  {word}
                </span>
                {i < words.length - 1 && " "}
              </span>
            ))}
          </h2>
        </div>
      </section>

      {/* Horizontal statement */}
      <section aria-label={brandStatement.marquee.join(" ")} className="relative overflow-hidden">
        <div data-hscroll className="relative flex items-center border-y border-line lg:motion-safe:h-[100svh]">
          {/* Pinned-state frame details (desktop) */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:motion-safe:block">
            <div className="shell flex justify-between pt-28">
              <span className="eyebrow text-mute">Manifesto</span>
              <span className="eyebrow text-mute">Keep scrolling</span>
            </div>
            <div className="shell absolute inset-x-0 bottom-10 flex items-center gap-6">
              <span className="eyebrow text-bone tabular-nums">01</span>
              <span className="relative h-px flex-1 bg-line">
                <span data-hprogress className="absolute inset-0 origin-left scale-x-0 bg-lime" />
              </span>
              <span className="eyebrow text-mute tabular-nums">03</span>
            </div>
          </div>
          <div
            data-track
            aria-hidden
            className={cn(
              "shell flex flex-col items-start gap-5 py-20",
              "lg:motion-safe:w-max lg:motion-safe:max-w-none lg:motion-safe:flex-row lg:motion-safe:items-center lg:motion-safe:gap-[3.5vw] lg:motion-safe:py-0 lg:motion-safe:pr-[6vw]",
            )}
          >
            <span data-phrase className={phrase}>
              {m1}
            </span>
            <Pill image="statementPullUp" className="self-end lg:self-auto" />
            <span data-phrase className={cn(phrase, "text-outline-bone")}>
              {m2}
            </span>
            <Pill image="statementRun" />
            <span data-phrase className={phrase}>
              {m3.replace(/\.$/, "")}
              <span className="text-lime">.</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
