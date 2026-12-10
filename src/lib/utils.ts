import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes without conflicts (shadcn/ui convention). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Zero-pad an index for editorial numbering: 1 → "01". */
export function pad(n: number, length = 2) {
  return String(n).padStart(length, "0");
}
