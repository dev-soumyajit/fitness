"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { EASE, MQ, whenPageRevealed } from "@/lib/animations";
import { contact, nav } from "@/lib/content";
import { cn, pad } from "@/lib/utils";
import { useLenis } from "@/components/animations/SmoothScroll";
import { useBooking } from "@/components/booking/BookingProvider";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { TransitionLink } from "./PageTransition";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { openBooking } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);

  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  /* Entrance + scroll behaviour ------------------------------------------- */
  useGSAP(
    () => {
      const el = header.current!;
      const items = el.querySelectorAll("[data-nav-item]");

      const mm = gsap.matchMedia();
      mm.add(MQ.reduce, () => gsap.set(el, { autoAlpha: 1 }));
      mm.add(MQ.motion, () => {
        gsap.set(el, { autoAlpha: 1 });
        const tween = gsap.from(items, {
          yPercent: -140,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.06,
          delay: 0.55,
          ease: EASE.out,
          paused: true,
        });
        return whenPageRevealed(() => tween.play());
      });

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          const y = self.scroll();
          el.dataset.scrolled = String(y > 40);
          // Hide when scrolling down past the hero, reveal on scroll up.
          el.dataset.hidden = String(self.direction === 1 && y > 640);
        },
        // Programmatic jumps (route changes, deep links) don't fire onUpdate.
        onRefresh(self) {
          el.dataset.scrolled = String(self.scroll() > 40);
          el.dataset.hidden = "false";
        },
      });

      return () => mm.revert();
    },
    { scope: header },
  );

  /* Mobile menu timeline ---------------------------------------------------- */
  useGSAP(
    () => {
      const el = menu.current!;
      const links = el.querySelectorAll("[data-menu-link]");
      const extras = el.querySelectorAll("[data-menu-extra]");

      menuTl.current = gsap
        .timeline({
          paused: true,
          defaults: { ease: EASE.inOut },
          onReverseComplete: () => gsap.set(el, { visibility: "hidden" }),
        })
        .set(el, { visibility: "visible" })
        .fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8 })
        .from(links, { yPercent: 110, duration: 0.9, stagger: 0.06, ease: EASE.out }, "-=0.35")
        .from(extras, { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.08, ease: EASE.soft }, "-=0.6");
    },
    { scope: menu },
  );

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return;
    const reduce = window.matchMedia(MQ.reduce).matches;

    if (menuOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      if (reduce) tl.progress(1);
      else tl.timeScale(1).play();
      menu.current?.querySelector<HTMLElement>("[data-menu-link]")?.focus({ preventScroll: true });
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
      if (reduce) {
        tl.progress(0);
        gsap.set(menu.current, { visibility: "hidden" });
      } else tl.timeScale(2.4).reverse();
    }
  }, [menuOpen, lenis]);

  // Close the menu on route change and when resizing up to desktop.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with navigation
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia(MQ.desktop);
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Esc to close + focus trap while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggle.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menu.current) return;
      const focusables = [
        toggle.current,
        ...menu.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ].filter(Boolean) as HTMLElement[];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        ref={header}
        data-reveal-hidden
        data-scrolled="false"
        data-hidden="false"
        className={cn(
          "group/nav fixed inset-x-0 top-0 z-[70] pt-3 transition-transform duration-700 ease-[var(--ease-expo)] sm:pt-4",
          "data-[hidden=true]:-translate-y-[130%]",
          menuOpen && "!translate-y-0",
        )}
      >
        <div className="shell">
          <nav
            aria-label="Main"
            className={cn(
              "relative grid h-16 grid-cols-[1fr_auto] items-center rounded-full border border-transparent px-2 transition-[background-color,border-color,padding,backdrop-filter] duration-700 ease-[var(--ease-expo)] lg:grid-cols-[auto_1fr_auto] xl:grid-cols-[1fr_auto_1fr]",
              "group-data-[scrolled=true]/nav:border-line group-data-[scrolled=true]/nav:bg-ink/70 group-data-[scrolled=true]/nav:px-5 group-data-[scrolled=true]/nav:backdrop-blur-xl",
              menuOpen && "!border-transparent !bg-transparent !backdrop-blur-none",
            )}
          >
            <div data-nav-item>
              <TransitionLink href="/" aria-label="Tusked Fit, home" className="inline-flex py-2" onClick={closeMenu}>
                <Logo />
              </TransitionLink>
            </div>

            <ul className="hidden items-center justify-center gap-1 lg:flex">
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} data-nav-item>
                    <TransitionLink
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative flex items-center gap-1.5 px-2 py-2 font-display text-[0.75rem] font-medium tracking-[0.1em] xl:gap-2 xl:px-4 xl:tracking-[0.14em] text-bone/80 uppercase transition-colors duration-300 hover:text-bone"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "size-1 rounded-full bg-lime transition-transform duration-500 ease-[var(--ease-expo)]",
                          active ? "scale-100" : "scale-0",
                        )}
                      />
                      <span className="relative">
                        {item.label}
                        {item.highlight && (
                          <span
                            aria-hidden
                            className="animate-pulse-dot absolute -top-1 -right-2.5 size-1.5 rounded-full bg-lime"
                          />
                        )}
                        <span
                          aria-hidden
                          className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-bone transition-transform duration-500 ease-[var(--ease-expo)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100"
                        />
                      </span>
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-end gap-3">
              <div data-nav-item className="hidden sm:block">
                <Button onClick={() => openBooking()} size="md" className={cn(menuOpen && "invisible")}>
                  Book a session
                </Button>
              </div>

              <button
                ref={toggle}
                data-nav-item
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((o) => !o)}
                className="relative grid size-12 place-items-center rounded-full border border-line-strong transition-colors duration-300 hover:border-bone lg:hidden"
              >
                <span aria-hidden className="relative block h-3 w-5">
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] w-full bg-bone transition-transform duration-500 ease-[var(--ease-expo)]",
                      menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] bg-bone transition-all duration-500 ease-[var(--ease-expo)]",
                      menuOpen ? "top-1/2 w-full -translate-y-1/2 -rotate-45" : "bottom-0 w-3/5",
                    )}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Full-screen mobile navigation */}
      <div
        ref={menu}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!menuOpen}
        data-lenis-prevent
        className="invisible fixed inset-0 z-[65] flex flex-col overflow-y-auto bg-charcoal pt-28 pb-8 lg:hidden"
      >
        <div className="shell flex flex-1 flex-col">
          <ul className="flex flex-col">
            {nav.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="overflow-hidden border-b border-line">
                  <TransitionLink
                    href={item.href}
                    data-menu-link
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-baseline gap-4 py-3 outline-offset-[-2px]"
                  >
                    <span className="eyebrow w-8 text-mute tabular-nums">{pad(i + 1)}</span>
                    <span
                      className={cn(
                        "font-display text-[clamp(2.5rem,10.5vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.05em] uppercase transition-colors duration-300",
                        active ? "text-lime" : "text-bone group-hover:text-lime",
                      )}
                    >
                      {item.label}
                    </span>
                    {item.highlight && (
                      <span aria-hidden className="eyebrow self-center rounded-full border border-lime/40 px-2.5 py-1 text-lime">
                        Sat
                      </span>
                    )}
                  </TransitionLink>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto flex flex-col gap-8 pt-12">
            <div data-menu-extra>
              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  setMenuOpen(false);
                  openBooking();
                }}
              >
                Book a session
              </Button>
            </div>
            <div data-menu-extra className="flex flex-wrap items-center justify-between gap-4 text-sm text-mute">
              {contact.phone.value && contact.phone.href ? (
                <a href={contact.phone.href} className="transition-colors hover:text-lime">
                  {contact.phone.value}
                </a>
              ) : (
                <>
                  <span>{contact.email.value ?? "Email to be confirmed"}</span>
                  <PlaceholderTag show={!contact.email.verified} />
                </>
              )}
              <span>{contact.location.value}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
