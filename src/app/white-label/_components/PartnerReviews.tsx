"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

import { CONTAINER, SECTION_Y } from "./constants";
import { SplitHeading } from "./shared";
import { SADDAM_VIDEO, type PartnerVideo } from "./data";
import Lightbox from "./Lightbox";
import ReviewWall, { type Review } from "./ReviewWall";
import VideoModal from "./VideoModal";
import VideoRow from "./VideoRow";

const video = (
  id: string,
  name: string,
  role: string,
  quote: string,
  file: string,
  poster: string,
  ratio: number,
  length: string,
): PartnerVideo => ({
  id,
  name,
  role,
  quote,
  src: `/assets/TESTIMONIALS/${file}`,
  poster: `/assets/TESTIMONIALS/posters/${poster}.webp`,
  clip: `/assets/white-label/clips/${id}.mp4`,
  ratio,
  length,
});

// Words each person says in their own video. Saddam's come from the captions
// in his recording. To add an agency partner, add their video here:
// [[FILL: agency partner quote, name, agency, permission]]
const VIDEOS: PartnerVideo[] = [
  ...(SADDAM_VIDEO
    ? [{ ...SADDAM_VIDEO, quote: "What is great is the speed at which these guys operate." }]
    : []),
  video("hamna", "Hamna", "CEO, Alphagon", "Best part was they were super responsive.", "Hamna.mp4", "hamna", 9 / 16, "0:31"),
  video("jane", "Jane", "CEO, Outsouth Tech", "We couldn't be happier.", "Testimonial-1.mp4", "testimonial-1", 3 / 4, "0:30"),
  video(
    "trishelle",
    "Trishelle",
    "CEO, Smarterform",
    "I definitely recommend them for design & development.",
    "Testimonial-2.MP4",
    "testimonial-2",
    3 / 4,
    "0:38",
  ),
];

// Real people first: their videos are the biggest thing in the section and move
// on their own. Every written review opens the screenshot it was copied from.
export default function PartnerReviews() {
  const [playing, setPlaying] = useState<PartnerVideo | null>(null);
  const [original, setOriginal] = useState<Review | null>(null);
  const closeVideo = useCallback(() => setPlaying(null), []);
  const closeOriginal = useCallback(() => setOriginal(null), []);

  return (
    <section id="reviews" className={cn("overflow-x-clip bg-[#F1F0F7] text-[#0A0A0E]", SECTION_Y)}>
      <div className={CONTAINER}>
        <SplitHeading parts={["What partners and clients", { accent: "say." }]} size="clamp(34px, 4vw, 56px)" />
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#0A0A0E]/70">
          Press play to hear it from them. Open any written review to see the original.
        </p>

        <div className="mt-8 space-y-9 lg:mt-12 lg:space-y-12">
          <VideoRow videos={VIDEOS} onPlay={setPlaying} still={playing !== null} />
          <ReviewWall onOpen={setOriginal} still={playing !== null || original !== null} />
        </div>
      </div>

      <VideoModal video={playing} onClose={closeVideo} />
      <Lightbox
        open={original !== null}
        label={original ? `Original ${original.site} review from ${original.name}` : ""}
        onClose={closeOriginal}
      >
        {original ? (
          // Wider than a phone on purpose, so the words stay readable: swipe
          // sideways to read on.
          <div className="max-w-[92vw] overflow-x-auto rounded-2xl bg-white">
            <Image
              src={`/assets/Reviews/${original.shot.file}`}
              alt={`Screenshot of the full ${original.site} review from ${original.name}. It includes: ${original.quote}`}
              width={original.shot.width}
              height={original.shot.height}
              unoptimized
              className="h-auto min-w-[560px] max-w-none sm:min-w-0 sm:max-w-full"
            />
          </div>
        ) : null}
      </Lightbox>
    </section>
  );
}
