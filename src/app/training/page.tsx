import type { Metadata } from "next";
import { pages } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { ProgramList } from "@/components/training/ProgramList";
import { BookingCTA } from "@/components/home/BookingCTA";

export const metadata: Metadata = {
  title: "Training",
  description: pages.training.intro,
};

export default function TrainingPage() {
  const page = pages.training;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} image={page.image} />
      <ProgramList />
      <BookingCTA />
    </>
  );
}
