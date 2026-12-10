/**
 * Booking / enquiry service — UI PHASE 1 MOCK.
 *
 * No network request is made and no data leaves the browser. When the backend
 * exists, replace the body of `submitEnquiry` with a real call (route handler,
 * server action or booking provider) and keep the same signature so the UI
 * components need no changes.
 */
export type EnquiryInput = {
  name: string;
  email: string;
  phone?: string;
  goal: string;
  experience?: string;
  availability?: string[];
  message?: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export type EnquiryResult =
  | { ok: true }
  | { ok: false; errors?: EnquiryErrors; message?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!input.name.trim()) errors.name = "Please tell us your name.";
  if (!input.email.trim()) errors.email = "We need an email to reply to.";
  else if (!EMAIL.test(input.email.trim())) errors.email = "That email doesn't look quite right.";
  if (!input.goal) errors.goal = "Pick the option closest to your goal.";
  return errors;
}

export async function submitEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  const errors = validateEnquiry(input);
  if (Object.keys(errors).length) return { ok: false, errors };

  // Simulated latency so loading states can be designed and tested.
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { ok: true };
}
