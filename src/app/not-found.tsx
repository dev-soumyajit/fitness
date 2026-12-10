import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] items-center bg-ink pt-28 pb-16">
      <div className="shell">
        <Eyebrow accent>Error 404</Eyebrow>
        <h1 className="type-display mt-8 text-[clamp(3.5rem,12vw,13rem)]">
          <span className="block">Off</span>
          <span className="text-outline-bone block">the</span>
          <span className="block">
            program<span className="text-lime">.</span>
          </span>
        </h1>
        <p className="type-lead mt-10 max-w-md text-bone/75">
          This page doesn&apos;t exist. Let&apos;s get you back on track.
        </p>
        <div className="mt-10">
          <Button href="/" size="lg">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
