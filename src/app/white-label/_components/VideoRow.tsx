"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

import { inView } from "./constants";
import type { PartnerVideo } from "./data";
import { useReduceMotion } from "./reduce-motion";
import { DISPLAY_FONT, EASE_OUT } from "./shared";
import VideoTile from "./VideoTile";

// The whole row arrives together, so a card is ready before you move to it.
const ROW_IN = { hidden: {}, shown: { transition: { staggerChildren: 0.08 } } };
const CARD_IN = {
  hidden: { opacity: 0, y: 32 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
};

const ARROW =
  "flex h-12 w-12 items-center justify-center rounded-full transition-[background-color,border-color,opacity,transform] duration-300 active:scale-95 aria-disabled:pointer-events-none aria-disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C45FD]";

// The people on video. Four across from 1024px up. Below that it is a row with
// two buttons that move it one video at a time. Swiping works too.
export default function VideoRow({
  videos,
  onPlay,
  still,
}: {
  videos: PartnerVideo[];
  onPlay: (video: PartnerVideo) => void;
  still: boolean;
}) {
  const row = useRef<HTMLUListElement>(null);
  const reduce = useReduceMotion();
  const [at, setAt] = useState<"start" | "middle" | "end">("start");
  const { scrollXProgress } = useScroll({ container: row });
  // The line starts one video long and is full at the last one.
  const line = useTransform(scrollXProgress, [0, 1], [1 / videos.length, 1]);
  useMotionValueEvent(scrollXProgress, "change", (p) => setAt(p < 0.02 ? "start" : p > 0.98 ? "end" : "middle"));

  const move = (by: 1 | -1) => {
    const [first, second] = Array.from(row.current?.children ?? []) as HTMLElement[];
    if (!row.current || !second) return;
    row.current.scrollBy({ left: by * (second.offsetLeft - first.offsetLeft), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      <motion.ul
        ref={row}
        id="video-reviews"
        className="wl-swipe relative -mx-6 flex gap-4 overflow-x-auto px-6 md:-mx-12 md:gap-5 md:px-12 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0"
        initial="hidden"
        whileInView="shown"
        viewport={inView(0.1)}
        variants={ROW_IN}
      >
        {videos.map((item) => (
          <motion.li
            key={item.id}
            className="w-[70vw] max-w-[300px] shrink-0 lg:w-auto lg:max-w-none"
            variants={CARD_IN}
          >
            <VideoTile
              video={item}
              onPlay={onPlay}
              still={still}
              sizes="300px"
              className="aspect-[9/15] w-full lg:aspect-[9/16] xl:aspect-[9/15]"
            />
            <p className="mt-4 text-[19px] leading-snug tracking-tight lg:min-h-[3lh] xl:min-h-[2lh]" style={DISPLAY_FONT}>
              &ldquo;{item.quote}&rdquo;
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#0A0A0E]/70">
              <span className="font-semibold text-[#0A0A0E]">{item.name}</span>, {item.role}
            </p>
          </motion.li>
        ))}
      </motion.ul>

      {/* The buttons need JavaScript, so without it only swiping is left. */}
      <div className="mt-5 flex items-center gap-3 lg:hidden [@media(scripting:none)]:hidden">
        <span className="mr-3 h-[3px] flex-1 overflow-hidden rounded-full bg-[#0A0A0E]/10" aria-hidden="true">
          <motion.span className="block h-full origin-left rounded-full bg-[#5C45FD]" style={{ scaleX: line }} />
        </span>
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous video"
          aria-controls="video-reviews"
          aria-disabled={at === "start"}
          data-cursor="button"
          className={cn(ARROW, "border border-[#0A0A0E]/20 bg-white text-[#0A0A0E] hover:border-[#0A0A0E]/40")}
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next video"
          aria-controls="video-reviews"
          aria-disabled={at === "end"}
          data-cursor="button"
          className={cn(ARROW, "bg-[#5C45FD] text-white hover:bg-[#4a36e0]")}
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
