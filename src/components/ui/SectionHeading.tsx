import type { ReactNode } from "react";
import { TextReveal } from "@/components/animations/TextReveal";
import { cn, pad } from "@/lib/utils";

/** Small uppercase section identifier, e.g. "(03) — Meet your trainer". */
export function Eyebrow({
  index,
  children,
  className,
  accent = false,
}: {
  index?: number;
  children: ReactNode;
  className?: string;
  accent?: boolean;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-mute", className)}>
      {index !== undefined && (
        <span className={cn("tabular-nums", accent ? "text-lime" : "text-bone")}>({pad(index)})</span>
      )}
      <span aria-hidden className="h-px w-8 bg-line-strong" />
      <span>{children}</span>
    </p>
  );
}

type SectionHeadingProps = {
  index?: number;
  eyebrow: ReactNode;
  title: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  titleClassName?: string;
  /** Extra element placed beside the eyebrow (e.g. a placeholder tag). */
  aside?: ReactNode;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  as = "h2",
  className,
  titleClassName,
  aside,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6 md:gap-8", className)}>
      <div className="flex flex-wrap items-center gap-4">
        <Eyebrow index={index} accent>
          {eyebrow}
        </Eyebrow>
        {aside}
      </div>
      <TextReveal as={as} className={cn("type-h2 text-balance", titleClassName)}>
        {title}
      </TextReveal>
    </div>
  );
}
