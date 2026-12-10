import { bootcamp } from "@/lib/content";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { BootcampTicket } from "@/components/bootcamp/BootcampTicket";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";

const facts = [
  { value: bootcamp.duration, label: "Bootcamp-style" },
  { value: bootcamp.price, label: bootcamp.priceNote },
  { value: "9 AM", label: "Every Saturday" },
];

/** Home-page feature for the weekly bootcamp, with the next-session ticket. */
export function BootcampSpotlight() {
  return (
    <section aria-label={bootcamp.title} className="relative overflow-hidden border-t border-line bg-ink py-28 sm:py-36">
      {/* Oversized outline word for depth (decorative) */}
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -bottom-[0.12em] left-1/2 -translate-x-1/2 font-display text-[22vw] leading-none font-bold tracking-[-0.06em] whitespace-nowrap uppercase opacity-[0.07]"
      >
        Saturday
      </span>

      <div className="shell relative grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Eyebrow accent>Every Saturday · Sterling, VA</Eyebrow>
          <TextReveal as="h2" className="type-h2 mt-8 !text-[clamp(2.75rem,6.4vw,6.5rem)]">
            Bodyweight Bootcamp.
          </TextReveal>
          <Reveal className="mt-8 flex flex-col items-start gap-10">
            <p className="type-lead max-w-md text-bone/75">
              {bootcamp.fullTitle}: {bootcamp.description.charAt(0).toLowerCase()}
              {bootcamp.description.slice(1)}
            </p>

            <dl className="grid w-full max-w-lg grid-cols-3 border-y border-line">
              {facts.map((f, i) => (
                <div key={f.label} className={i ? "border-l border-line py-5 pl-5" : "py-5 pr-5"}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-bold tracking-[-0.04em]">
                    {f.value}
                  </dd>
                  <dd className="mt-2 text-xs text-mute">{f.label}</dd>
                </div>
              ))}
            </dl>

            <div>
              <Button href={bootcamp.href} size="lg">
                Bootcamp details
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8 lg:max-w-none xl:col-span-4 xl:col-start-9">
          <div className="lg:rotate-[3deg]">
            <BootcampTicket />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
