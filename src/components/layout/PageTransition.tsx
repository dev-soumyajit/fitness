"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { EASE, prefersReducedMotion, setPageCovered } from "@/lib/animations";
import { brand, site } from "@/lib/content";
import { useLenis } from "@/components/animations/SmoothScroll";

type TransitionContextValue = {
  navigate: (href: string) => void;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("usePageTransition must be used inside <PageTransitionProvider>");
  return ctx;
}

function splitHref(href: string) {
  const [path, hash] = href.split("#");
  return { path: path || "/", hash: hash ? `#${hash}` : "" };
}

/**
 * Curtain page transitions for the App Router.
 *
 * 1. A TransitionLink click is intercepted via Link's `onNavigate` (so
 *    modifier-clicks and new-tab opens behave natively).
 * 2. The curtain covers the viewport, then router.push() runs.
 * 3. When the pathname changes, scroll resets, ScrollTrigger refreshes and the
 *    curtain lifts. Entrance animations wait for this via whenPageRevealed().
 *
 * Browser back/forward and reduced-motion users get instant navigation.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();

  const curtain = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const pendingHash = useRef<string>("");
  const isAnimating = useRef(false);
  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRender = useRef(true);

  const scrollToTarget = useCallback(
    (hash: string) => {
      const target = hash ? document.querySelector<HTMLElement>(hash) : null;
      if (lenis) {
        // Lenis honours the target's CSS scroll-margin-top, so no offset here.
        lenis.scrollTo(target ?? 0, { immediate: true, force: true });
      } else if (target) {
        target.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
    },
    [lenis],
  );

  const reveal = useCallback(() => {
    const el = curtain.current;
    if (!el) return;
    if (safety.current) clearTimeout(safety.current);

    gsap
      .timeline({
        onStart: () => setPageCovered(false),
        onComplete: () => {
          gsap.set(el, { visibility: "hidden" });
          isAnimating.current = false;
        },
      })
      .to(bar.current, { scaleX: 1, duration: 0.25, ease: EASE.soft })
      .to(el, { yPercent: -100, duration: 0.85, ease: EASE.inOut }, "+=0.05");
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const { path, hash } = splitHref(href);

      // Same page: just scroll (to the anchor, or to the top).
      if (path === pathname) {
        if (hash) {
          const target = document.querySelector<HTMLElement>(hash);
          if (target) {
            if (lenis) lenis.scrollTo(target);
            else target.scrollIntoView({ behavior: "smooth" });
          }
        } else if (lenis) {
          lenis.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      if (prefersReducedMotion() || !curtain.current) {
        router.push(href);
        return;
      }

      if (isAnimating.current) return;
      isAnimating.current = true;
      pendingHash.current = hash;
      setPageCovered(true);
      lenis?.stop();

      const el = curtain.current;
      gsap
        .timeline()
        .set(el, { visibility: "visible", yPercent: 100 })
        .set(bar.current, { scaleX: 0 })
        .to(el, { yPercent: 0, duration: 0.65, ease: EASE.inOut })
        .to(bar.current, { scaleX: 0.6, duration: 0.6, ease: EASE.soft }, "-=0.2")
        .call(() => {
          router.push(path + hash, { scroll: false });
          // Never leave the user stuck behind the curtain.
          safety.current = setTimeout(() => {
            lenis?.start();
            reveal();
          }, 4000);
        });
    },
    [lenis, pathname, reveal, router],
  );

  // Pathname changed: the new route has committed. Child effects (and the
  // ScrollTriggers they create) have already run, so refresh then reveal.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    scrollToTarget(pendingHash.current);
    pendingHash.current = "";
    ScrollTrigger.refresh();
    lenis?.start();

    if (isAnimating.current) {
      reveal();
    } else {
      // Back/forward navigation: no curtain, but release any waiting entrances.
      setPageCovered(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run only on route change
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (safety.current) clearTimeout(safety.current);
    };
  }, []);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={curtain}
        aria-hidden
        className="invisible fixed inset-0 z-[95] flex flex-col items-center justify-center bg-charcoal"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static brand mark */}
        <img src={brand.logo.mark} alt="" width={68} height={64} className="mb-5 h-16 w-auto" />
        <span className="font-display text-sm font-bold uppercase tracking-[0.4em] text-bone">
          {site.wordmark.join(" ")}
        </span>
        <div className="mt-6 h-px w-40 overflow-hidden bg-line">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-lime" />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * Drop-in replacement for next/link that plays the curtain transition on
 * internal navigation. External links and hash-only links fall through.
 */
export function TransitionLink({ href, onNavigate, onClick, ...props }: TransitionLinkProps) {
  const { navigate } = usePageTransition();
  const isInternal = href.startsWith("/");

  if (!isInternal) {
    return <Link href={href} onClick={onClick} {...props} />;
  }

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        // Same-page hash links: next/link would not trigger onNavigate in a
        // useful way, so handle them here.
        const { path, hash } = splitHref(href);
        if (hash && path === window.location.pathname && !event.metaKey && !event.ctrlKey) {
          event.preventDefault();
          navigate(href);
        }
      }}
      onNavigate={(event) => {
        let cancelled = false;
        onNavigate?.({ preventDefault: () => (cancelled = true) });
        // We always take over the navigation; router.push runs after the curtain.
        event.preventDefault();
        if (!cancelled) navigate(href);
      }}
      {...props}
    />
  );
}
