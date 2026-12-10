"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ } from "@/lib/animations";
import { images, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
  image: ImageKey;
  className?: string;
  imgClassName?: string;
  sizes: string;
  /** Vertical parallax travel as a % of the image height (desktop only). */
  parallax?: number;
  /** Direction the clip-path reveal travels from. */
  from?: "bottom" | "top" | "left" | "right";
  preload?: boolean;
  /** Optional CSS filter treatment, e.g. "grayscale(1)". */
  filter?: string;
  children?: React.ReactNode;
};

const clipFrom = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
} as const;

/**
 * Image that reveals with a clip-path wipe + scale-down when scrolled into
 * view, with optional scroll-linked parallax on the inner image.
 */
export function ImageReveal({
  image,
  className,
  imgClassName,
  sizes,
  parallax = 0,
  from = "bottom",
  preload = false,
  filter,
  children,
}: ImageRevealProps) {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const data = images[image];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
          })
          .fromTo(
            root.current,
            { clipPath: clipFrom[from] },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: EASE.inOut },
          )
          .from(inner.current, { scale: 1.3, duration: 1.8, ease: EASE.out }, 0);
      });

      if (parallax) {
        mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
          gsap.fromTo(
            inner.current,
            { yPercent: -parallax },
            {
              yPercent: parallax,
              ease: EASE.linear,
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      }

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={cn("relative overflow-hidden bg-charcoal", className)}>
      <div
        ref={inner}
        className="absolute inset-0 will-change-transform"
        style={parallax ? { top: `-${parallax}%`, bottom: `-${parallax}%` } : undefined}
      >
        <Image
          src={data.src}
          alt={data.alt}
          fill
          sizes={sizes}
          preload={preload}
          className={cn("object-cover", imgClassName)}
          style={{ objectPosition: data.position, filter }}
        />
      </div>
      {children}
    </div>
  );
}
