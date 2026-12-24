"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

import { CARD_LIGHT, CONTAINER, SECTION_Y } from "./constants";
import { PARTNER_FAQS } from "./faq-data";
import { WithFills } from "./Fill";
import { useReduceMotion } from "./reduce-motion";
import { DISPLAY_FONT, SplitHeading } from "./shared";

export default function PartnerFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReduceMotion();

  return (
    <section id="faq" className={cn("bg-white", SECTION_Y)}>
      <div className={cn(CONTAINER, "grid gap-9 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16")}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SplitHeading parts={["What agencies", { accent: "ask" }, "us first."]} size="clamp(32px, 3.9vw, 54px)" />
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-[#0A0A0E]/70">Not here? Ask us on the call.</p>
        </div>

        <ul className="space-y-2.5">
          {PARTNER_FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className={cn(CARD_LIGHT, "shadow-none transition-colors duration-300", isOpen && "border-[#5C45FD]/50")}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`wl-faq-${i}`}
                    data-cursor="button"
                    data-track="faq"
                    className="group flex w-full items-center justify-between gap-5 rounded-3xl px-5 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C45FD] sm:px-6 sm:py-3.5"
                  >
                    <span
                      className={cn(
                        "text-[18px] leading-snug transition-colors md:text-xl",
                        isOpen ? "text-[#5C45FD]" : "text-[#0A0A0E] group-hover:text-[#5C45FD]",
                      )}
                      style={DISPLAY_FONT}
                    >
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300",
                        isOpen ? "rotate-45 border-[#5C45FD] bg-[#5C45FD] text-white" : "border-black/15 text-[#0A0A0E]",
                      )}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                {/* Closed answers stay in the page at zero height, so search engines can read them. */}
                <motion.div
                  id={`wl-faq-${i}`}
                  initial={false}
                  animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                  inert={!isOpen}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] px-5 pb-5 text-base leading-relaxed text-[#0A0A0E]/75 sm:px-6 sm:pr-16">
                    <WithFills text={item.a} />
                  </p>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
