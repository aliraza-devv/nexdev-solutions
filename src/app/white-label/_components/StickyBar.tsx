"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

import { BriefLink, PartnerCTA } from "./shared";

// Phones only: both ways in stay within reach of the thumb. Appears after the
// first screen and leaves when the last section, with its own buttons, arrives.
// It also steps aside for the buttons in the steps circle (Steps.tsx).
// It sits under the menu (z-50) and the cookie banner (z-60).
export default function StickyBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const last = document.getElementById("cta");
    const circle = document.getElementById("steps-ending");
    if (!hero || !last) return;
    const visible = new Map<Element, boolean>([[hero, true]]);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) visible.set(entry.target, entry.isIntersecting);
      setShown(![...visible.values()].includes(true));
    });
    observer.observe(hero);
    observer.observe(last);
    if (circle) observer.observe(circle);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2.5 border-t border-[#0A0A0E]/10 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 md:hidden",
        shown ? "translate-y-0" : "translate-y-full",
      )}
    >
      <PartnerCTA location="partner_sticky" label="Book a call" className="px-4 shadow-none" />
      <BriefLink location="partner_sticky_brief" className="px-4" />
    </div>
  );
}
