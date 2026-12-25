"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";

import { useReduceMotion } from "../white-label/_components/reduce-motion";
import { startShotWall } from "./shot-wall-gl";
import "./shot-wall.css";

// Real sites we shipped, blurred so no client name, logo or headline can be
// read. To show our own demo builds instead, swap the files here.
// [[FILL: list of own demo build screenshots]]
const WALL_SHOTS = Array.from({ length: 9 }, (_, i) => `/assets/white-label/wall-${i + 1}.webp`);

// The wall of sites we shipped, behind the white-label hero and the last call to
// action on every page. The columns drift up and down over a gently curved
// surface (see .wl-shots in shot-wall.css). For visitors with a mouse, shot-wall-gl.ts takes over and
// draws the same wall so it swells and lights up around the mouse.
export default function ShotWall({
  columns,
  rest,
  lightFrom = 0,
  eager = false,
  className,
}: {
  /** Where each column starts in the list of shots, so neighbours differ. */
  columns: number[];
  /** Where the light waits, in percent of the wall from its top left corner. */
  rest: { x: number; y: number };
  /** How far left the light may go, in percent, where copy covers that side. */
  lightFrom?: number;
  /** For the top of the page: the shots load right away and before the scripts
   *  (they are about 4 KB each), not when close. */
  eager?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px" });
  const reduce = useReduceMotion();
  const { x, y } = rest;
  const starts = columns.join();

  useEffect(() => {
    const wall = ref.current;
    if (!wall || !near || reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    return startShotWall(wall, {
      shots: WALL_SHOTS,
      columns: starts.split(",").map(Number),
      rest: { x, y },
      lightFrom,
    });
  }, [lightFrom, near, reduce, starts, x, y]);

  return (
    <div
      ref={ref}
      className={`wl-shots ${className ?? ""}`}
      style={{ "--rest-x": `${x - 50}%`, "--rest-y": `${y - 50}%` } as CSSProperties}
      aria-hidden="true"
    >
      <div className="wl-shots-scene">
        {columns.map((start, c) => (
          <div
            key={start}
            className="wl-shots-col"
            style={{ "--col": c - (columns.length - 1) / 2 } as CSSProperties}
          >
            {WALL_SHOTS.map((_, i) => (
              <div key={i} className="wl-shot" style={{ "--i": i } as CSSProperties}>
                {eager || near ? (
                  <Image
                    src={WALL_SHOTS[(start + i) % WALL_SHOTS.length]}
                    alt=""
                    width={524}
                    height={354}
                    loading="eager"
                    fetchPriority={eager ? "high" : undefined}
                    unoptimized
                    className="wl-shot-face"
                  />
                ) : null}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="wl-shots-light" />
    </div>
  );
}
