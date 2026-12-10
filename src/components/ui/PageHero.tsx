"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ, whenPageRevealed } from "@/lib/animations";
import { images, type ImageKey } from "@/lib/images";
import { Eyebrow } from "./SectionHeading";

type PageHeroProps = {
  eyebrow: string;
  title: string[];
  intro?: string;
  image?: ImageKey;
};

/** Hero for secondary pages: masked title reveal + clip-revealed image. */
export function PageHero({ eyebrow, title, intro, image }: PageHeroProps) {
  const root = useRef<HTMLElement>(null);
  const titleId = useId();
  const img = image ? images[image] : null;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.reduce, () => gsap.set("[data-reveal-hidden]", { autoAlpha: 1 }));
      mm.add(MQ.motion, () => {
        gsap.set("[data-reveal-hidden]", { autoAlpha: 1 });
        const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } });
        tl.from("[data-ph-line]", { yPercent: 112, duration: 1.3, stagger: 0.1 }, 0.1)
          .from("[data-ph-fade]", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.5);
        if (img) {
          tl.fromTo(
            "[data-ph-image]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: EASE.inOut },
            0,
          ).from("[data-ph-image-inner]", { scale: 1.35, duration: 2 }, 0);
        }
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
      className="relative isolate overflow-hidden border-b border-line bg-ink pt-36 pb-16 sm:pt-44 lg:pb-24"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div data-reveal-hidden className="lg:col-span-7">
          <div data-ph-fade>
            <Eyebrow accent>{eyebrow}</Eyebrow>
          </div>
          <h1 id={titleId} className="type-display mt-8 text-[clamp(3.25rem,10vw,10.5rem)]">
            {title.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span data-ph-line className={i % 2 ? "text-outline-bone block" : "block"}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          {intro && (
            <p data-ph-fade className="type-lead mt-10 max-w-lg text-bone/75">
              {intro}
            </p>
          )}
        </div>

        {img && (
          <div
            data-ph-image
            data-reveal-hidden
            className="relative aspect-[4/3] overflow-hidden bg-charcoal lg:col-span-4 lg:col-start-9 lg:aspect-[4/5]"
          >
            <div data-ph-image-inner className="absolute inset-0">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                preload
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover saturate-[0.5] contrast-105"
                style={{ objectPosition: img.position }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
