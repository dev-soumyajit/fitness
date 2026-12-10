import { cacheLife } from "next/cache";
import Image from "next/image";
import { brand, contact, legal, nav, site, socials } from "@/lib/content";
import { BookingButton } from "@/components/booking/BookingButton";
import { Reveal } from "@/components/animations/Reveal";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { cn } from "@/lib/utils";
import { BackToTop, FooterWordmark } from "./FooterWordmark";
import { TransitionLink } from "./PageTransition";

async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass =
  "group relative inline-flex w-fit text-bone/80 transition-colors duration-300 hover:text-bone";

function Underline() {
  return (
    <span
      aria-hidden
      className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-lime transition-transform duration-500 ease-[var(--ease-expo)] group-hover:origin-left group-hover:scale-x-100"
    />
  );
}

function ColumnTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn("eyebrow mb-6 text-mute", className)}>{children}</h2>;
}

export async function Footer() {
  const year = await getCopyrightYear();
  const contactRows = [contact.phone, contact.location, contact.email];

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pt-20 sm:pt-28">
      <div className="shell">
        <Reveal
          className="grid grid-flow-row-dense grid-cols-2 gap-x-6 gap-y-14 pb-20 sm:pb-28 md:grid-cols-12 md:gap-8"
          stagger={0.1}
        >
          {/* Statement */}
          <div className="col-span-2 md:col-span-12 lg:col-span-5">
            <Image
              src={brand.logo.mark}
              alt=""
              width={272}
              height={255}
              unoptimized
              className="mb-8 h-14 w-auto"
            />
            <p className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance">
              {brand.taglines[0]}.{" "}
              <span className="text-bone/45">{brand.taglines[1]}.</span>
            </p>
            <div className="mt-10">
              <BookingButton size="lg">Book a session</BookingButton>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="col-span-1 md:col-span-3 lg:col-span-2 lg:col-start-7">
            <ColumnTitle>Navigate</ColumnTitle>
            <ul className="flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className={linkClass}>
                    {item.label}
                    <Underline />
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 md:col-span-5 lg:col-span-2">
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="flex flex-col gap-4">
              {contactRows.map((row) => (
                <li key={row.label} className="flex flex-col items-start gap-2">
                  <span className="text-xs text-mute">{row.label}</span>
                  {row.value ? (
                    row.href ? (
                      <a href={row.href} className={linkClass}>
                        {row.value}
                        <Underline />
                      </a>
                    ) : (
                      <span className="text-bone/80">{row.value}</span>
                    )
                  ) : (
                    <span className="flex flex-wrap items-center gap-2 text-bone/50">
                      To be confirmed
                      <PlaceholderTag show={!row.verified} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social + legal */}
          <div className="col-span-1 md:col-span-4 lg:col-span-2">
            <ColumnTitle>Follow</ColumnTitle>
            {socials.length ? (
              <ul className="flex flex-col gap-3">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                      <Underline />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="flex flex-col items-start gap-2 text-bone/50">
                Social links to be confirmed
                <PlaceholderTag />
              </p>
            )}

            <ColumnTitle className="mt-10">Legal</ColumnTitle>
            <ul className="flex flex-col gap-3">
              {legal.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className={linkClass}>
                    {item.label}
                    <Underline />
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="px-[1.5vw]">
        <FooterWordmark />
      </div>

      <div className="shell">
        <div className="flex flex-col gap-6 border-t border-line py-8 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Est. {brand.established}. All rights reserved.
          </p>
          <p className="hidden md:block">Trainer photo: Tusked Fitness · Other photography: Unsplash (temporary)</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
