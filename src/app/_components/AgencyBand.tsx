import Link from "next/link";
import { ArrowRight } from "lucide-react";

// One quiet strip that points agencies to the white-label page. The link says
// what that page is about, because search engines read the words of a link. It is
// outlined, not solid purple, so the booking button stays the main one.
export default function AgencyBand({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="agency-band" className={`bg-white ${className}`}>
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-[#5C45FD]/15 bg-[#5C45FD]/[0.04] p-6 sm:p-7 md:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-11">
          <div>
            <h2
              id="agency-band"
              className="text-[26px] leading-[1.15] tracking-tight text-[#0A0A0E] md:text-[30px]"
              style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
            >
              Run an <span className="italic text-[#5C45FD]">agency?</span>
            </h2>
            <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-[#0A0A0E]/70 md:text-lg">
              We design and build your client projects under your name. You keep the client and set the price.
            </p>
          </div>
          <Link
            href="/white-label"
            data-cursor="button"
            data-track="nav"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#5C45FD]/40 bg-white px-4 py-3 text-[clamp(11px,3.2vw,14px)] font-bold text-[#4a36e0] sm:px-5 transition-colors duration-300 hover:border-[#5C45FD] hover:bg-[#5C45FD] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C45FD]"
          >
            White-label web design for agencies
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
