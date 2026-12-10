"use client";

import { ArrowUpRight } from "lucide-react";
import { bootcamp } from "@/lib/content";
import { useUpcomingSessions } from "@/lib/schedule";
import { cn } from "@/lib/utils";
import { TransitionLink } from "@/components/layout/PageTransition";

/** "Next bootcamp" chip for the home hero, linking to /bootcamp. */
export function NextBootcampPill({ className }: { className?: string }) {
  const next = useUpcomingSessions(1)?.[0];
  const when = !next
    ? `${bootcamp.dayLabel} · 9 AM`
    : next.status === "live"
      ? "Happening now"
      : `${next.daysAway <= 1 ? next.relative : `${next.weekday} ${next.month} ${next.day}`} · 9 AM`;

  return (
    <TransitionLink
      href={bootcamp.href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full border border-bone/20 bg-ink/55 py-2 pr-3.5 pl-3 backdrop-blur-md transition-colors duration-300 hover:border-lime",
        className,
      )}
    >
      <span aria-hidden className="relative flex size-2">
        <span className="absolute inset-0 rounded-full bg-lime opacity-70 motion-safe:animate-ping" />
        <span className="relative size-2 rounded-full bg-lime" />
      </span>
      <span className="eyebrow text-bone/90">
        Bootcamp <span className="text-bone/40">/</span> {when}
      </span>
      <ArrowUpRight
        aria-hidden
        className="size-3.5 text-lime transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45"
      />
    </TransitionLink>
  );
}
