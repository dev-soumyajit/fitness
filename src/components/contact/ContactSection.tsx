import { ArrowUpRight } from "lucide-react";
import { bootcamp, contact, socials } from "@/lib/content";
import { pad } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { BookingForm } from "@/components/booking/BookingForm";
import { TransitionLink } from "@/components/layout/PageTransition";
import { PlaceholderTag } from "@/components/ui/Placeholder";

// draft
const steps = [
  { title: "Send a request", body: "Tell us a little about you and what you want to work on." },
  { title: "We reply", body: "We'll get back to you to talk it through and find a time." },
  { title: "Start training", body: "Your first session, built around you." },
];

export function ContactSection() {
  const rows = [contact.phone, contact.location, contact.email, contact.hours];

  return (
    <section aria-label="Contact" className="bg-ink py-24 sm:py-32">
      <div className="shell grid gap-20 lg:grid-cols-12 lg:gap-8">
        {/* Form */}
        <div className="lg:col-span-7">
          <TextReveal as="h2" className="type-h2 !text-[clamp(2.25rem,4.4vw,4.5rem)]">
            Book a session
          </TextReveal>
          <div className="mt-12 border border-line bg-charcoal p-6 sm:p-10">
            <BookingForm />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-16 lg:col-span-4 lg:col-start-9">
          <TransitionLink
            href={bootcamp.href}
            className="group block border border-line bg-charcoal p-6 transition-colors duration-300 hover:border-lime sm:p-8"
          >
            <p className="eyebrow flex items-center gap-2 text-lime">
              <span aria-hidden className="size-1.5 rounded-full bg-lime" />
              Every Saturday
            </p>
            <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] uppercase">{bootcamp.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              {bootcamp.timeLabel} {bootcamp.timeZoneLabel} · {bootcamp.venue.name} · {bootcamp.price}
            </p>
            <span className="eyebrow mt-6 inline-flex items-center gap-2 text-bone">
              Bootcamp details
              <ArrowUpRight
                aria-hidden
                className="size-3.5 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45"
              />
            </span>
          </TransitionLink>

          <div>
            <p className="eyebrow mb-6 text-mute">Details</p>
            <Reveal as="ul" className="border-b border-line">
              {rows.map((row) => (
                <li key={row.label} className="flex flex-col gap-2 border-t border-line py-5">
                  <span className="text-xs text-mute">{row.label}</span>
                  {row.value ? (
                    row.href ? (
                      <a href={row.href} className="text-lg text-bone transition-colors hover:text-lime">
                        {row.value}
                      </a>
                    ) : (
                      <span className="text-lg text-bone">{row.value}</span>
                    )
                  ) : (
                    <span className="flex flex-wrap items-center gap-3 text-lg text-bone/50">
                      To be confirmed <PlaceholderTag show={!row.verified} />
                    </span>
                  )}
                </li>
              ))}
              {socials.map((s) => (
                <li key={s.href} className="flex flex-col gap-2 border-t border-line py-5">
                  <span className="text-xs text-mute">{s.label}</span>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-lg text-bone transition-colors hover:text-lime">
                    {s.handle}
                    <span className="sr-only"> on {s.label} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </Reveal>
          </div>

          <div>
            <p className="eyebrow mb-6 text-mute">How it starts</p>
            <Reveal as="ol" className="flex flex-col gap-8">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-6">
                  <span className="eyebrow pt-1 text-lime tabular-nums">{pad(i + 1)}</span>
                  <div>
                    <p className="font-display text-xl font-semibold tracking-[-0.02em] uppercase">{step.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{step.body}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
