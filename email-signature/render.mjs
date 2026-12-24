/**
 * Renders the email-signature images and screenshots the preview page.
 *
 *   npm install            (once, inside email-signature/)
 *   node render.mjs        lint copy, render banners + icons, screenshot preview
 *   node render.mjs --shots-only           only re-screenshot preview.html
 *   node render.mjs --publish b --version 1
 *       copies renders/banner-b.png to ../public/email-signature/banner-v1.png
 *       (the hosted, versioned file the signature points at)
 *
 * Uses the Chrome (or Edge) already installed on this computer through
 * playwright-core, so no browser download is needed. Compression uses sharp's
 * palette PNG mode, which is libimagequant: the same engine as pngquant.
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import { readFile, writeFile, mkdir, copyFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "src");
const RENDERS = join(HERE, "renders");
const SHOTS = join(HERE, "screenshots");
const PUBLIC_DIR = join(HERE, "..", "public", "email-signature");

const BANNERS = ["a", "b", "c"];
const BANNER_W = 1200;
const BANNER_H = 300;
const MIN_TEXT_PX = 22; // 11px once the banner is shown at 600px wide
const MAX_BYTES = 100 * 1024;

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? null : args[i + 1];
};

// ---------------------------------------------------------------------------
// Brand copy lint: no em or en dashes, never the word "ROI".
// Runs over every file a reader could see.
// ---------------------------------------------------------------------------
async function lintCopy() {
  const files = [
    ...(await readdir(SRC)).filter((f) => f.endsWith(".html")).map((f) => join(SRC, f)),
    join(HERE, "signature-template.js"),
    join(HERE, "preview.html"),
    join(HERE, "signature.html"),
    join(HERE, "README.md"),
  ].filter((f) => existsSync(f));

  const problems = [];
  for (const file of files) {
    const text = await readFile(file, "utf8");
    text.split(/\r?\n/).forEach((line, i) => {
      if (/[—–]/.test(line)) problems.push(`${file}:${i + 1} has an em/en dash`);
      if (/\bROI\b/.test(line)) problems.push(`${file}:${i + 1} uses "ROI"`);
    });
  }
  if (problems.length) {
    console.error("Copy lint failed:\n  " + problems.join("\n  "));
    process.exit(1);
  }
  console.log(`Copy lint ok (${files.length} files: no dashes, no "ROI").`);
}

// ---------------------------------------------------------------------------
// Browser: installed Chrome first, then Edge.
// ---------------------------------------------------------------------------
async function launch() {
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      /* try the next one */
    }
  }
  throw new Error("Neither Chrome nor Edge could be started by Playwright.");
}

async function openPage(browser, file, viewport) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(pathToFileURL(file).href);
  // Wait for Inter and every image, so nothing renders in a fallback state.
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => (img.complete ? null : img.decode().catch(() => null))));
  });
  return { context, page };
}

// ---------------------------------------------------------------------------
// Banner QA, run inside the page: every visible text run must be at least
// MIN_TEXT_PX and sit fully inside the 1200 x 300 frame.
// ---------------------------------------------------------------------------
function auditBanner({ min, w, h }) {
  const issues = [];
  const walker = document.createTreeWalker(document.getElementById("banner"), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent.trim()) continue;
    const el = node.parentElement;
    const size = parseFloat(getComputedStyle(el).fontSize);
    const range = document.createRange();
    range.selectNodeContents(node);
    const r = range.getBoundingClientRect();
    const label = node.textContent.trim().slice(0, 40);
    if (size < min) issues.push(`"${label}" is ${size}px (min ${min}px)`);
    if (r.left < 0 || r.top < 0 || r.right > w || r.bottom > h) issues.push(`"${label}" spills outside the frame`);
  }
  return issues;
}

async function renderBanners(browser) {
  await mkdir(RENDERS, { recursive: true });
  for (const id of BANNERS) {
    const file = join(SRC, `banner-${id}.html`);
    const { context, page } = await openPage(browser, file, { width: BANNER_W, height: BANNER_H });

    const issues = await page.evaluate(auditBanner, { min: MIN_TEXT_PX, w: BANNER_W, h: BANNER_H });
    if (issues.length) {
      console.error(`Banner ${id.toUpperCase()} QA failed:\n  ` + issues.join("\n  "));
      process.exit(1);
    }

    const raw = await page.screenshot({ clip: { x: 0, y: 0, width: BANNER_W, height: BANNER_H } });
    await context.close();

    // Two candidates: quantized PNG (sharp text, flat color) and mozjpeg JPG.
    const png = await sharp(raw)
      .png({ palette: true, quality: 90, effort: 10, colours: 256, dither: 1, compressionLevel: 9 })
      .toBuffer();
    const jpg = await sharp(raw)
      .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: "4:4:4" })
      .toBuffer();

    // Prefer PNG (crisper type); fall back to JPG only if PNG is over budget.
    const usePng = png.length <= MAX_BYTES;
    const out = usePng ? png : jpg;
    const ext = usePng ? "png" : "jpg";
    if (out.length > MAX_BYTES) {
      console.error(`Banner ${id.toUpperCase()} is ${(out.length / 1024).toFixed(1)}KB even as JPG (limit 100KB).`);
      process.exit(1);
    }
    await writeFile(join(RENDERS, `banner-${id}.${ext}`), out);
    console.log(
      `Banner ${id.toUpperCase()}: ${ext.toUpperCase()} ${(out.length / 1024).toFixed(1)}KB ` +
        `(png ${(png.length / 1024).toFixed(1)}KB, jpg ${(jpg.length / 1024).toFixed(1)}KB) -> renders/banner-${id}.${ext}`
    );
  }
}

// ---------------------------------------------------------------------------
// Icons: each [data-icon] box -> 48 x 48 transparent PNG in public/.
// ---------------------------------------------------------------------------
async function renderIcons(browser) {
  await mkdir(PUBLIC_DIR, { recursive: true });
  const { context, page } = await openPage(browser, join(SRC, "icons.html"), { width: 400, height: 100 });
  for (const handle of await page.$$("[data-icon]")) {
    const name = await handle.getAttribute("data-icon");
    const raw = await handle.screenshot({ omitBackground: true });
    const png = await sharp(raw).png({ palette: true, quality: 95, effort: 10, compressionLevel: 9 }).toBuffer();
    await writeFile(join(PUBLIC_DIR, `icon-${name}-v1.png`), png);
    console.log(`Icon ${name}: ${png.length} bytes -> public/email-signature/icon-${name}-v1.png`);
  }
  await context.close();
}

// ---------------------------------------------------------------------------
// Preview screenshots: the whole page plus one image per section.
// ---------------------------------------------------------------------------
async function screenshotPreview(browser) {
  await mkdir(SHOTS, { recursive: true });
  const { context, page } = await openPage(browser, join(HERE, "preview.html"), { width: 2120, height: 1200 });
  await page.waitForFunction(() => document.body.dataset.ready === "1");
  await page.screenshot({ path: join(SHOTS, "preview-full.png"), fullPage: true });
  for (const section of await page.$$("section[data-shot]")) {
    const name = await section.getAttribute("data-shot");
    await section.screenshot({ path: join(SHOTS, `${name}.png`) });
    console.log(`Screenshot -> screenshots/${name}.png`);
  }
  await context.close();
}

// ---------------------------------------------------------------------------
// Publish: copy the chosen banner to its hosted, versioned filename.
// Old versions stay in place so emails already sent keep their image.
// ---------------------------------------------------------------------------
async function publish(id, version) {
  const from = ["png", "jpg"].map((ext) => join(RENDERS, `banner-${id}.${ext}`)).find(existsSync);
  if (!from) throw new Error(`No render for banner ${id}. Run node render.mjs first.`);
  const ext = from.endsWith(".png") ? "png" : "jpg";
  const to = join(PUBLIC_DIR, `banner-v${version}.${ext}`);
  if (existsSync(to)) throw new Error(`${to} already exists. Use a new --version so sent emails don't change.`);
  await copyFile(from, to);
  console.log(`Published banner ${id.toUpperCase()} -> public/email-signature/banner-v${version}.${ext}`);
}

// ---------------------------------------------------------------------------
async function main() {
  const publishId = option("--publish");
  if (publishId) {
    await publish(publishId.toLowerCase(), option("--version") || "1");
    return;
  }
  await lintCopy();
  const browser = await launch();
  try {
    if (!flag("--shots-only")) {
      await renderBanners(browser);
      await renderIcons(browser);
    }
    if (existsSync(join(HERE, "preview.html"))) await screenshotPreview(browser);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
