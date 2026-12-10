"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ, whenPageRevealed } from "@/lib/animations";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Selector for the items to stagger. Defaults to direct children. */
  selector?: string;
  y?: number;
  stagger?: number;
  delay?: number;
  duration?: number;
  start?: string;
  trigger?: "scroll" | "load";
};

/**
 * Fade-and-rise reveal for groups of elements (paragraphs, buttons, list
 * items). Use TextReveal for headings.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  selector = ":scope > *",
  y = 32,
  stagger = 0.08,
  delay = 0,
  duration = 1,
  start = "top 88%",
  trigger = "scroll",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const items = el.querySelectorAll(selector);
      if (!items.length) return;

      const mm = gsap.matchMedia();
      mm.add(MQ.reduce, () => {
        gsap.set(el, { autoAlpha: 1 });
      });

      mm.add(MQ.motion, () => {
        gsap.set(el, { autoAlpha: 1 });
        const tween = gsap.from(items, {
          y,
          autoAlpha: 0,
          duration,
          delay,
          stagger,
          ease: EASE.out,
          paused: trigger === "load",
          scrollTrigger: trigger === "scroll" ? { trigger: el, start, once: true } : undefined,
        });
        if (trigger === "load") return whenPageRevealed(() => tween.play());
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag
      ref={ref}
      className={cn(className)}
      {...(trigger === "load" ? { "data-reveal-hidden": "" } : {})}
    >
      {children}
    </Tag>
  );
}
