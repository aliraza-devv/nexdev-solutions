"use client";

import { useRef } from "react";
import { cubicBezier, motion, useScroll, useTransform } from "framer-motion";

import { CONTAINER } from "./constants";
import { FACTS } from "./facts";
import { WithFills } from "./Fill";
import { BriefLink, DISPLAY_FONT, PartnerCTA, SplitHeading } from "./shared";

const STEPS = [
  {
    title: ["Talk for", "30 minutes"],
    body: "Tell us what's in your pipeline and how your team works. We'll tell you straight if we're a fit.",
  },
  {
    title: ["Give us one", "paid pilot"],
    body: "A real client project, quoted up front. Judge us on the work before you commit to anything more.",
  },
  {
    title: ["Choose how", "to continue"],
    body: "Go monthly for steady work, or keep sending projects one at a time.",
  },
];

// The two ways to continue after the pilot. They sit right under step 3.
const OPTIONS = [
  { title: "Per project", body: "Each project gets its own fixed quote. Best for changing workloads." },
  { title: "Monthly plan", body: "A set number of team hours each month, at a fixed price. Best for steady work." },
];

// The ring is drawn in a 1000 x 1000 box.
const LINE = 14;
const RADIUS = 498 - LINE / 2;

// Each step waits inside the ring, crosses it quickly, then settles.
const SLIDE = cubicBezier(0.7, 0, 0.3, 1);

// The stage stays on screen while you scroll past it. Each step slides into the
// ring while its line fills up, and the two options slide in under the last one.
// The scroll is turned into numbers here, and .wl-stage in white-label.css does
// the drawing. Without JavaScript, with less motion, or on a very short screen,
// the same list shows as three plain cards.
export default function Steps() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  // Which step is in the middle: 0, 1 or 2, with a rest at each one to read it.
  const at = useTransform(scrollYProgress, [0.115, 0.385, 0.545, 0.815], [0, 1, 1, 2], { ease: SLIDE });
  const ring = useTransform(scrollYProgress, [0, 0.97], [0, 1]);

  return (
    <section id="how-it-works" className="overflow-x-clip bg-white pt-14 text-[#0A0A0E] md:pt-16 lg:pt-20">
      <div className={CONTAINER}>
        <SplitHeading parts={["Try us on", { accent: "one project" }, "first."]} />
      </div>

      <div ref={track} className="wl-steps">
        <motion.div
          className="wl-stage"
          style={{ "--at": at } as unknown as React.CSSProperties}
        >
          <svg className="wl-ring" viewBox="0 0 1000 1000" fill="none" aria-hidden="true">
            <circle className="wl-ring-dots" cx="500" cy="500" r={RADIUS} pathLength={180} />
            <motion.circle
              cx="500"
              cy="500"
              r={RADIUS}
              stroke="#5C45FD"
              strokeWidth={LINE}
              transform="rotate(-90 500 500)"
              style={{ pathLength: ring }}
            />
          </svg>

          <ol className="wl-stage-steps">
            {STEPS.map((step, i) => (
              <li key={step.title[1]} style={{ "--i": i } as React.CSSProperties}>
                <span className="wl-step-number" style={DISPLAY_FONT} aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="wl-step-title" style={DISPLAY_FONT}>
                  {step.title[0]} <span>{step.title[1]}</span>
                </h3>
                <p className="wl-step-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>

      <div className="wl-steps-after pb-14 md:pb-16 lg:pb-20">
        <div className={CONTAINER}>
          <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2 md:gap-4" aria-label="Ways to continue">
            {OPTIONS.map((option) => (
              <li key={option.title} className="rounded-3xl border border-[#0A0A0E]/15 bg-white p-5">
                <p className="text-lg leading-tight tracking-tight" style={DISPLAY_FONT}>
                  {option.title}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#0A0A0E]/70">{option.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between lg:mt-12">
            <p className="text-lg leading-relaxed text-[#0A0A0E]/80">
              <WithFills text={`Get a fixed written quote within ${FACTS.quoteHours} hours.`} />
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 md:shrink-0 md:flex-nowrap">
              <PartnerCTA location="partner_pricing" />
              <BriefLink location="partner_pricing_brief" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
