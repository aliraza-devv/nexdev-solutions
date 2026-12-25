import Image from "next/image";
import Link from "next/link";

import { pageMetadata } from "@/lib/page-meta";
import BriefForm from "../_components/BriefForm";
import { BOOKING_HREF, CTA_LABEL, DISPLAY_FONT } from "../_components/constants";
import "../_components/white-label.css";

export const metadata = pageMetadata("/white-label/brief");

// The brief form on its own page. The white-label page opens the same form in a
// window. This page is for shared links, new tabs and browsers without
// JavaScript, which come back here with the result in ?status=.
export default async function BriefPage({ searchParams }: { searchParams: Promise<{ status?: string | string[] }> }) {
  const { status } = await searchParams;
  const initial = status === "sent" || status === "check" || status === "error" ? status : "idle";

  return (
    <main className="wl-page group min-h-screen bg-[#F1F0F7] px-4 pb-20 pt-6 text-[#0A0A0E] md:pt-8">
      <div className="mx-auto max-w-[760px]">
        <Link href="/white-label" aria-label="Back to the white-label page" className="relative ml-2 block h-8 w-40">
          <Image src="/assets/nexdev-full-logo-black.png" alt="NeXDev Solutions" fill sizes="160px" className="object-contain object-left" priority />
        </Link>
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-[#0A0A0E]/10 bg-white p-6 sm:p-10 md:mt-10">
          <BriefForm
            initialStatus={initial}
            titleAs="h1"
            intro={
              <>
                <h1 className="leading-[1.1] tracking-tight" style={{ ...DISPLAY_FONT, fontSize: "clamp(32px, 5vw, 46px)" }}>
                  Send a <span className="italic text-[#5C45FD]">brief.</span>
                </h1>
                <p className="mb-8 mt-3 max-w-[46ch] text-lg leading-relaxed text-[#0A0A0E]/70">
                  Tell us what your client needs. Want an NDA first? Leave your client&apos;s name out and say so below.
                </p>
              </>
            }
          />
        </div>
        {/* The screen after sending has its own button for the call. */}
        <p className="mt-8 text-center text-base text-[#0A0A0E]/70 group-has-[[data-brief-sent]]:hidden">
          Rather talk it through?{" "}
          <Link
            href={BOOKING_HREF}
            data-track="cta"
            data-track-location="partner_brief"
            className="font-semibold text-[#4a36e0] underline-offset-4 hover:underline"
          >
            {CTA_LABEL}
          </Link>
        </p>
      </div>
    </main>
  );
}
