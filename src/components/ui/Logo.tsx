import Image from "next/image";
import { brand, site } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Navbar logo: the real Tusked elephant / Africa mark (from the client's
 * existing logo) beside a typographic wordmark. Swap the mark for an official
 * SVG when the designer's source files are available.
 */
export function Logo({ className, showMark = true }: { className?: string; showMark?: boolean }) {
  const [first, second] = site.wordmark;
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {showMark && (
        <Image
          src={brand.logo.mark}
          alt=""
          width={272}
          height={255}
          unoptimized
          loading="eager"
          className="h-8 w-auto shrink-0"
        />
      )}
      <span className="inline-flex items-baseline font-display text-[1.0625rem] leading-none font-bold tracking-[-0.04em] uppercase">
        {first}
        <span aria-hidden className="mx-[0.18em] inline-block size-[0.32em] translate-y-[-0.05em] bg-lime" />
        <span className="sr-only"> </span>
        {second}
      </span>
    </span>
  );
}
