# Tusked Fit — Website Redesign (UI Phase 1)

Frontend-only redesign of the Tusked Fit website: a cinematic, editorial fitness brand experience.
No backend, auth, payments or real booking in this phase.

## Stack

- Next.js 16 (App Router, Cache Components, Turbopack) + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- GSAP + ScrollTrigger + SplitText (free "Standard No Charge" license since GSAP 3.13), `@gsap/react`
- Lenis smooth scrolling (wheel only; native touch; disabled for reduced motion)
- Radix Dialog (shadcn/ui pattern) for the booking modal, Lucide icons

```bash
npm run dev     # http://localhost:3000
npm run build   # production build (all routes prerender as static)
npm run lint
```

## Content status — read before launch

Business content comes from the existing tuskedfit.com home page, saved from the client's browser
on 10 Dec 2026 (page text, structured data and the booking schedule). Nothing has been invented.
Anything still missing is a labelled placeholder in `src/lib/content.ts` (`verified: false`) and
the UI shows a lime dashed **Placeholder** tag beside it.

| Item | Status |
| --- | --- |
| Trainer: Rugiatu "Rugi" Turay, Founder & Owner, bio, 3 certifications | **Real** (from site) |
| Testimonials: Janet, Jeff, Diane | **Real** (from site, full text) |
| Programs: 1-on-1 Personal Training, Bodyweight Bootcamp, Nutrition & Meal Plans | **Real** (from site/schedule) |
| Bootcamp: Saturdays 9–10 AM ET, First Baptist Church of Sterling, $10 | **Real** (schedule, Dec 2026): re-check before launch |
| Phone (571) 336-4331, Leesburg VA, Instagram @tusked_fit, Facebook rugiatut | **Real** (from site) |
| Logo badge, elephant/Africa mark, trainer portrait | **Real** (from site): see Brand assets |
| Email, hours, WhatsApp | Not on the current site: shown as "To be confirmed" |
| Street address | Present in the old site's metadata but deliberately not shown; client to decide |
| Transformation | Placeholder: one stock photo shown twice (tonal treatment only) |
| All other photography | Unsplash placeholders (do not depict Rugi or clients) |
| Privacy Policy / Terms | Pages exist; legal copy must be supplied |
| Hero / statement / CTA headlines | From the approved creative brief |
| "Why Tusked" pillar copy, program summaries | Condensed from the real bio/testimonials: needs client sign-off |

`site.scheduleUrl` links the bootcamp to the live OfferingTree schedule. If this redesign replaces
tuskedfit.com, point it at the OfferingTree booking URL so registration keeps working.

## Brand assets

- `public/brand/tusked-mark.png`: elephant/Africa mark, black keyed out, **for dark backgrounds**
  (navbar, hero badge, footer, transition curtain, favicons).
- `public/brand/tusked-badge.png`: full circular logo, white keyed out, **for light backgrounds**
  (stamp in the light trainer section).
- `public/images/rugi-turay.jpg`: trainer portrait, torn-paper edge cropped off.
- `src/app/icon.png`, `apple-icon.png`, `favicon.ico`: generated from the mark.

These were extracted from small web images (~260–340px). Ask the client's designer for the
original vector logo (SVG/PDF) and higher-resolution photos before launch.

## Images

All imagery is referenced from `src/lib/images.ts`. Apart from the trainer portrait, current photos
are royalty-free Unsplash placeholders (none depict Rugi or Tusked Fitness clients). To use real
photography: put files in `public/images/`, point `src` at them and set `placeholder: false`.
Unsplash URLs are resized by their CDN via `src/lib/image-loader.ts`; for local files you can remove
the custom loader in `next.config.ts` to use the built-in Next.js optimizer instead.

## Structure

```
src/
  app/                    routes: / about training testimonials contact privacy terms (+ not-found)
  components/
    layout/               Navbar, Footer, FooterWordmark, PageTransition (curtain + TransitionLink)
    home/                 Hero, BrandStatement, AboutPreview, TrainingPrograms, WhyTuskedFit,
                          Testimonials, Transformation, BookingCTA
    animations/           SmoothScroll (Lenis), ScrollProgress, TextReveal (SplitText),
                          ImageReveal, Reveal, useMagnetic
    booking/              BookingProvider (global modal), BookingForm, BookingButton
    training/ contact/    page-specific sections
    ui/                   Button, SectionHeading, ProgramCard, PageHero, Placeholder, Logo, LegalPage
  lib/
    content.ts            ALL copy + business data (single source of truth)
    images.ts             ALL image references
    booking.ts            mock enquiry service: swap for a real API later, same signature
    animations.ts         easing/duration tokens, media queries, page-reveal coordination
    gsap.ts               single GSAP entry point (plugin registration)
```

## UI features worth knowing

- **Light sections:** add `theme-light` to any section to invert it (off-white background, ink
  text). Colour tokens are CSS variables, so everything inside follows; lime text becomes a deep
  olive for contrast. The trainer section (`AboutPreview`) uses it by default (`light` prop).
  For colours that must never flip (e.g. text on lime), use `text-brand-ink` / `bg-brand-bone`.
- **Contextual cursor:** on desktop, any element with `data-cursor="Label"` shows a lime label
  that follows the pointer (program cards: "View", slider/testimonials: "Drag"). The native
  cursor is kept everywhere else. Off for touch and reduced motion.
- **Bodyweight Bootcamp:** dedicated `/bootcamp` page (ticket card, next four Saturdays, how it
  works, venue + coach, closing CTA), a "Bootcamp" nav link, a "Next bootcamp" chip in the home
  hero and a spotlight section after Programs. All facts live in `bootcamp` in `content.ts`.
  Upcoming dates are computed in the browser from the weekly recurrence (`lib/schedule.ts`, US
  Eastern time), never baked into the static HTML; one-off cancellations aren't known, so the UI
  always points to the live schedule to confirm.
- **Zoom portal (`ZoomPortal`):** after the brand statement, a full-screen ink panel with "RUGI"
  cut out of it shows her photo through the letters; scrolling zooms into the final "I" until the
  photo fills the screen, then her name fades in. SVG mask, so edges stay sharp at any scale.
  Pinned on all motion-enabled devices (shorter on mobile); reduced motion shows the final frame.
  Remove `<ZoomPortal />` from `app/page.tsx` to turn it off.
- **Hero sizing:** the headline scales with viewport height so the CTAs always fit on one screen
  (laptops included); very short screens grow the hero instead of clipping it.
- **Booking:** the modal is a 4-step wizard (`BookingWizard`: goal, experience, availability,
  details). "Enquire" buttons pre-select the goal and start at step 2. `/contact` keeps the
  single-page `BookingForm`. Both submit through `lib/booking.ts`.
- **Mobile booking bar:** sticky CTA below 1024px; appears after the hero, hides at the footer and
  on `/contact`. A WhatsApp button appears automatically once `contact.whatsapp` is set in
  `content.ts`.
- **Hero LCP:** the hero photo paints immediately; an ink cover panel retracts to reveal it
  (with a CSS fallback), instead of hiding the image until hydration.

## Animation notes

- Every GSAP animation lives in `useGSAP` (scoped context, automatic cleanup) and inside
  `gsap.matchMedia()` so reduced-motion users get static content and expensive effects
  (pinning, parallax, magnetic hover) only run on desktop / fine pointers.
- Cache Components keeps recently visited routes mounted but hidden (React Activity). Effects
  (and their ScrollTriggers) are torn down on hide and rebuilt on show; reusable sections use
  `useId` instead of fixed IDs to avoid collisions between hidden and visible routes.
- Page transitions: `TransitionLink` intercepts navigation via `Link`'s `onNavigate`, covers the
  screen, pushes the route, then lifts. Entrance animations wait for the lift via
  `whenPageRevealed()`. Back/forward and reduced motion navigate instantly.
- Load-time entrances hide their elements before first paint using the `.js` class +
  `[data-reveal-hidden]`, with a CSS fallback that reveals them if hydration fails.
