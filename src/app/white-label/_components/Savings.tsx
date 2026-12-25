"use client";

import { useEffect, useId, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

import { CARD_LIGHT, CONTAINER, SECTION_Y, inView } from "./constants";
import { MONTH_HOURS, estimate } from "./estimate";
import { useReduceMotion } from "./reduce-motion";
import { DISPLAY_FONT, EASE_OUT, PartnerCTA, SplitHeading } from "./shared";

// It starts on the work of two full-time hires.
const HOURS = { min: 20, max: 1000, step: 10, start: MONTH_HOURS * 2 };
const PAY = { min: 1000, max: 12000, step: 500, start: 5000 };

const number = (value: number) => Math.round(value).toLocaleString("en-US");
const dollars = (value: number) => `$${number(value)}`;

// A number that runs to its new value, so you see what your change did.
function Live({ value, format }: { value: number; format: (value: number) => string }) {
  const reduce = useReduceMotion();
  const now = useMotionValue(value);
  const text = useTransform(now, format);

  useEffect(() => {
    const run = animate(now, value, { duration: reduce ? 0 : 0.5, ease: EASE_OUT });
    return () => run.stop();
  }, [now, value, reduce]);

  return <motion.span>{text}</motion.span>;
}

function Slider({
  label,
  hint,
  shown,
  value,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  hint: string;
  shown: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-[17px] leading-snug sm:text-lg">
        {label}
      </label>
      <p id={`${id}-hint`} className="mt-1 text-[15px] leading-snug text-[#0A0A0E]/65">
        {hint}
      </p>
      <p className="mt-3 text-[32px] leading-none tracking-tight lg:text-4xl" style={DISPLAY_FONT} aria-hidden="true">
        {shown}
      </p>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={shown}
        aria-describedby={`${id}-hint`}
        onChange={(event) => onChange(Number(event.target.value))}
        data-cursor="button"
        className="wl-range mt-2"
        style={{ "--at": (value - min) / (max - min) } as React.CSSProperties}
      />
    </div>
  );
}

// Two questions on the left, two answers on the right. The money is what the
// same work costs in salaries, not a comparison with our price: that comes in
// the quote.
export default function Savings() {
  const [hours, setHours] = useState(HOURS.start);
  const [pay, setPay] = useState(PAY.start);
  const saved = estimate({ hours, pay });

  return (
    <section id="savings" className={cn("bg-[#F1F0F7] text-[#0A0A0E]", SECTION_Y)}>
      <div className={CONTAINER}>
        <SplitHeading parts={["See what you could", { accent: "save" }, "with us."]} />

        <motion.div
          className={cn(CARD_LIGHT, "mt-8 grid p-2 sm:p-3 lg:mt-12 lg:grid-cols-2")}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView(0.1)}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <div className="grid content-center gap-y-5 px-3.5 pb-5 pt-6 sm:gap-y-9 sm:p-8 lg:gap-y-12 lg:p-12">
            <Slider
              label="Work you hand over each month"
              hint={`One full-time hire works about ${MONTH_HOURS} hours.`}
              shown={`${number(hours)} hours`}
              value={hours}
              onChange={setHours}
              {...HOURS}
            />
            <Slider
              label="Monthly pay for one full-time hire"
              hint="Before taxes and benefits."
              shown={dollars(pay)}
              value={pay}
              onChange={setPay}
              {...PAY}
            />
          </div>

          <div className="flex flex-col rounded-[1.125rem] bg-[#14131B] px-5 py-8 text-white sm:p-10 lg:p-12">
            <p className="text-lg leading-snug text-white/75">Salaries you don&apos;t pay in a year</p>
            <p
              className="mt-2 text-[clamp(46px,14vw,68px)] leading-none tracking-tight text-[#C1B9FF] lg:text-[clamp(60px,5.6vw,80px)]"
              style={DISPLAY_FONT}
            >
              <Live value={saved.salaries} format={dollars} />
            </p>

            <p className="mt-8 text-lg leading-snug text-white/75 lg:mt-10">Time your team gets back in a year</p>
            <p className="mt-2 text-[32px] leading-none tracking-tight lg:text-[40px]" style={DISPLAY_FONT}>
              <Live value={saved.hours} format={number} /> hours
            </p>

            <div className="mt-9 flex flex-col items-start gap-5 lg:mt-auto lg:pt-12">
              <p className="max-w-[44ch] text-base leading-relaxed text-white/75">
                Tell us about the work on a call. We&apos;ll send a fixed quote, so you can compare the two.
              </p>
              <PartnerCTA location="partner_calculator" />
            </div>
          </div>
        </motion.div>

        <p className="sr-only" role="status">
          {`In a year: ${dollars(saved.salaries)} in salaries you don't pay, and ${number(saved.hours)} hours your team gets back.`}
        </p>
      </div>
    </section>
  );
}
