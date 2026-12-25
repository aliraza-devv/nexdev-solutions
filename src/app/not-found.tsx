import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./not-found.css";

// Next adds "noindex" and the 404 status by itself.
export const metadata: Metadata = {
  title: "Page Not Found | NeXDev Solutions",
  description: "This page doesn't exist. Go back to the home page, or see the websites we've built.",
};

const DISPLAY_FONT = { fontFamily: "Arial, sans-serif" };

// Websites from the public case studies, shown one after another inside the zero.
const SITES = [
  "/assets/case-studies/Bamper-approach-1.webp",
  "/assets/case-studies/Smarterform-hero-left.webp",
  "/assets/case-studies/Clenvia-approach-2.webp",
  "/assets/case-studies/TheScaleupLab-hero-left.webp",
];

// Next sends this page along with every other page, in case it is needed. So it
// stays small: no animation library, no menu script, only links and CSS.
export default function NotFound() {
  return (
    <main className="nf-page flex min-h-[100svh] flex-col bg-white text-[#0A0A0E]">
      <header className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-6 px-6 py-4 md:px-12 md:py-5">
        <Link href="/" data-cursor="button" className="relative h-7 w-36 shrink-0 md:h-8 md:w-40">
          <Image
            src="/assets/nexdev-full-logo-black.png"
            alt="NeXDev Solutions home page"
            fill
            sizes="(min-width: 768px) 160px, 144px"
            className="object-contain object-left"
          />
        </Link>
        <Link
          href="/book-call"
          data-cursor="cta"
          data-track="cta"
          data-track-location="not_found_top"
          data-track-text="Book Your Free Call"
          className="whitespace-nowrap rounded-full bg-[#0A0A0E]/[0.06] px-5 py-2.5 text-sm font-bold transition-colors duration-300 hover:bg-[#0A0A0E]/10"
        >
          <span className="sm:hidden">Book a Call</span>
          <span className="hidden sm:inline">Book Your Free Call</span>
        </Link>
      </header>

      <div className="nf-middle mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 pb-[18svh] pt-4 md:px-12 md:pb-14 md:pt-6">
        <div className="nf-digits" style={DISPLAY_FONT}>
          <span className="rise-in" aria-hidden="true">
            4
          </span>
          <Link href="/case-studies" aria-label="See our work" data-cursor="button" className="nf-window rise-in">
            <span className="nf-reel">
              {/* The first one again at the end, so the loop has no jump. */}
              {[...SITES, SITES[0]].map((src, i) => (
                <span key={i} className="nf-site">
                  <Image
                    src={src}
                    alt=""
                    fill
                    loading={i === 0 ? "eager" : "lazy"}
                    sizes="(min-width: 1024px) 490px, 42vw"
                    className="object-cover"
                  />
                </span>
              ))}
            </span>
          </Link>
          <span className="rise-in" aria-hidden="true">
            4
          </span>
        </div>

        <div className="nf-words grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <h1 className="text-[clamp(24px,8vw,52px)] leading-[1.1] tracking-tight lg:text-[clamp(38px,4vw,52px)]" style={DISPLAY_FONT}>
            <span className="block">This page doesn&apos;t exist.</span>{" "}
            <span className="block italic text-[#5C45FD]">These ones do.</span>
          </h1>
          <div className="max-w-[26rem]">
            <p className="text-base leading-relaxed text-[#0A0A0E]/70 md:text-lg md:leading-relaxed">
              The link may be old or mistyped. Go back home, or see the websites we&apos;ve built.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                data-cursor="cta"
                data-track="cta"
                data-track-location="not_found"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#5C45FD] px-6 py-3 text-sm font-bold text-white transition-[background-color,transform] duration-300 hover:bg-[#4a36e0] active:scale-[0.97]"
              >
                Back to Home
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/case-studies"
                data-cursor="button"
                data-track="cta"
                data-track-location="not_found"
                className="inline-flex items-center whitespace-nowrap rounded-full border border-[#0A0A0E]/20 px-6 py-3 text-sm font-bold transition-[border-color,transform] duration-300 hover:border-[#0A0A0E]/60 active:scale-[0.97]"
              >
                See Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
