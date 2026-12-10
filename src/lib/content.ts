/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TUSKED FIT — SITE CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  All copy and business data lives here so it can be edited in one place and
 *  later replaced by a CMS or API without touching components.
 *
 *  SOURCES
 *  "source" = taken from the existing tuskedfit.com home page, saved from the
 *  client's browser on 10 Dec 2026 (page text, structured data and booking
 *  schedule). Wording is kept as written; only broken characters (’ …) were
 *  repaired.
 *  "brief" = headlines and taglines from the approved creative brief.
 *  "draft" = editorial copy written for the redesign. It makes no factual
 *  claims beyond the sourced facts, but needs client sign-off.
 *
 *  STILL UNVERIFIED (shown with a visible "Placeholder" marker)
 *  Email, opening hours, WhatsApp, before/after transformation and all
 *  photography except the trainer portrait. Never invent these: leave the
 *  value null until the client supplies it. Markers can be hidden globally with
 *  NEXT_PUBLIC_SHOW_PLACEHOLDERS=false once every placeholder is replaced.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { ImageKey } from "./images";

export const SHOW_PLACEHOLDER_MARKERS =
  process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "false";

/* -------------------------------------------------------------------------- */
/* Site & brand                                                                */
/* -------------------------------------------------------------------------- */

export const site = {
  name: "Tusked Fitness", // source: page title
  wordmark: ["TUSKED", "FIT"] as const, // brief / domain / Instagram handle
  url: "https://www.tuskedfit.com",
  // source: hero banner, lightly condensed
  description:
    "Embark on a transformative fitness journey with Rugi Turay, your personal trainer and wellness guide: versatile training sessions, personalized meal plans and Tusked Protein Powder.",
  /**
   * Live class schedule and registration on the current booking platform
   * (OfferingTree). If this redesign replaces tuskedfit.com, point this at the
   * OfferingTree booking URL instead so the link keeps working.
   */
  scheduleUrl: "https://www.tuskedfit.com/schedule",
};

export const brand = {
  // source: logo
  taglines: ["Grounded in tradition", "Soaring in potential"] as const,
  established: "2023",
  // source: hero banner
  heritage: "Your journey to strength, rooted in African heritage.",
  logo: {
    /** Elephant / Africa mark, transparent, for dark backgrounds. */
    mark: "/brand/tusked-mark.png",
    /** Full circular badge, transparent, for light backgrounds. */
    badge: "/brand/tusked-badge.png",
  },
};

export type NavItem = { label: string; href: string; /** Draw attention (pulsing dot). */ highlight?: boolean };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Training", href: "/training" },
  { label: "Bootcamp", href: "/bootcamp", highlight: true },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export const legal: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

/* -------------------------------------------------------------------------- */
/* Contact                                                                     */
/* -------------------------------------------------------------------------- */

export type ContactField = {
  label: string;
  /** null = not yet supplied. Never invent a value. */
  value: string | null;
  href?: string;
  verified: boolean;
};

export const contact: Record<"email" | "phone" | "location" | "hours" | "whatsapp", ContactField> = {
  // Not published on the current site (it uses a contact form only).
  email: { label: "Email", value: null, verified: false },
  // source: business phone in the site's structured data
  phone: { label: "Phone", value: "(571) 336-4331", href: "tel:+15713364331", verified: true },
  // source: business address city. The street address is deliberately not
  // shown; add it only if the client wants it public.
  location: { label: "Based in", value: "Leesburg, Virginia", verified: true },
  hours: { label: "Hours", value: null, verified: false },
  /**
   * WhatsApp number in international format, e.g. "+1 571 000 0000".
   * The WhatsApp button only appears once this is set. Do not assume the
   * phone number above is on WhatsApp.
   */
  whatsapp: { label: "WhatsApp", value: null, verified: false },
};

/** wa.me link for the WhatsApp number, or null when not supplied. */
export function whatsappHref() {
  const digits = contact.whatsapp.value?.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

export type SocialLink = { label: string; handle: string; href: string };

// source: footer social links (tracking parameters removed)
export const socials: SocialLink[] = [
  { label: "Instagram", handle: "@tusked_fit", href: "https://www.instagram.com/tusked_fit/" },
  { label: "Facebook", handle: "rugiatut", href: "https://www.facebook.com/rugiatut" },
];

/* -------------------------------------------------------------------------- */
/* Home — Hero                                                                 */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "Rugi Turay · Certified personal trainer", // source
  headline: ["BUILT", "NOT", "BORN."] as const, // brief
  body: brand.heritage, // source
  primaryCta: "Book your session",
  secondaryCta: { label: "Explore training", href: "/training" },
  badge: `${brand.taglines[0]} • ${brand.taglines[1]} • `, // source: logo
  sideLabel: "Strength — Mobility — Nutrition", // source: biography
};

/* -------------------------------------------------------------------------- */
/* Home — Brand statement (brief)                                              */
/* -------------------------------------------------------------------------- */

export const brandStatement = {
  eyebrow: "Philosophy",
  statement: "STRENGTH ISN'T JUST HOW YOU LOOK. IT'S HOW YOU LIVE.",
  /** Words to render in outline / accent within the statement. */
  outlineWords: ["LOOK."],
  accentWords: ["LIVE."],
  marquee: ["MOVE BETTER.", "FEEL STRONGER.", "LIVE BETTER."] as const,
};

/* -------------------------------------------------------------------------- */
/* Trainer (source)                                                            */
/* -------------------------------------------------------------------------- */

export const trainer = {
  verified: true,
  eyebrow: "Meet your trainer",
  headline: "YOUR GOALS. YOUR JOURNEY. MY GUIDANCE.", // brief
  name: "Rugi Turay",
  fullName: "Rugiatu Turay",
  role: "Founder & Owner, Tusked Fitness",
  bio: [
    "As an NPTI-certified personal trainer, TRX-certified specialist, and holder of a general nutrition certification, I am dedicated to helping clients achieve their fitness and wellness goals through a well-rounded, personalized approach.",
    "With a background in public health and sales within the dental and healthcare industries, I bring a unique understanding of the importance of whole-body health. My training expertise, combined with my knowledge of nutrition, allows me to guide clients in creating sustainable, balanced habits that support both physical and mental well-being.",
    "Whether you’re looking to build strength, improve mobility, or adopt healthier eating habits, I am here to provide the tools, motivation, and education to help you succeed. Let’s work together to unlock your full potential and create lasting results!",
  ],
  /** Verified qualifications only. Leave the array empty to hide the list. */
  qualifications: [
    { label: "NPTI-Certified Personal Trainer", verified: true },
    { label: "TRX-Certified Specialist", verified: true },
    { label: "General Nutrition Certification", verified: true },
  ],
  cta: { label: "Read my story", href: "/about" },
  image: "trainerPortrait" as ImageKey,
};

/* -------------------------------------------------------------------------- */
/* Bodyweight Bootcamp (source: booking schedule, as listed in December 2026)  */
/* -------------------------------------------------------------------------- */

const bootcampVenue = {
  name: "First Baptist Church of Sterling",
  street: "21445 Potomac View Rd",
  city: "Sterling, VA 20164",
};

export const bootcamp = {
  slug: "bodyweight-bootcamp",
  href: "/bootcamp",
  title: "Bodyweight Bootcamp",
  fullTitle: "Rugi’s Bodyweight Bootcamp",
  // source (lightly edited): "1 hr bootcamp like fitness session using body weight."
  description: "A one-hour, bootcamp-style fitness session using your own bodyweight.",
  /** Weekly recurrence, used to list upcoming dates. Times are US Eastern. */
  schedule: {
    weekday: 6, // Saturday (0 = Sunday)
    startMinutes: 9 * 60,
    endMinutes: 10 * 60,
    timeZone: "America/New_York",
  },
  dayLabel: "Saturdays",
  timeLabel: "9:00–10:00 AM",
  timeZoneLabel: "ET",
  duration: "60 min",
  price: "$10",
  priceNote: "per session",
  venue: bootcampVenue,
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${bootcampVenue.name}, ${bootcampVenue.street}, ${bootcampVenue.city}`,
  )}`,
  /** Registration and payment happen on the live schedule. */
  registerUrl: site.scheduleUrl,
};

/* -------------------------------------------------------------------------- */
/* Programs (source)                                                           */
/* -------------------------------------------------------------------------- */

export type ProgramDetail = { label: string; value: string };

export type Program = {
  slug: string;
  title: string;
  /** Short format label shown on cards. */
  format: string;
  summary: string;
  /** Longer description for the Training page. */
  description: string;
  /** Practical facts (when / where / price). Only add sourced values. */
  details?: ProgramDetail[];
  /** Optional external link, e.g. the live registration schedule. */
  link?: { label: string; href: string };
  /** Dedicated page for this program; cards link here instead of /training. */
  page?: string;
  image: ImageKey;
  /** "proposed" marks a service the client has not confirmed. */
  status: "proposed" | "confirmed";
};

export const programsIntro: {
  eyebrow: string;
  headline: string;
  body: string;
  /** Shown with a "Proposed" marker while any program is unconfirmed. */
  disclaimer?: string;
} = {
  eyebrow: "Training",
  headline: "TRAIN WITH INTENT.",
  body: "Coaching built around the person in front of it, never a template.", // draft
};

export const programs: Program[] = [
  {
    // source: "Contact me now to book your 1-on-1 training session." + biography
    slug: "personal-training",
    title: "1-on-1 Personal Training",
    format: "1-on-1",
    summary: "Personalized one-on-one sessions built around your fitness and wellness goals.",
    description:
      "A well-rounded, personalized approach to your goals. Whether you want to build strength, improve mobility or adopt healthier eating habits, you get the tools, motivation and education to succeed.",
    details: [{ label: "Booking", value: "Get in touch to book your first session" }],
    image: "programPersonal",
    status: "confirmed",
  },
  {
    slug: bootcamp.slug,
    title: bootcamp.title,
    format: "Group · Saturdays",
    summary: bootcamp.description,
    description: `${bootcamp.fullTitle}: ${bootcamp.description.charAt(0).toLowerCase()}${bootcamp.description.slice(1)} Held every Saturday morning in Sterling, Virginia.`,
    details: [
      { label: "When", value: `${bootcamp.dayLabel}, ${bootcamp.timeLabel} (${bootcamp.timeZoneLabel})` },
      { label: "Where", value: `${bootcamp.venue.name}, ${bootcamp.venue.street}, ${bootcamp.venue.city}` },
      { label: "Price", value: `${bootcamp.price} ${bootcamp.priceNote}` },
    ],
    link: { label: "See the schedule", href: bootcamp.registerUrl },
    page: bootcamp.href,
    image: "programFunctional",
    status: "confirmed",
  },
  {
    // source: banner ("personalized meal plans … Tusked Protein Powder") + biography
    slug: "nutrition-meal-plans",
    title: "Nutrition & Meal Plans",
    format: "Nutrition",
    summary: "Personalized meal plans and nutrition guidance that back up your training.",
    description:
      "Training expertise combined with a general nutrition certification: personalized meal plans and practical guidance for sustainable, balanced eating habits, plus the nourishing power of Tusked Protein Powder.",
    image: "programNutrition",
    status: "confirmed",
  },
];

/* -------------------------------------------------------------------------- */
/* Why Tusked (titles: brief, body: condensed from sourced bio/testimonials)   */
/* -------------------------------------------------------------------------- */

export const why = {
  eyebrow: "Why Tusked",
  headline: "COACHING THAT FITS THE LIFE YOU LIVE.", // draft
  pillars: [
    {
      title: "Personalized Approach",
      body: "A well-rounded, personalized approach: your goals, your starting point and your plan. Never a template.",
    },
    {
      title: "Expert Guidance",
      body: "NPTI-certified personal trainer, TRX-certified specialist and general nutrition certification. Pushed to do your best, never at the cost of good form and proper technique.",
    },
    {
      title: "Sustainable Progress",
      body: "Sustainable, balanced habits that support both physical and mental well-being, so the results last.",
    },
    {
      title: "Movement & Strength",
      body: "From functional training for seniors to bodybuilding competition prep, training that meets you where you are.",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Testimonials (source)                                                       */
/* -------------------------------------------------------------------------- */

export type Testimonial = {
  quote: string;
  name: string;
  detail?: string;
  verified: boolean;
};

export const testimonialsIntro = {
  eyebrow: "Client words",
  headline: "IN THEIR WORDS.",
};

/** Published on the current site. Add new ones only with the client's permission. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Rugi is a joyful and spirited partner with her clients on their fitness journey. Whether she is offering functional training to a senior or training a client to compete at bodybuilding competitions, Rugi meets her clients where they are in a positive and supportive way.",
    name: "Janet",
    verified: true,
  },
  {
    quote:
      "In May of 2022 I saw an online advertisement for conditioning for men over 50. Answering that ad is when I met Rugi. Looking back, it was an experience that would change my life. I was a mess. Out of shape with not much endurance, little flexibility, and poor overall balance. Since that time, Rugi has put me through my paces. She has challenged me to be better than I thought I could be. I can now do things physically that I had not been able to do in decades. Not only does she keep me focused on the workouts and doing them properly, she provides encouragement as I do them and celebrates my successes and achievements. I consider myself fortunate to have met her 2 years ago. Now if I could just eat better…",
    name: "Jeff",
    detail: "Met Rugi in May 2022",
    verified: true,
  },
  {
    quote:
      "When it comes to training, Rugi is second to none! She truly cares! While she does push you to do your best, she never compromises good form and proper technique. She is an inspiration for me!",
    name: "Diane",
    verified: true,
  },
];

/* -------------------------------------------------------------------------- */
/* Transformation — PLACEHOLDER (no client results supplied yet)               */
/* -------------------------------------------------------------------------- */

export const transformation = {
  verified: false,
  eyebrow: "Transformation",
  headline: "PROOF IN THE PROCESS.",
  clientName: "Client name",
  story:
    "Placeholder story. When a client agrees to share their progress, their before-and-after photos and their own words go here.",
  description:
    "Drag the slider to compare. Real transformations are published only with the client's written consent.",
  /**
   * While unverified, the same stock photo is shown on both sides (desaturated
   * vs. full colour) purely to demonstrate the interaction. It is not a
   * client result. Replace with real before/after image keys when available.
   */
  before: "transformation" as ImageKey,
  after: "transformation" as ImageKey,
  placeholderNotice:
    "Placeholder imagery: one stock photo shown twice to demonstrate the slider. Not a client result.",
};

/* -------------------------------------------------------------------------- */
/* Booking CTA (brief)                                                         */
/* -------------------------------------------------------------------------- */

export const bookingCta = {
  headline: ["READY TO", "MOVE", "DIFFERENT?"] as const,
  body: "Your next chapter starts with one decision.",
  cta: "Let's get started",
  secondary: { label: "Or head to the contact page", href: "/contact" },
};

export const bookingForm = {
  title: "Book a session",
  steps: ["Goal", "Experience", "Availability", "Details"] as const,
  questions: {
    goal: "What do you want to work on?",
    experience: "Where are you starting from?",
    availability: "When suits you best?",
    details: "How do we reach you?",
  },
  experience: ["New to training", "Some experience", "Training regularly"],
  availability: ["Weekday mornings", "Weekday daytime", "Weekday evenings", "Weekends", "Flexible"],
  intro:
    "Tell us a little about you and what you want to work on. We'll be in touch to find a time.",
  demoNotice:
    "Preview build: this form is frontend-only and does not send your details anywhere yet.",
  goals: [...programs.map((p) => p.title), "Not sure yet"],
  success: {
    title: "Request received.",
    body: "This is a frontend preview, so nothing was sent. Once booking is connected, this is where confirmation will appear.",
  },
};

/* -------------------------------------------------------------------------- */
/* Secondary pages                                                             */
/* -------------------------------------------------------------------------- */

export const pages = {
  about: {
    eyebrow: "About",
    title: ["THE COACH", "BEHIND IT."],
    intro: "Rugiatu “Rugi” Turay: founder and owner of Tusked Fitness, and the coach behind every session.",
    image: "pageAbout" as ImageKey,
  },
  bootcamp: {
    eyebrow: "Group training · Every Saturday",
    title: ["BODYWEIGHT", "BOOTCAMP"],
    intro: `${bootcamp.fullTitle}: one hour, bootcamp-style, using your own bodyweight. Every Saturday morning in Sterling, Virginia.`,
    image: "statementPullUp" as ImageKey,
  },
  training: {
    eyebrow: "Training",
    title: ["TRAIN", "WITH INTENT."],
    intro: "One-on-one coaching, a Saturday bodyweight bootcamp, and nutrition support to back it up.",
    image: "pageTraining" as ImageKey,
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: ["REAL WORK.", "REAL PEOPLE."],
    intro: "In their own words: what training with Rugi is like.",
    image: "pageTestimonials" as ImageKey,
  },
  contact: {
    eyebrow: "Contact",
    title: ["LET'S", "TALK."],
    // source: home page call-out
    intro: "Are you ready to start your fitness journey? Get in touch to book your 1-on-1 training session.",
    image: "pageContact" as ImageKey,
  },
};
