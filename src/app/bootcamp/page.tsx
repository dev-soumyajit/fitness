import type { Metadata } from "next";
import Image from "next/image";
import { bootcamp, trainer } from "@/lib/content";
import { images } from "@/lib/images";
import { pad } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { BootcampHero } from "@/components/bootcamp/BootcampHero";
import { UpcomingSessions } from "@/components/bootcamp/UpcomingSessions";
import { BookingButton } from "@/components/booking/BookingButton";
import { Button } from "@/components/ui/Button";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: bootcamp.title,
  description: `${bootcamp.fullTitle}: ${bootcamp.description.toLowerCase()} Every Saturday, ${bootcamp.timeLabel} ${bootcamp.timeZoneLabel}, at ${bootcamp.venue.name}, ${bootcamp.venue.city}. ${bootcamp.price} ${bootcamp.priceNote}.`,
};

// Facts only: registration/payment happen on the live schedule, the venue and
// time come from it, and the session description is the client's own.
const steps = [
  {
    title: "Reserve your spot",
    body: "Register and pay for the session on the live schedule.",
  },
  {
    title: "Head to Sterling",
    body: `${bootcamp.venue.name}, ${bootcamp.venue.street}. Sessions start at 9:00 AM.`,
  },
  {
    title: "Train for an hour",
    body: `${bootcamp.description} Coached by ${trainer.name}.`,
  },
];

export default function BootcampPage() {
  const portrait = images[trainer.image];

  return (
    <>
      <BootcampHero />

      <UpcomingSessions index={1} />

      {/* How it works */}
      <section aria-label="How Saturday works" className="theme-light bg-ink py-24 sm:py-32">
        <div className="shell">
          <SectionHeading index={2} eyebrow="How it works" title="HOW SATURDAY WORKS." />
          <Reveal as="ol" className="mt-16 grid gap-px border border-line bg-line md:grid-cols-3" stagger={0.1}>
            {steps.map((step, i) => (
              <li key={step.title} className="flex min-h-64 flex-col justify-between gap-10 bg-ink p-7 sm:p-10">
                <span className="font-display text-[clamp(3.5rem,6vw,5.5rem)] leading-[0.8] font-bold tracking-[-0.06em] text-lime tabular-nums">
                  {pad(i + 1)}
                </span>
                <div>
                  <h3 className="type-h3">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-[0.9375rem] leading-relaxed text-bone/70">{step.body}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Venue + coach */}
      <section aria-label="Venue and coach" className="bg-ink py-24 sm:py-32">
        <div className="shell grid gap-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow index={3} accent>
              Where
            </Eyebrow>
            <TextReveal as="h2" className="type-h2 mt-8 !text-[clamp(2.25rem,5vw,5rem)]">
              {bootcamp.venue.name}
            </TextReveal>
            <Reveal className="mt-8 flex flex-col items-start gap-10">
              <p className="type-lead text-bone/75">
                {bootcamp.venue.street}
                <br />
                {bootcamp.venue.city}
              </p>
              <div>
                <Button href={bootcamp.directionsUrl} variant="outline" size="lg">
                  Get directions
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-4 lg:col-start-9">
            <div className="border border-line bg-charcoal p-6 sm:p-8">
              <p className="eyebrow text-mute">Your coach</p>
              <div className="mt-6 flex items-center gap-5">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-graphite">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    sizes="96px"
                    className="object-cover"
                    style={{ objectPosition: portrait.position }}
                  />
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold tracking-[-0.03em] uppercase">{trainer.name}</p>
                  <p className="mt-1 text-sm text-mute">{trainer.role}</p>
                </div>
              </div>
              <ul className="mt-8 border-b border-line">
                {trainer.qualifications.map((q) => (
                  <li key={q.label} className="flex items-center gap-3 border-t border-line py-3.5 text-sm text-bone/85">
                    <span aria-hidden className="size-1.5 rounded-full bg-lime" />
                    {q.label}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/about" variant="outline">
                  Meet Rugi
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-label="Reserve your spot" className="relative overflow-hidden bg-lime py-24 text-brand-ink sm:py-32">
        <div className="shell flex flex-col items-center text-center">
          <p className="eyebrow">
            Every Saturday · {bootcamp.timeLabel} {bootcamp.timeZoneLabel} · {bootcamp.price}
          </p>
          <h2 className="mt-8 font-display text-[clamp(3.25rem,11vw,10rem)] leading-[0.84] font-bold tracking-[-0.06em] uppercase">
            See you
            <br />
            Saturday.
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-brand-ink/75">
            Reserve your spot on the live schedule, or ask Rugi anything first.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={bootcamp.registerUrl} variant="ink" size="lg">
              Reserve your spot
            </Button>
            <BookingButton variant="light" size="lg" goal={bootcamp.title}>
              Ask a question
            </BookingButton>
          </div>
        </div>
      </section>
    </>
  );
}
