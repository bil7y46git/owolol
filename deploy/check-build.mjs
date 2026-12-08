// Post-build checks. Fails the build if a rule is broken.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const out = "_site";
let failures = 0;
const fail = (m) => { console.error("FAIL: " + m); failures++; };

// 1. Contrast of the palette pairs used for text (WCAG AA, 4.5:1).
const lum = (hex) => {
  const c = hex.match(/\w\w/g).map((h) => parseInt(h, 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [
  // Light theme (Lagoon, D-011)
  ["#12324F", "#FFFFFF", "text on page"], ["#4D6680", "#FFFFFF", "muted on page"], ["#4D6680", "#F3F9FE", "muted on footer"], ["#4D6680", "#EAF4FF", "muted on top wash"],
  ["#0A2540", "#FFFFFF", "heading on page"], ["#0A2540", "#E6F3FF", "heading on today's tool"], ["#12324F", "#EAF4FF", "nav text on top wash"],
  ["#0B5ED7", "#FFFFFF", "link on page"], ["#0B5ED7", "#F3F9FE", "link on footer"], ["#FFFFFF", "#0B5ED7", "button text on blue"], ["#FFFFFF", "#0A2540", "button text on navy"],
  ["#075E96", "#E6F3FF", "eyebrow on today's tool"], ["#075E96", "#DFF8F3", "eyebrow on today's tool, green end"],
  ["#076FB0", "#FFFFFF", "card link 2"], ["#087A83", "#FFFFFF", "card link 3"], ["#0A7D5E", "#FFFFFF", "card link 4"],
  ["#FFFFFF", "#0946B5", "hero text, gradient start"], ["#FFFFFF", "#0A5CCB", "hero text, gradient middle"], ["#FFFFFF", "#0A74C2", "hero text, gradient end of text column"],
  ["#5B7389", "#FFFFFF", "search placeholder"], ["#3A2600", "#FFB53D", "ink on sun"],
  // Dark theme
  ["#E8F2FA", "#071A2E", "dark text"], ["#E8F2FA", "#0E2740", "dark text on card"], ["#E8F2FA", "#12304D", "dark text on today's tool"],
  ["#A9C0D3", "#071A2E", "dark muted"], ["#A9C0D3", "#0E2740", "dark muted on card"], ["#A9C0D3", "#0A2138", "dark muted on footer"],
  ["#7CC4FF", "#071A2E", "dark link"], ["#7CC4FF", "#0E2740", "dark link on card"], ["#7CC4FF", "#12304D", "dark eyebrow on today's tool"], ["#7CC4FF", "#0A2138", "dark link on footer"],
  ["#06223D", "#7CC4FF", "dark button text"], ["#5FD4F5", "#0E2740", "dark card link 2"], ["#4FDCD6", "#0E2740", "dark card link 3"], ["#4FE0B4", "#0E2740", "dark card link 4"],
];
for (const [fg, bg, name] of pairs) {
  const r = ratio(fg, bg);
  if (r < 4.5) fail(`contrast ${name} is ${r.toFixed(2)}:1`);
}

// 2. Copy rules on every built HTML page.
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk(out).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(file, "utf8");
  if (html.includes("—")) fail(`${file} contains an em dash`);
  if (!/<html lang="en">/.test(html)) fail(`${file} missing lang`);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${file} missing title`);
  if (process.env.SITE_ENV !== "production" && !html.includes('content="noindex')) fail(`${file} staging page is indexable`);
}
if (failures) { console.error(`${failures} check(s) failed`); process.exit(1); }
console.log("All build checks passed.");
