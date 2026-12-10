"use client";

import { ArrowLeft, Check } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/animations";
import { bookingForm } from "@/lib/content";
import { submitEnquiry, type EnquiryErrors } from "@/lib/booking";
import { cn, pad } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type WizardData = {
  goal: string;
  experience: string;
  availability: string[];
  name: string;
  email: string;
  phone: string;
  message: string;
};

const LAST = bookingForm.steps.length - 1;

const fieldBase =
  "w-full border-b border-line-strong bg-transparent py-3 text-base text-bone placeholder:text-mute/60 transition-colors duration-300 outline-none focus:border-lime focus-visible:outline-none aria-[invalid=true]:border-red-400";

/** Selectable tile backed by a real (visually hidden) radio/checkbox input. */
function Tile({
  type,
  name,
  value,
  checked,
  onChange,
  children,
}: {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label
      className={cn(
        "group relative flex cursor-pointer items-center justify-between gap-4 border px-5 py-4 transition-colors duration-300",
        "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime",
        checked ? "border-lime bg-lime/10" : "border-line-strong hover:border-bone/50",
      )}
    >
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span className="text-[0.9375rem] text-bone">{children}</span>
      <span
        aria-hidden
        className={cn(
          "grid size-6 shrink-0 place-items-center border transition-colors duration-300",
          type === "radio" ? "rounded-full" : "rounded-[3px]",
          checked ? "border-lime bg-lime text-brand-ink" : "border-line-strong",
        )}
      >
        {checked && <Check className="size-3.5" strokeWidth={3} />}
      </span>
    </label>
  );
}

/**
 * Four-step booking flow for the modal: goal → experience → availability →
 * details. Frontend only; submission goes through lib/booking.ts.
 */
export function BookingWizard({ defaultGoal = "", onDone }: { defaultGoal?: string; onDone?: () => void }) {
  const uid = useId();
  const [step, setStep] = useState(defaultGoal ? 1 : 0);
  const [data, setData] = useState<WizardData>({
    goal: defaultGoal,
    experience: "",
    availability: [],
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const direction = useRef<1 | -1>(1);
  const mounted = useRef(false);

  // Slide each new step in and move focus to its question for screen readers.
  useGSAP(
    () => {
      if (!mounted.current) {
        mounted.current = true;
        return;
      }
      heading.current?.focus({ preventScroll: true });
      if (prefersReducedMotion()) return;
      gsap.from(panel.current, { x: 28 * direction.current, autoAlpha: 0, duration: 0.55, ease: "power3.out" });
    },
    { dependencies: [step, status], scope: panel },
  );

  const update = <K extends keyof WizardData>(key: K, value: WizardData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const go = (next: number) => {
    direction.current = next > step ? 1 : -1;
    setStep(next);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Per-step requirements.
    if (step === 0 && !data.goal) return setErrors({ goal: "Pick the option closest to your goal." });
    if (step === 1 && !data.experience) return setErrors({ experience: "Choose the closest match." });
    if (step < LAST) return go(step + 1);

    setStatus("submitting");
    const result = await submitEnquiry(data);
    if (result.ok) {
      setStatus("success");
      return;
    }
    setStatus("idle");
    const nextErrors = result.errors ?? {};
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first === "goal") go(0);
    else if (first) document.getElementById(`${uid}-${first}`)?.focus();
  }

  if (status === "success") {
    return (
      <div ref={panel} className="flex flex-col items-start gap-5 py-4" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-lime text-brand-ink">
          <Check className="size-6" strokeWidth={2.5} aria-hidden />
        </span>
        <h3 ref={heading} tabIndex={-1} className="type-h3 outline-none">
          {bookingForm.success.title}
        </h3>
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

  const questions = [
    bookingForm.questions.goal,
    bookingForm.questions.experience,
    bookingForm.questions.availability,
    bookingForm.questions.details,
  ];

  const errorText = (key: keyof EnquiryErrors) =>
    errors[key] ? (
      <p id={`${uid}-${key}-error`} role="alert" className="mt-3 text-sm text-red-400">
        {errors[key]}
      </p>
    ) : null;

  const textField = (key: "name" | "email" | "phone" | "message", label: string, props: object = {}) => (
    <div>
      <label htmlFor={`${uid}-${key}`} className="eyebrow block text-mute">
        {label}
      </label>
      {key === "message" ? (
        <textarea
          id={`${uid}-${key}`}
          rows={2}
          value={data[key]}
          onChange={(e) => update(key, e.target.value)}
          className={cn(fieldBase, "resize-none")}
        />
      ) : (
        <input
          id={`${uid}-${key}`}
          value={data[key]}
          onChange={(e) => update(key, e.target.value)}
          aria-invalid={errors[key] ? true : undefined}
          aria-describedby={errors[key] ? `${uid}-${key}-error` : undefined}
          className={fieldBase}
          {...props}
        />
      )}
      {errorText(key)}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Progress */}
      <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Booking steps">
        {bookingForm.steps.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-2.5">
            <span className="relative block h-[2px] overflow-hidden bg-line-strong">
              <span
                className={cn(
                  "absolute inset-0 origin-left bg-lime transition-transform duration-700 ease-[var(--ease-expo)]",
                  i <= step ? "scale-x-100" : "scale-x-0",
                )}
              />
            </span>
            <span className={cn("eyebrow hidden sm:block", i === step ? "text-bone" : "text-mute")}>
              {pad(i + 1)} {label}
            </span>
          </li>
        ))}
      </ol>

      <div ref={panel} className="min-h-[19rem]">
        <p className="eyebrow mb-3 text-mute sm:hidden">
          Step {step + 1} of {bookingForm.steps.length}
        </p>
        <h3 ref={heading} tabIndex={-1} className="type-h3 mb-7 outline-none" id={`${uid}-question`}>
          {questions[step]}
        </h3>

        {step === 0 && (
          <fieldset aria-labelledby={`${uid}-question`}>
            <div className="grid gap-3 sm:grid-cols-2">
              {bookingForm.goals.map((goal) => (
                <Tile
                  key={goal}
                  type="radio"
                  name={`${uid}-goal`}
                  value={goal}
                  checked={data.goal === goal}
                  onChange={() => update("goal", goal)}
                >
                  {goal}
                </Tile>
              ))}
            </div>
            {errorText("goal")}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset aria-labelledby={`${uid}-question`}>
            <div className="grid gap-3">
              {bookingForm.experience.map((level) => (
                <Tile
                  key={level}
                  type="radio"
                  name={`${uid}-experience`}
                  value={level}
                  checked={data.experience === level}
                  onChange={() => update("experience", level)}
                >
                  {level}
                </Tile>
              ))}
            </div>
            {errorText("experience")}
          </fieldset>
        )}

        {step === 2 && (
          <fieldset aria-labelledby={`${uid}-question`} aria-describedby={`${uid}-avail-hint`}>
            <p id={`${uid}-avail-hint`} className="-mt-4 mb-6 text-sm text-mute">
              Select all that apply (optional).
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {bookingForm.availability.map((slot) => {
                const checked = data.availability.includes(slot);
                return (
                  <Tile
                    key={slot}
                    type="checkbox"
                    name={`${uid}-availability`}
                    value={slot}
                    checked={checked}
                    onChange={() =>
                      update(
                        "availability",
                        checked ? data.availability.filter((s) => s !== slot) : [...data.availability, slot],
                      )
                    }
                  >
                    {slot}
                  </Tile>
                );
              })}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <div className="grid gap-7">
            <p className="flex flex-wrap gap-2 text-xs">
              {[data.goal, data.experience, ...data.availability].filter(Boolean).map((chip) => (
                <span key={chip} className="border border-line-strong px-2.5 py-1 text-bone/80">
                  {chip}
                </span>
              ))}
            </p>
            <div className="grid gap-7 sm:grid-cols-2">
              {textField("name", "Name *", { type: "text", autoComplete: "name" })}
              {textField("email", "Email *", { type: "email", autoComplete: "email", inputMode: "email" })}
            </div>
            {textField("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
            {textField("message", "Anything we should know? (optional)")}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mt-10 flex flex-col-reverse gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="eyebrow inline-flex items-center gap-2 self-start text-mute transition-colors hover:text-bone"
          >
            <ArrowLeft className="size-3.5" aria-hidden /> Back
          </button>
        ) : (
          <span />
        )}
        <Button type="submit" size="md" magnetic={false} disabled={status === "submitting"}>
          {step < LAST ? "Continue" : status === "submitting" ? "Sending…" : "Send request"}
        </Button>
      </div>
    </form>
  );
}
