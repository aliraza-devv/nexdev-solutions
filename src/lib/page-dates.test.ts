import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import PAGE_DATES from "./page-dates.json";

const root = path.resolve(__dirname, "../..");
const entries = Object.entries(PAGE_DATES);

function lastCommit(files: string[]): string {
  try {
    return execFileSync(
      "git",
      ["-c", `safe.directory=${root.split(path.sep).join("/")}`, "log", "-1", "--format=%cs", "--", ...files],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
  } catch {
    return ""; // no git here
  }
}

describe("sitemap dates", () => {
  it("lists every page once, without the redirected 3D page", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toHaveLength(entries.length);
    expect(urls).toContain("https://www.nexdevsolutions.net/sync-method");
    expect(urls).not.toContain("https://www.nexdevsolutions.net/sync-method-3d");
  });

  it.each(entries)("%s: has a date that matches its files", (_route, page) => {
    for (const file of page.files) expect(existsSync(path.join(root, file)), file).toBe(true);
    expect(page.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(page.lastModified <= new Date().toLocaleDateString("en-CA"), "date is in the future").toBe(true);
    expect(
      page.lastModified >= lastCommit(page.files),
      "page changed since its date was written: run `node scripts/page-dates.mjs`",
    ).toBe(true);
  });
});
