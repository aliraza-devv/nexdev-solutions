"use client";

import { motion } from "framer-motion";
import { EyeOff, FolderKey, MessageSquare, PhoneOff, SearchCheck, ShieldCheck, Users } from "lucide-react";
import { cn } from "@/lib/utils";

import { CONTAINER, SECTION_Y, inView } from "./constants";
import { DISPLAY_FONT, EASE_OUT, SplitHeading } from "./shared";

const RULES = [
  { icon: ShieldCheck, title: "NDA first", body: "We sign it before you share a single brief." },
  { icon: EyeOff, title: "No credits", body: "No NeXDev logo, link or footer mention. Anywhere." },
  { icon: PhoneOff, title: "No client contact", body: "We never reach out to your clients. Not now, not later." },
  { icon: Users, title: "Your team on calls", body: "Need us on a client call? We join as your team." },
  { icon: MessageSquare, title: "Your tools", body: "Slack, ClickUp, Asana, Figma. We work where you work." },
  { icon: FolderKey, title: "Full handover", body: "Every file, login and line of code goes to you and your client." },
  { icon: SearchCheck, title: "Founder-checked", body: "Every delivery is reviewed by the founder before it reaches you." },
];

export default function Rules() {
  return (
    <section id="rules" className={cn("bg-[#F1F0F7] text-[#0A0A0E]", SECTION_Y)}>
      <div className={CONTAINER}>
        <SplitHeading parts={["Your client stays", { accent: "your" }, "client."]} size="clamp(34px, 4vw, 56px)" />
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#0A0A0E]/70">
          Seven rules we work by on every partner project.
        </p>

        {/* Six rules in a grid, and the founder's own promise across the bottom. */}
        <motion.ul
          className="mt-8 grid gap-px overflow-hidden rounded-3xl bg-[#0A0A0E]/10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView(0.1)}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          {RULES.map((rule, i) => {
            const last = i === RULES.length - 1;
            return (
              <li
                key={rule.title}
                className={cn(
                  "flex gap-4 px-5 py-4 sm:p-6 lg:gap-5 lg:p-7",
                  last ? "bg-[#5C45FD] text-white sm:col-span-2 lg:col-span-3" : "bg-white",
                )}
              >
                <rule.icon
                  className={cn("h-7 w-7 shrink-0", last ? "text-white" : "text-[#5C45FD]")}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className={cn(last && "lg:flex lg:items-baseline lg:gap-6")}>
                  <h3 className="text-xl" style={DISPLAY_FONT}>
                    {rule.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-[15px] leading-relaxed",
                      last ? "text-white/90 lg:mt-0 lg:text-lg" : "text-[#0A0A0E]/70",
                    )}
                  >
                    {rule.body}
                  </p>
                </div>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
