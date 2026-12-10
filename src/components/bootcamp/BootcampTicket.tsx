"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import { bootcamp } from "@/lib/content";
import { useUpcomingSessions } from "@/lib/schedule";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/**
 * Event-ticket card for the next bootcamp session. The date is computed on the
 * client from the weekly recurrence; before hydration it reads "Every week".
 */
export function BootcampTicket({ className }: { className?: string }) {
  const next = useUpcomingSessions(1)?.[0];

  return (
    <article
      aria-label="Next bootcamp session"
      className={cn("relative text-brand-ink drop-shadow-[0_40px_60px_rgb(0_0_0/0.5)]", className)}
    >
      {/* Top: date */}
      <div className="ticket-top bg-lime px-6 pt-6 pb-8 sm:px-8 sm:pt-8">
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow">Next session</p>
          <p aria-live="polite" className="eyebrow rounded-full bg-brand-ink px-3 py-1.5 text-lime">
            {next ? next.relative : "Weekly"}
          </p>
        </div>

        <div className="mt-6 flex items-end gap-5">
          <p className="font-display text-[clamp(5rem,9vw,7.5rem)] leading-[0.78] font-bold tracking-[-0.06em] tabular-nums">
            {next ? next.day : "SAT"}
          </p>
          <p className="pb-1 font-display text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[0.95] font-bold tracking-[-0.03em] uppercase">
            <span className="block">{next ? next.weekday : "Every"}</span>
            <span className="block">{next ? next.month : "week"}</span>
          </p>
        </div>
        {next && <p className="sr-only">{next.long}</p>}

        <p className="mt-6 font-display text-lg font-semibold tracking-[-0.02em]">
          {bootcamp.timeLabel} <span className="text-brand-ink/60">{bootcamp.timeZoneLabel}</span>
        </p>
      </div>

      {/* Perforation */}
      <div aria-hidden className="relative h-0">
        <span className="absolute inset-x-6 top-0 border-t-2 border-dashed border-brand-ink/25" />
      </div>

      {/* Bottom: where, price, actions */}
      <div className="ticket-bottom bg-lime px-6 pt-7 pb-6 sm:px-8 sm:pb-8">
        <dl className="grid grid-cols-[1fr_auto] gap-6">
          <div>
            <dt className="eyebrow text-brand-ink/60">Where</dt>
            <dd className="mt-2 text-[0.9375rem] leading-snug font-medium">
              {bootcamp.venue.name}
              <span className="block font-normal text-brand-ink/70">
                {bootcamp.venue.street}, {bootcamp.venue.city}
              </span>
            </dd>
          </div>
          <div className="text-right">
            <dt className="eyebrow text-brand-ink/60">Price</dt>
            <dd className="mt-1 font-display text-4xl leading-none font-bold tracking-[-0.04em]">
              {bootcamp.price}
              <span className="mt-1 block text-xs font-medium tracking-normal text-brand-ink/70">
                {bootcamp.priceNote}
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <Button href={bootcamp.registerUrl} variant="ink" magnetic={false}>
            Reserve your spot
          </Button>
          <a
            href={bootcamp.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow inline-flex items-center gap-2 underline decoration-brand-ink/30 underline-offset-4 transition-colors hover:decoration-brand-ink"
          >
            <MapPin aria-hidden className="size-3.5" />
            Directions
            <ArrowUpRight aria-hidden className="size-3.5" />
            <span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
