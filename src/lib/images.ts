/**
 * Centralised image configuration.
 *
 * Every image on the site is referenced from here, so swapping temporary
 * stock photography for real Tusked Fit photography is a one-file change:
 * drop the file in /public/images, point `src` at it (e.g. "/images/hero.jpg")
 * and set `placeholder: false`.
 *
 * `placeholder: true` marks royalty-free Unsplash photography used only as a
 * temporary visual asset. These photos do NOT depict Rugi Turay or any Tusked
 * Fitness client. The only real photograph so far is `trainerPortrait`.
 */
export type SiteImage = {
  src: string;
  alt: string;
  /** Intrinsic aspect for layout hints (width / height). */
  ratio?: number;
  /** CSS object-position for art direction. */
  position?: string;
  /** Optional object-position from 1024px up, where the crop is different (defaults to `position`). */
  positionDesktop?: string;
  /** true = temporary stock image, not real Tusked Fit photography. */
  placeholder: boolean;
  credit?: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const images = {
  // Unsplash License (free): "Strong woman" by Scott Webb. Stock photo, NOT Rugi.
  hero: {
    src: unsplash("1434847868581-86e8a2b8e7a3"),
    alt: "Muscular female athlete with arms crossed, looking upward in a dark studio",
    ratio: 3 / 2,
    position: "20% 50%",
    positionDesktop: "2% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
  // Real photo from tuskedfit.com (torn-paper edge cropped off).
  trainerPortrait: {
    src: "/images/rugi-turay.jpg",
    alt: "Rugi Turay, founder of Tusked Fitness, in a pink training top and sunglasses",
    ratio: 1073 / 1144,
    position: "58% 30%",
    placeholder: false,
    credit: "Tusked Fitness",
  },
  statementPullUp: {
    src: unsplash("1526506118085-60ce8714f8c5"),
    alt: "Athlete performing a pull-up, photographed from behind in black and white",
    position: "50% 30%",
    placeholder: true,
    credit: "Unsplash",
  },
  statementRun: {
    src: unsplash("1552674605-db6ffd4facb5"),
    alt: "Silhouettes of runners against a bright evening sky",
    position: "50% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
  programPersonal: {
    src: unsplash("1611672585731-fa10603fb9e0"),
    alt: "Man in a dark gym between sets beside a dumbbell rack",
    position: "50% 30%",
    placeholder: true,
    credit: "Unsplash",
  },
  programStrength: {
    src: unsplash("1595078475328-1ab05d0a6a0e"),
    alt: "Woman chalking her hands beside a loaded barbell",
    position: "50% 40%",
    placeholder: true,
    credit: "Unsplash",
  },
  programFunctional: {
    src: unsplash("1599058917212-d750089bc07e"),
    alt: "Athlete training with battle ropes in an industrial gym",
    position: "65% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
  programMobility: {
    src: unsplash("1599901860904-17e6ed7083a0"),
    alt: "Woman holding a deep mobility stretch on a mat, black and white",
    position: "50% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
  programNutrition: {
    src: unsplash("1490645935967-10de6ba17061"),
    alt: "Overhead view of a colourful whole-food meal bowl",
    position: "50% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
  whyGuidance: {
    src: unsplash("1574680096145-d05b474e2155"),
    alt: "Athlete pulling a barbell, photographed from behind in black and white",
    position: "50% 30%",
    placeholder: true,
    credit: "Unsplash",
  },
  whyMovement: {
    src: unsplash("1550345332-09e3ac987658"),
    alt: "Focused athlete mid-session in a dimly lit gym",
    position: "50% 35%",
    placeholder: true,
    credit: "Unsplash",
  },
  transformation: {
    src: unsplash("1567013127542-490d757e51fc"),
    alt: "Placeholder: athlete training with a kettlebell (stock photo, not a client result)",
    position: "50% 30%",
    placeholder: true,
    credit: "Unsplash",
  },
  bookingBackdrop: {
    src: unsplash("1571902943202-507ec2618e8f"),
    alt: "Empty gym floor in black and white",
    position: "50% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
  // Deliberately shows equipment, not a person, so no one is implied to be the trainer.
  pageAbout: {
    src: unsplash("1576678927484-cc907957088c"),
    alt: "Rows of dumbbells on a rack in a dark gym",
    position: "50% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
  pageTraining: {
    src: unsplash("1517963879433-6ad2b056d712"),
    alt: "Close-up of a deadlift, barbell leaving the floor",
    position: "50% 60%",
    placeholder: true,
    credit: "Unsplash",
  },
  pageTestimonials: {
    src: unsplash("1554284126-aa88f22d8b74"),
    alt: "Hands gripping a barbell, black and white",
    position: "50% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
  pageContact: {
    src: unsplash("1521805103424-d8f8430e8933"),
    alt: "Barbell plate resting on a gym floor, black and white",
    position: "50% 50%",
    placeholder: true,
    credit: "Unsplash",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
