"use client";

import { MessageCircle, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { bootcamp, contact, whatsappHref } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { useBooking } from "./BookingProvider";

/**
 * Sticky booking bar for phones/tablets. Appears once the hero has scrolled
 * away and hides again when the footer (which has its own CTA) comes into
 * view. Not shown on /contact, where the form is already on the page.
 */
export function MobileBookingBar() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const whatsapp = whatsappHref();
  const phone = contact.phone.verified ? contact.phone.href : undefined;
  const disabled = pathname === "/contact";
  const onBootcamp = pathname === bootcamp.href;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || disabled) return;
      let pastHero = false;
      let atFooter = false;
      const sync = () => {
        const visible = Boolean(pastHero && !atFooter);
        el.dataset.visible = String(visible);
        el.toggleAttribute("inert", !visible);
      };

      ScrollTrigger.create({
        start: () => window.innerHeight * 0.85,
        end: "max",
        onToggle: (self) => {
          pastHero = Boolean(self.isActive);
          sync();
        },
        onRefresh: (self) => {
          pastHero = Boolean(self.isActive);
          sync();
        },
      });
      ScrollTrigger.create({
        trigger: "footer",
        start: "top bottom",
        onToggle: (self) => {
          atFooter = Boolean(self.isActive);
          sync();
        },
        onRefresh: (self) => {
          atFooter = Boolean(self.isActive);
          sync();
        },
      });
      sync();
    },
    { dependencies: [disabled], revertOnUpdate: true },
  );

  if (disabled) return null;

  return (
    <div
      ref={ref}
      data-visible="false"
      inert
      className="fixed inset-x-0 bottom-0 z-[60] translate-y-full border-t border-line bg-ink/85 pb-[max(env(safe-area-inset-bottom),0.75rem)] backdrop-blur-xl transition-transform duration-700 ease-[var(--ease-expo)] data-[visible=true]:translate-y-0 lg:hidden"
    >
      <div className="shell flex items-center gap-3 pt-3">
        <p className="hidden flex-1 font-display text-sm font-semibold tracking-[-0.01em] uppercase sm:block">
          {onBootcamp ? `Saturdays · 9 AM · ${bootcamp.price}` : "Ready to move different?"}
        </p>
        {onBootcamp ? (
          <Button size="md" magnetic={false} className="flex-1 sm:flex-none" href={bootcamp.registerUrl}>
            Reserve your spot
          </Button>
        ) : (
          <Button size="md" magnetic={false} className="flex-1 sm:flex-none" onClick={() => openBooking()}>
            Book a session
          </Button>
        )}
        {phone && (
          <a
            href={phone}
            aria-label={`Call ${contact.phone.value}`}
            className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong text-bone transition-colors hover:border-lime hover:text-lime"
          >
            <Phone className="size-5" aria-hidden />
          </a>
        )}
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong text-bone transition-colors hover:border-lime hover:text-lime"
          >
            <MessageCircle className="size-5" aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
}
