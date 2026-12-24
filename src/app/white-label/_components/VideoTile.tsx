"use client";

import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

import type { PartnerVideo } from "./data";
import SilentClip from "./SilentClip";

// A person talking, big enough to see. A silent clip of the real recording
// plays in the tile; a click opens the full video with sound.
export default function VideoTile({
  video,
  onPlay,
  still = false,
  sizes,
  className,
}: {
  video: PartnerVideo;
  onPlay: (video: PartnerVideo) => void;
  // True while the full video is open, so nothing moves behind it.
  still?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      data-cursor="video"
      aria-label={`Watch the video from ${video.name}, ${video.length} long`}
      className={cn(
        "group relative block overflow-hidden rounded-3xl bg-[#14131B] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7B68FF]",
        className,
      )}
    >
      <SilentClip poster={video.poster} clip={video.clip} still={still} sizes={sizes} />
      <span
        className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-white p-1.5 pr-5 text-[15px] font-semibold text-[#0A0A0E] shadow-[0_10px_30px_-10px_rgba(10,10,14,0.6)] transition-colors duration-300 group-hover:bg-[#5C45FD] group-hover:text-white"
        aria-hidden="true"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5C45FD] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#5C45FD]">
          <Play className="h-4 w-4 translate-x-px fill-current" />
        </span>
        <span>Watch {video.length}</span>
      </span>
    </button>
  );
}
