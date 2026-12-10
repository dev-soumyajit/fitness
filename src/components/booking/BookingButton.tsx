"use client";

import { Button } from "@/components/ui/Button";
import { useBooking } from "./BookingProvider";

type BookingButtonProps = {
  children: React.ReactNode;
  goal?: string;
  variant?: "primary" | "light" | "outline" | "ink";
  size?: "md" | "lg";
  className?: string;
};

/** A Button that opens the frontend-only booking modal. Safe to use from Server Components. */
export function BookingButton({ children, goal, ...rest }: BookingButtonProps) {
  const { openBooking } = useBooking();
  return (
    <Button {...rest} onClick={() => openBooking(goal)}>
      {children}
    </Button>
  );
}
