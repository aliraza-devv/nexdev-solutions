"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { relatedCaseStudies } from "./case-studies";

// The end of every case study: three more to read. Before this, a case study
// only led back to the list or to the booking page.
export default function RelatedCaseStudies() {
  const related = relatedCaseStudies(usePathname());

  return (
    <section id="more-case-studies" className="bg-white px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2
            className="text-3xl tracking-tight text-[#0A0A0E] md:text-4xl"
            style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
          >
            More case studies
          </h2>
          <Link href="/case-studies" data-cursor="button" className="font-semibold text-[#4a36e0] hover:underline">
            See all of them
          </Link>
        </div>
        <ul className="mt-8 grid gap-x-6 gap-y-10 md:mt-10 md:grid-cols-3">
          {related.map((cs) => (
            <li key={cs.href}>
              <Link href={cs.href} data-cursor="card" className="group block">
                {cs.image && (
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#F1F0F7]">
                    <Image
                      src={cs.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                )}
                <span className="mt-4 block text-sm text-[#0A0A0E]/70">{cs.client}</span>
                <span className="mt-1 block text-lg leading-snug text-[#0A0A0E]" style={{ fontFamily: "Arial, sans-serif" }}>
                  {cs.title}
                </span>
                <span className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-[#4a36e0] transition-all group-hover:gap-3">
                  Read the story <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
