import { programs, programsIntro } from "@/lib/content";
import { cn, pad } from "@/lib/utils";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { BookingButton } from "@/components/booking/BookingButton";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/Placeholder";

/**
 * Detailed program rows for the Training page. Each row's id matches the
 * program slug so homepage cards can deep-link (/training#slug).
 */
export function ProgramList() {
  const anyProposed = programs.some((p) => p.status === "proposed");
  return (
    <section aria-label="Programs" className="bg-ink py-24 sm:py-32">
      <div className="shell">
        {programsIntro.disclaimer && anyProposed && (
          <p className="mb-16 flex max-w-2xl flex-wrap items-center gap-3 text-sm leading-relaxed text-mute">
            <PlaceholderTag label="Proposed" />
            {programsIntro.disclaimer}
          </p>
        )}

        <ol className="border-b border-line">
          {programs.map((program, i) => (
            <li
              key={program.slug}
              id={program.slug}
              className="grid scroll-mt-28 gap-10 border-t border-line py-14 lg:grid-cols-12 lg:gap-8 lg:py-20"
            >
              <div className="flex items-start justify-between lg:col-span-2 lg:flex-col">
                <span
                  aria-hidden
                  className="text-outline-bone font-display text-[clamp(4rem,7vw,7rem)] leading-[0.8] font-bold tracking-[-0.06em]"
                >
                  {pad(i + 1)}
                </span>
                {program.status === "proposed" ? (
                  <PlaceholderTag label="Proposed" className="lg:mt-6" />
                ) : (
                  <span className="eyebrow rounded-full border border-line-strong px-3 py-1.5 text-bone/80 lg:mt-6">
                    {program.format}
                  </span>
                )}
              </div>

              <div className={cn("flex flex-col lg:col-span-5", i % 2 && "lg:order-last lg:col-span-4 lg:col-start-9")}>
                <TextReveal as="h2" className="type-h2 !text-[clamp(2.25rem,4.4vw,4.5rem)]">
                  {program.title}
                </TextReveal>
                <Reveal className="mt-8 flex flex-col items-start gap-8">
                  <p className="type-lead max-w-md text-bone/75">{program.description}</p>
                  {program.details && (
                    <dl className="w-full max-w-md border-b border-line">
                      {program.details.map((d) => (
                        <div key={d.label} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line py-3.5 text-[0.9375rem]">
                          <dt className="eyebrow pt-1 text-mute">{d.label}</dt>
                          <dd className="text-bone/85">{d.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <div className="flex flex-wrap gap-3">
                    <BookingButton goal={program.title} variant="outline">
                      Enquire
                    </BookingButton>
                    {program.page ? (
                      <Button href={program.page}>Full details</Button>
                    ) : (
                      program.link && (
                        <Button href={program.link.href} variant="outline">
                          {program.link.label}
                        </Button>
                      )
                    )}
                  </div>
                </Reveal>
              </div>

              <ImageReveal
                image={program.image}
                className={cn(
                  "aspect-[4/3] lg:col-span-5",
                  i % 2 ? "lg:col-start-3" : "lg:col-start-8",
                )}
                imgClassName="saturate-[0.5] contrast-105"
                parallax={6}
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
