"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { TransitionLink } from "@/components/layout/PageTransition";
import { useMagnetic } from "@/components/animations/useMagnetic";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline" | "ink";
type Size = "md" | "lg";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Show the animated arrow. */
  arrow?: boolean;
  magnetic?: boolean;
};

type LinkProps = CommonProps & { href: string; onClick?: never; type?: never };
type ActionProps = CommonProps & {
  href?: never;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  type?: "button" | "submit";
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className" | "onClick" | "type">;

export type ButtonProps = LinkProps | ActionProps;

const variants: Record<Variant, { base: string; fill: string; hoverText: string }> = {
  primary: { base: "bg-lime text-brand-ink", fill: "bg-brand-bone", hoverText: "" },
  light: { base: "bg-brand-bone text-brand-ink", fill: "bg-lime", hoverText: "" },
  // For use on lime surfaces (e.g. the bootcamp ticket).
  ink: {
    base: "bg-brand-ink text-brand-bone",
    fill: "bg-brand-bone",
    hoverText: "group-hover:text-brand-ink group-focus-visible:text-brand-ink",
  },
  outline: {
    base: "border border-line-strong text-bone",
    fill: "bg-bone",
    hoverText: "group-hover:text-ink group-focus-visible:text-ink",
  },
};

const sizes: Record<Size, string> = {
  md: "h-12 gap-3 px-6 text-[0.6875rem]",
  lg: "h-14 gap-4 px-8 text-xs sm:h-16 sm:px-9",
};

/**
 * Primary CTA: background fill sweep, rolling label, arrow swap and a subtle
 * magnetic pull on desktop. Renders a TransitionLink when `href` is set.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  arrow = true,
  magnetic = true,
  ...rest
}: ButtonProps) {
  const root = useRef<HTMLElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  useMagnetic(root, { strength: magnetic ? 0.25 : 0, inner });

  const v = variants[variant];
  const classes = cn(
    "group relative isolate inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-display font-semibold uppercase tracking-[0.16em] whitespace-nowrap select-none",
    v.base,
    sizes[size],
    className,
  );

  const content = (
    <>
      {/* Fill sweep */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-[-15%] top-full -z-10 h-[230%] rounded-[50%] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-[72%] group-focus-visible:-translate-y-[72%]",
          v.fill,
        )}
      />
      <span ref={inner} className={cn("relative flex items-center gap-[inherit] transition-colors duration-500", v.hoverText)}>
        {/* Rolling label */}
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden
            className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0"
          >
            {children}
          </span>
        </span>
        {arrow && (
          <span aria-hidden className="relative block size-4 overflow-hidden">
            <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-full group-hover:-translate-y-full" />
            <ArrowUpRight className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        )}
      </span>
    </>
  );

  if (rest.href !== undefined && /^https?:\/\//.test(rest.href)) {
    return (
      <a
        href={rest.href}
        target="_blank"
        rel="noopener noreferrer"
        ref={root as React.Ref<HTMLAnchorElement>}
        className={classes}
      >
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  if (rest.href !== undefined) {
    return (
      <TransitionLink
        href={rest.href}
        ref={root as React.Ref<HTMLAnchorElement>}
        className={classes}
      >
        {content}
      </TransitionLink>
    );
  }

  const { type = "button", ...buttonProps } = rest;

  return (
    <button ref={root as React.Ref<HTMLButtonElement>} type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
