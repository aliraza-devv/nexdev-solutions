"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

import { CONTAINER } from "./constants";
import { EASE_OUT } from "./shared";
import { useGlide } from "./useGlide";

type Logo = {
  file: string;
  name: string;
  width: number;
  height: number;
  // Dark logos cannot be seen on this dark page, so their hover tile is light.
  light?: boolean;
};

// The same companies as on the home page. Each has two files: "<file>.webp" in
// its real colours and "<file>-mono.webp" in white. Sizes are set by eye so no
// logo looks bigger than its neighbours.
const LOGOS: Logo[] = [
  { file: "reality-cheque", name: "Reality Cheque", width: 50, height: 50 },
  { file: "the-elemental-shop", name: "The Elemental Shop", width: 150, height: 62 },
  { file: "client-mark-a", name: "Client logo", width: 45, height: 54 },
  { file: "clenvia", name: "Clenvia", width: 164, height: 56, light: true },
  { file: "outsouth-tech", name: "OutSouth Tech", width: 91, height: 74 },
  { file: "bamper", name: "Bamper", width: 102, height: 46 },
  { file: "client-mark-b", name: "Client logo", width: 52, height: 46 },
  { file: "shevat-vitamins", name: "Shevat Vitamins", width: 83, height: 76, light: true },
];

const src = (file: string) => `/assets/white-label/logos/${file}.webp`;
// --logo-size (white-label.css) makes every logo bigger or smaller at once.
const scaled = (px: number) => `calc(${px}px * var(--logo-size))`;

// The companies we have worked with, right under the first screen. The small
// "text" cursor keeps the site's dot from covering a logo. All white
// until you point at one: the row glides to a stop and that logo lights up in
// its own colours.
export default function LogoRow() {
  const { row, glideTo } = useGlide();

  return (
    <section aria-label="Companies we have worked with" className="bg-[#0A0A0E]">
      <motion.div
        className={CONTAINER}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.6 }}
      >
        <div
          className="wl-logos py-6 md:py-9"
          data-cursor="text"
          onPointerEnter={(event) => event.pointerType === "mouse" && glideTo(0)}
          onPointerLeave={(event) => event.pointerType === "mouse" && glideTo(1)}
        >
          <div ref={row} className="wl-logos-row">
            {/* Two copies, so the row never runs out while it loops. Screen
                readers get the first one only. */}
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined}>
                {LOGOS.map(({ file, name, width, height, light }) => (
                  <li key={file} className="group relative flex h-14 shrink-0 items-center justify-center px-5 md:h-20 md:px-7 lg:px-11">
                    <span
                      className={cn(
                        "absolute inset-x-1 inset-y-0 scale-95 rounded-2xl opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:scale-100 group-hover:opacity-100",
                        light ? "bg-[#F4F3F8]" : "bg-white/[0.07]",
                      )}
                    />
                    <span className="relative block" style={{ width: scaled(width), height: scaled(height) }}>
                      <Image
                        src={src(`${file}-mono`)}
                        alt={copy === 0 ? name : ""}
                        width={width}
                        height={height}
                        unoptimized
                        loading="eager"
                        className="h-full w-full opacity-70 transition-opacity duration-300 group-hover:opacity-0"
                      />
                      <Image
                        src={src(file)}
                        alt=""
                        width={width}
                        height={height}
                        unoptimized
                        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
