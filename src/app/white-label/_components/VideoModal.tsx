"use client";

import type { PartnerVideo } from "./data";
import Lightbox from "./Lightbox";

// Plays one testimonial with sound.
export default function VideoModal({ video, onClose }: { video: PartnerVideo | null; onClose: () => void }) {
  return (
    <Lightbox open={video !== null} label={video ? `Video from ${video.name}, ${video.role}` : ""} onClose={onClose}>
      {video ? (
        <>
          <video
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            className="max-h-[78vh] w-auto max-w-[92vw] rounded-2xl bg-black shadow-2xl"
            style={{ aspectRatio: video.ratio }}
          />
          <p className="mt-4 text-center text-sm text-white/80">
            <span className="font-bold text-white">{video.name}</span>, {video.role}
          </p>
        </>
      ) : null}
    </Lightbox>
  );
}
