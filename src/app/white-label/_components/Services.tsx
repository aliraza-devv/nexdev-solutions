"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiClaude,
  SiFigma,
  SiFramer,
  SiGooglegemini,
  SiMake,
  SiN8N,
  SiNextdotjs,
  SiReact,
  SiShopify,
  SiWebflow,
  SiWix,
  SiWordpress,
  SiZapier,
} from "react-icons/si";
import { cn } from "@/lib/utils";

import { CONTAINER, SECTION_Y, inView } from "./constants";
import { SERVICES, type Service } from "./services-data";
import { DISPLAY_FONT, EASE_OUT, SplitHeading } from "./shared";

// What an audit turns up in a client's business, and what we build for it.
const FINDINGS = [
  { problem: "Orders are typed in by hand.", answer: "AI enters them." },
  { problem: "Old leads never hear back.", answer: "AI follows up." },
  { problem: "Night calls go unanswered.", answer: "AI picks up and books." },
];

function Findings() {
  return (
    <ul className="mt-auto space-y-6 px-6 pb-8 sm:px-9 lg:px-10 lg:pb-10">
      {FINDINGS.map(({ problem, answer }) => (
        <motion.li
          key={problem}
          className="text-[23px] leading-[1.25] tracking-tight lg:text-[22px] xl:text-[28px]"
          style={DISPLAY_FONT}
          initial="hidden"
          whileInView="shown"
          viewport={inView(0.6)}
        >
          <span className="block text-white/85">{problem}</span>{" "}
          <motion.span
            className="block font-bold text-white"
            variants={{ hidden: { opacity: 0, x: -20 }, shown: { opacity: 1, x: 0 } }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.35 }}
          >
            {answer}
          </motion.span>
        </motion.li>
      ))}
    </ul>
  );
}

function ServiceCard({ name, line, scene, wide }: Service) {
  const light = !scene || scene.dark;
  return (
    <div
      className={cn("group relative flex flex-col overflow-hidden rounded-3xl lg:h-[640px]", light ? "text-white" : "text-[#0A0A0E]")}
      style={{ background: scene?.wall ?? "#5C45FD" }}
    >
      <div className="relative z-10 p-6 sm:p-9 lg:p-10">
        <h3 className="text-[32px] leading-tight tracking-tight lg:text-[40px]" style={DISPLAY_FONT}>
          {name}
        </h3>
        <p className={cn("mt-3 max-w-[46ch] text-[17px] leading-relaxed", light ? "text-white/85" : "text-[#0A0A0E]/80")}>{line}</p>
      </div>
      {scene ? (
        <div className={cn("wl-scene relative mt-auto w-full overflow-hidden", scene.className)}>
          <Image
            src={scene.src}
            alt={scene.alt}
            fill
            sizes={wide ? "(min-width: 1024px) 690px, 100vw" : "(min-width: 1024px) 490px, 100vw"}
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
          />
        </div>
      ) : (
        <Findings />
      )}
    </div>
  );
}

// Confirm GoHighLevel and Wix are deliverable before keeping them.
// The tools we work with, in two rows that drift past each other: websites on
// top, AI below. The Wix logo is its own name. GoHighLevel has no logo in our
// icon set, so it is set as a bold name.
const TOOL_ROWS: { icon?: IconType; name: string; wordmark?: boolean }[][] = [
  [
    { icon: SiFigma, name: "Figma" },
    { icon: SiWordpress, name: "WordPress" },
    { icon: SiShopify, name: "Shopify" },
    { icon: SiWebflow, name: "Webflow" },
    { icon: SiFramer, name: "Framer" },
    { icon: SiWix, name: "Wix", wordmark: true },
    { icon: SiReact, name: "React" },
    { icon: SiNextdotjs, name: "Next.js" },
  ],
  [
    { icon: RiOpenaiFill, name: "ChatGPT" },
    { icon: SiN8N, name: "n8n" },
    { icon: SiClaude, name: "Claude" },
    { name: "GoHighLevel" },
    { icon: SiMake, name: "Make" },
    { icon: SiGooglegemini, name: "Gemini" },
    { icon: SiZapier, name: "Zapier" },
  ],
];

function Tools() {
  return (
    <div className="mx-auto mt-14 max-w-[1280px] px-6 md:px-12 lg:mt-16">
      <h3 className="text-balance text-lg text-[#0A0A0E]/70">The tools we design, build and automate with.</h3>
      <div className="wl-tools mt-5 space-y-4 lg:mt-6 lg:space-y-5" style={DISPLAY_FONT}>
        {TOOL_ROWS.map((row, r) => (
          <div key={r} className="wl-tools-row">
            {/* Four copies, so the row never runs out while it loops. Screen
                readers get the first one only. */}
            {[0, 1, 2, 3].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined}>
                {row.map(({ icon: Icon, name, wordmark }) => (
                  <li key={name} className="flex h-10 items-center gap-3 whitespace-nowrap pr-12 text-xl text-[#0A0A0E] lg:pr-20 lg:text-2xl">
                    {Icon ? <Icon className={wordmark ? "h-14 w-14 lg:h-16 lg:w-16" : "h-7 w-7 lg:h-8 lg:w-8"} aria-hidden="true" /> : null}
                    <span className={cn(wordmark && "sr-only", !Icon && "font-bold tracking-tight")}>{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className={cn("bg-white", SECTION_Y)}>
      <div className={CONTAINER}>
        <SplitHeading
          className="max-w-[17em]"
          parts={["White-label services you can sell", { accent: "as your own." }]}
          size="clamp(34px, 4vw, 56px)"
        />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#0A0A0E]/70">
          Say yes to work you used to turn away: web design, web development, AI solutions and
          branding. We do the work. You set the price your client pays.
        </p>

        <ul className="mt-9 grid gap-x-6 gap-y-12 lg:mt-12 lg:grid-cols-12 lg:gap-y-14">
          {SERVICES.map((service, i) => (
            <motion.li
              key={service.name}
              className={service.wide ? "lg:col-span-7" : "lg:col-span-5"}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView(0.1)}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: (i % 2) * 0.1 }}
            >
              <ServiceCard {...service} />
              <p className="mt-5 max-w-[62ch] text-[17px] leading-relaxed text-[#0A0A0E]/75">
                <span className="font-semibold text-[#0A0A0E]">What you can sell:</span> {service.sell}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
      <Tools />
    </section>
  );
}
