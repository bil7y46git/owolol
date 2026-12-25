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
  // Fixed art colors, both modes (The Wave, D-017)
  ["#14284C", "#F4E2BE", "navy on sand"], ["#14284C", "#CFE5E8", "navy on foam"], ["#14284C", "#FFFFFF", "search text"], ["#55637D", "#FFFFFF", "search placeholder"],
  ["#F8ECD2", "#14284C", "cream on navy"], ["#A9D3E6", "#14284C", "link on footer"], ["#BCC4D2", "#14284C", "small print on footer"],
  ["#FFFFFF", "#B93A22", "white on stamp red"], ["#14284C", "#FDFAF2", "free reading panel"],
  // Light mode
  ["#4F5D78", "#FDFAF2", "muted on page"], ["#1A4F8A", "#FDFAF2", "link on page"], ["#B93A22", "#FDFAF2", "part label on page"],
  // Dark mode
  ["#F8ECD2", "#0C1830", "dark text"], ["#BCC4D2", "#0C1830", "dark muted"], ["#A9D3E6", "#0C1830", "dark link"], ["#F2917A", "#0C1830", "dark part label"],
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
// 3. Three-O asks at least one question from every chapter.
const game = JSON.parse(readFileSync(join(out, "three-o/index.html"), "utf8").match(/id="three-o-data">(.*?)<\/script>/s)[1]);
const asked = new Set(game.days.flat().map((x) => Number(x.ch.match(/\d+/)[0])));
for (let n = 1; n <= 21; n++) if (!asked.has(n)) fail(`Three-O has no question from Chapter ${n}`);

// 4. Every game on the Play page explains how to play.
const cards = readFileSync(join(out, "play/index.html"), "utf8").match(/<div class="games">.*?<\/div>\s*<\/div>/s)[0];
for (const [, url] of cards.matchAll(/class="btn" href="([^"]+)"/g)) {
  if (!readFileSync(join(out, url, "index.html"), "utf8").includes('class="how"')) fail(`${url} has no How to play`);
}

// 5. The addresses printed in the book: /1 to /21 lead to that chapter's page, which has its tools, and /problems exists.
const rule = readFileSync(join(out, ".htaccess"), "utf8").match(/^RedirectMatch 302 "([^"]+)" "([^"]+)"/m);
for (let n = 1; n <= 21; n++) {
  const to = rule && `/${n}`.match(new RegExp(rule[1])) && `/${n}`.replace(new RegExp(rule[1]), rule[2]);
  const page = join(out, `chapters/${n}/index.html`);
  if (to !== `/chapters/${n}/` || !statSync(page, { throwIfNoEntry: false }) || !readFileSync(page, "utf8").includes(`/toolbox/#chapter-${n}"`)) fail(`owolol.com/${n} does not lead to Chapter ${n}`);
}
if (!statSync(join(out, "problems/index.html"), { throwIfNoEntry: false })) fail("owolol.com/problems is missing");

// 6. The suggestion box: its pages are all there, and what it draws follows the copy rules too.
for (const f of ["index.html", "send.php", "view.php", "thanks/index.html"]) {
  const p = join(out, "suggestion-box", f);
  if (!statSync(p, { throwIfNoEntry: false })) fail(`the suggestion box is missing ${f}`);
  else if (readFileSync(p, "utf8").includes("\u2014")) fail(`${p} contains an em dash`);
}
if (walk(out).filter((f) => f.endsWith(".php")).length !== 3) fail("there is PHP outside the suggestion box and the usage count");
if (!statSync(join(out, "count/add.php"), { throwIfNoEntry: false })) fail("the usage count is missing");

// 7. Skipper takes every badge, and the page says the right number.
const badges = readFileSync(join(out, "badges/index.html"), "utf8"), many = (badges.match(/class="badge"/g) || []).length;
const titles = JSON.parse(badges.match(/id="badge-titles">(.*?)<\/script>/s)[1]);
if (titles.at(-1).at !== many) fail(`Skipper takes ${titles.at(-1).at} badges, but there are ${many}`);

// 8. Sharing: every page a reader can share has the button and a preview picture, and no page runs another company's script.
if (!statSync(join(out, "assets/img/share.jpg"), { throwIfNoEntry: false })) fail("the picture for shared links is missing");
for (const file of walk(out).filter((f) => f.endsWith("index.html"))) {
  const html = readFileSync(file, "utf8");
  if (/^_site\/(tools|chapters|read)\/[^/]+\/index/.test(file) && !html.includes('class="share"')) fail(`${file} has no Share button`);
  if (/<(script|iframe|img)[^>]+src="(https?:)?\/\//.test(html)) fail(`${file} loads something from another site`);
  if (/<i>/.test(html)) fail(`${file} has a word in italics. Math words are plain on the site (D-040)`);
  if (html.includes('href=""')) fail(`${file} has an empty link`);
}

if (failures) { console.error(`${failures} check(s) failed`); process.exit(1); }
console.log("All build checks passed.");
