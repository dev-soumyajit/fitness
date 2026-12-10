"use client";

import { ArrowUpRight } from "lucide-react";
import { bootcamp } from "@/lib/content";
import { useUpcomingSessions } from "@/lib/schedule";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The next four Saturdays, each linking to the live schedule to register. */
export function UpcomingSessions({ index = 1 }: { index?: number }) {
  const sessions = useUpcomingSessions(4);

  return (
    <section aria-label="Upcoming sessions" className="bg-ink py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading index={index} eyebrow="Upcoming" title="NEXT SATURDAYS." />
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-mute">
            Dates follow the weekly schedule. Always confirm on the live schedule before you go.
          </p>
        </div>

        <ol className="border-b border-line lg:col-span-8">
          {sessions === null ? (
            <li className="border-t border-line py-7 font-display text-2xl font-semibold tracking-[-0.02em] uppercase">
              Every Saturday · {bootcamp.timeLabel} {bootcamp.timeZoneLabel}
            </li>
          ) : (
            sessions.map((s, i) => (
              <li
                key={s.key}
                className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 border-t border-line py-6 sm:grid-cols-[7rem_1fr_auto] sm:gap-8"
              >
                <span
                  aria-hidden
                  className={cn(
                    "font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.85] font-bold tracking-[-0.05em] tabular-nums",
                    i === 0 ? "text-lime" : "text-outline-bone",
                  )}
                >
                  {s.day}
                </span>
                <div>
                  <p className="font-display text-lg font-semibold tracking-[-0.02em] uppercase sm:text-xl">
                    <span className="sr-only">{s.long}</span>
                    <span aria-hidden>
                      {s.weekday} · {s.month} {s.day}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-mute">
                    {bootcamp.timeLabel} {bootcamp.timeZoneLabel}
                    <span className="hidden sm:inline"> · {bootcamp.venue.name}</span>
                  </p>
                  {i === 0 && (
                    <p className="eyebrow mt-3 inline-flex rounded-full border border-lime/40 px-2.5 py-1 text-lime">
                      {s.relative}
                    </p>
                  )}
                </div>
                <a
                  href={bootcamp.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-12 items-center justify-center gap-2 rounded-full border border-line-strong text-bone transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-brand-ink sm:h-12 sm:w-auto sm:px-5"
                >
                  <span aria-hidden className="eyebrow hidden sm:inline">Register</span>
                  <ArrowUpRight aria-hidden className="size-4" />
                  <span className="sr-only">
                    Register for {s.long} (opens the schedule in a new tab)
                  </span>
                </a>
              </li>
            ))
          )}
        </ol>
      </div>
    </section>
  );
}
