import Image from "next/image";
import CalendarEmbed from "./CalendarEmbed";
import ClientVideo from "./ClientVideo";
import ReviewRequest from "./ReviewRequest";

const DISPLAY_FONT = { fontFamily: "Arial, sans-serif", fontWeight: 400 } as const;

// Every number and quote here comes from the site's own case studies and
// testimonials. Change them there and here together.
const PROOF = [
  { value: "407", label: "paid signups in 24 hours" },
  { value: "26X", label: "return on ad spend" },
  { value: "60 days", label: "to sell out a new store" },
];

const STEPS = [
  { title: "You talk", text: "Tell us about your business and what isn't working." },
  { title: "We look", text: "We tell you what we'd fix first, and why." },
  { title: "You decide", text: "If we're not the right fit, we'll say so." },
];

const ANSWERS = [
  {
    q: "Is it a sales pitch?",
    a: "No. You'll leave with clear next steps, even if we never work together.",
  },
  {
    q: "What if I don't have a website yet?",
    a: "That's fine. About half our projects are new builds.",
  },
  {
    q: "What does it cost?",
    a: "The call is free. The price of a project depends on its scope, and you get a fixed quote after the call.",
  },
];

export default function BookCall() {
  return (
    <main className="relative min-h-screen bg-white text-[#0A0A0E]">
      <div className="mx-auto w-full max-w-[850px] px-6 pb-16 md:pb-24 xl:max-w-[1336px] xl:px-12">
        {/* Bare logo, not a link - this page has one main thing to do: book
            the call. No navigation, no exit. The only other option is the small
            review-by-email line at the end. */}
        <div className="pt-6 md:pt-8">
          <div className="relative h-7 w-36 md:h-8 md:w-40">
            <Image
              src="/assets/nexdev-full-logo-black.png"
              alt="NeXDev Logo"
              fill
              sizes="(min-width: 768px) 160px, 144px"
              className="object-contain object-left"
              priority
            />
          </div>
        </div>

        {/* Phones and tablets: heading, calendar, steps, one under the other, so
            the calendar starts on the first screen. Desktop: the words run down
            the left and the calendar stands beside them, level with the heading. */}
        <section className="pt-7 md:pt-10 xl:grid xl:grid-cols-[320px_minmax(0,1fr)] xl:grid-rows-[auto_1fr] xl:gap-x-12">
          <div className="rise-in">
            <h1
              className="text-balance text-[32px] leading-[1.1] tracking-tight md:text-[42px]"
              style={DISPLAY_FONT}
            >
              Book your free strategy call
            </h1>
            <p className="mt-3 max-w-[34rem] text-pretty text-base leading-relaxed text-[#0A0A0E]/70 md:mt-4">
              We&apos;ll look at your website and show you what&apos;s costing you customers. No pitch.
            </p>
            <div className="mt-4 flex items-center gap-3 md:mt-5">
              <Image
                src="/assets/founder.webp"
                alt=""
                width={96}
                height={96}
                className="h-12 w-12 shrink-0 rounded-full object-cover object-top"
              />
              <p className="text-[15px] leading-snug">
                <span className="block font-semibold">Ali Raza, founder</span>
                <span className="block text-[#0A0A0E]/70">30 minutes with you on Google Meet</span>
              </p>
            </div>
          </div>

          <div id="calendar" className="mt-6 scroll-mt-4 md:mt-8 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-0">
            <CalendarEmbed />
          </div>

          <div className="mt-12 md:mt-16 xl:mt-7 xl:border-t xl:border-[#0A0A0E]/10 xl:pt-7">
            <h2 className="text-2xl tracking-tight xl:text-xl" style={DISPLAY_FONT}>
              What happens on the call
            </h2>
            <ol className="mt-5">
              {STEPS.map(({ title, text }, i) => (
                <li key={title} className="group relative flex gap-4 pb-6 last:pb-0">
                  {/* The line down to the next step. */}
                  <span
                    className="absolute bottom-1 left-[15px] top-9 w-0.5 rounded-full bg-[#5C45FD]/20 group-last:hidden"
                    aria-hidden="true"
                  />
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5C45FD]/10 text-sm text-[#4a36e0]"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-base font-semibold leading-snug">{title}</h3>
                    <p className="mt-0.5 text-pretty text-[15px] leading-relaxed text-[#0A0A0E]/70">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ul className="mt-12 grid grid-cols-3 gap-4 border-y border-[#0A0A0E]/10 py-6 md:mt-16 md:gap-8 md:py-8 xl:mt-12">
          {PROOF.map(({ value, label }) => (
            <li key={label} className="xl:flex xl:items-center xl:gap-4">
              <span
                className="block whitespace-nowrap text-2xl tracking-tight text-[#5C45FD] md:text-4xl"
                style={DISPLAY_FONT}
              >
                {value}
              </span>
              <span className="mt-1 block text-sm leading-snug text-[#0A0A0E]/70 md:text-base xl:mt-0">{label}</span>
            </li>
          ))}
        </ul>

        <figure className="mt-12 flex flex-col gap-6 sm:flex-row sm:gap-8 md:mt-16 xl:grid xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-x-12">
          <ClientVideo />
          <div className="sm:self-center">
            <blockquote
              className="max-w-[46rem] text-pretty text-[22px] leading-snug tracking-tight md:text-[28px]"
              style={DISPLAY_FONT}
            >
              &ldquo;In first month we spent $1K on ads and generated $26K in revenue with 26X ROAS,
              the results I have never seen before.&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-[15px] text-[#0A0A0E]/70">
              <span className="font-semibold text-[#0A0A0E]">Saddam Hasan</span>, Co-Founder, Reality
              Cheque &amp; AMZ&nbsp;ONE&nbsp;Step
            </figcaption>
          </div>
        </figure>

        <section className="mt-14 border-t border-[#0A0A0E]/10 pt-10 md:mt-20 md:pt-12 xl:grid xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-x-12">
          <h2 className="text-2xl tracking-tight md:text-[32px] md:leading-tight" style={DISPLAY_FONT}>
            Before you book
          </h2>
          <div className="mt-6 xl:mt-0">
            <dl className="space-y-6">
              {ANSWERS.map(({ q, a }) => (
                <div key={q}>
                  <dt className="text-base font-semibold md:text-lg">{q}</dt>
                  <dd className="mt-1 max-w-[40rem] text-base leading-relaxed text-[#0A0A0E]/70">{a}</dd>
                </div>
              ))}
            </dl>
            {/* Back up to the calendar, for anyone who read this far first. */}
            <a
              href="#calendar"
              className="mt-8 inline-block rounded-full bg-[#5C45FD] px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#4a36e0]"
            >
              Pick a time
            </a>
            <ReviewRequest />
          </div>
        </section>
      </div>
    </main>
  );
}
