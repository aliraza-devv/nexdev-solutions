"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

// Saddam's testimonial, played in place. The file is about 8 MB, so until
// someone presses play this is only a picture and a button, and the calendar
// above it never has to share the connection.
export default function ClientVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-[9/16] w-full max-w-[240px] shrink-0 overflow-hidden rounded-2xl bg-[#0A0A0E]">
      {playing ? (
        <video
          // Keyboard users land on the player, not back at the top of the page.
          ref={(el) => el?.focus({ preventScroll: true })}
          src="/assets/TESTIMONIALS/Saddam.mp4"
          poster="/assets/TESTIMONIALS/posters/saddam.webp"
          className="absolute inset-0 h-full w-full object-cover"
          aria-label="Saddam Hasan talks about working with NeXDev"
          autoPlay
          controls
          playsInline
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          data-cursor="video"
          aria-label="Play Saddam Hasan's video, 1 minute 27 seconds"
          className="group absolute inset-0 h-full w-full"
        >
          <Image
            src="/assets/TESTIMONIALS/posters/saddam.webp"
            alt=""
            fill
            sizes="240px"
            className="object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#5C45FD] text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
              <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
            </span>
          </span>
          <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-1 text-[13px] font-medium leading-none text-white">
            1:27
          </span>
        </button>
      )}
    </div>
  );
}
