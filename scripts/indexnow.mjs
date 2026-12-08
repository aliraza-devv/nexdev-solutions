// Tells Bing and the other IndexNow search engines which pages are new or changed.
// Run it only once a production deploy is live, or they crawl the old version.
// .github/workflows/indexnow.yml does that after each deploy. By hand:
//   npm run indexnow                 pages changed since the last successful run
//   npm run indexnow -- --all        every page in the sitemap
//   npm run indexnow -- --dry-run    list what would be sent, send nothing
//
// "Changed" means the page's sitemap date differs from the one last sent. The
// dates are whole days, so a second change to a page on the same day is not
// sent again: use --all if that matters.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "www.nexdevsolutions.net";
const SITE = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const FALLBACK_HOURS = 48;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// The key is not a secret: anyone can read it at /<key>.txt on the site.
function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const dir = path.join(root, "public");
  const name = readdirSync(dir).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  if (!name) throw new Error("No IndexNow key: set INDEXNOW_KEY or add public/<key>.txt");
  return readFileSync(path.join(dir, name), "utf8").trim();
}

export function parseSitemap(xml) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, block]) => {
    const url = block.match(/<loc>\s*([^<]*?)\s*<\/loc>/)?.[1].replaceAll("&amp;", "&");
    const lastmod = block.match(/<lastmod>\s*([^<]*?)\s*<\/lastmod>/)?.[1] ?? "";
    return url ? [{ url, lastmod }] : [];
  });
}

export function selectChanged(entries, state, { all = false, now = new Date() } = {}) {
  if (all) return entries;
  if (state) return entries.filter(({ url, lastmod }) => state.submitted[url] !== lastmod);
  const cutoff = new Date(now.getTime() - FALLBACK_HOURS * 3_600_000).toISOString().slice(0, 10);
  return entries.filter(({ lastmod }) => lastmod.slice(0, 10) >= cutoff);
}

function isOurs(url) {
  try {
    const { protocol, host } = new URL(url);
    return protocol === "https:" && host === HOST;
  } catch {
    return false;
  }
}

function hasNoindexTag(html) {
  return (html.match(/<meta\b[^>]*>/gi) ?? []).some(
    (tag) =>
      /\bname\s*=\s*["'](robots|bingbot)["']/i.test(tag) &&
      /\bcontent\s*=\s*["'][^"']*\b(noindex|none)\b/i.test(tag),
  );
}

// Why a page should not be sent, or null if it should.
async function skipReason(url, fetchImpl) {
  if (!isOurs(url)) return `not on ${SITE}`;
  try {
    const res = await fetchImpl(url, { redirect: "manual" });
    if (res.status >= 300 && res.status < 400) return `redirect (${res.status})`;
    if (res.status !== 200) return `HTTP ${res.status}`;
    if (/\b(noindex|none)\b/i.test(res.headers.get("x-robots-tag") ?? "")) return "noindex header";
    return hasNoindexTag(await res.text()) ? "noindex tag" : null;
  } catch (error) {
    return `could not be loaded (${error.message})`;
  }
}

function readState(file, log) {
  if (!existsSync(file)) return null;
  try {
    const state = JSON.parse(readFileSync(file, "utf8"));
    if (state?.lastRun && state.submitted) return state;
  } catch {
    // fall through to the warning
  }
  log(`Ignoring ${file}: it is not a readable state file.`);
  return null;
}

// Returns the process exit code. State is only written after a successful run.
export async function run({
  args = [],
  key = findKey(),
  stateFile = path.join(root, ".indexnow-state.json"),
  fetchImpl = fetch,
  now = new Date(),
  log = console.log,
} = {}) {
  const all = args.includes("--all");
  const dryRun = args.includes("--dry-run");

  const sitemap = await fetchImpl(`${SITE}/sitemap.xml`, { cache: "no-store" });
  if (!sitemap.ok) {
    log(`Could not load the sitemap: HTTP ${sitemap.status}`);
    return 1;
  }
  const entries = parseSitemap(await sitemap.text());
  if (entries.length === 0) {
    log("The sitemap has no URLs.");
    return 1;
  }

  const state = readState(stateFile, log);
  const selected = selectChanged(entries, state, { all, now });
  log(
    all
      ? `--all: checking all ${entries.length} sitemap URLs.`
      : state
        ? `${selected.length} of ${entries.length} URLs changed since the run of ${state.lastRun}.`
        : `No earlier run on record: ${selected.length} of ${entries.length} URLs changed in the last ${FALLBACK_HOURS} hours.`,
  );

  const skipped = new Set();
  const urlList = [];
  for (const { url } of selected) {
    const reason = await skipReason(url, fetchImpl);
    if (reason) {
      skipped.add(url);
      log(`Skipped ${url}: ${reason}`);
    } else {
      urlList.push(url);
    }
  }
  for (const url of urlList) log(`  ${url}`);

  if (dryRun) {
    log(`Dry run: ${urlList.length} URLs would be sent.`);
    return 0;
  }

  if (urlList.length > 0) {
    const keyLocation = `${SITE}/${key}.txt`;
    const keyFile = await fetchImpl(keyLocation, { redirect: "manual", cache: "no-store" });
    if (keyFile.status !== 200 || (await keyFile.text()) !== key) {
      log(`The key file isn't reachable: ${keyLocation} must return only the key (got HTTP ${keyFile.status}).`);
      return 1;
    }

    const res = await fetchImpl(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
    });
    const body = (await res.text()).trim();
    log(`IndexNow answered HTTP ${res.status} ${res.statusText} for ${urlList.length} URLs.`);
    if (body) log(body);
    if (res.status !== 200 && res.status !== 202) {
      if (res.status === 403) log(`The key file isn't reachable or doesn't match: ${keyLocation}`);
      if (res.status === 422) log(`The URLs don't match the host ${HOST}.`);
      return 1;
    }
  } else {
    log("Nothing to send.");
  }

  // Skipped pages are left out, so the next run looks at them again.
  const submitted = Object.fromEntries(
    entries.filter(({ url }) => !skipped.has(url)).map(({ url, lastmod }) => [url, lastmod]),
  );
  writeFileSync(stateFile, JSON.stringify({ lastRun: now.toISOString(), submitted }, null, 2) + "\n");
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await run({ args: process.argv.slice(2) });
}
