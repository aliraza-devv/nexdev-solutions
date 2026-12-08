// Updates the "last changed" dates the sitemap shows, from git. Run it after
// editing a page, before committing:
//   node scripts/page-dates.mjs
// A page's date is today if its files have unsaved changes, otherwise the date
// of the last commit that touched them. The dates are committed because Vercel
// only downloads recent history, so it cannot work them out during a build.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "src", "lib", "page-dates.json");
const git = (...args) =>
  execFileSync("git", ["-c", `safe.directory=${root.split(path.sep).join("/")}`, ...args], {
    cwd: root,
    encoding: "utf8",
  }).trim();

const pages = JSON.parse(readFileSync(file, "utf8"));
const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

for (const [route, page] of Object.entries(pages)) {
  const edited = git("status", "--porcelain", "--", ...page.files) !== "";
  page.lastModified = edited ? today : git("log", "-1", "--format=%cs", "--", ...page.files);
  console.log(page.lastModified, route);
}

writeFileSync(file, JSON.stringify(pages, null, 2) + "\n");
