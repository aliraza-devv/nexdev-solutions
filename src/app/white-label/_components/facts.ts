// Every fact this page still needs from the owner, in one place. Replace a
// [[FILL: ...]] once here and it changes everywhere it is shown. Until then the
// page shows the placeholder as a small purple tag (see Fill.tsx).
// Write only what is true: these are promises to agencies.
export const FACTS = {
  quoteHours: "24",
  bugFixDays: "30",
  linkedIn: "https://www.linkedin.com/in/aliraza-developer/",
  instagram: "https://www.instagram.com/websitewithaliraza/",
  // Shown next to the client photos under the first screen and in the last
  // section. Set it to "" to take the photos and the number away.
  clientCount: "250+",
  // The Cal.com event made for agencies, e.g. "nexdevsolutions/partner-call".
  // Until it exists the booking page uses the general discovery call.
  calLink: "[[FILL: Cal.com partner event link]]",
} as const;

export const isFill = (value: string) => value.startsWith("[[FILL");

// PERMISSION CHECK: confirm Saddam is happy to be named on the white-label page.
// "named" shows his name, title, photo and video. "anonymous" shows only what
// kind of agency he runs, and takes his video off the page.
const SADDAM_CREDIT: "named" | "anonymous" = "named" as "named" | "anonymous";

// \u00a0 is a space that never breaks, so a company name stays on one line.
export const SADDAM =
  SADDAM_CREDIT === "named"
    ? { named: true, name: "Saddam Hasan", role: "Founder of Reality\u00a0Cheque & AMZ\u00a0OneStep" }
    : { named: false, name: "Co-founder", role: "Growth agency, Pakistan" };

const DISCOVERY_CALL = "nexdevsolutions/discovery-call";

export function partnerCalLink(link: string = FACTS.calLink) {
  if (!link || isFill(link)) return DISCOVERY_CALL;
  return link.replace(/^https?:\/\/(app\.)?cal\.com\//, "").replace(/\/+$/, "");
}
