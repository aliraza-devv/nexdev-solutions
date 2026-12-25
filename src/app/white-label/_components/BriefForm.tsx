"use client";

import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HONEYPOT, LIMITS, PLATFORMS, parseBriefInput, type BriefErrors, type BriefField } from "@/lib/brief-input";
import { emitBriefSubmit, emitGenerateLead } from "@/lib/track";
import { cn } from "@/lib/utils";

import BriefSent from "./BriefSent";
import { DISPLAY_FONT } from "./constants";
import { FACTS } from "./facts";
import { WithFills } from "./Fill";

const INBOX = "info@nexdevsolutions.net";

type Status = "idle" | "sending" | "sent" | "check" | "error";

const FIELDS: {
  name: BriefField;
  label: string;
  optional?: boolean;
  hint?: string;
  wide?: boolean;
  props?: React.InputHTMLAttributes<HTMLInputElement>;
}[] = [
  { name: "name", label: "Your name", props: { autoComplete: "name" } },
  { name: "email", label: "Work email", props: { type: "email", autoComplete: "email" } },
  { name: "website", label: "Agency website", wide: true, props: { inputMode: "url", autoComplete: "url", autoCapitalize: "none", spellCheck: false } },
  { name: "need", label: "What does your client need?", wide: true },
  { name: "platform", label: "Platform", optional: true },
  { name: "deadline", label: "Deadline", optional: true },
  { name: "links", label: "Links or files", optional: true, wide: true, hint: "Paste a link to a doc, folder or Figma file.", props: { inputMode: "url", autoCapitalize: "none", spellCheck: false } },
];

const CONTROL =
  "w-full rounded-2xl border bg-white px-4 py-3 text-base text-[#0A0A0E] outline-none transition-[border-color,box-shadow] duration-200 focus:border-[#5C45FD] focus:ring-4 focus:ring-[#5C45FD]/15";

// The "Send a brief" form, in a window on the white-label page and on its own
// page. With JavaScript it checks and sends in place. Without it, the browser
// checks the fields and posts to the same address (see /api/brief).
export default function BriefForm({
  initialStatus = "idle",
  intro,
  titleAs = "h2",
  titleId,
}: {
  initialStatus?: Status;
  /** The heading above the form. It goes once the brief is sent (see BriefSent). */
  intro: React.ReactNode;
  titleAs?: "h1" | "h2";
  titleId?: string;
}) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const [errors, setErrors] = useState<BriefErrors>({});
  // The browser's own messages only step aside once ours can take over.
  const [ready, setReady] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => setReady(true), []);
  // Sending swaps the whole form for a shorter screen, so start that one at its top.
  useEffect(() => {
    const screen = status === "sent" ? done.current : null;
    if (!screen) return;
    screen.focus({ preventScroll: true });
    (screen.closest("dialog") ?? window).scrollTo(0, 0);
  }, [status]);

  const startAgain = () => {
    flushSync(() => setStatus("idle"));
    form.current?.querySelector<HTMLElement>(`[name="${FIELDS[0].name}"]`)?.focus();
  };

  const showErrors = (next: BriefErrors) => {
    setErrors(next);
    setStatus("check");
    const first = FIELDS.find(({ name }) => next[name]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const body = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = parseBriefInput(body);
    if ("errors" in parsed) return showErrors(parsed.errors);

    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        emitBriefSubmit();
        emitGenerateLead("partner_brief", "brief");
        return setStatus("sent");
      }
      const data = (await res.json().catch(() => ({}))) as { errors?: BriefErrors };
      if (data.errors) return showErrors(data.errors);
    } catch {
      // Offline or blocked: the message below covers it.
    }
    setStatus("error");
  }

  if (status === "sent") {
    return <BriefSent ref={done} titleAs={titleAs} titleId={titleId} onAgain={startAgain} />;
  }

  return (
    <form ref={form} action="/api/brief" method="post" noValidate={ready} onSubmit={onSubmit} data-track-form="partner_brief">
      {intro}
      <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
        {FIELDS.map(({ name, label, optional, hint, wide, props }) => {
          const inputId = `${id}-${name}`;
          const error = errors[name];
          const shared = {
            id: inputId,
            name,
            required: !optional,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined,
            className: cn(CONTROL, error ? "border-[#C62828]" : "border-[#0A0A0E]/25"),
          };
          return (
            <div key={name} className={cn(wide && "sm:col-span-2")}>
              <label htmlFor={inputId} className="mb-1.5 block text-[15px] font-semibold text-[#0A0A0E]">
                {label}
                {optional ? <span className="font-normal text-[#0A0A0E]/65"> (optional)</span> : null}
              </label>
              {name === "need" ? (
                <textarea {...shared} maxLength={LIMITS[name]} rows={3} className={cn(shared.className, "block min-h-[6rem] resize-y")} />
              ) : name === "platform" ? (
                <span className="relative block">
                  <select {...shared} defaultValue="" className={cn(shared.className, "appearance-none pr-11")}>
                    <option value="">Choose one</option>
                    {PLATFORMS.map((platform) => (
                      <option key={platform}>{platform}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0A0A0E]/60" aria-hidden="true" />
                </span>
              ) : (
                <input type="text" {...props} {...shared} maxLength={LIMITS[name]} />
              )}
              {hint && !error ? (
                <p id={`${inputId}-hint`} className="mt-1.5 text-sm text-[#0A0A0E]/65">
                  {hint}
                </p>
              ) : null}
              {error ? (
                <p id={`${inputId}-error`} className="mt-1.5 text-sm font-medium text-[#C62828]">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Hidden from people. See HONEYPOT. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-empty`}>Leave this empty</label>
        {/* The data attributes tell password managers to leave it alone. */}
        <input
          id={`${id}-empty`}
          name={HONEYPOT}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore=""
          data-bwignore=""
          data-lpignore="true"
          data-form-type="other"
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#5C45FD] px-7 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-[#5C45FD]/25 transition-[background-color,transform] duration-300 hover:bg-[#4a36e0] active:scale-[0.97] aria-disabled:opacity-70"
          style={DISPLAY_FONT}
        >
          {status === "sending" ? "Sending..." : "Send brief"}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </button>
        <p className="text-sm leading-relaxed text-[#0A0A0E]/70">
          <WithFills text={`We reply with a fixed written quote within ${FACTS.quoteHours} hours. Your details stay private.`} />
        </p>
      </div>

      <div role="alert" className="text-[15px] font-medium leading-relaxed text-[#C62828]">
        {status === "check" ? <p className="mt-5">Your brief isn&apos;t sent yet. Please check the fields and try again.</p> : null}
        {status === "error" ? (
          <p className="mt-5">
            Something went wrong, so your brief wasn&apos;t sent. Please try again, or email it to{" "}
            <a href={`mailto:${INBOX}`} className="underline underline-offset-2">
              {INBOX}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}
