"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { MotionConfig, MotionGlobalConfig } from "framer-motion";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

// The server can't know this setting, so the first render always says false
// and the real answer follows right after. Framer's own hook answers during
// that first render, which leaves the server's hidden styles stuck on the page.
export function useReduceMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

// Runs before anything else on the page starts to animate, and hands the
// setting back when the visitor leaves for another page.
function SkipMotion() {
  useLayoutEffect(() => {
    const apply = () => {
      MotionGlobalConfig.skipAnimations = window.matchMedia(QUERY).matches;
    };
    apply();
    const unsubscribe = subscribe(apply);
    return () => {
      unsubscribe();
      MotionGlobalConfig.skipAnimations = false;
    };
  }, []);
  return null;
}

// For visitors who asked for less motion, every entrance jumps straight to its
// final state. White-label.css does the same for the CSS animations.
export function ReduceMotionConfig({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SkipMotion />
      {children}
    </MotionConfig>
  );
}
