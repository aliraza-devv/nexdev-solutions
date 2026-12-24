// Draws the 1200x630 share images in public/og. Run again after changing a headline:
//   node scripts/og-images.mjs
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public", "og");

// *word* is drawn in the accent colour, as on the site.
const IMAGES = {
  home: { lines: ["Most websites just sit there.", "Yours will *sell.*"], sub: "Conversion-focused web design and development" },
  "case-studies": { lines: ["Real results,", "real clients."], sub: "407 paid signups in 24 hours  ·  26X ROAS  ·  Sold out in 60 days" },
  "book-call": { lines: ["Book your free", "strategy call"], sub: "30 minutes. No pitch." },
  "white-label": { lines: ["Your agency's name on it.", "Our team *behind* it."], sub: "White-label web design, development, AI solutions and branding" },
  "partner-call": { lines: ["Book your", "*partner* call"], sub: "30 minutes for agency owners. NDA first." },
};

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const accent = (line) => escape(line).replace(/\*(.+?)\*/g, '<tspan fill="#8E7DFF" font-style="italic">$1</tspan>');

const logo = await sharp(path.join(root, "public", "assets", "nexdev-full-logo.png")).trim().resize({ height: 64 }).png().toBuffer();

mkdirSync(out, { recursive: true });
for (const [name, { lines, sub }] of Object.entries(IMAGES)) {
  const size = 68;
  const lineHeight = 84;
  const top = 330 - ((lines.length - 1) * lineHeight) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><radialGradient id="glow" cx="1" cy="0" r="1"><stop offset="0" stop-color="#5C45FD" stop-opacity="0.55"/><stop offset="1" stop-color="#5C45FD" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="#0A0A0E"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g font-family="Arial, Helvetica, sans-serif">
    ${lines.map((line, i) => `<text x="80" y="${top + i * lineHeight}" font-size="${size}" letter-spacing="-1.5" fill="#FFFFFF">${accent(line)}</text>`).join("\n    ")}
    <text x="80" y="${top + (lines.length - 1) * lineHeight + 70}" font-size="30" fill="#B7B7C6">${escape(sub)}</text>
    <text x="80" y="565" font-size="26" fill="#8A8A99">nexdevsolutions.net</text>
  </g>
  <rect x="0" y="622" width="1200" height="8" fill="#5C45FD"/>
</svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: 80, top: 66 }])
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(path.join(out, `${name}.png`));
  console.log(`public/og/${name}.png`);
}
