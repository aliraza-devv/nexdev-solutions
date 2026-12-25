import type { CSSProperties } from "react";

import { DISPLAY_FONT } from "./constants";
import { Accent, BriefLink, Chip, PartnerCTA } from "./shared";
import ShotWall from "../../_components/ShotWall";

const after = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

// The first screen comes in with plain CSS (.wl-enter in white-label.css), so its
// words never wait for the page's scripts. The paragraph is the biggest text here,
// so it is readable from the first moment and only moves (.wl-enter-now): Google
// times the page by it.
export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0A0A0E] text-white">
      <div className="relative z-10 mx-auto grid max-w-[1280px] px-6 pb-14 pt-32 md:px-12 lg:min-h-[calc(100dvh-9.5rem)] lg:grid-cols-12 lg:items-center lg:pb-16 lg:pt-28">
        <div className="lg:col-span-8">
          {/* The label is part of the main heading, because it holds the words
              agencies search for. Below it, two lines of about the same length, about
              as wide as the text below, so the headline stays clear of the pictures.
              Each one slides up out of its own mask. */}
          <h1
            className="text-[clamp(22px,7.2vw,52px)] leading-[1.1] tracking-tight lg:text-[clamp(36px,3.5vw,46px)]"
            style={DISPLAY_FONT}
          >
            <span className="wl-enter mb-7 block font-sans text-base tracking-normal">
              {/* Set a little tighter on phones, so it stays on one line. */}
              <Chip dark className="px-3 text-[clamp(10px,3vw,11px)] leading-[1.5] tracking-[0.08em] sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
                White-label web design for agencies
              </Chip>{" "}
            </span>
            {[
              <>Sell websites, AI solutions</>,
              <>
                and branding without <Accent dark>hiring.</Accent>
              </>,
            ].map((line, i) => (
              <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="wl-enter-line block" style={after(i * 0.1)}>
                  {line}{" "}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="wl-enter-now mt-6 max-w-[34rem] text-lg leading-relaxed text-white/70 lg:max-w-[27rem] xl:max-w-[34rem]"
          >
            Send us your client work. Our team designs and builds it under your agency&apos;s name.
            You keep the credit and the margin.
          </p>

          <div className="wl-enter mt-8 flex flex-wrap items-center gap-2 sm:gap-3" style={after(0.16)}>
            <PartnerCTA location="partner_hero" />
            <BriefLink location="partner_hero_brief" dark />
          </div>
          <p className="wl-enter mt-5 text-[15px] text-white/70" style={after(0.22)}>
            Paid pilot first. Fixed written quote. No long contract.
          </p>
        </div>
      </div>

      {/* The wall of sites: behind the right half on desktop, under the copy on
          phones and tablets. */}
      <div
        className="wl-shots-hero wl-enter-fade relative h-[240px] md:h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]"
        style={after(0.2)}
      >
        <ShotWall columns={[0, 4, 8]} rest={{ x: 62, y: 46 }} lightFrom={45} eager />
      </div>
    </section>
  );
}
