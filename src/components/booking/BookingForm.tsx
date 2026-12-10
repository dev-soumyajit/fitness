"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { bookingForm } from "@/lib/content";
import { submitEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/booking";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success";

type BookingFormProps = {
  defaultGoal?: string;
  className?: string;
  onDone?: () => void;
};

const fieldBase =
  "w-full border-b border-line-strong bg-transparent py-3 text-base text-bone placeholder:text-mute/60 transition-colors duration-300 outline-none focus:border-lime focus-visible:outline-none aria-[invalid=true]:border-red-400";

/**
 * Frontend-only enquiry form. Validation and submission go through
 * lib/booking.ts so a real backend can be wired in without UI changes.
 */
export function BookingForm({ defaultGoal = "", className, onDone }: BookingFormProps) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const input: EnquiryInput = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      goal: String(data.get("goal") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    setStatus("submitting");
    const result = await submitEnquiry(input);
    if (result.ok) {
      setErrors({});
      setStatus("success");
      return;
    }
    setErrors(result.errors ?? {});
    setStatus("idle");
    const firstInvalid = Object.keys(result.errors ?? {})[0];
    if (firstInvalid) document.getElementById(`${uid}-${firstInvalid}`)?.focus();
  }

  if (status === "success") {
    return (
      <div className={cn("flex flex-col items-start gap-5 py-6", className)} role="status">
        <span className="grid size-14 place-items-center rounded-full bg-lime text-brand-ink">
          <Check className="size-6" strokeWidth={2.5} aria-hidden />
        </span>
        <h3 className="type-h3">{bookingForm.success.title}</h3>
        <p className="max-w-md text-mute">{bookingForm.success.body}</p>
        {onDone && (
          <button
            type="button"
            onClick={onDone}
            className="eyebrow mt-2 border-b border-bone pb-1 text-bone transition-colors hover:border-lime hover:text-lime"
          >
            Close
          </button>
        )}
      </div>
    );
  }

  const field = (name: keyof EnquiryInput) => ({
    id: `${uid}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
  });

  const error = (name: keyof EnquiryInput) =>
    errors[name] ? (
      <p id={`${uid}-${name}-error`} className="mt-2 text-sm text-red-400">
        {errors[name]}
      </p>
    ) : null;

  const label = "eyebrow block text-mute";

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("grid gap-7", className)}>
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>
            Name *
          </label>
          <input {...field("name")} type="text" autoComplete="name" className={fieldBase} required />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>
            Email *
          </label>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            className={fieldBase}
            required
          />
          {error("email")}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-phone`} className={label}>
            Phone <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input {...field("phone")} type="tel" autoComplete="tel" className={fieldBase} />
        </div>
        <div>
          <label htmlFor={`${uid}-goal`} className={label}>
            I&apos;m interested in *
          </label>
          <select
            {...field("goal")}
            defaultValue={defaultGoal}
            className={cn(fieldBase, "appearance-none bg-[length:12px] bg-[right_center] bg-no-repeat pr-6")}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%23999' stroke-width='1.5'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E\")",
            }}
            required
          >
            <option value="" disabled className="bg-charcoal">
              Select an option
            </option>
            {bookingForm.goals.map((goal) => (
              <option key={goal} value={goal} className="bg-charcoal">
                {goal}
              </option>
            ))}
          </select>
          {error("goal")}
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className={label}>
          Anything we should know? <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <textarea {...field("message")} rows={3} className={cn(fieldBase, "resize-none")} />
      </div>

      <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-mute">{bookingForm.demoNotice}</p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-lime px-8 font-display text-sm font-semibold uppercase tracking-[0.12em] text-brand-ink transition-[background-color,opacity] duration-300 hover:bg-bone disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Send request"}
          <ArrowUpRight
            className="size-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </button>
      </div>
    </form>
  );
}
