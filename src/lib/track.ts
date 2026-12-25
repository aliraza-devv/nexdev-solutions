// Thin bridge from React code to public/tracking.js. Success points that
// event delegation cannot observe (a fetch resolving, Cal.com confirming a
// booking) dispatch one of these window events and tracking.js turns it into
// the dataLayer push. The parameter types are fixed string unions on purpose,
// so no name, email, phone number or message text can be passed through.
// The event names below must match the ones in public/tracking.js.
// partner_ names come from the white-label pages, so agencies can be told apart.
export type FormName = "qualify" | "book_call" | "review_request" | "partner_call" | "partner_brief";
type LeadType = "nurture" | "booked_call" | "brief";

export function emitGenerateLead(formName: FormName, leadType: LeadType): void {
  window.dispatchEvent(
    new CustomEvent("nexdev:generate_lead", {
      detail: { form_name: formName, lead_type: leadType },
    }),
  );
}

// The white-label page's brief form, after the server confirmed the email went out.
export function emitBriefSubmit(): void {
  window.dispatchEvent(new CustomEvent("nexdev:brief_submit"));
}

export function emitQualifyComplete(qualified: boolean): void {
  window.dispatchEvent(
    new CustomEvent("nexdev:qualify_complete", { detail: { qualified } }),
  );
}
