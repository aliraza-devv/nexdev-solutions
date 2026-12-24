import Image from "next/image";
import Link from "next/link";
import { FileText, Layers, Receipt, UserCheck } from "lucide-react";

import { pageMetadata } from "@/lib/page-meta";
import CalendarEmbed from "../../book-call/CalendarEmbed";
import { BOOKING_HREF, BRIEF_HREF, BRIEF_LABEL, DISPLAY_FONT } from "../_components/constants";
import { SADDAM_QUOTE, SADDAM_VIDEO } from "../_components/data";
import { SADDAM, partnerCalLink } from "../_components/facts";
import { WithFills } from "../_components/Fill";
import "../_components/white-label.css";

export const metadata = pageMetadata("/white-label/book-call");

const COVERS = [
  { icon: Layers, text: "The work you have coming in" },
  { icon: UserCheck, text: "Which parts we'd take on" },
  { icon: FileText, text: "How it runs under your name" },
  { icon: Receipt, text: "How you get a fixed quote" },
];

const ANSWERS = [
  {
    q: "Is it a sales pitch?",
    a: "No. We talk about your projects and how your team works. If we're not the right fit, we'll tell you on the call.",
  },
  {
    q: "What happens after the call?",
    a: "You get a fixed written quote for one paid pilot project. After that you choose: go monthly, or keep sending projects one at a time.",
  },
  {
    q: "Is it safe to share client details?",
    a: "We sign an NDA before you share a single brief. Until then, leave the client's name out.",
  },
];

// The booking page for agencies: the same calendar as /book-call, with words
// written for them. As on /book-call there is no navigation and the logo is not
// a link. The only other way forward is the short brief form.
export default function PartnerBookingPage() {
  return (
    <main className="wl-page relative min-h-screen bg-white text-[#0A0A0E]">
      <div className="mx-auto max-w-[1280px] px-6 pt-6 md:px-12 md:pt-8">
        <div className="relative h-7 w-36 md:h-8 md:w-40">
          <Image
            src="/assets/nexdev-full-logo-black.png"
            alt="NeXDev Solutions"
            fill
            sizes="(min-width: 768px) 160px, 144px"
            className="object-contain object-left"
            priority
          />
        </div>
      </div>

      {/* Phones: heading, calendar, then what the call covers. From 1280px up
          the words sit on the left and the calendar on the right. */}
      <section className="rise-in mx-auto grid max-w-[1280px] gap-x-14 px-6 pt-8 md:px-12 md:pt-12 xl:grid-cols-[320px_minmax(0,1fr)] xl:grid-rows-[auto_1fr]">
        <div className="mx-auto w-full max-w-[850px] xl:mx-0">
          <h1
            className="text-balance leading-[1.08] tracking-tight"
            style={{ ...DISPLAY_FONT, fontSize: "clamp(32px, 4vw, 46px)" }}
          >
            Book your <span className="italic text-[#5C45FD]">partner</span> call
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#0A0A0E]/70">
            30 minutes on video, with the founder.
          </p>
        </div>

        <div className="mx-auto mt-7 w-full max-w-[850px] xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-0">
          <p className="mb-4 text-lg leading-relaxed text-[#0A0A0E]/80">
            Bring one real project if you have one. We&apos;ll scope it on the call.
          </p>
          {/* Until the partner event link is set in facts.ts, this shows the
              general discovery call that /book-call uses. */}
          <CalendarEmbed cameFrom={BOOKING_HREF} calLink={partnerCalLink()} />
          <p className="mt-5 text-base text-[#0A0A0E]/70">
            Not ready for a call?{" "}
            <Link
              href={BRIEF_HREF}
              data-track="cta"
              data-track-location="partner_booking_brief"
              className="font-semibold text-[#4a36e0] underline underline-offset-4"
            >
              {BRIEF_LABEL}
            </Link>
          </p>
        </div>

        <div className="mx-auto mt-12 w-full max-w-[850px] xl:mx-0 xl:mt-9">
          <h2 className="text-xl tracking-tight" style={DISPLAY_FONT}>
            What we&apos;ll cover
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {COVERS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5C45FD]/[0.08] text-[#5C45FD]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="text-base text-[#0A0A0E]/80">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-16 md:px-12 lg:pb-28 lg:pt-24">
        <div className="mx-auto grid max-w-[850px] gap-10 rounded-3xl bg-[#F1F0F7] p-7 md:p-10 lg:max-w-none lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:p-14">
          <figure className="flex flex-col gap-6 sm:flex-row sm:items-center lg:flex-col lg:items-start">
            {SADDAM_VIDEO ? (
              <Image
                src={SADDAM_VIDEO.poster}
                alt=""
                width={480}
                height={853}
                sizes="96px"
                className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top"
              />
            ) : null}
            <div>
              <blockquote className="text-balance text-xl leading-snug tracking-tight lg:text-2xl" style={DISPLAY_FONT}>
                &ldquo;{SADDAM_QUOTE}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-[15px] leading-relaxed text-[#0A0A0E]/70">
                <span className="font-semibold text-[#0A0A0E]">
                  <WithFills text={SADDAM.name} />
                </span>
                {SADDAM.role ? `, ${SADDAM.role}` : null}
              </figcaption>
            </div>
          </figure>

          <dl className="space-y-8">
            {ANSWERS.map(({ q, a }) => (
              <div key={q}>
                <dt className="text-xl tracking-tight" style={DISPLAY_FONT}>
                  {q}
                </dt>
                <dd className="mt-2 max-w-[60ch] text-base leading-relaxed text-[#0A0A0E]/70">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
