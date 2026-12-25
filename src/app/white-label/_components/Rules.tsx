"use client";

import type { ComponentType } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code, Folder, KeyRound, Signature } from "lucide-react";
import { SiAsana, SiClickup } from "react-icons/si";
import { cn } from "@/lib/utils";

import { CARD_LIGHT, CONTAINER, inView } from "./constants";
import { DISPLAY_FONT, EASE_OUT, SplitHeading } from "./shared";

// What is on the slip of paper that hangs into each card. The four slips share one
// size and one accent, so the cards read as a set.
function Nda() {
  return (
    <>
      <span className="font-semibold">NDA</span>
      <motion.span
        variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)" } }}
        transition={{ duration: 0.9, ease: "easeInOut", delay: 0.7 }}
      >
        <Signature className="h-9 w-9 text-[#5C45FD]" strokeWidth={1.25} />
      </motion.span>
    </>
  );
}

function Credit() {
  return (
    <>
      <span className="whitespace-nowrap text-[#0A0A0E]/70">
        Website by <span className="font-semibold text-[#0A0A0E]">Your Agency</span>
      </span>
      <ArrowUpRight className="h-5 w-5 shrink-0 text-[#5C45FD]" strokeWidth={1.75} />
    </>
  );
}

// One quiet grey, and their own colours when the card is hovered.
const LOGO =
  "h-[22px] w-[22px] opacity-60 brightness-0 transition-[filter,opacity] duration-500 group-hover:opacity-100 group-hover:brightness-100";

function Slack() {
  return (
    <svg viewBox="0 0 24 24" className={LOGO}>
      <path fill="#E01E5A" d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" />
      <path fill="#36C5F0" d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" />
      <path fill="#2EB67D" d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z" />
      <path fill="#ECB22E" d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
    </svg>
  );
}

function Figma() {
  return (
    <svg viewBox="0 0 38 57" className={LOGO}>
      <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
      <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
      <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
      <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
      <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
    </svg>
  );
}

function Tools() {
  return (
    <>
      <Slack />
      <SiClickup className={cn(LOGO, "text-[#7B68EE]")} />
      <SiAsana className={cn(LOGO, "text-[#F06A6A]")} />
      <Figma />
    </>
  );
}

function Handover() {
  const icon = "h-[22px] w-[22px] text-[#0A0A0E]/60";
  return (
    <>
      <Folder className={icon} strokeWidth={1.75} />
      <KeyRound className={icon} strokeWidth={1.75} />
      <Code className={icon} strokeWidth={1.75} />
      <ArrowRight className="h-4 w-4 text-[#0A0A0E]/40" />
      <span className="font-semibold text-[#5C45FD]">Yours</span>
    </>
  );
}

const RULES: { title: string; body: string; slip: ComponentType }[] = [
  { title: "NDA first", body: "We sign it before you share a single brief.", slip: Nda },
  { title: "No credits", body: "No NeXDev logo, link or footer mention. Anywhere.", slip: Credit },
  {
    title: "Your team, your tools",
    body: "We join calls as your team and work inside the tools you already use.",
    slip: Tools,
  },
  { title: "Full handover", body: "Every file, login and line of code goes to you and your client.", slip: Handover },
];

const TITLE = "text-[22px] leading-tight tracking-tight xl:text-2xl";
const BODY = "mt-2 text-base leading-relaxed text-[#0A0A0E]/70";

// One sheet, like an agreement: the promise and the person who keeps it on the
// left, four matching rules on the right. Same card, same slip, same accent, so
// they read as one set.
export default function Rules() {
  return (
    <section id="rules" className="bg-[#F1F0F7] pb-12 pt-14 text-[#0A0A0E] md:pt-16 lg:pb-16 lg:pt-20">
      <div className={CONTAINER}>
        <motion.div
          className={cn(
            CARD_LIGHT,
            "grid gap-x-4 gap-y-7 p-3 sm:p-4 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr] lg:gap-y-10",
          )}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView(0.1)}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <div className="px-3 pt-6 sm:px-6 lg:pl-9 lg:pr-0 lg:pt-10">
            <SplitHeading parts={["Your client stays", { accent: "your" }, "client."]} size="clamp(34px, 4vw, 56px)" />
            <p className="mt-5 text-lg leading-relaxed text-[#0A0A0E]/70 lg:max-w-xs">
              We never reach out to your clients. <span className="whitespace-nowrap">Not now, not later.</span>
            </p>
          </div>

          <motion.ul
            className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:row-span-2"
            initial="hidden"
            whileInView="shown"
            viewport={inView(0.2)}
          >
            {RULES.map(({ title, body, slip: Slip }, i) => (
              <li key={title} className="group overflow-hidden rounded-2xl bg-[#F1F0F7] px-4 pb-5 sm:px-6 sm:pb-7">
                <motion.div
                  aria-hidden="true"
                  variants={{ hidden: { opacity: 0, y: -16 }, shown: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 + i * 0.1 }}
                >
                  {/* It hangs from 8px above the card's edge, so no gap opens when it moves down. */}
                  <div className="-mt-2 flex h-[72px] items-center justify-between rounded-b-xl bg-white px-4 pt-2 text-sm shadow-[0_14px_26px_-14px_rgba(43,33,120,0.4)] transition-transform duration-500 ease-out group-hover:translate-y-1 sm:h-20 sm:px-5">
                    <Slip />
                  </div>
                </motion.div>
                <h3 className={cn(TITLE, "mt-5 sm:mt-7")} style={DISPLAY_FONT}>
                  {title}
                </h3>
                <p className={BODY}>{body}</p>
              </li>
            ))}
          </motion.ul>

          <div className="flex items-center gap-3 self-end sm:gap-4 px-3 pb-5 sm:px-6 lg:gap-5 lg:pb-9 lg:pl-9 lg:pr-0">
            <Image
              src="/assets/white-label/founder.webp"
              alt=""
              width={1000}
              height={1166}
              sizes="72px"
              className="h-14 w-14 shrink-0 rounded-full bg-[#5C45FD]/15 object-cover object-top sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]"
            />
            <div>
              <h3 className={cn(TITLE, "whitespace-nowrap max-sm:text-xl")} style={DISPLAY_FONT}>
                Founder-checked
              </h3>
              <p className={cn(BODY, "max-w-[19rem]")}>Every delivery is reviewed by the founder before it reaches you.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
