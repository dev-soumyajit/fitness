"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { EASE, MQ, whenPageRevealed } from "@/lib/animations";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Split granularity. Lines read best for headings, words for statements. */
  type?: "lines" | "words" | "chars";
  /** "scroll" reveals when entering the viewport; "load" plays on page reveal. */
  trigger?: "scroll" | "load";
  delay?: number;
  stagger?: number;
  duration?: number;
  /** ScrollTrigger start position. */
  start?: string;
  id?: string;
};

/**
 * Masked split-text heading reveal (GSAP SplitText).
 *
 * Text is server-rendered intact (good for SEO and no-JS); splitting happens
 * on the client. `autoSplit` re-splits on font load / resize, and the
 * animation is rebuilt inside onSplit so it always matches the new lines.
 */
export function TextReveal({
  children,
  as: Tag = "div",
  className,
  type = "lines",
  trigger = "scroll",
  delay = 0,
  stagger,
  duration = 1.1,
  start = "top 85%",
  id,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.reduce, () => {
        gsap.set(el, { autoAlpha: 1 });
      });

      mm.add(MQ.motion, () => {
        let cancelReveal = () => {};
        // Re-splits (font load, resize) must not replay a finished entrance.
        let hasPlayed = false;

        const split = SplitText.create(el, {
          type: type === "chars" ? "lines,words,chars" : type === "words" ? "lines,words" : "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            const targets =
              type === "chars" ? self.chars : type === "words" ? self.words : self.lines;

            gsap.set(el, { autoAlpha: 1 });
            if (hasPlayed) return;

            const tween = gsap.from(targets, {
              onStart: () => {
                hasPlayed = true;
              },
              yPercent: 115,
              rotate: type === "lines" ? 2 : 0,
              duration,
              delay,
              ease: EASE.out,
              stagger: stagger ?? (type === "chars" ? 0.02 : type === "words" ? 0.04 : 0.09),
              paused: trigger === "load",
              scrollTrigger:
                trigger === "scroll"
                  ? { trigger: el, start, once: true }
                  : undefined,
            });

            if (trigger === "load") {
              cancelReveal();
              cancelReveal = whenPageRevealed(() => tween.play());
            }
            return tween;
          },
        });

        return () => {
          cancelReveal();
          split.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [] },
  );

  return (
    <Tag
      ref={ref}
      id={id}
      className={cn(className)}
      {...(trigger === "load" ? { "data-reveal-hidden": "" } : {})}
    >
      {children}
    </Tag>
  );
}
