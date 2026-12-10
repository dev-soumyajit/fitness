"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import type { Program } from "@/lib/content";
import { images } from "@/lib/images";
import { cn, pad } from "@/lib/utils";
import { TransitionLink } from "@/components/layout/PageTransition";
import { PlaceholderTag } from "./Placeholder";

type ProgramCardProps = {
  program: Program;
  index: number;
  className?: string;
  sizes: string;
};

/**
 * Image-led program card: oversized number, zooming photograph, cursor-follow
 * spotlight and a hover-revealed summary (always visible on touch devices).
 */
export function ProgramCard({ program, index, className, sizes }: ProgramCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const image = images[program.image];

  const onPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <TransitionLink
      ref={ref}
      href={program.page ?? `/training#${program.slug}`}
      onPointerMove={onPointerMove}
      data-program-card
      data-cursor="View"
      className={cn(
        "group relative isolate block overflow-hidden bg-charcoal outline-offset-4 pointer-fine:motion-safe:cursor-none",
        className,
      )}
    >
      <div data-card-media className="absolute inset-0 -z-10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className="object-cover contrast-105 saturate-[0.45] transition-[transform,filter] duration-[1400ms] ease-[var(--ease-expo)] group-hover:scale-[1.07] group-hover:saturate-100 group-focus-visible:saturate-100"
          style={{ objectPosition: image.position }}
        />
      </div>

      {/* Tonal overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/30 to-ink/20" />
      <div className="absolute inset-0 -z-10 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/25" />
      {/* Cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(198 255 0 / 0.14), transparent 60%)",
        }}
      />

      <div className="flex h-full flex-col justify-between p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden
            className="text-outline-bone font-display text-[clamp(4.5rem,8vw,8rem)] leading-[0.8] font-bold tracking-[-0.06em] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          >
            {pad(index + 1)}
          </span>
          {program.status === "proposed" ? (
            <PlaceholderTag label="Proposed" />
          ) : (
            <span className="eyebrow rounded-full border border-bone/30 px-3 py-1.5 text-bone/85 backdrop-blur-sm">
              {program.format}
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="max-w-sm">
            <h3 className="type-h3 text-balance">{program.title}</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-bone/75 transition-[opacity,transform] duration-700 ease-[var(--ease-expo)] pointer-fine:translate-y-3 pointer-fine:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              {program.summary}
            </p>
            <span className="eyebrow mt-5 inline-flex items-center gap-2 text-bone">
              Learn more
              <span
                aria-hidden
                className="h-px w-6 origin-left bg-lime transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-[2.2]"
              />
            </span>
          </div>

          <span
            aria-hidden
            className="grid size-12 shrink-0 place-items-center rounded-full border border-bone/30 text-bone backdrop-blur-sm transition-[background-color,border-color,color] duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-brand-ink sm:size-14"
          >
            <ArrowUpRight className="size-5 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:rotate-45" />
          </span>
        </div>
      </div>
    </TransitionLink>
  );
}
