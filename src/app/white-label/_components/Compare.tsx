"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

import { CONTAINER, SECTION_Y, inView } from "./constants";
import { BriefLink, DISPLAY_FONT, EASE_OUT, PartnerCTA, SplitHeading } from "./shared";

// One question per row, and the same three answers every time: us, hiring,
// freelancers. A few words each, so the row can be read in one look. The other
// two get a tick where they earn one.
type Answer = { text: string; good?: boolean };
const ROWS: { question: string; ours: string; hiring: Answer; freelancers: Answer }[] = [
  {
    question: "What skills do you get?",
    ours: "Design, code, AI and branding",
    hiring: { text: "One main skill" },
    freelancers: { text: "One skill per person" },
  },
  {
    question: "How do you start?",
    ours: "One call",
    hiring: { text: "Job ads and interviews" },
    freelancers: { text: "A new search each time" },
  },
  {
    question: "Who manages the work?",
    ours: "We do",
    hiring: { text: "You do" },
    freelancers: { text: "You do, with different people" },
  },
  {
    question: "What if a month is quiet?",
    ours: "You pay less",
    hiring: { text: "You pay the same" },
    freelancers: { text: "You pay nothing", good: true },
  },
  {
    question: "Is your client protected?",
    ours: "Yes, by NDA",
    hiring: { text: "Yes, by contract", good: true },
    freelancers: { text: "Depends on the person" },
  },
];

// The question column, us, hiring, freelancers. Phones have no room for the
// first one: there the question stands on its own line above the answers.
const COLUMNS =
  "grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-1.5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,0.95fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.05fr)] md:gap-x-0";

function Mark({ good, ours }: { good?: boolean; ours?: boolean }) {
  const Icon = good ? Check : X;
  return (
    <motion.span
      role="img"
      aria-label={good ? "Advantage:" : "Drawback:"}
      className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full lg:h-7 lg:w-7",
        ours ? "bg-white text-[#5C45FD]" : good ? "bg-[#5C45FD]/15 text-[#5C45FD]" : "bg-[#0A0A0E]/[0.07] text-[#0A0A0E]/60",
      )}
      variants={{ hidden: { scale: 0.5 }, shown: { scale: 1 } }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay: ours ? 0.15 : 0.3 }}
    >
      <Icon className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={3} aria-hidden="true" />
    </motion.span>
  );
}

function OtherCell({ text, good }: Answer) {
  return (
    <span role="cell" className="flex flex-col gap-2 px-1.5 py-3 md:flex-row md:items-center md:gap-3 md:px-4 md:py-0 lg:pl-7 lg:pr-4">
      <Mark good={good} />
      <span className={cn("text-[14px] leading-snug sm:text-base lg:text-lg lg:leading-snug", good ? "text-[#0A0A0E]" : "text-[#0A0A0E]/70")}>
        {text}
      </span>
    </span>
  );
}

// A white board with our column standing in front of it in solid purple. The
// column is taller than the board: the logo stands above it, the button below.
export default function Compare() {
  return (
    <section id="compare" className={cn("bg-[#0A0A0E] text-white", SECTION_Y)}>
      <div className={CONTAINER}>
        <SplitHeading dark className="max-w-[12em]" parts={["The white-label team you", { accent: "don't" }, "have to hire."]} />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
          More work coming in than your team can handle? Compare your three options.
        </p>

        <div
          role="table"
          aria-label="NeXDev Solutions compared with hiring and freelancers"
          className="relative isolate mt-8 rounded-3xl bg-white px-3 pb-3 text-[#0A0A0E] md:mt-16 md:px-0 md:pb-0"
        >
          {/* Only from 768px. On phones each of our answers has its own purple tile. */}
          <div aria-hidden="true" className={cn(COLUMNS, "pointer-events-none absolute inset-x-0 -bottom-24 -top-7 hidden md:grid")}>
            <motion.div
              className="col-start-2 rounded-3xl bg-[#5C45FD] ring-8 ring-[#5C45FD]/25"
              initial={{ y: 28 }}
              whileInView={{ y: 0 }}
              viewport={inView(0.2)}
              transition={{ duration: 1, ease: EASE_OUT }}
            />
          </div>

          {/* On phones the names stay on screen, tucked under the menu, while the
              questions scroll past. */}
          <div role="row" className={cn(COLUMNS, "sticky top-[4.25rem] z-10 items-center rounded-t-xl bg-white pb-3.5 pt-6 shadow-[0_12px_12px_-12px_rgba(10,10,14,0.18)] md:static md:rounded-t-3xl md:shadow-none md:h-24 md:py-0")}>
            {/* Phones: out of the grid, so it doesn't take a column. */}
            <span role="columnheader" className="absolute md:static">
              <span className="sr-only">Question</span>
            </span>
            <span role="columnheader" className="relative px-1 md:px-4 lg:px-6 xl:px-9">
              {/* The name only on phones: the logo is right above it, in the menu. */}
              <span className="text-[17px] font-bold text-[#5C45FD] md:hidden" style={DISPLAY_FONT}>
                NeXDev
              </span>
              <Image
                src="/assets/nexdev-full-logo-black.png"
                alt="NeXDev Solutions"
                width={500}
                height={148}
                sizes="190px"
                className="hidden h-auto w-full max-w-[9rem] brightness-0 invert md:block lg:max-w-[11.5rem]"
              />
            </span>
            {["Hiring", "Freelancers"].map((name) => (
              <span key={name} role="columnheader" className="px-1.5 text-[clamp(13px,3.85vw,15px)] md:px-4 md:text-xl lg:px-7 lg:text-[26px]" style={DISPLAY_FONT}>
                {name}
              </span>
            ))}
          </div>

          {ROWS.map(({ question, ours, hiring, freelancers }) => (
            <motion.div
              key={question}
              role="row"
              className={cn(
                COLUMNS,
                "border-t border-[#0A0A0E]/10 py-3.5 transition-colors duration-300 last:rounded-b-3xl last:pb-1 md:min-h-[5.5rem] md:py-0 md:last:pb-0 md:hover:bg-[#F1F0F7]",
              )}
              initial="hidden"
              whileInView="shown"
              viewport={inView(0.6)}
            >
              <span
                role="rowheader"
                className="col-span-full px-1 pb-3 text-lg leading-snug md:col-span-1 md:flex md:items-center md:px-6 md:py-5 lg:pl-10 lg:pr-2 lg:text-xl xl:text-[21px] lg:leading-snug"
                style={DISPLAY_FONT}
              >
                {question}
              </span>
              <span
                role="cell"
                className="relative flex flex-col gap-2 rounded-2xl bg-[#5C45FD] p-3 text-white md:flex-row md:items-center md:gap-3 md:rounded-none md:border-t md:border-white/20 md:bg-transparent md:px-4 md:py-5 lg:gap-4 lg:px-6 xl:px-9"
              >
                <Mark good ours />
                <span className="text-balance text-[15px] font-bold leading-snug sm:text-lg lg:text-xl lg:leading-snug xl:text-[22px]" style={DISPLAY_FONT}>
                  {ours}
                </span>
              </span>
              <OtherCell {...hiring} />
              <OtherCell {...freelancers} />
            </motion.div>
          ))}
        </div>

        <div className={cn("mt-4 md:mt-0 md:h-24 md:items-center", COLUMNS, "grid-cols-1")}>
          <div className="relative md:col-start-2 md:px-2 lg:px-6 xl:px-9">
            <PartnerCTA
              location="partner_compare"
              className="w-full md:bg-white md:px-3 md:text-[#5C45FD] md:shadow-none md:hover:bg-[#EDEBFF]"
            />
          </div>
          {/* On phones the bar at the bottom of the screen already has this one. */}
          <div className="hidden md:block md:pl-6 lg:pl-7">
            <BriefLink dark location="partner_compare_brief" />
          </div>
        </div>
      </div>
    </section>
  );
}
