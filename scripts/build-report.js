#!/usr/bin/env node
// Builds the owner's website report (HTML + PDF) from a data file.
//
//   node scripts/build-report.js                       newest reports/data-*.json
//   node scripts/build-report.js reports/data-X.json   a specific data file
//   node scripts/build-report.js --open                also open the reports folder
//
// Output: reports/report-<generatedOn>.html and .pdf (reports/ is git-ignored).
// The data file holds the numbers and the plain-English wording. GA4 and Clarity
// are read in a signed-in browser, so refreshing the data file is the only manual
// step. Everything else (layout, charts, "too early to tell" rules) lives here.
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const REPORTS = path.join(ROOT, "reports");

const args = process.argv.slice(2);
const wantOpen = args.includes("--open");
const fileArg = args.find((a) => !a.startsWith("--"));

function newestDataFile() {
  const files = fs.readdirSync(REPORTS).filter((f) => /^data-.*\.json$/.test(f)).sort();
  if (!files.length) throw new Error("No reports/data-*.json found. Create one first.");
  return path.join(REPORTS, files[files.length - 1]);
}

const dataPath = fileArg ? path.resolve(fileArg) : newestDataFile();
const D = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const b64 = (p) => fs.readFileSync(path.join(ROOT, p)).toString("base64");

// Brand: files from the project if they exist, otherwise neutral fallbacks.
function maybe(p) {
  return fs.existsSync(path.join(ROOT, p)) ? b64(p) : null;
}
const logo = maybe("public/assets/nexdev-full-logo-black.png");
const clash = maybe("public/fonts/ClashDisplaySemibold.otf");
const body = maybe("public/fonts/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf");

const C = { ink: "#0A0A0E", soft: "#5B5B66", line: "#E6E4F2", brand: "#5C45FD", tint: "#F4F2FF", warn: "#B4530A", warnBg: "#FFF4E8", ok: "#12805C" };

// ---------- "too early to tell" rule ----------
const MIN = { visitors: 30, other: 5 };
function change(cur, prev, min) {
  if (cur < min && prev < min) return { enough: false };
  if (prev === 0) return { enough: true, text: "new this period", dir: "up" };
  const pct = Math.round(((cur - prev) / prev) * 100);
  return { enough: true, text: `${Math.abs(pct)}% ${pct >= 0 ? "up" : "down"}`, dir: pct >= 0 ? "up" : "down" };
}

// ---------- charts (inline SVG) ----------
function barChart(rows, { width = 640, color = C.brand, unit = "" } = {}) {
  if (!rows.length) return "";
  const max = Math.max(...rows.map((r) => r.value), 1);
  const rowH = 46, labelW = 250, valueW = 60, pad = 4;
  const h = rows.length * rowH + pad * 2;
  const barMax = width - labelW - valueW;
  const items = rows.map((r, i) => {
    const y = pad + i * rowH;
    const w = Math.max(6, Math.round((r.value / max) * barMax));
    return `<text x="0" y="${y + 27}" font-size="15" fill="${C.ink}">${esc(r.label)}</text>
      <rect x="${labelW}" y="${y + 8}" width="${w}" height="26" rx="6" fill="${color}"/>
      <text x="${labelW + w + 10}" y="${y + 27}" font-size="16" font-weight="700" fill="${C.ink}">${r.value}${unit}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${h}" width="100%" role="img" aria-label="Bar chart">${items}</svg>`;
}

function lineChart(points, { width = 640, height = 220 } = {}) {
  const left = 40, right = 34, top = 30, bottom = 44;
  const max = Math.max(...points.map((p) => p.value), 1);
  const niceMax = max <= 4 ? 4 : Math.ceil(max / 2) * 2;
  const iw = width - left - right, ih = height - top - bottom;
  const x = (i) => left + (points.length === 1 ? iw / 2 : (i / (points.length - 1)) * iw);
  const y = (v) => top + ih - (v / niceMax) * ih;
  const grid = [0, 0.5, 1].map((t) => {
    const v = Math.round(niceMax * t);
    return `<line x1="${left}" x2="${width - right}" y1="${y(v)}" y2="${y(v)}" stroke="${C.line}"/>
      <text x="${left - 8}" y="${y(v) + 5}" font-size="13" fill="${C.soft}" text-anchor="end">${v}</text>`;
  }).join("");
  const path_ = points.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.value)}`).join(" ");
  const dots = points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="5" fill="${C.brand}"/>
    ${p.value > 0 ? `<text x="${x(i)}" y="${y(p.value) - 12}" font-size="15" font-weight="700" fill="${C.ink}" text-anchor="middle">${p.value}</text>` : ""}
    <text x="${x(i)}" y="${height - 18}" font-size="13" fill="${C.soft}" text-anchor="middle">${esc(p.label)}</text>`).join("");
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Line chart">${grid}
    <path d="${path_}" fill="none" stroke="${C.brand}" stroke-width="3" stroke-linejoin="round"/>${dots}</svg>`;
}

function funnel(steps, { width = 640 } = {}) {
  const max = Math.max(...steps.map((s) => s.value), 1);
  const rowH = 58, labelW = 230, valueW = 50;
  const barMax = width - labelW - valueW;
  const h = steps.length * rowH + 4;
  const items = steps.map((s, i) => {
    const y = 4 + i * rowH;
    const w = Math.max(6, Math.round((s.value / max) * barMax));
    const prev = i ? steps[i - 1].value : null;
    const drop = prev !== null && prev > 0 ? prev - s.value : null;
    return `<text x="0" y="${y + 28}" font-size="15" fill="${C.ink}">${esc(s.label)}</text>
      <rect x="${labelW}" y="${y + 10}" width="${w}" height="28" rx="6" fill="${C.brand}" opacity="${1 - i * 0.14}"/>
      <text x="${labelW + w + 10}" y="${y + 30}" font-size="16" font-weight="700" fill="${C.ink}">${s.value}</text>
      ${drop !== null ? `<text x="${labelW}" y="${y + 54}" font-size="12.5" fill="${C.soft}">${drop === 0 ? "no one dropped off here" : `${drop} dropped off here`}</text>` : ""}`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${h}" width="100%" role="img" aria-label="Journey chart">${items}</svg>`;
}

// ---------- page pieces ----------
const meaning = (t) => `<p class="mean">${esc(t)}</p>`;
const takeaway = (t) => `<p class="take"><strong>In short:</strong> ${esc(t)}</p>`;
const note = (t, kind = "warn") => `<div class="note ${kind}">${esc(t)}</div>`;

function scoreCard(c) {
  const min = c.key === "visitors" ? MIN.visitors : MIN.other;
  const ch = c.textOnly ? { enough: false } : change(c.cur, c.prev, min);
  const big = c.textOnly ? esc(c.display) : String(c.cur);
  const foot = c.textOnly
    ? esc(c.mean)
    : ch.enough
      ? `<span class="arrow ${ch.dir}">${ch.dir === "up" ? "&#9650;" : "&#9660;"} ${esc(ch.text)}</span> <span class="was">last period: ${c.prev}</span>`
      : `<span class="early">Too early to tell</span> <span class="was">last period: ${c.prev}</span>`;
  return `<div class="card${c.textOnly ? " text" : ""}"><div class="clabel">${esc(c.label)}</div><div class="big">${big}</div>
    <div class="cfoot">${foot}</div>${c.textOnly ? "" : `<div class="cmean">${esc(c.mean)}</div>`}</div>`;
}

function page(inner, n, total) {
  return `<section class="page">${inner}
    <div class="foot"><span>NeXDev Solutions &nbsp;|&nbsp; Website report &nbsp;|&nbsp; ${esc(D.period.label)}</span><span>Page ${n} of ${total}</span></div></section>`;
}

function header(title, sub) {
  return `<div class="head">${logo ? `<img class="logo" alt="NeXDev" src="data:image/png;base64,${logo}"/>` : `<div class="wordmark">NeXDev Solutions</div>`}
    <div class="hdate">${esc(D.period.label)}<br><span>compared with ${esc(D.previous.label)}</span></div></div>
    <h1>${esc(title)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}`;
}

function h2(num, t) { return `<h2><span class="num">${num}</span>${esc(t)}</h2>`; }

const TOTAL = 6;
const pages = [];

// Page 1: the short version
pages.push(page(`
  ${header("The short version", D.business)}
  <div class="three">${D.summary.map((s, i) => `<p><span class="tag">${["How it did", "The best thing", "The biggest worry"][i]}</span>${esc(s)}</p>`).join("")}</div>
  <div class="grid">${D.scorecard.map(scoreCard).join("")}</div>
  ${note(D.scorecardWarning)}
`, 1, TOTAL));

// Page 2: sources, pages
pages.push(page(`
  <div class="mini">${esc(D.business)}</div>
  ${h2(1, "Where visitors came from")}
  ${barChart(D.sources.rows)}
  ${meaning(D.sources.mean)}${takeaway(D.sources.takeaway)}
  ${h2(2, "Which pages they looked at")}
  ${barChart(D.pages.rows, { color: "#8A78FF" })}
  ${meaning(D.pages.mean)}
  <p class="plain"><strong>Where people leave from:</strong> ${esc(D.pages.leave)}</p>
`, 2, TOTAL));

// Page 3: clicks, journey
pages.push(page(`
  <div class="mini">${esc(D.business)}</div>
  ${h2(3, "What they clicked")}
  ${barChart(D.clicks.rows, { color: "#8A78FF" })}
  ${meaning(D.clicks.mean)}
  ${note(D.clicks.warning)}
  ${h2(4, "The journey")}
  ${funnel(D.journey.steps)}
  <p class="plain"><strong>Biggest drop:</strong> ${esc(D.journey.biggestDrop)}</p>
`, 3, TOTAL));

// Page 4: Clarity, changes
pages.push(page(`
  <div class="mini">${esc(D.business)}</div>
  ${h2(5, "What Clarity shows")}
  <p class="plain">${esc(D.clarity.intro)}</p>
  <ul class="list">${D.clarity.points.map((p) => `<li><strong>${esc(p.title)}</strong> ${esc(p.text)}</li>`).join("")}</ul>
  ${h2(6, "What we changed this period")}
  <p class="plain">${esc(D.changes.intro)}</p>
  <ul class="list">${D.changes.items.map((p) => `<li><strong>${esc(p.when)}.</strong> ${esc(p.text)}</li>`).join("")}</ul>
  <p class="plain"><strong>Did it help?</strong> ${esc(D.changes.verdict)}</p>
`, 4, TOTAL));

// Page 5: next 3 things
pages.push(page(`
  <div class="mini">${esc(D.business)}</div>
  ${h2(7, "Do these 3 things next")}
  <ol class="next">${D.next.map((n) => `<li><div class="nt">${esc(n.what)}</div><div class="nw">${esc(n.why)}</div></li>`).join("")}</ol>
`, 5, TOTAL));

// Page 6: trust
pages.push(page(`
  <div class="mini">${esc(D.business)}</div>
  <h1>Can we trust these numbers?</h1>
  <h3>${esc(D.trust.dailyTitle || "Page views per day (live site)")}</h3>
  ${lineChart(D.trust.daily, { height: 190 })}
  ${meaning(D.trust.dailyMean)}
  ${D.trust.points.map((p) => `<div class="tp"><div class="tq">${esc(p.q)}</div><div class="ta">${esc(p.a)}</div></div>`).join("")}
  <h3>What I could not check</h3>
  <ul class="list tight">${D.trust.unchecked.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
`, 6, TOTAL));

const font = (name, weight, data, fmt) => data ? `@font-face{font-family:"${name}";font-weight:${weight};src:url(data:font/${fmt};base64,${data}) format("${fmt === "otf" ? "opentype" : "truetype"}");}` : "";

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>NeXDev website report ${esc(D.generatedOn)}</title>
<style>
${font("Clash Display", 600, clash, "otf")}
${font("Bricolage Grotesque", "200 800", body, "ttf")}
@page { size: A4; margin: 0; }
*{box-sizing:border-box}
html,body{margin:0;background:#fff;color:${C.ink};font-family:"Bricolage Grotesque","Segoe UI",Arial,sans-serif;font-size:15px;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:16mm 17mm 20mm;position:relative;page-break-after:always;overflow:hidden}
.page:last-child{page-break-after:auto}
.head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8mm}
.logo{height:34px}.wordmark{font-family:"Clash Display",Arial;font-weight:600;font-size:22px}
.hdate{text-align:right;font-weight:600;font-size:14px}.hdate span{font-weight:400;color:${C.soft};font-size:13px}
.mini{color:${C.soft};font-size:12.5px;letter-spacing:.04em;text-transform:uppercase;margin-bottom:6mm}
h1{font-family:"Clash Display","Bricolage Grotesque",Arial;font-weight:600;font-size:38px;line-height:1.1;margin:0 0 4px;letter-spacing:-.01em}
.sub{margin:0 0 5mm;color:${C.soft};font-size:15px}
h2{font-family:"Clash Display","Bricolage Grotesque",Arial;font-weight:600;font-size:23px;margin:9mm 0 3mm;display:flex;align-items:center;gap:10px}
h2:first-of-type{margin-top:0}
h3{font-size:16px;margin:5mm 0 1mm}
.num{background:${C.brand};color:#fff;border-radius:50%;width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;font-size:16px}
.three p{margin:0 0 8px;padding:9px 14px;background:${C.tint};border-radius:12px;font-size:15.5px;line-height:1.45}
.tag{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:${C.brand};font-weight:700;margin-bottom:2px}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:6mm}
.grid .card{grid-column:span 2}.grid .card:nth-child(n+4){grid-column:span 3}
.card{border:1.5px solid ${C.line};border-radius:14px;padding:14px 16px}
.clabel{font-size:14px;font-weight:600;color:${C.soft}}
.big{font-family:"Clash Display",Arial;font-weight:600;font-size:42px;line-height:1.1;margin:2px 0 4px}
.card.text .big{font-size:30px}
.cfoot{font-size:14px}.early{font-weight:700;color:${C.warn}}.was{color:${C.soft};display:block;font-size:13px}
.arrow.up{color:${C.ok};font-weight:700}.arrow.down{color:${C.warn};font-weight:700}
.cmean{font-size:13px;color:${C.soft};margin-top:4px}
.mean{margin:2px 0 6px;color:${C.soft};font-size:14px}
.take{margin:6px 0 0;font-size:15px}
.plain{margin:8px 0}
.note{margin-top:5mm;padding:11px 14px;border-radius:12px;font-size:14px}
.note.warn{background:${C.warnBg};border:1.5px solid #F2C9A0;color:#6B3406}
.list{margin:6px 0;padding-left:20px}.list li{margin-bottom:8px}.list.tight li{margin-bottom:5px;font-size:14px}
.next{list-style:none;margin:0;padding:0;counter-reset:n}
.next li{counter-increment:n;border:1.5px solid ${C.line};border-radius:14px;padding:16px 18px 16px 64px;margin-bottom:12px;position:relative}
.next li:before{content:counter(n);position:absolute;left:16px;top:14px;width:36px;height:36px;border-radius:50%;background:${C.brand};color:#fff;font-weight:700;font-size:19px;display:flex;align-items:center;justify-content:center}
.nt{font-size:17px;font-weight:700;margin-bottom:3px}.nw{color:${C.soft};font-size:15px}
.tp{margin:0 0 6px;padding:7px 13px;border-left:4px solid ${C.brand};background:${C.tint};border-radius:0 10px 10px 0}
.tq{font-weight:700;font-size:14.5px}.ta{font-size:14px}
.foot{position:absolute;left:17mm;right:17mm;bottom:9mm;display:flex;justify-content:space-between;font-size:11.5px;color:${C.soft};border-top:1px solid ${C.line};padding-top:6px}
</style></head><body>
${pages.join("\n")}
</body></html>`;

// House rule: no em or en dashes anywhere in the report.
if (/[–—]/.test(html.replace(/base64,[A-Za-z0-9+/=]+/g, ""))) {
  throw new Error("Report text contains an em or en dash. Reword it in the data file.");
}

fs.mkdirSync(REPORTS, { recursive: true });
const outHtml = path.join(REPORTS, `report-${D.generatedOn}.html`);
const outPdf = path.join(REPORTS, `report-${D.generatedOn}.pdf`);
fs.writeFileSync(outHtml, html);

// Playwright's own browser first, then the Chrome or Edge already installed on this computer.
async function launchBrowser(chromium) {
  let last;
  for (const opts of [{}, { channel: "chrome" }, { channel: "msedge" }]) {
    try { return await chromium.launch(opts); } catch (e) { last = e; }
  }
  throw last;
}

(async () => {
  const { chromium } = require(path.join(ROOT, "node_modules", "playwright"));
  const browser = await launchBrowser(chromium);
  const page = await browser.newPage();
  await page.goto("file:///" + outHtml.replace(/\\/g, "/"));
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: outPdf, format: "A4", printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log("HTML:", outHtml);
  console.log("PDF: ", outPdf);
  if (wantOpen) {
    if (process.platform === "win32") execFile("explorer.exe", [REPORTS]);
    else execFile(process.platform === "darwin" ? "open" : "xdg-open", [REPORTS]);
  }
})().catch((e) => { console.error("FAILED:", e.message); process.exit(1); });
