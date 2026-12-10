"use client";

import { ArrowUpRight } from "lucide-react";
import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/animations";
import { bookingCta } from "@/lib/content";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { useMagnetic } from "@/components/animations/useMagnetic";
import { useBooking } from "@/components/booking/BookingProvider";
import { TransitionLink } from "@/components/layout/PageTransition";

function CircleCta({ label, onClick }: { label: string; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  useMagnetic(ref, { strength: 0.35, inner });

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      data-cta-circle
      className="group relative isolate grid size-44 shrink-0 place-items-center overflow-hidden rounded-full bg-lime text-brand-ink sm:size-52 lg:size-56"
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 scale-0 rounded-full bg-bone transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-100 group-focus-visible:scale-100"
      />
      <span ref={inner} className="flex flex-col items-center gap-3">
        <ArrowUpRight
          aria-hidden
          className="size-7 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:rotate-45"
          strokeWidth={1.75}
        />
        <span className="max-w-[9ch] text-center font-display text-sm leading-tight font-semibold tracking-[0.14em] uppercase">
          {label}
        </span>
      </span>
    </button>
  );
}

export function BookingCTA() {
  const root = useRef<HTMLElement>(null);
  // Unique per instance: hidden routes stay in the DOM (Activity), so fixed IDs could collide.
  const titleId = useId();
  const { openBooking } = useBooking();
  const [l1, l2, l3] = bookingCta.headline;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: "[data-cta-headline]", start: "top 80%", once: true },
          defaults: { ease: EASE.out },
        });
        tl.from("[data-cta-line]", { yPercent: 110, duration: 1.4, stagger: 0.1 })
          .from("[data-cta-fade]", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.5)
          .from("[data-cta-circle]", { scale: 0, rotate: -90, duration: 1.4 }, 0.4);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const line = "block overflow-hidden";

  return (
    <section ref={root} aria-labelledby={titleId} className="relative isolate overflow-hidden border-t border-line bg-ink">
      <ImageReveal
        image="bookingBackdrop"
        className="!absolute inset-0 -z-10 opacity-35"
        parallax={10}
        sizes="100vw"
        filter="grayscale(1)"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/60 to-ink" />

      <div className="shell grid gap-14 py-32 sm:py-40 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-52">
        <div className="lg:col-span-9">
          <h2 id={titleId} data-cta-headline className="type-display text-[clamp(3.25rem,10.5vw,12rem)]">
            <span className={line}>
              <span data-cta-line className="block">
                {l1}
              </span>
            </span>
            <span className={line}>
              <span data-cta-line className="text-outline-bone block">
                {l2}
              </span>
            </span>
            <span className={line}>
              <span data-cta-line className="block">
                {l3.replace(/\?$/, "")}
                <span className="text-lime">?</span>
              </span>
            </span>
          </h2>
          <p data-cta-fade className="type-lead mt-10 max-w-md text-bone/80">
            {bookingCta.body}
          </p>
          <p data-cta-fade className="mt-6">
            <TransitionLink
              href={bookingCta.secondary.href}
              className="group relative inline-flex text-sm text-mute transition-colors hover:text-bone"
            >
              {bookingCta.secondary.label}
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-px w-full origin-left bg-line-strong transition-colors group-hover:bg-lime"
              />
            </TransitionLink>
          </p>
        </div>

        <div className="flex lg:col-span-3 lg:justify-end">
          <CircleCta label={bookingCta.cta} onClick={() => openBooking()} />
        </div>
      </div>
    </section>
  );
}
