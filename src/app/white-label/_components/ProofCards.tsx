"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

import { CONTAINER, EASE_OUT, SECTION_Y, inView } from "./constants";
import { Accent, DISPLAY_FONT } from "./shared";
import { useDragGlide } from "./useGlide";

// Our own studio photos. Only what is on the screens is blurred, so no client
// can be read.
const photo = (name: string) => `/assets/white-label/${name}.webp`;

type Card = {
  // The kind of business. Clients stay unnamed here.
  niche: string;
  // What we did, in one short sentence.
  did: string;
  // The result, read as one sentence: "4.1% store conversion rate."
  number: string;
  claim: string;
  photo: string;
  // What the picture shows, for search engines and screen readers.
  alt: string;
};

// The facts come from our case studies. The crystal and herb store and the
// audio gear store have none, so there the work comes from their project files
// and the conversion rate from the owner.
const CARDS: Card[] = [
  {
    niche: "Law firm platform",
    did: "We built a secure form builder from scratch.",
    number: "30 days",
    claim: "to a working MVP.",
    photo: "card-platform",
    alt: "A law firm platform on a laptop, blurred for privacy",
  },
  {
    niche: "Pet vitamin store",
    did: "We built a Shopify store sorted by pet.",
    number: "4.1%",
    claim: "store conversion rate.",
    photo: "card-pets",
    alt: "A Shopify store for pet vitamins on a laptop, blurred for privacy",
  },
  {
    niche: "Startup agency funnel",
    did: "We built the landing page and lead form in Next.js.",
    number: "$63",
    claim: "per qualified lead, down from $310.",
    photo: "card-startup",
    alt: "A landing page for a startup agency on a laptop, blurred for privacy",
  },
  {
    niche: "Audio gear store",
    did: "We planned the pages and built the Shopify store.",
    number: "3.4%",
    claim: "conversion rate.",
    photo: "card-speakers",
    alt: "A Shopify store for audio gear on a laptop, blurred for privacy",
  },
  {
    niche: "Bamboo paper brand",
    did: "We created the brand and the Shopify store.",
    number: "60 days",
    claim: "to sell out its inventory.",
    photo: "card-bamboo",
    alt: "A Shopify store for bamboo paper on a laptop, blurred for privacy",
  },
  {
    niche: "Amazon agency funnel",
    did: "We built the landing and booking pages in WordPress.",
    number: "74%",
    claim: "of booked calls showed up.",
    photo: "card-funnel",
    alt: "A WordPress landing page for an Amazon agency on a laptop, blurred for privacy",
  },
  {
    niche: "Crystal and herb store",
    did: "We built a custom Shopify theme.",
    number: "3.7%",
    claim: "conversion rate.",
    photo: "card-herbs",
    alt: "A Shopify store for crystals and herbs on a laptop, blurred for privacy",
  },
  {
    niche: "Hard drive store",
    did: "We built the Shopify store and wrote the copy.",
    number: "$0",
    claim: "spent on ads to get the first orders.",
    photo: "card-drives",
    alt: "A Shopify store for hard drives on a laptop, blurred for privacy",
  },
  {
    niche: "Crowdfunding funnel",
    did: "We built the offer page and lead form in Webflow.",
    number: "47%",
    claim: "of ad leads were ready to launch.",
    photo: "card-crowdfunding",
    alt: "A Webflow page for a crowdfunding offer on a laptop, blurred for privacy",
  },
  {
    niche: "Supplement store",
    did: "We built the Shopify store, product pages and checkout.",
    number: "$142K",
    claim: "in sales in the first 90 days.",
    photo: "card-store",
    alt: "A Shopify store for supplements on a laptop, blurred for privacy",
  },
];

const RISE = { hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: 0.9, ease: EASE_OUT } } };

function Word({ children, accent = false }: { children: string; accent?: boolean }) {
  return (
    <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] pr-[0.06em] align-top">
      <motion.span className="inline-block" variants={RISE}>
        {accent ? <Accent dark>{children}</Accent> : children}
      </motion.span>
    </span>
  );
}

// A small tilted picture that opens up after a word and then changes between
// three projects.
function Chip({ photos, tilt }: { photos: string[]; tilt: number }) {
  return (
    <motion.span
      className="wl-work-chip"
      aria-hidden="true"
      variants={{
        hidden: { width: "0em", marginLeft: "0em", scale: 0.4, rotate: 0, opacity: 0 },
        shown: {
          width: "1.7em",
          marginLeft: "0.2em",
          scale: 1,
          rotate: tilt,
          opacity: 1,
          transition: { duration: 0.9, delay: 0.35, ease: EASE_OUT },
        },
      }}
    >
      {photos.map((name, step) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={name}
          src={photo(name)}
          alt=""
          width={320}
          height={160}
          loading="lazy"
          style={{ "--wait": `${step * 3 - 9}s` } as React.CSSProperties}
        />
      ))}
    </motion.span>
  );
}

function Heading() {
  // Phones get three lines of about the same length, wider screens two.
  const phoneEnd = <span className="basis-full md:hidden" aria-hidden="true" />;
  const wideEnd = <span className="hidden basis-full md:block" aria-hidden="true" />;
  const group = "block whitespace-nowrap";
  return (
    <motion.h2
      className="flex flex-wrap justify-center gap-x-[0.24em] px-6 text-center text-[calc((100vw-3rem)/8.6)] leading-[1.18] tracking-tight md:text-[clamp(42px,5.5vw,84px)] md:leading-[1.14]"
      style={DISPLAY_FONT}
      initial="hidden"
      whileInView="shown"
      viewport={inView(0.4)}
      transition={{ staggerChildren: 0.08 }}
    >
      <span className={group}>
        <Word>Projects</Word>
        <Chip photos={["chip-bamboo", "chip-platform", "chip-pets"]} tilt={4} /> <Word>we</Word>
      </span>{" "}
      {phoneEnd}
      <span className={group}>
        <Word>designed,</Word>
      </span>{" "}
      {wideEnd}
      <span className={group}>
        <Word>built</Word>
        <Chip photos={["chip-drives", "chip-crowdfunding", "chip-funnel"]} tilt={-4} />
      </span>{" "}
      {phoneEnd}
      <span className={group}>
        <Word>and</Word>
        <Chip photos={["chip-puppy", "chip-startup", "chip-store"]} tilt={3} /> <Word accent>launched.</Word>
      </span>
    </motion.h2>
  );
}

// The slanted band. You can drag it, and letting go sends it on. It stops while
// the mouse or the keyboard is on it, or after a tap. With less motion it stands
// still, and a swipe or the arrow keys scroll it.
function Band() {
  const [tapped, setTapped] = useState(false);
  const [focused, setFocused] = useState(false);
  const { box, handlers } = useDragGlide(tapped || focused);
  const touch = useRef(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 160 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={inView(0.1)}
      transition={{ duration: 1.4, ease: EASE_OUT }}
    >
      <div
        ref={box}
        className="wl-band select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#A89BFF]"
        role="group"
        aria-label="Projects we built"
        tabIndex={0}
        data-cursor="text"
        {...handlers}
        onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
        onPointerDown={(event) => {
          touch.current = event.pointerType !== "mouse";
          handlers.onPointerDown(event);
        }}
        // A drag never gets here, only a tap.
        onClick={() => touch.current && setTapped(!tapped)}
      >
        <div className="wl-band-row">
          {/* Two copies, so the band never runs out while it loops. Screen
              readers get the first one only. */}
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined}>
              {CARDS.map((card) => (
                <li key={card.photo} className="wl-card">
                  <div className="wl-card-face" style={DISPLAY_FONT}>
                    <Image src={photo(card.photo)} alt={copy ? "" : card.alt} fill sizes="(min-width: 1102px) 23vw, 248px" className="object-cover" />
                    <p className="wl-card-text wl-card-niche">
                      <span className="wl-card-small block text-[#C1B9FF]">White-label</span> {card.niche}
                    </p>
                    <div className="wl-card-text">
                      <p className="wl-card-small text-balance">{card.did}</p>
                      <p className="mt-3 lg:mt-4">
                        <span className="wl-card-number">{card.number}</span>{" "}
                        <span className="wl-card-claim mt-1.5 block lg:mt-2">{card.claim}</span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Our work: a heading with pictures in it and a slanted band with one card per
// project.
export default function ProofCards() {
  return (
    <section id="work" className={cn("overflow-x-clip bg-[#0A0A0E] text-white", SECTION_Y)}>
      <Heading />
      <Band />
      <div className={CONTAINER}>
        <p className="mx-auto max-w-[42rem] text-balance text-center text-lg leading-relaxed text-white/70">
          The screens are blurred on purpose. We&apos;d keep your clients private too.
        </p>
      </div>
    </section>
  );
}
