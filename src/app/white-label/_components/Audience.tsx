"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { RiOpenaiFill } from "react-icons/ri";
import { SiClaude, SiGooglegemini, SiMake, SiN8N, SiZapier } from "react-icons/si";
import { cn } from "@/lib/utils";

import { CONTAINER, SECTION_Y, inView } from "./constants";
import { DISPLAY_FONT, EASE_OUT, SplitHeading } from "./shared";

const IMAGES = "/assets/white-label";

// Every picture is laid out from its middle in one unit (--u, set in
// white-label.css), so it keeps its shape on a phone and on a wide screen.
const spot = (x: number, y: number, width: number, turn = 0) =>
  ({
    left: `calc(50% + var(--u) * ${x})`,
    top: `calc(50% + var(--u) * ${y})`,
    width: `calc(var(--u) * ${width})`,
    // Not "transform", which white-label.css clears when scripts are off.
    translate: "-50% -50%",
    rotate: `${turn}deg`,
  }) as const;

// Two real projects of ours.
const PILE: [photo: string, x: number, y: number, turn: number][] = [
  ["card-herbs", -20, -3, -5],
  ["card-store", 20, 3, 4],
];

function Pile() {
  return PILE.map(([photo, x, y, turn], i) => (
    <div key={photo} className="absolute" style={spot(x, y, 50, turn)}>
      <motion.div
        className="relative aspect-[5/4] overflow-hidden rounded-xl border-2 border-white bg-white shadow-[0_12px_24px_-14px_rgba(40,30,90,0.45)] lg:rounded-2xl lg:border-[3px]"
        variants={{ hidden: { opacity: 0, y: -50 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.55 + i * 0.12 }}
      >
        <Image
          src={`${IMAGES}/${photo}.webp`}
          alt=""
          fill
          sizes="170px"
          className="object-cover object-[50%_22%]"
        />
      </motion.div>
    </div>
  ));
}

// Some of the AI tools clients ask about, in their own colours.
const AI: { icon: IconType; color: string; x: number; y: number }[] = [
  { icon: RiOpenaiFill, color: "#0A0A0E", x: -30, y: -14.5 },
  { icon: SiClaude, color: "#D97757", x: 0, y: -14.5 },
  { icon: SiGooglegemini, color: "#3B7DED", x: 30, y: -14.5 },
  { icon: SiN8N, color: "#EA4B71", x: -15, y: 14.5 },
  { icon: SiZapier, color: "#FF4F00", x: 15, y: 14.5 },
];

function Tools() {
  return AI.map(({ icon: Icon, color, x, y }, i) => (
    <div key={color} className="absolute" style={spot(x, y, 22)}>
      <motion.div
        className="flex aspect-square items-center justify-center rounded-full bg-white"
        variants={{ hidden: { opacity: 0, scale: 0.7 }, shown: { opacity: 1, scale: 1 } }}
        transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.55 + i * 0.06 }}
      >
        <Icon className="h-[46%] w-[46%]" style={{ color }} />
      </motion.div>
    </div>
  ));
}

// The person who stays: the founder's own photo, with its own background.
function Person() {
  return (
    <div className="absolute" style={spot(0, 0, 52)}>
      <motion.div
        className="relative aspect-square overflow-hidden rounded-2xl"
        variants={{ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.55 }}
      >
        <Image src={`${IMAGES}/founder-chat.webp`} alt="" fill sizes="190px" />
      </motion.div>
    </div>
  );
}

// The finished website, live in a browser.
function Launch() {
  return (
    <div className="absolute" style={spot(0, 0, 74)}>
      <motion.div
        className="overflow-hidden rounded-lg bg-white shadow-[0_12px_24px_-14px_rgba(40,30,90,0.45)] lg:rounded-xl"
        variants={{ hidden: { opacity: 0, y: 40 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.55 }}
      >
        <Image
          src={`${IMAGES}/client-live.webp`}
          alt=""
          width={1200}
          height={852}
          sizes="240px"
          className="h-auto w-full"
        />
      </motion.div>
    </div>
  );
}

const TALK = [
  {
    problem: "Our team is full.",
    answer: "Use ours.",
    body: "Send us the next project. We design and build it while your team finishes its own work.",
    picture: Pile,
  },
  {
    problem: "Our client wants AI.",
    answer: "We'll build\u00a0it.",
    body: "We audit their business, find where AI can help most, and build it under your name.",
    picture: Tools,
  },
  {
    problem: "Our freelancer left.",
    answer: "We stay.",
    body: "You get a vetted specialist, led by one founder. If someone is unavailable, a tested backup takes over.",
    picture: Person,
  },
  {
    problem: "Our design is ready.",
    answer: "We'll take it\u00a0live.",
    body: "Send us the Figma file. We build it in WordPress, Shopify, Webflow, Framer, Wix or custom code.",
    picture: Launch,
  },
];

const pop = { hidden: { opacity: 0, y: 28, scale: 0.94 }, shown: { opacity: 1, y: 0, scale: 1 } };

// Four moments when an agency needs a second team, told as a chat: the agency
// writes on the left, we answer on the right. Each pair arrives once, when it is
// scrolled to, and then stays where it is.
export default function Audience() {
  return (
    <section id="situations" className={cn("bg-[#F1F0F7] text-[#0A0A0E]", SECTION_Y)}>
      <div className={CONTAINER}>
        <SplitHeading parts={["When your team can't,", { accent: "we can." }]} />

        <ul className="wl-talk mt-8 lg:mt-10">
          {TALK.map(({ problem, answer, body, picture: Picture }, i) => (
            <motion.li
              key={problem}
              className="wl-talk-pair"
              initial="hidden"
              whileInView="shown"
              viewport={inView(0.35)}
            >
              <motion.div
                className="wl-talk-you"
                variants={pop}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                style={{ originX: 0, originY: 1 }}
              >
                <p className={cn("mb-2 pl-5 text-[15px] text-[#0A0A0E]/75 lg:pl-7", i > 0 && "sr-only")}>Your agency</p>
                <h3
                  className="w-fit rounded-3xl rounded-bl-md bg-white px-5 py-3.5 text-[clamp(22px,6.4vw,28px)] leading-[1.15] tracking-tight sm:text-[30px] lg:px-7 lg:py-6 lg:text-[28px] xl:text-[36px]"
                  style={DISPLAY_FONT}
                >
                  {problem}
                </h3>
              </motion.div>

              <motion.div
                className="wl-talk-us"
                variants={pop}
                transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.3 }}
                style={{ originX: 1, originY: 1 }}
              >
                <p className={cn("mb-2 pr-5 text-right text-[15px] text-[#0A0A0E]/75 lg:pr-7", i > 0 && "sr-only")}>
                  NeXDev Solutions
                </p>
                <div className="wl-talk-reply rounded-3xl rounded-br-md bg-[#DFDAFB]">
                  <p
                    className="wl-talk-answer text-[#5C45FD] text-[clamp(24px,7.4vw,32px)] italic leading-[1.12] tracking-tight xl:text-[38px]"
                    style={DISPLAY_FONT}
                  >
                    {answer}
                  </p>
                  <p className="wl-talk-body text-base leading-relaxed text-[#0A0A0E]/80 xl:text-[17px]">{body}</p>
                  {/* The picture says the same as the words next to it. */}
                  <div className="wl-talk-picture" aria-hidden="true">
                    <div className="absolute inset-0">
                      <Picture />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
