"use client";

import type { CSSProperties, Ref } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

import { BRIEF_HREF, DISPLAY_FONT } from "./constants";
import { FACTS } from "./facts";
import { WithFills } from "./Fill";
import { Accent, PartnerCTA } from "./shared";

const after = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

// What an agency sees once their brief is sent. It takes the place of the whole
// form, heading included: the promise first, then the one next step.
export default function BriefSent({
  ref,
  titleAs: Title,
  titleId,
  onAgain,
}: {
  ref?: Ref<HTMLDivElement>;
  titleAs: "h1" | "h2";
  titleId?: string;
  onAgain: () => void;
}) {
  return (
    <div ref={ref} tabIndex={-1} role="status" data-brief-sent="" className="outline-none">
      <Title
        id={titleId}
        className="wl-enter pr-7 text-[clamp(24px,7.2vw,40px)] leading-[1.15] tracking-tight"
        style={DISPLAY_FONT}
      >
        <span className="block whitespace-nowrap">
          Brief received.{" "}
          <span
            className="wl-pop ml-[0.1em] inline-flex h-[0.86em] w-[0.86em] items-center justify-center rounded-full bg-[#5C45FD] align-[0.1em] text-white"
            aria-hidden="true"
          >
            <Check className="h-[0.52em] w-[0.52em]" strokeWidth={3} />
          </span>
        </span>{" "}
        <span className="block">
          Quote within{" "}
          <Accent>
            <span className="whitespace-nowrap">
              <WithFills text={`${FACTS.quoteHours} hours.`} />
            </span>
          </Accent>
        </span>
      </Title>
      <p className="wl-enter mt-4 max-w-[30rem] text-lg leading-relaxed text-[#0A0A0E]/70" style={after(0.08)}>
        We&apos;ll email it to you, fixed and in writing, so you can price it for your client right away.
      </p>

      <div
        className="wl-enter mt-8 grid gap-5 overflow-hidden rounded-2xl bg-[#F1F0F7] p-6 sm:grid-cols-[1fr_38%] sm:gap-0 sm:p-0"
        style={after(0.16)}
      >
        <div className="relative h-16 w-16 overflow-hidden rounded-full sm:order-last sm:h-auto sm:w-auto sm:rounded-none">
          <Image
            src="/assets/white-label/founder.webp"
            alt="Ali Raza, founder of NeXDev Solutions"
            fill
            sizes="(min-width: 640px) 240px, 64px"
            className="object-cover object-top"
          />
        </div>
        <div className="sm:py-8 sm:pl-8 sm:pr-6">
          <p className="text-2xl leading-tight tracking-tight" style={DISPLAY_FONT}>
            Client in a hurry?
          </p>
          <p className="mt-2.5 text-base leading-relaxed text-[#0A0A0E]/75">
            Talk it through with Ali, our founder. In 30 minutes you&apos;ll know if we can take it on, and how fast.
          </p>
          <PartnerCTA location="partner_brief_sent" className="mt-5 w-full sm:w-auto" />
        </div>
      </div>

      <p className="wl-enter mt-5 text-[15px] text-[#0A0A0E]/70" style={after(0.24)}>
        More than one project?{" "}
        <a
          href={BRIEF_HREF}
          onClick={(event) => {
            event.preventDefault();
            onAgain();
          }}
          className="inline-block py-1 font-semibold text-[#4a36e0] underline-offset-4 hover:underline"
        >
          Send another brief
        </a>
      </p>
    </div>
  );
}
