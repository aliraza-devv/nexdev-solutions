// Plain values, kept out of the "use client" files so the server page can
// import them too.
export const DISPLAY_FONT = { fontFamily: "Arial, sans-serif" } as const;
export const CTA_LABEL = "Book a Partner Call";
// Agencies book on their own page: same calendar, words written for them.
export const BOOKING_HREF = "/white-label/book-call";
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

// The page's second, lighter way in: a short form. On this page it opens in a
// window (see BriefModal). The link also works on its own, without JavaScript.
export const BRIEF_LABEL = "Send a brief";
export const BRIEF_HREF = "/white-label/brief";

// One spacing and one card style for the whole page. Cards are rounded-3xl,
// anything you click or type into is a pill or rounded-2xl. One accent, #5C45FD.
export const SECTION_Y = "py-14 md:py-16 lg:py-20";
export const CONTAINER = "mx-auto max-w-[1280px] px-6 md:px-12";
export const CARD_LIGHT =
  "rounded-3xl border border-[#0A0A0E]/10 bg-white shadow-[0_24px_60px_-45px_rgba(43,33,120,0.4)]";
export const CARD_DARK =
  "rounded-3xl border border-white/10 bg-[#14131B] shadow-[0_24px_60px_-45px_rgba(0,0,0,0.9)]";

// Sections above the screen count as seen. Without this, anything a visitor
// jumps past with a menu link would still be hidden when they scroll back up.
export const inView = (amount = 0.2) =>
  ({ once: true, amount, margin: "99999px 0px 0px 0px" }) as const;

// The navbar and footer links on this page go to its own sections. The logo
// is the way back to the main page.
export const NAV_LINKS = [
  { name: "Work", href: "/white-label#work" },
  { name: "Services", href: "/white-label#services" },
  { name: "How It Works", href: "/white-label#how-it-works" },
  { name: "FAQs", href: "/white-label#faq" },
];
export const FOOTER_LINKS = [
  { name: "Services", href: "/white-label#services" },
  { name: "Work", href: "/white-label#work" },
  { name: "Reviews", href: "/white-label#reviews" },
  { name: "How It Works", href: "/white-label#how-it-works" },
  { name: "FAQs", href: "/white-label#faq" },
];
