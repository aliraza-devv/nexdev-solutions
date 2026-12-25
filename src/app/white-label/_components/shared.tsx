"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

import { BOOKING_HREF, BRIEF_HREF, BRIEF_LABEL, CTA_LABEL, DISPLAY_FONT, EASE_OUT, inView } from "./constants";

export { DISPLAY_FONT, EASE_OUT } from "./constants";

export function Chip({
  children,
  dark = false,
  className,
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em]",
        dark
          ? "border-[#5C45FD]/40 bg-[#5C45FD]/10 text-[#C1B9FF]"
          : "border-[#5C45FD]/25 bg-[#5C45FD]/[0.06] text-[#5C45FD]",
        className,
      )}
    >
      {children}
    </span>
  );
}

// The page's main call to action. Same look everywhere, the location tag
// differs so GA4 can tell which spot was clicked.
export function PartnerCTA({
  location,
  label = CTA_LABEL,
  className,
}: {
  location: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href={BOOKING_HREF}
      data-cursor="cta"
      data-track="cta"
      data-track-location={location}
      className={cn(
        "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#5C45FD] px-5 py-3 sm:px-6 text-sm font-bold text-white shadow-lg shadow-[#5C45FD]/25 transition-[background-color,transform] duration-300 hover:bg-[#4a36e0] active:scale-[0.97]",
        className,
      )}
      style={DISPLAY_FONT}
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

// The lighter way in: the short brief form.
export function BriefLink({
  location,
  dark = false,
  className,
}: {
  location: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={BRIEF_HREF}
      prefetch={false}
      data-cursor="button"
      data-track="cta"
      data-track-location={location}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-full border px-5 py-3 sm:px-6 text-sm font-bold transition-[background-color,border-color,transform] duration-300 active:scale-[0.97]",
        dark
          ? "border-white/25 text-white hover:border-white/50 hover:bg-white/[0.06]"
          : "border-[#0A0A0E]/20 text-[#0A0A0E] hover:border-[#0A0A0E]/40 hover:bg-[#0A0A0E]/[0.03]",
        className,
      )}
      style={DISPLAY_FONT}
    >
      {BRIEF_LABEL}
    </Link>
  );
}

// Section headline in the site's style: Arial, one italic purple word.
export function Accent({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <span className={cn("italic", dark ? "text-[#A89BFF]" : "text-[#5C45FD]")}>{children}</span>;
}

// A section headline whose words rise into place when it scrolls into view.
// The words are in the page once: they only move, so they can always be read.
// Pass the words as parts; an { accent } part is the italic purple phrase, which
// never breaks across two lines.
type HeadingPart = string | { accent: string };

export function SplitHeading({
  parts,
  dark = false,
  as: Tag = "h2",
  className,
  size = "clamp(36px, 4.6vw, 64px)",
}: {
  parts: HeadingPart[];
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
  size?: string;
}) {
  // Each group stays on one line: a plain word on its own, or a whole accent.
  const groups = parts.flatMap((part) =>
    typeof part === "string"
      ? part.split(" ").filter(Boolean).map((w) => ({ words: [w], accent: false }))
      : [{ words: part.accent.split(" "), accent: true }],
  );

  return (
    <Tag
      className={cn("leading-[1.08] tracking-tight", dark ? "text-white" : "text-[#0A0A0E]", className)}
      style={{ ...DISPLAY_FONT, fontSize: size }}
    >
      <motion.span
        className="block"
        initial="hidden"
        whileInView="shown"
        viewport={inView(0.4)}
        transition={{ staggerChildren: 0.06 }}
      >
        {groups.map((group, g) => (
          <Fragment key={g}>
            <span className="whitespace-nowrap">
              {group.words.map((word, i) => (
                <Fragment key={i}>
                  <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] pr-[0.06em] align-top">
                    <motion.span
                      className={cn(
                        "inline-block",
                        group.accent && (dark ? "italic text-[#A89BFF]" : "italic text-[#5C45FD]"),
                      )}
                      variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
                      transition={{ duration: 0.9, ease: EASE_OUT }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {i < group.words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
            {g < groups.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}
