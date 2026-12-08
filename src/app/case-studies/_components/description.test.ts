import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { caseStudyDescription } from "./description";
import type { CaseStudyData } from "./types";

const root = path.resolve(__dirname, "..");
const folders = readdirSync(root).filter((name) => name.startsWith("case-study-"));
const load = async (folder: string) =>
  ((await import(`../${folder}/data.ts`)) as { CASE_STUDY: CaseStudyData }).CASE_STUDY;

describe("case study descriptions", () => {
  it("covers all ten case studies", () => {
    expect(folders).toHaveLength(10);
  });

  it.each(folders)("%s: under 155 characters, with its numbers", async (folder) => {
    const data = await load(folder);
    const description = caseStudyDescription(data);
    expect(description.length).toBeLessThan(155);
    expect(description.startsWith(`${data.client} case study: `)).toBe(true);
    const first = data.metrics[0];
    if ("to" in first) expect(description).toContain(first.to);
    if (data.metrics.some((m) => "to" in m)) expect(description).toMatch(/\d/);
  });

  it("is different for every case study", async () => {
    const all = await Promise.all(folders.map(async (f) => caseStudyDescription(await load(f))));
    expect(new Set(all).size).toBe(all.length);
  });

  it("never cuts a result in half", () => {
    const long = "x".repeat(200);
    expect(
      caseStudyDescription({
        client: "Acme",
        metrics: [
          { label: "paid signups", from: "0", to: "407" },
          { label: long, qualitative: true },
        ],
      }),
    ).toBe("Acme case study: 407 paid signups.");
  });
});
