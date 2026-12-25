# Changelog

Conversion experiments on nexdevsolutions.net. Newest first. Each entry says what
changed, what we expect, and the one number that decides whether it worked.

## 2026-12-26: White-label leads are counted on their own

- Why: partner calls were counted as normal calls, and sent briefs never reached GA4.
- A partner call is now `generate_lead` with `form_name` = `partner_call`, and a sent brief is
  `generate_lead` with `form_name` = `partner_brief`. No GTM change needed.
- After booking, agencies land on `/white-label/book-call/confirmed`. It looks the same as
  `/book-call/confirmed`, and it is not for search engines.
- The total of `generate_lead` now includes briefs, and `/book-call/confirmed` no longer includes
  partner calls. Keep that in mind when comparing with earlier weeks.
- Metric: partner calls plus briefs per 100 visitors of `/white-label`.

## 2026-12-26: No line under the closing button

- Why: the owner asked to remove "4 to 6 spots open per month. Currently accepting new clients."
- The closing section now ends at the button, with nothing under it. This covers the home page,
  the case studies list, every case study, privacy, terms and the booking confirmation.
  `/white-label` keeps its own line.
- Hypothesis: a cleaner section gets at least as many presses as it did with the spots line.
- Metric: `cta` clicks from `final_cta` per 100 visitors, 4 weeks after release against the
  4 weeks before. The wall of sites behind this section is new too, so read the two together.

## 2026-12-25: Clear links to the white-label page

- Why: the rest of the site only reached `/white-label` through "Become a Partner" in the menu
  and footer, which does not tell agencies or search engines what the page is about.
- New "Run an agency?" strip (`_components/AgencyBand.tsx`) on the home page above the FAQ, and
  at the end of `/case-studies`. The link reads "White-label web design for agencies".
- New home page FAQ about white-label work, with a link. The footer link now reads
  "White-label for agencies". The menu link is unchanged.
- On `/white-label`, the small label at the top is now part of the main heading in the code. It
  looks the same.
- The company details for search engines mention white-label work.
- Hypothesis: the page gets shown for white-label searches, and more agencies on the site find it.
- Metric: Search Console impressions for `/white-label`, 4 weeks after release.

## 2026-12-24: Booking page gives reasons to book

- Why: `/book-call` was a heading and a calendar. Client results and reviews only showed on
  the thank-you page, after someone had booked. 4 people reached the page from 10 to 23 Dec.
- Desktop: heading, the founder with a photo, and the three steps of the call down the left,
  the calendar beside them. Phones: heading, calendar, then the steps. Below on both: three
  results, a client's words with his video, three short answers and a "Pick a time" button
  back up to the calendar. The review-by-email line moved under that button.
- The video (8 MB) downloads only when someone presses play.
- The calendar, its questions and its tracking are unchanged. Uses `public/assets/founder.webp`,
  so publish that file with it.
- Hypothesis: seeing proof and knowing what to expect makes more visitors pick a time.
- Metric: booked calls per 100 visitors of `/book-call`. Judge it after about 100 visitors.

## 2026-12-24: Search quick fixes and a Book button on phones

- Home page: company details in code for Google and AI assistants (`src/lib/organization.ts`):
  name, logo, email, founder, LinkedIn and Instagram. The founding year and location are left
  out until confirmed, because the site says 2016 and Clutch says 2024.
- Case study titles say what was built and the result, for example "Shopify Case Study: Bamper
  Sold Out in 60 Days" (was "Bamper Case Study"). The empty publish date is gone from their code.
- Each case study ends with links to three others. The list now lives in
  `case-studies/_components/case-studies.ts`.
- Phones and tablets: a "Book a Call" button sits next to the menu icon on every page with the
  menu, `/white-label` included. Tracked as `nav_mobile`, like the button inside the menu.
- Hypothesis: clearer titles bring searches beyond the brand name, and more phone visitors
  reach the booking page.
- Metric: Search Console impressions for searches without "nexdev" in them, 4 weeks after
  release against the 4 weeks before.

## 2026-12-24: Founder section on the home page, new "Why us" headline

- Why: "Since 2016" did not build much trust on its own, and the home page did not show who
  a visitor will deal with.
- The first "Why us" card is headed "200+ Projects" (was "Since 2016"). The page already
  claimed 200+ elsewhere.
- New founder section between "Why us" and the FAQ, laid out like the one on the white-label
  page with its own story: the security background, then studying what makes people buy. No
  location line. It is its own copy (`_components/Founder.tsx`,
  `public/assets/founder.webp`), so the home page does not depend on that page.
- Hypothesis: seeing the real person behind the site makes visitors more willing to book.
- Metric: booked calls per 100 home page visitors, 4 weeks after release against the 4 weeks
  before.

## 2026-12-23: White-label page for agencies

- New page `/white-label` with its own booking page, and a brief form that opens on the page
  or at `/white-label/brief`. The form emails the owner through `/api/brief`.
- The offer is a paid pilot first, then per project or monthly. No prices on the page.
- Facts still missing show as `[[FILL: ...]]`. Most sit in
  `src/app/white-label/_components/facts.ts`. Fill them all before publishing.
- Hypothesis: agencies that are not ready for a call will send a brief instead of leaving.
- Metric: `wl_brief_submit` plus booked partner calls, per 100 visitors of `/white-label`.

## 2026-12-10: Contact page removed

- The `/contact` page (it only said "coming soon") is deleted, on request, with its sitemap
  entry, title and share image. `/contact` and `/landing-page/contact` redirect (301) to
  `/book-call`, so old links still land somewhere useful.
- To show a real 404 instead, delete the two `/contact` entries in `next.config.mjs`.
- To bring the page back, revert the commit "Remove the contact page".
- Effect on numbers: none expected. Google had not indexed the page.

## 2026-12-09: Search engines told about changes after each deploy

- A GitHub Action sends new and changed pages to IndexNow (Bing and others) once a
  production deploy is live. `scripts/indexnow.mjs`, or `npm run indexnow` by hand.
- "Changed" is the sitemap date, so run `node scripts/page-dates.mjs` after editing a page.
- Hypothesis: Bing picks up new and edited pages sooner.
- Metric: pages indexed and last crawl dates in Bing Webmaster Tools.

## 2026-12-08: SYNC Method page removed

- The `/sync-method` page and its section component are deleted, on request. The home page
  and case studies still mention the SYNC Method by name.
- `/sync-method` and `/sync-method-3d` redirect (301) to the home page, so old links and
  search results do not land on a missing page. Both are out of the sitemap.
- To bring it back, revert the commit "Remove the SYNC Method page".
- Effect on numbers: visits to the old address now count as home page views, which slightly
  affects bookings per 100 home page visitors.

## 2026-12-08: Pages search engines can read without JavaScript

- Why: the page HTML showed several stats as 0, case study descriptions had no numbers, the
  main pages shared one title and had no canonical tag, two pages had no main heading, and
  FAQ answers and client quotes only existed after a click.
- Every animated stat is in the HTML with its final value. It still counts up on screen.
- The Reality Cheque conversion lift reads 54% everywhere (it was 51.12% in two places).
- Case study descriptions are built from their own numbers, under 155 characters
  (`case-studies/_components/description.ts`).
- `/`, `/case-studies`, `/contact` and `/book-call` have their own title, description,
  canonical and social tags (`src/lib/page-meta.ts`).
- Those four pages have a 1200x630 share image (`public/og`). After changing a headline on
  one, run `node scripts/og-images.mjs`.
- Every page has one H1. `/book-call` gained a visible heading, "Book your free strategy
  call".
- `/sync-method-3d` left the sitemap and redirects (301).
- Sitemap dates are each page's last change. After editing a page, run
  `node scripts/page-dates.mjs`; `npm test` fails if a date is out of date.
- Meaningful images have descriptive alt text. Each case study keeps its own in `data.ts`.
- FAQ answers, problem descriptions and client quotes stay in the HTML. They look the same.
- On the home page, "0.0% Leads" in one graphic now reads "No leads".
- Not changed: tracking, consent, Tag Manager and the calendar embed.
- Hypothesis: pages that crawlers can read in full get shown more often in search.
- Metric: sessions from organic search in GA4, 28 days after release against the 28 days
  before.

## 2026-12-08: Faster pages on phones

- Why: a speed test of all 20 pages found the servers and desktop fast, but several pages
  took more than 3 seconds on a phone. The headlines on the case study pages, the case
  study list and the thank-you page were invisible until JavaScript had run.
- Headlines and the top bar are in the page from the start. The intro is now a small CSS
  slide that never hides anything (`.rise-in` and `.drop-in` in `globals.css`). On the case
  study list, cards still fade in after a filter click, but not on first load.
- `/book-call` connects to Cal.com and fetches its embed script earlier, and reserves the
  calendar's height, so the page no longer jumps when the calendar appears. The embed code
  itself is unchanged.
- The home page no longer preloads mockup images that the visitor's screen size hides. The
  testimonial video posters load when that section gets close, and the footer logo is no
  longer preloaded.
- The home page draws its first screen before laying out the rest, for one frame, on a full
  page load with no `#section` in the address (`page.tsx`). To undo, remove the
  `DRAW_TOP_FIRST` block and the `below-fold` wrapper.
- Fixed: "View all Case Studies" on the thank-you page led to a 404.
- Fixed: from another page, the "How It Works" and "FAQs" menu links stopped short of their
  section (`SmoothScroll.tsx`).
- Not changed: tracking, consent and Tag Manager.
- Hypothesis: pages that show their content sooner lose fewer phone visitors.
- Metric: mobile LCP (75th percentile) in Vercel Speed Insights, aiming under 2.5 seconds.

## 2026-11-28: Next.js 16 and React 19 (maintenance)

- Why: `npm audit` listed 26 security advisories against Next.js 14.2.35, rated critical,
  including remote code execution in image optimisation, cache poisoning and denial of
  service. Next.js 14 gets no more fixes.
- Upgraded: Next.js 14.2.35 to 16.4.6, React and React DOM 18 to 19.3.1, React types 18 to
  19, `eslint-config-next` 14 to 16, ESLint 8 to 9. Libraries that needed a React 19
  version: `@react-three/fiber` 8 to 9 and `next-themes` 0.3 to 0.4. The other libraries
  already work with React 19 and are unchanged.
- `react-infinite-logo-slider` installs its own copy of React 18. An `overrides` entry in
  `package.json` makes it use the site's React 19 instead.
- Code changes the upgrade required:
  - `/unsubscribe` reads the token in the link the new (async) way.
  - `<html>` has `data-scroll-behavior="smooth"`. Without it, Next 16 would animate the jump
    to the top when moving to another page; with it, the jump stays instant as before.
  - Next 16 removed `next lint`. `npm run lint` now runs `eslint src` with
    `eslint.config.mjs`, which replaces `.eslintrc.json` and runs the same rules. The new
    React Compiler lint rules are off, because the site does not use the React Compiler.
  - Next 16 set `"jsx": "react-jsx"` and added `.next/dev/types` in `tsconfig.json`.
- Builds now use Turbopack (the Next 16 default) instead of webpack.
- Nothing changes in copy, tracking, consent or the follow-up emails.
- Effect on numbers: none expected. Check: `npm audit --omit=dev` shows no `next`
  advisories.

## 2026-11-13: Calculator section hidden, no price in the FAQ

- The "Conversion Impact Calculator" ("The Math") section is hidden on the home page, and
  its "The Math" link is removed from the navigation (desktop and mobile menu). The component,
  its math and its tests are kept. To bring it back, uncomment `<ConversionCalculator />` in
  `src/app/page.tsx` and the "The Math" entry in `src/app/_components/Navbar.tsx`.
- The FAQ answer to "What does it cost?" no longer quotes prices. It now says the price
  depends on the scope of the project, with a fixed quote after the audit call.
- Effect on numbers: the two calculator CTAs (`calculator`, `calculator_sticky`) stop
  appearing. Judge the metric below with that in mind, since this changes the page during the
  same period.

## 2026-11-07: Fewer steps, workable call times, follow-up

### Why

In the 30 days to Nov 6, 404 people visited the home page, 45 opened `/qualify`, 11 reached
`/book-call` and 3 reached `/book-call/confirmed`. Cal.com showed 3 real bookings. Two
problems stood out: the calendar was open only 8 PM to midnight Pakistan time, and nobody
was followed up when they did not book.

### Changes

Cal.com ("Book Your Call", `discovery-call`):

- New schedule "Discovery call hours": Tuesday, Wednesday and Thursday, 7:00 to 10:00 PM,
  Asia/Karachi. Used only by this event (Strategy Call keeps its own hours).
- 60 minute slot interval, 15 minute buffer after each call, 12 hours minimum notice, at most
  2 bookings per day and 6 per week.
- Description now tells visitors in Australia and New Zealand to message on WhatsApp.
- Booking questions: what you need help with (required), budget (required), anything else
  (optional). Nobody is turned away on budget.

Website:

- The qualification step is gone. Every CTA goes straight to `/book-call`: the navigation
  button (desktop and mobile menu), hero, results, both calculator buttons, deliverables, why
  us, the final CTA and every case study page.
- `/qualify` redirects permanently to `/book-call`. The page and `/api/qualify` code are kept.
  To revert, delete the `/qualify` entry in `next.config.mjs`.
- `/book-call` loses the "Quick questions / Book your call" stepper, since step 1 no longer
  exists, and gains a small line under the calendar: "Not ready for a call? Get a quick
  website review by email." It opens an email field (WhatsApp number optional) that posts to
  the new `/api/lead` route.
- The booking message handler now listens to both `bookingSuccessfulV2` and
  `bookingSuccessful`, with a guard, because Cal.com marks the old one as deprecated.
- `generate_lead` fires for a confirmed booking (`booked_call`) and for the email box
  (`nurture`, form `review_request`). `/qualify` no longer sends `form_start` or
  `qualify_complete`. See `TRACKING_PLAN.md`.

Follow-up system (`src/lib/followup/`, all email through Resend):

- Someone who leaves their email: a thank-you at once, then a tip on day 2, "Want to talk it
  through?" on day 5 and a last note on day 10. The job runs once a day, so each email lands
  within half a day of its day. It stops the moment they book or unsubscribe.
- Someone who books (matched by email through a Cal.com webhook): "what to prepare" within
  minutes, reminders 24 hours and 2 hours before with a one-click reschedule link, and "Sorry
  we missed you" one hour after a no-show. Moving or cancelling a booking moves or cancels its
  reminders. Cal.com cannot detect a no-show on Google Meet, so that email goes out only when
  the owner marks the attendee as a no-show in Cal.com.
- The owner gets an email for every new lead and booking (contact details, page they came
  from, answers). If a WhatsApp number was given, it includes a pre-written message and a
  `wa.me` link to send by hand. Nothing is ever sent on WhatsApp automatically. About 15
  minutes after a call ends, the owner gets a draft thank-you to edit and send by hand. It is
  never sent automatically, and it is cancelled if the owner marks the attendee as a no-show
  before it goes out. Every Monday the owner gets the list of people who asked for a
  review and have not booked.
- Every email to a lead has an unsubscribe link, the business name and a one line reason for
  receiving it, plus the one-click `List-Unsubscribe` header. Unsubscribing takes effect at
  once and deletes the contact details.
- Storage is Upstash Redis (free tier). The daily job is one cron entry in `vercel.json`
  (`0 5 * * *`, 10 AM Pakistan time, Mondays include the weekly list).
- Environment variables (names only, values are set in Vercel): `RESEND_API_KEY` (already
  set), `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `LEAD_TOKEN_SECRET`,
  `CAL_WEBHOOK_SECRET`, `CRON_SECRET`, and optionally `MAIL_POSTAL_ADDRESS` (printed in the
  footer of lead emails when set).
- Cal.com: one webhook to `https://www.nexdevsolutions.net/api/cal-webhook` with the secret
  above, for Booking created, Booking cancelled, Booking rescheduled and No-show updated. When
  it goes live, Cal.com's three default email workflows are paused so people do not get
  duplicate reminders.
- To turn it off without removing code: delete the Cal.com webhook (stops booking emails),
  remove the `crons` entry in `vercel.json` (stops follow-ups), or revert the commit.

### Hypotheses

1. Fewer steps before the calendar means more visitors reach it.
2. Slots at hours people can actually make means more of those who reach it book.
3. A follow-up for people who leave their email means some of them book later.

### Metric

Confirmed bookings per 100 home page visitors, counted from Vercel Analytics page views
(`/book-call/confirmed` against `/`) and checked against Cal.com.

- Baseline (Oct 7 to Nov 6): 3 per 404 = 0.74 per 100.
- Review after 4 weeks, or sooner once about 100 people have reached the calendar.
- Volumes are small. A change of a few bookings is noise, so judge the trend over the full
  period, not week to week.
