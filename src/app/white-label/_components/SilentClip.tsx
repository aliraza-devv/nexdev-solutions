"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

import { useReduceMotion } from "./reduce-motion";

// A short silent clip of someone talking, filling the box it is put in. It
// plays while it is on screen, and only downloads when it comes into view.
// With less motion the still picture stays. Put it in a "group" for the zoom.
export default function SilentClip({
  poster,
  clip,
  still = false,
  sizes,
  className,
}: {
  poster: string;
  clip: string;
  // True while the full video is open, so nothing moves behind it.
  still?: boolean;
  sizes: string;
  className?: string;
}) {
  const player = useRef<HTMLVideoElement>(null);
  const onScreen = useInView(player, { amount: 0.35 });
  const reduce = useReduceMotion();
  const [started, setStarted] = useState(false);
  const moving = onScreen && !reduce && !still;

  useEffect(() => {
    const el = player.current;
    if (!el) return;
    // Some phones refuse to play on low battery. The still picture stays then.
    if (moving) el.play().catch(() => {});
    else el.pause();
  }, [moving]);

  return (
    <>
      <Image
        src={poster}
        alt=""
        fill
        sizes={sizes}
        className={cn("object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]", className)}
      />
      <video
        ref={player}
        src={clip}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        aria-hidden="true"
        onPlaying={() => setStarted(true)}
        className={cn(
          "pointer-events-none absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.03]",
          started && !reduce ? "opacity-100" : "opacity-0",
          className,
        )}
      />
    </>
  );
}
