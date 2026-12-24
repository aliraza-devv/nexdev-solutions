"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

import { CONTAINER, SECTION_Y } from "./constants";
import { useReduceMotion } from "./reduce-motion";
import { DISPLAY_FONT, EASE_OUT, SplitHeading } from "./shared";

// The home page's problem list, written for agencies: one row open at a time,
// with a short explanation and a small picture. The answer is part of every row
// title, so the whole message reads without opening anything.
// The bars are drawings of the situation, not measured numbers.
const MOMENTS = [
  {
    problem: "Your team is full.",
    answer: "Use ours.",
    body: "Send us the next project. We design and build it while your team finishes its own work.",
    bars: [
      { label: "Your team", status: "Full", fill: 100 },
      { label: "With our team", status: "Room for more", fill: 55 },
    ],
  },
  {
    problem: "Your client wants AI.",
    answer: "We build it.",
    body: "We audit their business first, find where AI can help most, and build it under your name.",
    bars: [
      { label: "AI audit", status: "Done", fill: 100 },
      { label: "AI build", status: "Under way", fill: 60 },
    ],
  },
  {
    problem: "Your design is ready.",
    answer: "We take it live.",
    body: "Send us the Figma file. We build it in WordPress, Shopify, Webflow, Framer, Wix or custom code.",
    bars: [
      { label: "Your design", status: "Approved", fill: 100 },
      { label: "The website", status: "Live", fill: 100 },
    ],
  },
  {
    problem: "Your freelancer left.",
    answer: "We stay.",
    body: "You get a vetted specialist for each skill, led by one founder. If someone is unavailable, a tested backup takes over.",
    bars: [
      { label: "Your freelancer", status: "Gone", fill: 30 },
      { label: "Our backup", status: "Takes over", fill: 100 },
    ],
  },
];

const FOLD = [0.04, 0.62, 0.23, 0.98] as const;

// On a computer the row under the mouse opens. On a touch screen you tap it.
const opensOnHover = () => window.matchMedia("(hover: hover) and (min-width: 1024px)").matches;

function Bars({ bars, shown }: { bars: (typeof MOMENTS)[number]["bars"]; shown: boolean }) {
  return (
    <div className="flex h-[176px] flex-col justify-center gap-6 rounded-2xl bg-[#14131B] px-7">
      {bars.map(({ label, status, fill }, i) => (
        <div key={label}>
          <div className="flex justify-between text-[15px]">
            <span className="text-white/70">{label}</span>
            <span className={i === 0 ? "text-white" : "text-[#A89BFF]"}>{status}</span>
          </div>
          <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className={cn("h-full rounded-full", i === 0 ? "bg-white" : "bg-[#7B68FF]")}
              initial={false}
              animate={{ x: shown ? `${fill - 100}%` : "-101%" }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: shown ? 0.15 + i * 0.2 : 0 }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Audience() {
  const [open, setOpen] = useState<number | null>(0);
  const list = useRef<HTMLUListElement>(null);
  const seen = useInView(list, { once: true, amount: 0.15, margin: "99999px 0px 0px 0px" });
  const reduce = useReduceMotion();
  const fold = { duration: reduce ? 0 : 0.4, ease: FOLD };

  return (
    <section id="situations" className={cn("bg-[#0A0A0E] text-white", SECTION_Y)}>
      <div className={CONTAINER}>
        <SplitHeading dark parts={["When your team can't,", { accent: "we can." }]} />

        <ul ref={list} className="mt-6 lg:mt-9">
          {MOMENTS.map(({ problem, answer, body, bars }, i) => {
            const active = open === i;
            const Icon = active ? Minus : Plus;
            return (
              <li
                key={problem}
                className="group relative flex justify-between gap-10 border-b border-white/10 py-5 last:border-b-0 last:pb-0 lg:py-6"
                onMouseEnter={() => opensOnHover() && setOpen(i)}
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-[23px] leading-[1.3] tracking-tight sm:text-[28px] xl:text-[34px]" style={DISPLAY_FONT}>
                    <button
                      type="button"
                      aria-expanded={active}
                      aria-controls={`moment-${i}`}
                      data-cursor="button"
                      onClick={() => setOpen(active && !opensOnHover() ? null : i)}
                      // The empty layer after the text makes the whole row clickable.
                      className="flex w-full items-start gap-5 text-left after:absolute after:inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#A89BFF] md:gap-8"
                    >
                      <Icon
                        className={cn("mt-0.5 h-6 w-6 shrink-0 sm:h-8 sm:w-8 xl:mt-1.5", active ? "text-[#A89BFF]" : "text-white/60")}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>
                        <span className="block text-white sm:inline">{problem}</span>{" "}
                        <span className="block italic text-[#A89BFF] sm:inline">{answer}</span>
                      </span>
                    </button>
                  </h3>
                  {/* Closed text stays in the page, folded away, so search
                      engines can read it. */}
                  <motion.div
                    id={`moment-${i}`}
                    className="overflow-hidden"
                    initial={false}
                    animate={{ height: active ? "auto" : 0, opacity: active ? 1 : 0 }}
                    transition={fold}
                    inert={!active}
                  >
                    <p className="max-w-[36rem] pl-11 pt-4 text-lg leading-relaxed text-white/70 sm:pl-[3.25rem] md:pl-16 lg:text-xl lg:leading-relaxed">
                      {body}
                    </p>
                  </motion.div>
                </div>

                <motion.div
                  className="hidden w-[320px] shrink-0 overflow-hidden lg:block"
                  initial={false}
                  animate={{ height: active ? 176 : 0, opacity: active ? 1 : 0 }}
                  transition={fold}
                  aria-hidden="true"
                >
                  <Bars bars={bars} shown={active && seen} />
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
