import type { CaseStudyData } from "./types";

// Search results cut long descriptions off, so stay under 155 characters.
const MAX_LENGTH = 154;

// "A brand that..." becomes "a brand that...", while "MVP shipped" and "ROAS
// from..." keep their capitals.
const lowerFirst = (s: string) => (/^[A-Z](\s|[a-z])/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

// The meta, Open Graph, Twitter and JSON-LD description of a case study, built
// from its own results so the numbers are always in it. Results are added in the
// order they appear in data.ts; one that would not fit whole is left out.
export function caseStudyDescription({ client, metrics }: Pick<CaseStudyData, "client" | "metrics">) {
  const build = (parts: string[]) => `${client} case study: ${parts.join(", ")}.`;
  const kept: string[] = [];
  for (const metric of metrics) {
    const part = "to" in metric ? `${metric.to} ${lowerFirst(metric.label)}` : lowerFirst(metric.label);
    if (build([...kept, part]).length <= MAX_LENGTH) kept.push(part);
  }
  return build(kept);
}
