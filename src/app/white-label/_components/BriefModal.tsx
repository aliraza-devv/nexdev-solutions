"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

import BriefForm from "./BriefForm";
import { BRIEF_HREF, DISPLAY_FONT } from "./constants";

// Opens the brief form in a window when any "Send a brief" link on the page is
// clicked. The links are normal links, so without JavaScript, or in a new tab,
// they open the form's own page instead. The form stays in place when the
// window closes, so nothing typed is lost.
export default function BriefModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    let overflow = "";

    const onClick = (event: MouseEvent) => {
      const plain = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
      const link = event.target instanceof Element ? event.target.closest(`a[href="${BRIEF_HREF}"]`) : null;
      if (!link || !plain || el.open) return;
      event.preventDefault();
      el.showModal();
      window.__lenis?.stop();
      overflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    };
    const onClose = () => {
      window.__lenis?.start();
      document.body.style.overflow = overflow;
    };

    // Capture phase, so the link's own page change never starts.
    document.addEventListener("click", onClick, true);
    el.addEventListener("close", onClose);
    return () => {
      document.removeEventListener("click", onClick, true);
      el.removeEventListener("close", onClose);
      if (el.open) onClose();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="brief-title"
      data-lenis-prevent=""
      // A click on the dark area around the window lands on the dialog itself.
      onClick={(event) => event.target === event.currentTarget && close()}
      className="wl-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-[680px] overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-[#0A0A0E] backdrop:bg-[#0A0A0E]/75"
    >
      <div className="relative p-6 sm:p-9">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#0A0A0E]/15 bg-white transition-colors duration-300 hover:border-[#0A0A0E]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C45FD] sm:right-8 sm:top-8"
        >
          <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
        <BriefForm
          titleId="brief-title"
          intro={
            <div className="mb-6 pr-14">
              <h2 id="brief-title" className="text-[28px] leading-tight tracking-tight sm:text-[34px]" style={DISPLAY_FONT}>
                Tell us about the <span className="italic text-[#5C45FD]">project.</span>
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#0A0A0E]/70">
                Want an NDA first? Leave your client&apos;s name out and say so below.
              </p>
            </div>
          }
        />
      </div>
    </dialog>
  );
}
