"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ, whenPageRevealed } from "@/lib/animations";
import { bootcamp, pages } from "@/lib/content";
import { images } from "@/lib/images";
import { BookingButton } from "@/components/booking/BookingButton";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { BootcampTicket } from "./BootcampTicket";

/** Poster-style hero: full-width title, with the ticket overlapping it. */
export function BootcampHero() {
  const root = useRef<HTMLElement>(null);
  const titleId = useId();
  const page = pages.bootcamp;
  const img = images[page.image];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.reduce, () => gsap.set("[data-reveal-hidden]", { autoAlpha: 1 }));
      mm.add(MQ.motion, () => {
        gsap.set("[data-reveal-hidden]", { autoAlpha: 1 });
        const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } });
        tl.from("[data-bh-image]", { autoAlpha: 0, scale: 1.15, duration: 2 }, 0)
          .from("[data-bh-line]", { yPercent: 112, duration: 1.3, stagger: 0.1 }, 0.1)
          .from("[data-bh-fade]", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.5)
          .from(
            "[data-bh-ticket]",
            { yPercent: 35, rotate: -8, autoAlpha: 0, duration: 1.5, ease: EASE.inOut },
            0.45,
          );
        return whenPageRevealed(() => tl.play());
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby={titleId}
      className="relative isolate overflow-hidden border-b border-line bg-ink pt-32 pb-20 sm:pt-40 lg:pb-28"
    >
      {/* Backdrop */}
      <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[62%]">
        <div data-bh-image className="absolute inset-0">
          <Image
            src={img.src}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover opacity-45 saturate-[0.4] contrast-110"
            style={{ objectPosition: img.position }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30 lg:bg-gradient-to-r lg:from-ink lg:via-ink/60 lg:to-ink/10" />
      </div>

      <div className="shell">
        <div data-reveal-hidden>
          <div data-bh-fade>
            <Eyebrow accent>{page.eyebrow}</Eyebrow>
          </div>
          <h1 id={titleId} className="type-display mt-8 text-[clamp(3rem,12.4vw,13rem)]">
            <span className="block overflow-hidden">
              <span data-bh-line className="block">
                {page.title[0]}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-bh-line className="block">
                <span className="text-outline-bone">{page.title[1]}</span>
                <span className="text-lime">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div data-reveal-hidden className="lg:col-span-6">
            <p data-bh-fade className="type-lead max-w-lg text-bone/80">
              {page.intro}
            </p>
            <div data-bh-fade className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg" href={bootcamp.registerUrl}>
                Reserve your spot
              </Button>
              <BookingButton size="lg" variant="outline" goal={bootcamp.title}>
                Ask a question
              </BookingButton>
            </div>
          </div>

          <div
            data-reveal-hidden
            className="relative z-10 mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8 lg:-mt-48 lg:max-w-none xl:col-span-4 xl:col-start-9"
          >
            <div data-bh-ticket className="lg:rotate-[3deg]">
              <BootcampTicket />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
