"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

import { CONTAINER, SECTION_Y, inView } from "./constants";
import { useReduceMotion } from "./reduce-motion";
import { BriefLink, DISPLAY_FONT, EASE_OUT, PartnerCTA, SplitHeading } from "./shared";

// Ours is a short answer you can read at a glance, with the detail under it.
// The other two are one plain line. Phones get the short answers only, so all
// three options fit side by side.
const ROWS = [
  {
    label: "Getting started",
    ours: { lead: "One call", detail: "Then one paid pilot to try us out." },
    hiring: { full: "Job ads, interviews, notice periods.", short: "Job ads and interviews" },
    freelancers: { full: "A new search for every skill.", short: "A search for every skill" },
  },
  {
    label: "What you get",
    ours: { lead: "A vetted team", detail: "A specialist for each skill, checked by the founder." },
    hiring: { full: "One person with one main skill.", short: "One main skill" },
    freelancers: { full: "One skill each, when they're free.", short: "One skill each" },
  },
  {
    label: "Who runs it",
    ours: { lead: "We do", detail: "You get an update every 2\u00a0to\u00a03\u00a0days." },
    hiring: { full: "You do, every day.", short: "You do, every day" },
    freelancers: { full: "You do. Different people with different skills.", short: "You do, with different people" },
  },
  {
    label: "In a quiet month",
    ours: { lead: "Your plan goes down", detail: "Fewer hours when work is slow." },
    hiring: { full: "Salaries stay the same.", short: "Salaries stay the same" },
    freelancers: { full: "You stop paying. They take other work.", short: "No cost, but they move on" },
  },
  {
    label: "Your clients",
    ours: { lead: "Stay yours", detail: "Covered by an NDA. We never contact them." },
    hiring: { full: "Covered by a job contract.", short: "Covered by a contract" },
    freelancers: { full: "Depends on who you find.", short: "Depends on who you find" },
  },
];

// The three options. Phones have no column for the questions: each one stands
// on its own line above the answers.
const COLUMNS = "grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)] md:grid-cols-[0.85fr_1.4fr_1fr_1fr]";

function Answer({ full, short }: { full: string; short: string }) {
  return (
    <span
      role="cell"
      className="pl-[clamp(8px,3vw,12px)] pr-1 text-[clamp(14px,3.85vw,15px)] leading-snug text-white/75 md:px-5 md:text-[15px] md:leading-relaxed md:text-white/70 lg:px-9 lg:text-base"
    >
      <span className="md:hidden">{short}</span>
      <span className="hidden md:inline">{full}</span>
    </span>
  );
}

export default function Compare() {
  const reduce = useReduceMotion();

  return (
    <section id="compare" className={cn("bg-[#0A0A0E] text-white", SECTION_Y)}>
      <div className={CONTAINER}>
        <SplitHeading dark className="max-w-[12em]" parts={["The white-label team you", { accent: "don't" }, "have to hire."]} />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
          More work coming in than your team can handle? These are your three options.
        </p>

        {/* One dark table with our column standing in front of it: taller at the
            top and longer at the bottom. Grid rows: 1 the top lip, 2 the names,
            3 to 7 the answers, 8 the bottom lip. From 768px up the buttons sit
            in the bottom lip. On phones they come after it, in row 9. */}
        <motion.div
          className={cn(
            "mt-8 grid grid-rows-[0.75rem_repeat(6,auto)_0.75rem_auto] md:mt-9 md:grid-rows-[1.5rem_repeat(7,auto)] lg:mt-10",
            COLUMNS,
          )}
          initial="hidden"
          whileInView="shown"
          viewport={inView(0.1)}
        >
          <div
            aria-hidden="true"
            className="col-span-full row-[2/8] rounded-3xl border border-white/10 bg-[#14131B]"
          />
          <motion.div
            aria-hidden="true"
            className="col-start-1 row-[1/9] rounded-3xl bg-[#5C45FD] md:col-start-2"
            variants={{
              hidden: { clipPath: "inset(0% 0% 100% 0% round 24px)" },
              shown: { clipPath: "inset(0% 0% 0% 0% round 24px)" },
            }}
            transition={{ duration: reduce ? 0 : 1.1, ease: EASE_OUT }}
          />

          <div role="table" aria-label="NeXDev Solutions compared with hiring and freelancers" className="contents">
            <div role="row" className="relative col-span-full row-start-2 grid grid-cols-subgrid items-center py-4 md:pb-5 md:pt-3">
              {/* Phones: out of the grid, so it doesn't take a column. */}
              <span role="columnheader" className="absolute md:static">
                <span className="sr-only">Question</span>
              </span>
              <span role="columnheader" className="px-[clamp(8px,3vw,12px)] md:px-5 lg:px-9">
                {/* The logo's own purple disappears on this background, so it runs in plain white here. */}
                <Image
                  src="/assets/nexdev-full-logo.png"
                  alt="NeXDev Solutions"
                  width={500}
                  height={148}
                  sizes="176px"
                  className="h-auto w-full max-w-[6.5rem] brightness-0 invert md:w-32 md:max-w-none lg:w-44"
                />
              </span>
              <span role="columnheader" className="pl-[clamp(8px,3vw,12px)] text-[clamp(14px,3.85vw,15px)] text-white md:px-5 md:text-lg md:text-white/80 lg:px-9 lg:text-xl" style={DISPLAY_FONT}>
                Hiring
              </span>
              <span role="columnheader" className="pl-[clamp(8px,3vw,12px)] text-[clamp(14px,3.85vw,15px)] text-white md:px-5 md:text-lg md:text-white/80 lg:px-9 lg:text-xl" style={DISPLAY_FONT}>
                Freelancers
              </span>
            </div>

            {ROWS.map((row, i) => (
              <motion.div
                role="row"
                key={row.label}
                // The grid won't place rows on top of the panels by itself, so each one is told where to sit.
                style={{ "--row": i + 3 } as React.CSSProperties}
                className="relative col-span-full row-start-[var(--row)] grid grid-cols-subgrid items-baseline gap-y-1 border-t border-white/[0.14] py-4 md:border-white/[0.12] md:py-5"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView()}
                transition={{ duration: 0.7, ease: EASE_OUT }}
              >
                <span
                  role="rowheader"
                  className="col-span-full px-[clamp(8px,3vw,12px)] text-[clamp(13px,3.6vw,14px)] text-white/90 md:col-span-1 md:pl-6 md:pr-4 md:text-base md:text-white/80 lg:pl-9 lg:text-lg"
                  style={DISPLAY_FONT}
                >
                  {row.label}
                </span>
                <span role="cell" className="px-[clamp(8px,3vw,12px)] md:px-5 lg:px-9">
                  <span className="block text-balance text-lg leading-tight tracking-tight md:text-wrap md:text-xl lg:text-[26px]" style={DISPLAY_FONT}>
                    {row.ours.lead}
                  </span>
                  <span className="mt-1 hidden text-[15px] leading-relaxed text-white/90 md:block lg:text-base">
                    {row.ours.detail}
                  </span>
                </span>
                <Answer {...row.hiring} />
                <Answer {...row.freelancers} />
              </motion.div>
            ))}
          </div>

          <div className="relative col-span-full row-start-[9] mt-7 flex flex-wrap gap-2 md:col-span-1 md:col-start-2 md:row-start-[8] md:mt-0 md:flex-col md:gap-3 md:px-5 md:pb-8 md:pt-2 lg:px-9 lg:pb-9">
            <PartnerCTA
              location="partner_compare"
              className="md:w-full md:bg-white md:text-[#4a36e0] md:shadow-none md:hover:bg-[#EDEAFF]"
            />
            <BriefLink
              location="partner_compare_brief"
              dark
              className="md:w-full md:border-white/50 md:hover:border-white md:hover:bg-white/10"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
