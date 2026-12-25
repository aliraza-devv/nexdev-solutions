'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../../_components/Navbar';
import AgencyBand from '../../_components/AgencyBand';
import FinalCTA from '../../_components/FinalCTA';
import { caseStudies, type CaseStudy } from './case-studies';

const industries = ['All', 'E-commerce', 'Service Business', 'SaaS'];

function CaseStudyCard({ cs, first = false }: { cs: CaseStudy; first?: boolean }) {
  const comingSoon = cs.comingSoon ?? false;
  // Same markup either way - only the wrapping element and a few classes
  // differ - so a card doesn't visually jump around when comingSoon flips
  // back off later. Plain <div>, not <Link>, while disabled: no href
  // anywhere means there's nothing to click or navigate through, on top
  // of the detail page's own redirect guard (see that page.tsx).
  const Wrapper = comingSoon ? 'div' : Link;
  const wrapperProps = comingSoon
    ? { 'aria-disabled': true }
    : { href: cs.href, 'data-cursor': 'card' };

  return (
    <Wrapper
      {...(wrapperProps as any)}
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.05] bg-[#0A0A0E] shadow-xl transition-all ${
        comingSoon
          ? 'cursor-not-allowed opacity-60'
          : 'hover:border-[#5C45FD]/30 hover:shadow-[0_20px_50px_-15px_rgba(92,69,253,0.25)]'
      }`}
    >
      {/* Real screenshot when we have one, otherwise the decorative
          placeholder - never a fabricated photo. */}
      <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.02]">
        {cs.image ? (
          <Image
            src={cs.image}
            alt={cs.imageAlt ?? cs.client}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
            loading={first ? 'eager' : 'lazy'}
            fetchPriority={first ? 'high' : 'auto'}
            className={`object-cover ${comingSoon ? 'grayscale' : ''}`}
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#5C45FD]/10 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="relative aspect-video w-full rounded-xl border border-white/5 bg-[#222235]">
                <div className="absolute left-3 top-3 h-2 w-10 rounded-full bg-white/5" />
                <div className="absolute bottom-3 right-3 h-6 w-6 rounded-full border border-white/10" />
              </div>
            </div>
          </>
        )}
        {comingSoon ? (
          <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0A0A0E]">
            Coming Soon
          </span>
        ) : (
          <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0A0A0E]">
            {cs.industry}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3
          className="mb-5 text-lg font-bold leading-snug text-white"
          style={{ fontFamily: 'Arial, sans-serif' }}
        >
          {cs.title}
        </h3>

        <div className="mt-auto flex items-center gap-6 border-t border-white/10 pt-5">
          {cs.results.map((r) => (
            <div key={r.label}>
              <div
                className="text-xl font-bold text-[#5C45FD]"
                style={{ fontFamily: 'Arial, sans-serif' }}
              >
                {r.value}
              </div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">
                {r.label}
              </div>
            </div>
          ))}
        </div>

        {comingSoon ? (
          <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-white/40">
            Coming Soon
          </div>
        ) : (
          <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-white transition-all group-hover:gap-3">
            Read the Story <ArrowRight className="h-3.5 w-3.5 text-[#5C45FD]" />
          </div>
        )}
      </div>
    </Wrapper>
  );
}

export default function CaseStudiesList() {
  const [filter, setFilter] = useState('All');
  // Cards fade in after a filter click, but not on first load: a card that starts
  // invisible stays that way until JavaScript runs, and on a phone the first card
  // is the largest thing on screen.
  const [hasFiltered, setHasFiltered] = useState(false);
  const filtered =
    filter === 'All' ? caseStudies : caseStudies.filter((cs) => cs.industry === filter);

  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="px-6 pb-10 pt-32 md:px-12 md:pb-14 md:pt-40">
        <div className="rise-in mx-auto max-w-[1280px] text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-[#5C45FD]/25 bg-[#5C45FD]/8 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5C45FD]">
            Portfolio
          </div>
          <h1
            className="text-[#0A0A0E] tracking-tighter"
            style={{
              fontFamily: 'Arial, sans-serif',
              fontSize: 'clamp(32px, 6vw, 56px)',
              lineHeight: '1.1',
              letterSpacing: '-0.02em',
            }}
          >
            Real results, real clients.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-500">
            Every project, filtered by industry. See exactly what we did and what it moved.
          </p>
        </div>
      </section>

      {/* Industry Filter Pills */}
      <section className="px-6 md:px-12">
        <div className="mx-auto flex max-w-[1280px] flex-wrap justify-center gap-3">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => {
                setFilter(ind);
                setHasFiltered(true);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                filter === ind
                  ? 'bg-[#5C45FD] text-white shadow-lg shadow-[#5C45FD]/25'
                  : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </section>

      {/* Cards Grid */}
      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <p className="mb-8 text-sm font-medium text-zinc-400">
            Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
          </p>
          {/* Plain conditional rendering (no AnimatePresence/exit) so a
              filtered-out card disappears immediately via React's normal
              reconciliation instead of waiting on an exit animation to
              finish before unmounting - `layout` alone still smoothly
              reflows the cards that remain. */}
          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cs, i) => (
              <motion.div
                key={`${cs.client}-${cs.title}`}
                layout
                initial={hasFiltered ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <CaseStudyCard cs={cs} first={i === 0} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <AgencyBand className="pb-20 md:pb-28" />
      <FinalCTA />
    </main>
  );
}
