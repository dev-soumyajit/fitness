import { SHOW_PLACEHOLDER_MARKERS } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Visible marker for content that has not been verified against the real
 * Tusked Fit website. Every unverified fact on the site renders one of these
 * until it is replaced. See src/lib/content.ts.
 */
export function PlaceholderTag({
  label = "Placeholder",
  className,
  show = true,
}: {
  label?: string;
  className?: string;
  /** Pass `!item.verified` to only mark unverified items. */
  show?: boolean;
}) {
  if (!SHOW_PLACEHOLDER_MARKERS || !show) return null;
  return (
    <span
      title="Placeholder content: replace with verified Tusked Fit information (src/lib/content.ts)"
      className={cn(
        "inline-flex items-center gap-1.5 border border-dashed border-lime/60 bg-ink/70 px-2 py-1 font-display text-[0.625rem] font-medium leading-none tracking-[0.18em] text-lime uppercase backdrop-blur-sm",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-lime" aria-hidden />
      {label}
    </span>
  );
}
