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
  // Light theme (Reading Room)
  ["#1F2A2E", "#F7F1E3", "ink on paper"], ["#1F2A2E", "#FFFDF7", "ink on card"],
  ["#55606A", "#F7F1E3", "muted on paper"], ["#55606A", "#FFFDF7", "muted on card"],
  ["#1E4D45", "#F7F1E3", "link on paper"], ["#1E4D45", "#FFFDF7", "link on card"],
  ["#7A2E2A", "#F7F1E3", "kicker on paper"], ["#FFFFFF", "#1E4D45", "button text on green"],
  ["#142D36", "#E9A44C", "ink on sunset"],
  // Dark theme
  ["#EFE8D8", "#141C1B", "dark text"], ["#EFE8D8", "#1C2624", "dark text on card"],
  ["#B8B1A3", "#141C1B", "dark muted"], ["#B8B1A3", "#1C2624", "dark muted on card"],
  ["#9AD0BE", "#141C1B", "dark link"], ["#9AD0BE", "#1C2624", "dark link on card"],
  ["#E8A497", "#141C1B", "dark kicker"], ["#141C1B", "#9AD0BE", "dark button text"],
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
