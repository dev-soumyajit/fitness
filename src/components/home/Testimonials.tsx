"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/animations";
import { testimonials, testimonialsIntro } from "@/lib/content";
import { cn, pad } from "@/lib/utils";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";

function NavButton({
  dir,
  onClick,
}: {
  dir: -1 | 1;
  onClick: () => void;
}) {
  const Icon = dir === -1 ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === -1 ? "Previous testimonial" : "Next testimonial"}
      className="group grid size-14 place-items-center overflow-hidden rounded-full border border-line-strong text-bone transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-brand-ink"
    >
      <Icon
        aria-hidden
        className={cn(
          "size-5 transition-transform duration-500 ease-[var(--ease-expo)]",
          dir === -1 ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5",
        )}
      />
    </button>
  );
}

export function Testimonials({ index = 6 }: { index?: number }) {
  const root = useRef<HTMLElement>(null);
  const quote = useRef<HTMLQuoteElement>(null);
  const meta = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const animating = useRef(false);
  const direction = useRef<1 | -1>(1);
  const firstRun = useRef(true);
  const pointerStart = useRef<number | null>(null);

  const count = testimonials.length;

  // Animate the incoming testimonial after React has rendered it.
  const { contextSafe } = useGSAP(
    () => {
      if (firstRun.current) {
        firstRun.current = false;
        return;
      }
      if (prefersReducedMotion() || !quote.current) {
        animating.current = false;
        return;
      }
      const split = SplitText.create(quote.current, { type: "lines", mask: "lines", linesClass: "split-line" });
      gsap
        .timeline({
          onComplete: () => {
            split.revert();
            animating.current = false;
          },
        })
        .set(quote.current, { autoAlpha: 1 })
        .from(split.lines, {
          yPercent: 110 * direction.current,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.06,
        })
        .fromTo(meta.current, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.15);
    },
    { scope: root, dependencies: [active] },
  );

  // Event handler: animates the outgoing quote, then swaps state.
  function goTo(next: number, dir: 1 | -1) {
    if (animating.current || next === active || count < 2) return;
    direction.current = dir;

    const el = quote.current;
    if (prefersReducedMotion() || !el) {
      setActive(next);
      return;
    }

    animating.current = true;
    contextSafe(() => {
      const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
      gsap
        .timeline({
          onComplete: () => {
            // Hide before reverting so the old text never flashes back.
            gsap.set(el, { autoAlpha: 0 });
            split.revert();
            setActive(next);
          },
        })
        .to(split.lines, { yPercent: -110 * dir, duration: 0.5, ease: "power3.in", stagger: 0.035 })
        .to(meta.current, { autoAlpha: 0, y: -8, duration: 0.35, ease: "power2.in" }, 0);
    })();
  }

  const step = (dir: 1 | -1) => goTo((active + dir + count) % count, dir);

  if (!count) return null;
  const t = testimonials[active];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="relative bg-ink py-28 sm:py-36 lg:py-44"
    >
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading index={index} eyebrow={testimonialsIntro.eyebrow} title={testimonialsIntro.headline} />
          {count > 1 && (
            <div className="hidden gap-3 lg:flex">
              <NavButton dir={-1} onClick={() => step(-1)} />
              <NavButton dir={1} onClick={() => step(1)} />
            </div>
          )}
        </div>

        <div
          data-cursor={count > 1 ? "Drag" : undefined}
          className="relative mt-14 grid touch-pan-y overflow-hidden border border-line bg-charcoal select-none pointer-fine:motion-safe:cursor-none sm:mt-20 lg:grid-cols-12"
          onPointerDown={(e) => (pointerStart.current = e.clientX)}
          onPointerUp={(e) => {
            if (pointerStart.current === null) return;
            const dx = e.clientX - pointerStart.current;
            pointerStart.current = null;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          {/* Quote mark */}
          <div aria-hidden className="relative p-7 pb-0 sm:p-10 sm:pb-0 lg:col-span-3 lg:border-r lg:border-line lg:p-14">
            <span className="block font-display text-[8rem] leading-[0.7] font-bold text-lime sm:text-[11rem] lg:text-[14rem]">
              &ldquo;
            </span>
            <span className="eyebrow absolute bottom-14 left-14 hidden text-mute tabular-nums lg:block">
              {pad(active + 1)} / {pad(count)}
            </span>
          </div>

          <figure className="flex min-h-[22rem] flex-col justify-between gap-12 p-7 sm:p-10 lg:col-span-9 lg:min-h-[30rem] lg:p-14">
            <div aria-live="polite" aria-atomic="true">
              {!t.verified && <PlaceholderTag label="Placeholder testimonial" className="mb-6" />}
              <blockquote
                ref={quote}
                className={cn(
                  "font-display font-medium tracking-[-0.03em] text-pretty",
                  t.quote.length > 420
                    ? "text-[clamp(1.125rem,1.75vw,1.75rem)] leading-[1.3] tracking-[-0.02em]"
                    : "text-[clamp(1.6rem,3.1vw,3.25rem)] leading-[1.08] text-balance",
                )}
              >
                {t.quote}
              </blockquote>
            </div>

            <div ref={meta} className="flex flex-wrap items-end justify-between gap-6">
              <figcaption className="flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-lime" />
                <span>
                  <span className="block font-display text-base font-semibold tracking-[0.02em] uppercase">
                    {t.name}
                  </span>
                  {t.detail && <span className="mt-1 block text-sm text-mute">{t.detail}</span>}
                </span>
              </figcaption>
              {count > 1 && (
                <div className="flex gap-3 lg:hidden">
                  <NavButton dir={-1} onClick={() => step(-1)} />
                  <NavButton dir={1} onClick={() => step(1)} />
                </div>
              )}
            </div>
          </figure>
        </div>

        {/* Pagination cards */}
        {count > 1 && (
          <div className="mt-4 grid gap-4 sm:grid-cols-3" role="group" aria-label="Choose a testimonial">
            {testimonials.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show testimonial ${i + 1} of ${count}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => goTo(i, i > active ? 1 : -1)}
                className={cn(
                  "group flex items-center gap-4 border border-line px-5 py-4 text-left transition-colors duration-500",
                  i === active ? "bg-charcoal" : "hover:bg-charcoal/60",
                )}
              >
                <span className={cn("eyebrow tabular-nums", i === active ? "text-lime" : "text-mute")}>
                  {pad(i + 1)}
                </span>
                <span className="flex-1 truncate text-sm text-bone/80">{item.name}</span>
                <span aria-hidden className="relative h-px w-12 overflow-hidden bg-line-strong">
                  <span
                    className={cn(
                      "absolute inset-0 origin-left bg-lime transition-transform duration-700 ease-[var(--ease-expo)]",
                      i === active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
