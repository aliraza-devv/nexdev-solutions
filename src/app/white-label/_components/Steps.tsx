"use client";

import { useRef } from "react";
import { cubicBezier, motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { MotionStyle } from "framer-motion";
import { cn } from "@/lib/utils";

import { CARD_DARK, CARD_LIGHT, CONTAINER, inView } from "./constants";
import { FACTS } from "./facts";
import { WithFills } from "./Fill";
import { BriefLink, DISPLAY_FONT, EASE_OUT, PartnerCTA, SplitHeading } from "./shared";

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

const LAST = STEPS.length - 1;

// The two ways to continue after the pilot. They end up on either side of the
// circle. Each has one small ring, like the big one: parts of it for work that
// comes and goes, all of it for steady work. An arc is [where it starts, how
// long it is], as parts of the ring.
const OPTIONS = [
  {
    title: "Per project",
    body: "A fixed quote for each project.",
    fit: "Best when work comes and goes.",
    arcs: [[0.03, 0.13], [0.32, 0.2], [0.72, 0.13]],
  },
  {
    title: "Monthly plan",
    body: "Set team hours at a fixed price.",
    fit: "Best for steady work.",
    arcs: [[0, 1]],
    dark: true,
  },
];

// The ring is drawn in a 1000 x 1000 box. Its outer edge stays at 498 while the
// line grows inwards at the end, from a thin ring to a solid circle.
const EDGE = 498;
const LINE = 14;

// Each step waits inside the ring, crosses it quickly, then settles.
const SLIDE = cubicBezier(0.7, 0, 0.3, 1);
// The cards leave slowly and come to rest softly.
const RIDE = cubicBezier(0.45, 0, 0.2, 1);
// When the ring is full and starts to close, and when it is solid.
const CLOSING = [0.76, 0.94];
// The steps take this much of the scroll. The rest is for the ending.
const STEPS_PART = 0.64;
// The scroll changes speed with every turn of the wheel. This evens it out.
const EVEN = { stiffness: 260, damping: 36, mass: 0.5, restDelta: 0.0001, restSpeed: 0.001 };

// Numbers for white-label.css. In the ending each moving part gets only its own,
// so the browser never has to go through the whole stage again.
const vars = (values: Record<string, unknown>) => values as unknown as MotionStyle;

function SmallRing({ arcs, dark }: { arcs: number[][]; dark?: boolean }) {
  return (
    <svg className="wl-plan-ring" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle
        cx="50"
        cy="50"
        r="45"
        pathLength={48}
        strokeDasharray="1 1"
        strokeWidth="3"
        className={dark ? "stroke-white/25" : "stroke-[#0A0A0E]/25"}
      />
      {arcs.map(([start, length]) => (
        <motion.circle
          key={start}
          cx="50"
          cy="50"
          r="45"
          stroke="#5C45FD"
          strokeWidth="9"
          transform={`rotate(${start * 360 - 90} 50 50)`}
          variants={{ hidden: { pathLength: 0 }, shown: { pathLength: length } }}
          transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.2 }}
        />
      ))}
    </svg>
  );
}

// The stage stays on screen while you scroll past it. Each step slides into the
// ring while its line fills up. Then the ring closes into a solid circle and the
// words of step 3 turn white as it reaches them. For the ending the two ways to
// continue ride up along the circle, one to each side, and the call to action
// takes the middle.
// The scroll is turned into numbers here, and .wl-stage in white-label.css does
// the drawing. Without JavaScript, with less motion, or on a very short screen,
// the same content shows as plain cards.
export default function Steps() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, EVEN);
  const steps = useTransform(progress, [0, STEPS_PART], [0, 1]);
  const ending = useTransform(progress, [STEPS_PART + 0.01, 1], [0, 1]);

  // Which step is in the middle: 0, 1 or 2, with a rest at each one to read it.
  const at = useTransform(steps, [0.095, 0.32, 0.45, 0.67], [0, 1, 1, 2], { ease: SLIDE });
  const ring = useTransform(steps, [0, CLOSING[0]], [0, 1]);
  const line = useTransform(steps, CLOSING, [LINE, EDGE], { ease: SLIDE });
  const radius = useTransform(line, (width) => EDGE - width / 2);
  // The white middle that is left, as a part of the ring's width.
  const hole = useTransform(line, (width) => (EDGE - width) / 1000);
  const closing = useTransform(steps, (p) => (p >= CLOSING[0] ? 1 : 0));
  // The step on the left steps back while the ring closes.
  const others = useTransform(steps, [CLOSING[0], CLOSING[0] + 0.08], [1, 0]);

  // The two cards go a quarter of the way round the circle: out to the side
  // and up at once.
  const ride = useTransform(ending, [0, 0.7], [0, 1], { ease: RIDE });
  const out = useTransform(ride, (r) => Math.sin((r * Math.PI) / 2));
  const under = useTransform(ride, (r) => Math.cos((r * Math.PI) / 2));
  // Then the words rise in the middle, and the buttons last.
  const title = useTransform(ending, [0.18, 0.48], [0, 1]);
  const line2 = useTransform(ending, [0.28, 0.58], [0, 1]);
  const buttons = useTransform(ending, [0.38, 0.68], [0, 1]);
  const press = useTransform(buttons, (b) => (b > 0.5 ? "auto" : "none"));

  // Tabbing to the buttons before they are there: go to the end of the scroll.
  const showEnding = (event: React.FocusEvent) => {
    const stage = track.current?.firstElementChild;
    if (!track.current || !stage || buttons.get() === 1 || !event.target.matches(":focus-visible")) return;
    if (getComputedStyle(stage).position !== "sticky") return;
    window.scrollTo(0, window.scrollY + track.current.getBoundingClientRect().bottom - window.innerHeight);
  };

  return (
    <section id="how-it-works" className="overflow-x-clip bg-white pt-14 text-[#0A0A0E] md:pt-16 lg:pt-20">
      <div className={CONTAINER}>
        <SplitHeading parts={["Try us on", { accent: "one project" }, "first."]} />
      </div>

      <div ref={track} className="wl-steps">
        <motion.div
          className="wl-stage"
          style={vars({ "--at": at, "--hole": hole, "--others": others })}
        >
          {/* For the ending the circle opens up from behind the ring. */}
          <motion.span className="wl-disc" style={vars({ "--ride": ride })} aria-hidden="true" />

          <motion.svg
            className="wl-ring"
            style={vars({ "--ride": ride })}
            viewBox="0 0 1000 1000"
            fill="none"
            aria-hidden="true"
          >
            <circle className="wl-ring-dots" cx="500" cy="500" r={EDGE - LINE / 2} pathLength={180} />
            <motion.circle
              cx="500"
              cy="500"
              r={EDGE - LINE / 2}
              stroke="#5C45FD"
              strokeWidth={LINE}
              transform="rotate(-90 500 500)"
              style={{ pathLength: ring }}
            />
            <motion.circle cx="500" cy="500" r={radius} stroke="#5C45FD" strokeWidth={line} opacity={closing} />
          </motion.svg>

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

          {/* Step 3 again, in white, seen only where the closing ring covers it. */}
          <ul className="wl-stage-steps wl-stage-lit" aria-hidden="true">
            <motion.li style={vars({ "--i": LAST, "--ride": ride })}>
              <span className="wl-step-number" style={DISPLAY_FONT}>
                {STEPS.length}
              </span>
              <p className="wl-step-title" style={DISPLAY_FONT}>
                {STEPS[LAST].title[0]} <span>{STEPS[LAST].title[1]}</span>
              </p>
              <p className="wl-step-body">{STEPS[LAST].body}</p>
            </motion.li>
          </ul>

          <ul className="wl-plans" aria-label="Ways to continue">
            {OPTIONS.map(({ title, body, fit, arcs, dark }, i) => (
              <motion.li
                key={title}
                className={cn("wl-plan", dark ? cn(CARD_DARK, "text-white") : CARD_LIGHT)}
                style={vars({ "--dir": i === 0 ? -1 : 1, "--out": out, "--under": under })}
                initial="hidden"
                whileInView="shown"
                viewport={inView(0.5)}
              >
                <div>
                  <h3 className="wl-plan-title" style={DISPLAY_FONT}>
                    {title}
                  </h3>
                  <p className={cn("wl-plan-body", dark ? "text-white/75" : "text-[#0A0A0E]/70")}>
                    {body} <span>{fit}</span>
                  </p>
                </div>
                <SmallRing arcs={arcs} dark={dark} />
              </motion.li>
            ))}
          </ul>

          <motion.div className="wl-ending" style={vars({ "--press": press })} onFocus={showEnding}>
            <motion.h3 className="wl-ending-title" style={vars({ ...DISPLAY_FONT, "--part": title })}>
              Get your first project quoted{" "}
              <span>
                <WithFills text={`in ${FACTS.quoteHours} hours.`} />
              </span>
            </motion.h3>
            <motion.p className="wl-ending-body" style={vars({ "--part": line2 })}>
              Talk it through on a call, or send us a short brief.
            </motion.p>
            <motion.div className="wl-ending-buttons" style={vars({ "--part": buttons })}>
              <PartnerCTA
                location="partner_pricing"
                className="bg-white text-[#5C45FD] shadow-none hover:bg-[#EDEBFF]"
              />
              <BriefLink
                dark
                location="partner_pricing_brief"
                className="border-white/50 hover:border-white hover:bg-white/10"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* While this is on screen the bar at the bottom of phones steps aside:
            the circle has the same two buttons. See StickyBar.tsx. */}
        <div id="steps-ending" className="wl-steps-ending" aria-hidden="true" />
      </div>
    </section>
  );
}
