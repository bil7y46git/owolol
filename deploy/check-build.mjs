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
  // Light theme (Card Catalog, light ocean)
  ["#16313A", "#EAF6F8", "ink on aqua"], ["#16313A", "#FFFFFF", "ink on card"], ["#16313A", "#F2FBFA", "ink on drawer"],
  ["#4A626B", "#EAF6F8", "muted on aqua"], ["#4A626B", "#FFFFFF", "muted on card"], ["#4A626B", "#F2FBFA", "muted on drawer"],
  ["#1F7A6C", "#EAF6F8", "link on aqua"], ["#1F7A6C", "#FFFFFF", "link on card"],
  ["#1D6A8F", "#FFFFFF", "call number on card"], ["#FFFFFF", "#1F7A6C", "button text on sea green"],
  ["#FFFFFF", "#1D5A7A", "header text on deep blue"], ["#123E51", "#FFFFFF", "heading on card"], ["#123E51", "#EAF6F8", "heading on aqua"], ["#123E51", "#F2FBFA", "heading on drawer"],
  ["#E6F2F6", "#123E51", "footer text"], ["#9FD8E8", "#123E51", "footer link"], ["#B9D3DC", "#123E51", "footer muted"], ["#142D36", "#E9A44C", "ink on sunset"],
  // Dark theme
  ["#E6EEF0", "#0C1A21", "dark text"], ["#E6EEF0", "#13262F", "dark text on card"], ["#E6EEF0", "#22404D", "dark text on drawer"],
  ["#A9BCC3", "#0C1A21", "dark muted"], ["#A9BCC3", "#13262F", "dark muted on card"],
  ["#86CFCB", "#0C1A21", "dark link"], ["#86CFCB", "#13262F", "dark link on card"],
  ["#8FC3E0", "#13262F", "dark call number"], ["#0C1A21", "#86CFCB", "dark button text"],
  ["#E6EEF0", "#08141A", "dark header text"],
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
