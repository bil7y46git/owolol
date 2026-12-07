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
  ["#142D36", "#F5EFE2", "ink on sand"], ["#142D36", "#FFFFFF", "ink on white"],
  ["#4A5F66", "#FFFFFF", "muted on white"], ["#4A5F66", "#F5EFE2", "muted on sand"],
  ["#FFFFFF", "#123E51", "white on pacific"], ["#B9DCD9", "#123E51", "eyebrow on pacific"],
  ["#FFFFFF", "#B84E2F", "white on coral button"], ["#146A6E", "#FFFFFF", "link on white"],
  ["#146A6E", "#F5EFE2", "link on sand"], ["#146A6E", "#E3F0ED", "link on seafoam tint"],
  ["#142D36", "#E9A44C", "ink on sunset"], ["#EEF3F2", "#0D1F27", "dark text"],
  ["#B5C6C9", "#15303B", "dark muted"], ["#7FD3D1", "#15303B", "dark link"],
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
