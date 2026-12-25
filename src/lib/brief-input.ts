import { EMAIL_RE } from "./lead-input";

// Validation for the white-label page's "Send a brief" form, used by the form
// itself and by /api/brief. Pure functions with no I/O. Nothing here logs or
// stores a value, and callers must not log the result either: names and email
// addresses are personal data (see TRACKING_PLAN.md).

export const PLATFORMS = ["WordPress", "Shopify", "Webflow", "Framer", "Custom code", "AI automation", "Not sure"] as const;

// Hidden from people, so anything typed in it most likely comes from a bot. The
// name means nothing to a browser's autofill on purpose. Some form fillers fill it
// anyway, so it only marks a brief as possible spam. It never throws one away.
export const HONEYPOT = "leave_this_empty";

export const LIMITS = { name: 100, email: 254, website: 200, need: 5000, platform: 40, deadline: 100, links: 1000 } as const;

export type BriefField = keyof typeof LIMITS;
export type BriefInput = Record<BriefField, string>;
export type BriefErrors = Partial<Record<BriefField, string>>;
export type BriefResult = { value: BriefInput; suspect: boolean } | { errors: BriefErrors };

// "myagency.com", "www.myagency.com/work" and full links all count.
const WEB_ADDRESS_RE = /^(https?:\/\/)?([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(:\d+)?([/?#]\S*)?$/i;

const oneLine = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");

export function parseBriefInput(body: unknown): BriefResult {
  const input = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const value: BriefInput = {
    name: oneLine(input.name),
    email: oneLine(input.email),
    website: oneLine(input.website),
    // The brief keeps its line breaks.
    need: typeof input.need === "string" ? input.need.replace(/\r\n?/g, "\n").trim() : "",
    platform: oneLine(input.platform),
    deadline: oneLine(input.deadline),
    links: oneLine(input.links),
  };

  const errors: BriefErrors = {};
  if (!value.name) errors.name = "Please add your name.";
  if (!value.email) errors.email = "Please add your work email.";
  else if (!EMAIL_RE.test(value.email)) errors.email = "That email doesn't look right. Please check it.";
  if (!value.website) errors.website = "Please add your agency's website.";
  else if (!WEB_ADDRESS_RE.test(value.website)) errors.website = "Please use a web address, like myagency.com.";
  if (!value.need) errors.need = "Please tell us what your client needs. One or two lines is enough.";
  if (value.links && !value.links.split(/[\s,]+/).every((link) => WEB_ADDRESS_RE.test(link))) {
    errors.links = "Please paste a link, like drive.google.com/your-folder.";
  }
  // Anything that is not one of our options is treated as not chosen.
  if (!(PLATFORMS as readonly string[]).includes(value.platform)) value.platform = "";

  for (const field of Object.keys(LIMITS) as BriefField[]) {
    if (!errors[field] && value[field].length > LIMITS[field]) errors[field] = "That's a little long. Please shorten it.";
  }

  return Object.keys(errors).length > 0 ? { errors } : { value, suspect: oneLine(input[HONEYPOT]) !== "" };
}
