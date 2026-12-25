"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { SiUpwork } from "react-icons/si";
import { Maximize2, Star } from "lucide-react";
import { cn } from "@/lib/utils";

import { CARD_LIGHT, inView } from "./constants";
import { EASE_OUT } from "./shared";
import { useDragGlide } from "./useGlide";

type Site = "Google" | "LinkedIn" | "Upwork" | "Clutch";

export type Review = {
  id: string;
  site: Site;
  // The picture shown on the site. Clutch shows none, so its own letter mark is
  // used, and Upwork falls back to its icon.
  photo?: string;
  name: string;
  when?: string;
  stars: boolean;
  quote: string;
  // The screenshot the words were copied from.
  shot: { file: string; width: number; height: number };
};

const photo = (file: string) => `/assets/white-label/reviewers/${file}.webp`;

// Every written review we have, whole sentences, nothing reworded. From 1024px
// up they fill three columns from the top down, so the same person never sits
// side by side.
const REVIEWS: Review[] = [
  {
    id: "la-outsourced",
    site: "Google",
    photo: photo("la-outsourced"),
    name: "L&A Outsourced",
    stars: true,
    quote: "Their commitment to quality and attention to detail really set them apart.",
    shot: { file: "r-1.PNG", width: 684, height: 307 },
  },
  {
    id: "sheraz-ali-linkedin",
    site: "LinkedIn",
    photo: photo("sheraz-ali-linkedin"),
    name: "Sheraz Ali",
    when: "Feb 2024",
    stars: false,
    quote: "Despite challenges, Ali Raza met deadlines and delivered a high-quality product.",
    shot: { file: "r-4.PNG", width: 789, height: 316 },
  },
  {
    id: "abid-climax",
    site: "Google",
    photo: photo("abid-climax"),
    name: "Abid Climax Machinery Store",
    stars: true,
    quote: "They made a fantastic website that was even better than we hoped for.",
    shot: { file: "r-5.PNG", width: 684, height: 182 },
  },
  {
    id: "upwork-nextjs",
    site: "Upwork",
    name: "Landing page client",
    when: "Oct 2023",
    stars: true,
    quote: "Communication was excellent and totally understood what I wanted, and deadlines were met with professionalism.",
    shot: { file: "r-6.PNG", width: 801, height: 408 },
  },
  {
    id: "ibtsam-khan",
    site: "Google",
    photo: photo("ibtsam-khan"),
    name: "Ibtsam Khan",
    stars: true,
    quote: "If you need a website, these guys are the ones to call!",
    shot: { file: "r-0.PNG", width: 679, height: 204 },
  },
  {
    id: "upwork-shopify",
    site: "Upwork",
    name: "Shopify store client",
    when: "Oct 2023",
    stars: true,
    quote: "The E-Commerce website on Shopify was visually appealing and highly functional.",
    shot: { file: "r-7.PNG", width: 801, height: 268 },
  },
  {
    id: "sheraz-ali-google",
    site: "Google",
    photo: photo("sheraz-ali-google"),
    name: "Sheraz Ali",
    stars: true,
    quote: "They were easy to work with, communicated clearly, and made sure we were happy every step of the way.",
    shot: { file: "r-2.PNG", width: 682, height: 211 },
  },
  {
    id: "clutch",
    site: "Clutch",
    photo: photo("clutch"),
    name: "Website client",
    when: "Sep 2024",
    stars: true,
    quote: "NeXDev Solutions was very professional and provided value for money.",
    shot: { file: "cc.PNG", width: 508, height: 371 },
  },
  {
    id: "trishelle-chollette",
    site: "LinkedIn",
    photo: photo("trishelle-chollette"),
    name: "Trishelle Chollette",
    when: "May 2024",
    stars: false,
    quote: "I enthusiastically endorse Ali for any web or software development needs.",
    shot: { file: "r-3.PNG", width: 793, height: 143 },
  },
];

// The two rows on phones and tablets. In this order the reviews also fill the
// three columns on wider screens.
const ROWS = [REVIEWS.slice(0, 5), REVIEWS.slice(5)];

const SITE_BADGE: Partial<Record<Site, { Icon: IconType; className?: string }>> = {
  Google: { Icon: FcGoogle },
  LinkedIn: { Icon: FaLinkedin, className: "text-[#0A66C2]" },
};

// The reviewer's own picture, cut from the screenshot, with the site's mark on
// its corner.
function Face({ review }: { review: Review }) {
  const badge = SITE_BADGE[review.site];
  return (
    <span className="relative h-11 w-11 shrink-0" aria-hidden="true">
      {review.photo ? (
        <Image src={review.photo} alt="" width={44} height={44} unoptimized className="h-11 w-11 rounded-full" />
      ) : (
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#108A00] text-white">
          <SiUpwork className="h-6 w-6" />
        </span>
      )}
      {badge ? (
        <span className="absolute -bottom-0.5 -right-0.5 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white">
          <badge.Icon className={cn("h-4 w-4", badge.className)} />
        </span>
      ) : null}
    </span>
  );
}

const OPEN =
  "absolute inset-0 flex items-start justify-end rounded-3xl p-5 text-[#0A0A0E]/45 transition-colors duration-300 hover:text-[#5C45FD] focus-visible:text-[#5C45FD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C45FD]";

// The whole card is one button, so a click anywhere on it opens the original.
// The second copy of a row is a picture of the first: it can be tapped, but
// keyboards and screen readers skip it.
function ReviewCard({ review, copy, onOpen }: { review: Review; copy: boolean; onOpen: () => void }) {
  const { site, name, when, stars, quote } = review;
  return (
    <figure
      className={cn(CARD_LIGHT, "relative w-full select-none p-5 transition-colors duration-300 hover:border-[#5C45FD]/50")}
    >
      <figcaption className="flex items-center gap-3">
        <Face review={review} />
        <span className="min-w-0">
          <span className="block pr-8 text-base font-semibold leading-snug text-[#0A0A0E]">{name}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-[#0A0A0E]/70">
            {stars ? (
              <span className="flex gap-0.5 text-[#F5A300]" role="img" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="h-3.5 w-3.5 fill-current lg:h-3 lg:w-3 xl:h-3.5 xl:w-3.5" strokeWidth={0} aria-hidden="true" />
                ))}
              </span>
            ) : null}
            {when ? `${site}, ${when}` : site}
          </span>
        </span>
      </figcaption>
      <blockquote className="mt-3 text-base leading-normal text-[#0A0A0E]">&ldquo;{quote}&rdquo;</blockquote>
      {copy ? (
        <span onClick={onOpen} data-cursor="tab" className={OPEN}>
          <Maximize2 className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
        </span>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          data-cursor="tab"
          aria-label={`See the original ${site} review from ${name}`}
          className={OPEN}
        >
          <Maximize2 className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
        </button>
      )}
    </figure>
  );
}

// The written reviews. Below 1024px they are two rows that glide, the first
// from right to left and the second from left to right. Holding or dragging
// takes over, letting go sends them on. From 1024px up all nine stand still,
// three by three.
export default function ReviewWall({ still, onOpen }: { still: boolean; onOpen: (review: Review) => void }) {
  // Nothing moves behind an open video or picture.
  const { box, handlers } = useDragGlide(still);

  return (
    <motion.div
      ref={box}
      className="wl-reviews -mx-6 md:-mx-12 lg:mx-0"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView(0.1)}
      transition={{ duration: 0.8, ease: EASE_OUT }}
      {...handlers}
    >
      {ROWS.map((reviews) => (
        <div key={reviews[0].id} className="wl-reviews-row" style={{ "--cards": reviews.length } as React.CSSProperties}>
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {reviews.map((review) => (
                <li key={review.id}>
                  <ReviewCard review={review} copy={copy} onOpen={() => onOpen(review)} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </motion.div>
  );
}
