"use client";

import { Fragment, useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

import { CONTAINER, SECTION_Y, inView } from "./constants";
import { SADDAM } from "./facts";
import { DISPLAY_FONT, EASE_OUT } from "./shared";
import { SADDAM_VIDEO, SADDAM_WIDE } from "./data";
import SilentClip from "./SilentClip";
import VideoModal from "./VideoModal";

type Piece = {
  text: string;
  accent?: boolean;
  after?: string;
  photo?: string;
  focus?: string;
  // Where a line ends after this piece: on phones, on wider screens, or on both.
  ends?: "phone" | "wide" | "both";
};

// SADDAM_QUOTE from data.ts, cut where a line can end. Phones get six lines of
// about the same length, wider screens get five.
const PIECES: Piece[] = [
  { text: "\u201cWe've been using", ends: "phone" },
  { text: "their", photo: "founder", focus: "50% 38%", ends: "wide" },
  { text: "services as", ends: "phone" },
  { text: "a white-label", ends: "wide" },
  { text: "service.", ends: "phone" },
  { text: "So far it's", photo: "service-development", focus: "60% 30%", ends: "both" },
  { text: "working well", accent: true },
  { text: "for us", ends: "phone" },
  { text: "and", ends: "wide" },
  { text: "our", photo: "service-design", focus: "45% 45%", after: "clients.\u201d" },
];
const LINE_END = { phone: "sm:hidden", wide: "hidden sm:block", both: "" } as const;

// The words sit on a big drum that turns as you scroll. The drum's radius is
// 62% of the screen's height, and .wl-drum in white-label.css does the drawing.
const RADIUS = 0.62;
const MOST = 1.08;

function DrumPiece({ piece: { text, accent, after, photo, focus } }: { piece: Piece }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Followed from just below the screen to just above it, so a line is already
  // turning when it comes into view.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 1.4", "end -0.4"] });
  // How far round the drum this line is, in radians. 0 is the middle of the screen.
  const turn = useTransform(scrollYProgress, (p) => {
    const line = ref.current ? ref.current.offsetHeight / window.innerHeight : 0;
    return Math.max(-MOST, Math.min(MOST, ((0.5 - p) * (1.8 + line)) / RADIUS));
  });
  // Bright near the middle, gone at the edges, so a folded line never shows
  // behind the logos above or the video below.
  const light = useTransform(turn, (at) => {
    const away = Math.abs(at);
    return away < 0.3 ? 1 : Math.max(0, 1 - (away - 0.3) * 2.1);
  });

  return (
    <motion.span
      ref={ref}
      className={cn("wl-drum-line", accent && "italic text-[#A89BFF]")}
      style={{ "--turn": turn, "--light": light } as unknown as React.CSSProperties}
    >
      {text}
      {photo ? (
        <span className="wl-drum-photo" aria-hidden="true">
          <Image
            src={`/assets/white-label/${photo}.webp`}
            alt=""
            fill
            sizes="(min-width: 640px) 160px, 80px"
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </span>
      ) : null}
      {after ? ` ${after}` : null}
    </motion.span>
  );
}

// The strongest proof we have: an agency owner saying he runs client work
// through us. His name, photo and video follow the setting in facts.ts.
// PERMISSION CHECK: confirm Saddam is happy to be named on the white-label page.
export default function AgencyProof() {
  const [playing, setPlaying] = useState(false);
  const close = useCallback(() => setPlaying(false), []);
  const quote = useRef<HTMLQuoteElement>(null);
  const { scrollYProgress: through } = useScroll({ target: quote, offset: ["start end", "end start"] });

  return (
    <section className={cn("overflow-clip bg-[#0A0A0E] text-white", SECTION_Y)}>
      <figure className={CONTAINER}>
        <motion.blockquote
          ref={quote}
          className="wl-drum"
          style={{ ...DISPLAY_FONT, "--through": through } as unknown as React.CSSProperties}
        >
          {PIECES.map((piece) => (
            <Fragment key={piece.text}>
              <DrumPiece piece={piece} />{" "}
              {piece.ends ? <span className={cn("basis-full", LINE_END[piece.ends])} aria-hidden="true" /> : null}
            </Fragment>
          ))}
        </motion.blockquote>

        {SADDAM_VIDEO ? (
          // One wide picture under the words: the video on the left, and the
          // room behind him carrying on to the right, where his name sits. The
          // button covers the whole picture.
          <motion.figcaption
            className="wl-voice group mt-10 sm:mt-12 lg:mt-14"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView()}
            transition={{ duration: 0.9, ease: EASE_OUT }}
          >
            <span className="wl-voice-clip">
              <SilentClip
                {...SADDAM_WIDE}
                still={playing}
                sizes="(min-width: 640px) 420px, 100vw"
                className="object-top"
              />
            </span>
            <span className="wl-voice-name">
              <span
                className="block text-[min(10.6vw,2.5rem)] leading-[1.05] tracking-[-0.035em] text-white sm:text-[min(5.6vw,5rem)]"
                style={DISPLAY_FONT}
              >
                {SADDAM.name}
              </span>
              <span className="mt-2 block text-[15px] leading-relaxed text-white/80 sm:text-[16px] lg:mt-3 lg:text-[19px]">
                {SADDAM.role}
              </span>
              <button
                type="button"
                onClick={() => setPlaying(true)}
                data-cursor="video"
                aria-label={`Watch the video from ${SADDAM_VIDEO.name}, ${SADDAM_VIDEO.length} long`}
                className="mt-5 inline-flex items-center gap-3 rounded-full bg-white p-1.5 pr-5 text-[15px] font-semibold text-[#0A0A0E] transition-colors duration-300 after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A89BFF] group-hover:bg-[#5C45FD] group-hover:text-white lg:mt-7"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5C45FD] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#5C45FD]">
                  <Play className="h-4 w-4 translate-x-px fill-current" aria-hidden="true" />
                </span>
                Watch {SADDAM_VIDEO.length}
              </button>
            </span>
          </motion.figcaption>
        ) : (
          <figcaption className="mt-12 text-center">
            <span className="block text-[22px] leading-tight text-white sm:text-[28px] lg:text-[34px]" style={DISPLAY_FONT}>
              {SADDAM.name}
            </span>
            <span className="mt-2 block text-[15px] leading-relaxed text-white/70 lg:text-[17px]">{SADDAM.role}</span>
          </figcaption>
        )}
      </figure>

      <VideoModal video={playing ? SADDAM_VIDEO : null} onClose={close} />
    </section>
  );
}
