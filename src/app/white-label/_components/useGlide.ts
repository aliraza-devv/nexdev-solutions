import { useCallback, useEffect, useRef } from "react";
import { animate } from "framer-motion";

// For a row that moves by itself with a CSS animation. glideTo(0) lets it roll
// to a stop and glideTo(1) gets it going again, little by little, so it never
// jumps.
export function useGlide() {
  const row = useRef<HTMLDivElement>(null);
  const change = useRef<ReturnType<typeof animate> | null>(null);

  const glideTo = (speed: number) => {
    const run = row.current?.getAnimations()[0];
    if (!run) return;
    change.current?.stop();
    change.current = animate(run.playbackRate, speed, {
      duration: 0.7,
      ease: "easeOut",
      onUpdate: (value) => {
        run.playbackRate = value;
      },
    });
  };

  return { row, glideTo };
}

// The same for rows you can also drag: the projects and the written reviews.
// Every child of the box is a row that holds two copies of its cards, and each
// may glide its own way. A drag moves all rows with the finger, and letting go
// hands over to the glide at the speed of the flick. While "still" is true
// nothing moves.
export function useDragGlide(still: boolean) {
  const box = useRef<HTMLDivElement>(null);
  const change = useRef<ReturnType<typeof animate> | null>(null);
  const hovered = useRef(false);
  const stilled = useRef(still);
  const drag = useRef({ on: false, moved: false, from: 0, x: 0, time: 0, speed: 0 });

  const rows = useCallback(
    () =>
      Array.from(box.current?.children ?? []).flatMap((row) =>
        row.getAnimations().map((run) => {
          const { duration, direction } = run.effect!.getComputedTiming();
          const time = Number(duration);
          // Pixels per millisecond: below zero for a row that glides to the left.
          const way = direction === "reverse" ? 1 : -1;
          return { run, time, pixels: (way * (row as HTMLElement).offsetWidth) / 2 / time };
        }),
      ),
    [],
  );

  // The flick is in pixels per millisecond, above zero to the right.
  const glideTo = useCallback(
    (speed: number, flick?: number) => {
      const all = rows().map(({ run, pixels }) => ({
        run,
        from: flick === undefined ? run.playbackRate : flick / pixels,
      }));
      if (!all.length) return;
      change.current?.stop();
      change.current = animate(0, 1, {
        duration: 0.9,
        ease: "easeOut",
        onUpdate: (part) => all.forEach(({ run, from }) => (run.playbackRate = from + (speed - from) * part)),
      });
    },
    [rows],
  );
  const stop = useCallback(() => glideTo(0), [glideTo]);
  const go = useCallback(
    (flick?: number) => glideTo(hovered.current || stilled.current ? 0 : 1, flick),
    [glideTo],
  );

  useEffect(() => {
    if (stilled.current === still) return;
    stilled.current = still;
    go();
  }, [still, go]);

  // Moves every row by some pixels. The time stays far from zero, so a drag
  // against the glide never reaches the beginning.
  const moveBy = (pixels: number) =>
    rows().forEach(({ run, time, pixels: perMs }) => {
      const next = Number(run.currentTime) + pixels / perMs;
      run.currentTime = (((next % time) + time) % time) + time * 100;
    });

  const end = (event: React.PointerEvent) => {
    const { on, moved, speed, time } = drag.current;
    if (!on) return;
    drag.current.on = false;
    go(moved && event.timeStamp - time < 80 ? speed : undefined);
  };

  const handlers = {
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      hovered.current = true;
      stop();
    },
    onPointerLeave: (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      hovered.current = false;
      if (!drag.current.on) go();
    },
    onPointerDown: (event: React.PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || !rows().length) return;
      drag.current = { on: true, moved: false, from: event.clientX, x: event.clientX, time: event.timeStamp, speed: 0 };
      stop();
    },
    onPointerMove: (event: React.PointerEvent) => {
      const now = drag.current;
      if (!now.on) return;
      if (!now.moved) {
        if (Math.abs(event.clientX - now.from) < 6) return;
        now.moved = true;
        now.x = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
        change.current?.stop();
        rows().forEach(({ run }) => (run.playbackRate = 0));
      }
      const by = event.clientX - now.x;
      now.speed = 0.7 * (by / Math.max(1, event.timeStamp - now.time)) + 0.3 * now.speed;
      now.x = event.clientX;
      now.time = event.timeStamp;
      moveBy(by);
    },
    onPointerUp: end,
    onPointerCancel: end,
    // A drag is not a click on the card under it.
    onClickCapture: (event: React.MouseEvent) => {
      if (!drag.current.moved) return;
      drag.current.moved = false;
      event.preventDefault();
      event.stopPropagation();
    },
    // Tabbing to a card stops the rows and brings the card into view.
    onFocus: (event: React.FocusEvent) => {
      const card = event.target.closest("li");
      if (!card || !event.target.matches(":focus-visible") || !rows().length) return;
      change.current?.stop();
      rows().forEach(({ run }) => (run.playbackRate = 0));
      moveBy(Math.min(24, card.offsetLeft - 1) - card.getBoundingClientRect().left);
    },
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget)) go();
    },
  };

  return { box, handlers };
}
