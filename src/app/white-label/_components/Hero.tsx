"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Accent, BriefLink, Chip, DISPLAY_FONT, EASE_OUT, PartnerCTA } from "./shared";
import { WALL_SHOTS } from "./data";

// Three columns of sites we shipped, drifting at different speeds. They are
// blurred on purpose: most were built under another agency's name.
function WorkWall({ columns, className }: { columns: number; className?: string }) {
  const cols = Array.from({ length: columns }, (_, c) =>
    WALL_SHOTS.filter((_, i) => i % columns === c),
  );
  const speeds = ["wl-col-a", "wl-col-b", "wl-col-c"];

  return (
    <div className={className} aria-hidden="true">
      <div className="flex h-full gap-4">
        {cols.map((shots, c) => (
          <div key={c} className="wl-col-wrap relative flex-1 overflow-hidden">
            <div className={`flex flex-col gap-4 ${speeds[c % speeds.length]}`}>
              {[...shots, ...shots, ...shots].map((shot, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
                >
                  <Image
                    src={shot}
                    alt=""
                    width={524}
                    height={354}
                    sizes="(min-width: 1024px) 27vw, 45vw"
                    className="h-auto w-full"
                    priority={i < 2 && c < 2}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE_OUT, delay },
  });

  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0A0A0E] text-white">
      {/* Desktop: the wall sits behind the right half, tilted, fading into the copy. */}
      <motion.div
        className="absolute inset-y-0 right-0 hidden w-[58%] overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent_6%,rgba(0,0,0,0.2)_26%,rgba(0,0,0,0.7)_48%,#000_68%)] [mask-image:linear-gradient(to_right,transparent_6%,rgba(0,0,0,0.2)_26%,rgba(0,0,0,0.7)_48%,#000_68%)] lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.2 }}
      >
        <WorkWall
          columns={3}
          className="absolute -bottom-[30%] -left-[18%] -right-[12%] -top-[30%] [transform:rotate(-9deg)]"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0A0A0E] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0A0A0E] to-transparent" />
      </motion.div>

      <div className="relative mx-auto grid max-w-[1280px] px-6 pb-14 pt-32 md:px-12 lg:min-h-[calc(100dvh-9.5rem)] lg:grid-cols-12 lg:items-center lg:pb-16 lg:pt-28">
        <div className="lg:col-span-8">
          <motion.div {...rise(0)}>
            <Chip dark>White-label team for agencies</Chip>
          </motion.div>

          {/* Each line slides up out of its own mask. */}
          <h1
            className="mt-7 text-[clamp(31px,9.2vw,50px)] leading-[1.08] tracking-tight lg:text-[clamp(38px,3.75vw,54px)]"
            style={DISPLAY_FONT}
          >
            {[
              <>Sell more websites.</>,
              <>
                We build them under <Accent dark>your</Accent> name.
              </>,
            ].map((line, i) => (
              <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <motion.span
                  className={i === 1 ? "block text-white/70" : "block"}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease: EASE_OUT, delay: 0.1 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/70"
            {...rise(0.3)}
          >
            Web design, development, AI solutions and branding, built by our team and delivered
            under your agency&apos;s name. You keep the client, the credit and the margin.
          </motion.p>

          <motion.div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3" {...rise(0.34)}>
            <PartnerCTA location="partner_hero" />
            <BriefLink location="partner_hero_brief" dark />
          </motion.div>
          <motion.p className="mt-5 text-[15px] text-white/70" {...rise(0.38)}>
            Paid pilot first. Fixed written quote. No long contract.
          </motion.p>
        </div>
      </div>

      {/* Phones and tablets: the wall sits under the copy, upright. */}
      <div className="relative h-[200px] overflow-hidden px-6 md:h-[360px] md:px-12 lg:hidden">
        <WorkWall columns={2} className="h-full" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0A0A0E] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0E] to-transparent" />
      </div>
    </section>
  );
}
