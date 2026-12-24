"use client";

import { Fragment } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Linkedin } from "lucide-react";

// Laid out like the founder section on the white-label page, with its own story.
// It is a copy on purpose, so the home page does not depend on that page.

const DISPLAY_FONT = { fontFamily: "Arial, sans-serif" } as const;
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

// The headline's words rise into place. "me," is the purple italic one.
const HEADING = ["You", "talk", "to", "me,", "not", "a", "sales", "team."];

const LINKS = [
  { href: "https://www.linkedin.com/in/aliraza-developer/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.instagram.com/websitewithaliraza/", label: "Instagram", Icon: Instagram },
];

export default function Founder() {
  return (
    <section id="founder" className="bg-white pb-20 pt-4 text-[#0A0A0E] lg:pb-32 lg:pt-8">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 md:grid-cols-[0.8fr_1.2fr] md:px-12 lg:gap-20">
        <motion.div
          className="relative mx-auto w-full max-w-[320px] pb-4 pl-4 md:mx-0 md:max-w-[420px]"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          {/* A soft purple shape behind the photo. */}
          <div className="absolute bottom-0 left-0 right-10 top-14 rounded-3xl bg-[#5C45FD]/20" aria-hidden="true" />
          <Image
            src="/assets/founder.webp"
            alt="Ali Raza, founder of NeXDev Solutions, smiling at the camera"
            width={1000}
            height={1166}
            sizes="(min-width: 768px) 400px, 90vw"
            className="relative aspect-[5/6] w-full rounded-3xl object-cover object-top"
          />
        </motion.div>

        <div>
          <h2
            className="font-normal leading-[1.1] tracking-tight"
            style={{ ...DISPLAY_FONT, fontSize: "clamp(28px, 5vw, 46px)" }}
          >
            <motion.span
              className="block"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ staggerChildren: 0.06 }}
            >
              {HEADING.map((word) => (
                <Fragment key={word}>
                  <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] pr-[0.06em] align-top">
                    <motion.span
                      className={word === "me," ? "inline-block italic text-[#5C45FD]" : "inline-block"}
                      variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
                      transition={{ duration: 0.9, ease: EASE_OUT }}
                    >
                      {word}
                    </motion.span>
                  </span>{" "}
                </Fragment>
              ))}
            </motion.span>
          </h2>

          <div className="mt-6 max-w-[36rem] space-y-4 text-lg leading-relaxed text-[#0A0A0E]/75">
            <p>
              I&apos;ve built websites since 2016. I started by studying how they get exploited,
              which is why I check every delivery before it reaches you.
            </p>
            <p>
              Then I studied what makes people buy. What earns their trust, what makes them leave,
              and how a site can look beautiful while it sells.
            </p>
            <p>To me, a pretty site that brings no customers isn&apos;t finished.</p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <p>
              <span className="block text-xl tracking-tight" style={DISPLAY_FONT}>
                Ali Raza
              </span>
              <span className="mt-1 block text-[15px] text-[#0A0A0E]/70">Founder, NeXDev Solutions</span>
            </p>
            <ul className="flex gap-2.5">
              {LINKS.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="button"
                    aria-label={`Ali Raza on ${label}`}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0A0A0E]/15 text-[#5C45FD] transition-colors duration-300 hover:border-[#5C45FD] hover:bg-[#5C45FD] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C45FD]"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
