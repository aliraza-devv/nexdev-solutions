"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import { SiGoogle, SiUpwork } from "react-icons/si";
import { Star } from "lucide-react";
import { useLenisScrollTo } from "@/hooks/use-lenis-scroll-to";
import { cn } from "@/lib/utils";

import { CONTAINER } from "./constants";
import { FACTS } from "./facts";
import { WithFills } from "./Fill";

// Each site's mark in white, and in its own colours for when you point at it.
// Only sites with a real 5-star review in ReviewWall.tsx belong here.
const SITES = [
  {
    name: "Google",
    plain: <SiGoogle className="h-[18px] w-[18px]" />,
    colour: <FcGoogle className="h-5 w-5" />,
  },
  {
    name: "Upwork",
    plain: <SiUpwork className="h-5 w-5" />,
    colour: <SiUpwork className="h-5 w-5 text-[#14A800]" />,
  },
  {
    name: "Clutch",
    plain: (
      <Image
        src="/assets/white-label/logos/clutch-mark.webp"
        alt=""
        width={47}
        height={57}
        unoptimized
        className="h-[17px] w-auto"
      />
    ),
    colour: (
      <Image
        src="/assets/white-label/reviewers/clutch.webp"
        alt=""
        width={96}
        height={96}
        unoptimized
        className="h-6 w-6 max-w-none"
      />
    ),
  },
];

const MARK =
  "absolute inset-0 flex items-center justify-center transition-opacity duration-300";

// One quiet line right under the first screen: the people we have worked with
// on the left, the sites where they rated us on the right. A click on the sites
// goes to the reviews themselves.
export default function TrustRow() {
  const scrollTo = useLenisScrollTo();

  return (
    <section aria-label="Clients and reviews" className="bg-[#0A0A0E] text-white">
      <div className={cn(CONTAINER, "wl-enter-fade")} style={{ "--delay": "0.5s" } as CSSProperties}>
        <div className="flex flex-col gap-8 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between lg:h-[9.5rem] lg:py-0">
          {FACTS.clientCount ? (
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex shrink-0 -space-x-2.5" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                  <Image
                    key={n}
                    src={`/assets/avatars/avatar-${n}.webp`}
                    alt=""
                    width={44}
                    height={44}
                    className="h-[clamp(34px,11vw,44px)] w-[clamp(34px,11vw,44px)] rounded-full object-cover ring-[3px] ring-[#0A0A0E]"
                  />
                ))}
              </div>
              <p className="leading-snug">
                <span className="block whitespace-nowrap text-[17px] font-semibold">
                  <WithFills text={FACTS.clientCount} /> businesses
                </span>
                <span className="block whitespace-nowrap text-[15px] text-white/70">have worked with us</span>
              </p>
            </div>
          ) : null}

          <a
            href="#reviews"
            aria-label="5-star reviews on Google, Upwork and Clutch. Read them."
            onClick={(event) => {
              event.preventDefault();
              scrollTo("#reviews");
            }}
            className="group/all grid grid-cols-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#A89BFF] md:flex md:gap-9 lg:gap-16"
          >
            {SITES.map(({ name, plain, colour }) => (
              <span key={name} className="group/site block">
                <span className="flex items-center gap-2 text-[15px] font-semibold text-white/85 transition-colors duration-300 group-hover/site:text-white sm:text-[17px]">
                  <span className="relative h-6 w-6 shrink-0" aria-hidden="true">
                    <span className={`${MARK} group-hover/site:opacity-0 group-focus-visible/all:opacity-0`}>{plain}</span>
                    <span className={`${MARK} opacity-0 group-hover/site:opacity-100 group-focus-visible/all:opacity-100`}>
                      {colour}
                    </span>
                  </span>
                  {name}
                </span>
                <span className="mt-1.5 flex gap-[3px] text-[#F5A300]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
                  ))}
                </span>
              </span>
            ))}
          </a>
        </div>
      </div>
    </section>
  );
}
