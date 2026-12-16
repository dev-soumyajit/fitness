"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ, whenPageRevealed } from "@/lib/animations";
import { brand, hero } from "@/lib/content";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";
import { useBooking } from "@/components/booking/BookingProvider";
import { NextBootcampPill } from "@/components/bootcamp/NextBootcampPill";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";

/** Circular rotating badge: the logo's taglines around the Tusked mark. */
function Badge({ text }: { text: string }) {
  return (
    <div className="relative size-36 xl:size-40">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden>
        <defs>
          <path id="hero-badge-circle" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <text className="fill-bone font-display text-[6.4px] font-medium tracking-[0.08em] uppercase">
          <textPath href="#hero-badge-circle" textLength="249" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Image
        src={brand.logo.mark}
        alt=""
        width={272}
        height={255}
        unoptimized
        loading="eager"
        className="absolute inset-0 m-auto w-[46%] drop-shadow-[0_0_18px_rgb(10_10_10/0.9)]"
      />
    </div>
  );
}

function Crosshair({ className }: { className?: string }) {
  return (
    <span aria-hidden data-hero-deco className={cn("absolute size-3", className)}>
      <span className="absolute top-1/2 left-0 h-px w-full bg-bone/60" />
      <span className="absolute top-0 left-1/2 h-full w-px bg-bone/60" />
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { openBooking } = useBooking();
  const [l1, l2, l3] = hero.headline;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.reduce, () => {
        gsap.set("[data-reveal-hidden]", { autoAlpha: 1 });
      });

      mm.add(MQ.motion, () => {
        gsap.set("[data-reveal-hidden]", { autoAlpha: 1 });

        const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } });
        // The image paints immediately (good for LCP); an ink cover panel
        // retracts to reveal it.
        tl.to("[data-hero-cover]", { scaleY: 0, duration: 1.5, ease: EASE.inOut })
          .from("[data-hero-image-inner]", { scale: 1.45, duration: 2.4 }, 0)
          .from("[data-hero-line]", { yPercent: 112, duration: 1.4, stagger: 0.11 }, 0.35)
          .from("[data-hero-fade]", { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.95)
          .from("[data-hero-badge]", { scale: 0.4, rotate: -120, autoAlpha: 0, duration: 1.6 }, 1.05)
          .from("[data-hero-deco]", { autoAlpha: 0, duration: 1.2, stagger: 0.06, ease: EASE.soft }, 1.2);

        return whenPageRevealed(() => tl.play());
      });

      // Depth parallax on desktop: image drifts down, type drifts up.
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        const scrub = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to("[data-hero-parallax]", { yPercent: 14, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-hero-headline]", { yPercent: -18, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-hero-badge-wrap]", { yPercent: -60, ease: "none", scrollTrigger: scrub });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Image */}
      <div data-hero-image className="absolute inset-0 -z-10 overflow-hidden lg:left-auto lg:w-[61%]">
        <div data-hero-parallax className="absolute -inset-y-[8%] inset-x-0 will-change-transform">
          <div data-hero-image-inner className="absolute inset-0">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 61vw, 100vw"
              className="object-cover [object-position:var(--pos)] lg:[object-position:var(--pos-lg)]"
              style={
                {
                  "--pos": images.hero.position,
                  "--pos-lg": images.hero.positionDesktop ?? images.hero.position,
                } as React.CSSProperties
              }
            />
          </div>
        </div>
        {/* Tonal overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10 lg:bg-gradient-to-r lg:from-ink lg:via-ink/25 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
        <div data-hero-cover aria-hidden className="hero-cover absolute inset-0 origin-top bg-ink" />
      </div>

      {/* Decorative frame marks (desktop) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <Crosshair className="top-28 left-[39%]" />
        <Crosshair className="right-[4%] bottom-10" />
        <span
          data-hero-deco
          className="eyebrow absolute top-1/2 right-[1.6vw] origin-center translate-x-1/2 -translate-y-1/2 rotate-90 whitespace-nowrap text-bone/50"
        >
          {hero.sideLabel}
        </span>
      </div>

      {/* Badge */}
      <div
        data-hero-badge-wrap
        aria-hidden
        className="pointer-events-none absolute top-[47%] left-[47%] z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
      >
        <div data-hero-badge>
          <Badge text={hero.badge} />
        </div>
      </div>

      {/* Content */}
      <div className="shell relative flex flex-1 flex-col pt-24 pb-7 sm:pt-28 sm:pb-9">
        <div data-reveal-hidden className="flex flex-1 flex-col">
          <div data-hero-fade className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <Eyebrow index={1} accent className="text-bone/70">
              {hero.eyebrow}
            </Eyebrow>
            <NextBootcampPill />
          </div>

          <h1
            id="hero-title"
            data-hero-headline
            className="type-hero mt-auto pt-6 text-[max(3.5rem,min(27vw,22svh,calc((100svh_-_29rem)/2.4)))] lg:mt-[clamp(0.5rem,4svh,4rem)] lg:pt-0 lg:text-[max(4.5rem,min(14.5vw,22svh,calc((100svh_-_25rem)/2.4)))]"
          >
            <span className="sr-only">
              {l1} {l2} {l3}
            </span>
            <span aria-hidden className="block overflow-hidden pt-[0.04em]">
              <span data-hero-line className="block">
                {l1}
              </span>
            </span>
            <span aria-hidden className="block overflow-hidden pl-[0.62em]">
              <span data-hero-line className="text-outline-bone block">
                {l2}
              </span>
            </span>
            <span aria-hidden className="block overflow-hidden pb-[0.04em]">
              <span data-hero-line className="block">
                {l3.replace(/\.$/, "")}
                <span className="text-lime">.</span>
              </span>
            </span>
          </h1>

          <div className="mt-7 flex flex-col gap-8 lg:mt-auto lg:flex-row lg:items-end lg:justify-between lg:pt-7">
            <div className="flex flex-col gap-7 lg:max-w-[min(34rem,38vw)]">
              <p data-hero-fade className="type-lead max-w-[24rem] text-bone/80">
                {hero.body}
              </p>
              <div data-hero-fade className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" onClick={() => openBooking()}>
                  {hero.primaryCta}
                </Button>
                <Button size="lg" variant="outline" href={hero.secondaryCta.href}>
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </div>

            {/* Scroll indicator */}
            <div data-hero-fade aria-hidden className="hidden flex-col items-center gap-4 lg:flex">
              <span className="eyebrow text-bone/60 [writing-mode:vertical-rl]">Scroll</span>
              <span className="relative block h-16 w-px overflow-hidden bg-line-strong">
                <span className="animate-scroll-line absolute inset-0 bg-lime" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
