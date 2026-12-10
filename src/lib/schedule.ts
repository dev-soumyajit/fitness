"use client";

import { useMemo, useSyncExternalStore } from "react";
import { bootcamp } from "./content";

export type Session = {
  /** YYYY-MM-DD (calendar date in the session's time zone). */
  key: string;
  weekday: string;
  day: string;
  month: string;
  long: string;
  daysAway: number;
  status: "live" | "today" | "upcoming";
  relative: string;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Calendar date, weekday and minutes-past-midnight of `ms` in `timeZone`. */
function zonedParts(ms: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date(ms));
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "0";
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekday: WEEKDAYS.indexOf(get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

const fmt = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(date);

/**
 * Next `count` sessions of a weekly class, computed from the recurrence alone.
 * It cannot know about one-off cancellations, so the UI always points people
 * to the live schedule to confirm.
 */
export function upcomingSessions(nowMs: number, count: number, schedule = bootcamp.schedule): Session[] {
  const now = zonedParts(nowMs, schedule.timeZone);
  let first = (schedule.weekday - now.weekday + 7) % 7;
  if (first === 0 && now.minutes >= schedule.endMinutes) first = 7;

  return Array.from({ length: count }, (_, i) => {
    const daysAway = first + i * 7;
    // A UTC date with the zoned calendar fields: safe to format with timeZone "UTC".
    const date = new Date(Date.UTC(now.year, now.month - 1, now.day + daysAway));
    const status: Session["status"] =
      daysAway > 0 ? "upcoming" : now.minutes >= schedule.startMinutes ? "live" : "today";
    return {
      key: date.toISOString().slice(0, 10),
      weekday: fmt(date, { weekday: "short" }),
      day: fmt(date, { day: "numeric" }),
      month: fmt(date, { month: "short" }),
      long: fmt(date, { weekday: "long", month: "long", day: "numeric" }),
      daysAway,
      status,
      relative:
        status === "live" ? "Happening now" : status === "today" ? "Today" : daysAway === 1 ? "Tomorrow" : `In ${daysAway} days`,
    };
  });
}

/* The current minute as an external store: null during server rendering and
   hydration (so prerendered HTML never carries stale dates), then live. */
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => null;

/** Upcoming bootcamp sessions, or null before the client has hydrated. */
export function useUpcomingSessions(count: number) {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);
  return useMemo(() => (minute === null ? null : upcomingSessions(minute * 60_000, count)), [minute, count]);
}
