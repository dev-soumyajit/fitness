"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { bookingForm } from "@/lib/content";
import { useLenis } from "@/components/animations/SmoothScroll";
import { BookingWizard } from "./BookingWizard";
import { TransitionLink } from "@/components/layout/PageTransition";

type BookingContextValue = {
  openBooking: (goal?: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

/**
 * Global, frontend-only booking modal. Any CTA can call openBooking().
 * Built on Radix Dialog for focus trapping, Esc handling and aria wiring.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [goal, setGoal] = useState("");
  // Bumped on every open so the form always starts fresh.
  const [session, setSession] = useState(0);
  const lenis = useLenis();
  const pathname = usePathname();

  const openBooking = useCallback((nextGoal = "") => {
    setGoal(nextGoal);
    setSession((s) => s + 1);
    setOpen(true);
  }, []);

  // Pause smooth scrolling behind the modal.
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  // Close on route change.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with navigation
    setOpen(false);
  }, [pathname]);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay fixed inset-0 z-[100] bg-ink/80 backdrop-blur-sm" />
          <Dialog.Content
            data-lenis-prevent
            className="dialog-content fixed inset-x-0 bottom-0 z-[101] max-h-[92svh] overflow-y-auto border-t border-line bg-charcoal p-6 outline-none sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[min(92vw,720px)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:border sm:p-10"
          >
            <div className="mb-6 flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow mb-3 flex items-center gap-2 text-lime">
                  <span className="size-1.5 rounded-full bg-lime" aria-hidden />
                  Tusked Fit
                </p>
                <Dialog.Title className="type-h2 !text-[clamp(2.25rem,5vw,3.75rem)]">
                  {bookingForm.title}
                </Dialog.Title>
                <Dialog.Description className="mt-4 max-w-md text-mute">
                  {bookingForm.intro}
                </Dialog.Description>
              </div>
              <Dialog.Close
                className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong text-bone transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-brand-ink"
                aria-label="Close booking form"
              >
                <X className="size-5" aria-hidden />
              </Dialog.Close>
            </div>

            <BookingWizard key={session} defaultGoal={goal} onDone={() => setOpen(false)} />

            <div className="mt-6 flex flex-col gap-2 text-xs leading-relaxed text-mute sm:flex-row sm:justify-between sm:gap-6">
              <p className="max-w-sm">{bookingForm.demoNotice}</p>
              <p className="shrink-0">
                Prefer to write first?{" "}
                <TransitionLink
                  href="/contact"
                  className="text-bone underline decoration-line-strong underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
                >
                  Visit the contact page
                </TransitionLink>
              </p>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </BookingContext.Provider>
  );
}
