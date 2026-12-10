import Image from "next/image";
import { brand, trainer } from "@/lib/content";
import { images } from "@/lib/images";
import { cn, pad } from "@/lib/utils";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";

type AboutPreviewProps = {
  index?: number;
  showCta?: boolean;
  headingLevel?: "h2" | "h1";
  /** Render as an inverted off-white editorial section. */
  light?: boolean;
};

/**
 * Trainer introduction. Identity, biography and qualifications come from
 * content.ts; anything unverified is marked as a placeholder.
 */
export function AboutPreview({
  index = 3,
  showCta = true,
  headingLevel = "h2",
  light = true,
}: AboutPreviewProps) {
  const qualifications = trainer.qualifications;
  const portrait = images[trainer.image];

  return (
    <section
      aria-label={trainer.eyebrow}
      className={cn("relative overflow-hidden bg-ink py-28 sm:py-36 lg:py-44", light && "theme-light")}
    >
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Portrait */}
        <div className="relative lg:col-span-5">
          <ImageReveal
            image={trainer.image}
            className="aspect-[4/5] w-full"
            parallax={7}
            sizes="(min-width: 1024px) 40vw, 100vw"
            imgClassName={portrait.placeholder ? "saturate-[0.5] contrast-105" : "saturate-[0.82] contrast-[1.03]"}
          >
            <PlaceholderTag show={portrait.placeholder} label="Placeholder image" className="absolute top-4 left-4" />
          </ImageReveal>

          {/* Logo stamp: the original badge is designed for light backgrounds. */}
          {light && (
            <Reveal className="absolute -right-3 bottom-24 z-10 sm:-right-8 lg:-right-14 lg:bottom-28">
              <Image
                src={brand.logo.badge}
                alt={`Tusked logo: ${brand.taglines.join(", ")}, established ${brand.established}`}
                width={329}
                height={329}
                unoptimized
                className="size-28 rounded-full p-1 shadow-[0_18px_50px_-20px_rgb(10_10_10/0.35)] sm:size-36 lg:size-40"
                style={{ backgroundColor: "var(--color-ink)" }}
              />
            </Reveal>
          )}

          <Reveal className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
            <div>
              <p className="font-display text-lg font-semibold tracking-[-0.02em] uppercase">{trainer.name}</p>
              <p className="text-sm text-mute">{trainer.role}</p>
            </div>
            <PlaceholderTag show={!trainer.verified} />
          </Reveal>

          {/* Oversized section number */}
          <span
            aria-hidden
            className="text-outline-bone pointer-events-none absolute -top-16 -right-6 hidden font-display text-[11rem] leading-none font-bold tracking-[-0.06em] opacity-20 lg:block"
          >
            {pad(index)}
          </span>
        </div>

        {/* Copy */}
        <div className="flex flex-col lg:col-span-6 lg:col-start-7 lg:pt-28">
          <SectionHeading
            index={index}
            eyebrow={trainer.eyebrow}
            title={trainer.headline}
            as={headingLevel}
          />

          <Reveal className="mt-10 flex max-w-xl flex-col gap-5 text-[1.0625rem] leading-relaxed text-bone/75">
            {trainer.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div>
              <PlaceholderTag show={!trainer.verified} label="Placeholder biography" />
            </div>
          </Reveal>

          {qualifications.length > 0 && (
            <div className="mt-14">
              <p className="eyebrow mb-4 text-mute">Qualifications</p>
              <Reveal as="ul" className="border-b border-line" stagger={0.06}>
                {qualifications.map((q, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-4 border-t border-line py-4 text-bone/80"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="eyebrow text-mute tabular-nums">{pad(i + 1)}</span>
                      <span>{q.label}</span>
                    </span>
                    <PlaceholderTag show={!q.verified} label="TBC" />
                  </li>
                ))}
              </Reveal>
            </div>
          )}

          {showCta && (
            <Reveal className="mt-12">
              <div>
                <Button href={trainer.cta.href} variant="outline" size="lg">
                  {trainer.cta.label}
                </Button>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
