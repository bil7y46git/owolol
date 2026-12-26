// Post-build checks. Fails the build if a rule is broken.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const out = "_site";
let failures = 0;
const load0 = (f) => (statSync(join(out, f), { throwIfNoEntry: false }) ? readFileSync(join(out, f), "utf8") : "");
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

// 4. Every game on the gym page explains how to play.
const cards = [...readFileSync(join(out, "gym/index.html"), "utf8").matchAll(/class="btn" href="([^"]+)"/g)];
if (cards.length !== 6) fail(`The gym page has ${cards.length} games, not 6`);
for (const [, url] of cards) {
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

// 7. Skipper takes every stamp, and the page says the right number.
const badges = readFileSync(join(out, "stamps/index.html"), "utf8"), many = (badges.match(/class="badge"/g) || []).length;
const titles = JSON.parse(badges.match(/id="badge-titles">(.*?)<\/script>/s)[1]);
if (titles.at(-1).at !== many) fail(`Skipper takes ${titles.at(-1).at} stamps, but there are ${many}`);

// 8. Sharing: every page a reader can share has the button and a preview picture, and no page runs another company's script.
if (!statSync(join(out, "assets/img/share.jpg"), { throwIfNoEntry: false })) fail("the picture for shared links is missing");
for (const file of walk(out).filter((f) => f.endsWith("index.html"))) {
  const html = readFileSync(file, "utf8");
  if (/^_site\/(tools|chapters|read)\/[^/]+\/index/.test(file) && !html.includes('class="share"')) fail(`${file} has no Share button`);
  if (/<(script|iframe|img)[^>]+src="(https?:)?\/\//.test(html)) fail(`${file} loads something from another site`);
  if (/<i>/.test(html)) fail(`${file} has a word in italics. Math words are plain on the site (D-040)`);
  if (html.includes('href=""')) fail(`${file} has an empty link`);
}

// The newsletter (D-069): when a page links to it, the page is there, and its form never carries an address in the web address.
const news = load0("newsletter/index.html");
if (load0("index.html").includes('href="/newsletter/"') !== Boolean(news)) fail("the newsletter link and its page don't match");
if (news && (!news.includes('id="news" method="post"') || (news.match(/type="checkbox"/g) || []).length !== 2)) fail("the newsletter form isn't right");

// 9. The knowledge framework (D-045): every link between a tool, a law, a book and a teacher works, and runs both ways.
const page = {};
const load = (url) => (page[url] ??= statSync(join(out, url, "index.html"), { throwIfNoEntry: false }) ? readFileSync(join(out, url, "index.html"), "utf8") : "");
const entry = (html, id) => html.split(/<li id="/).slice(1).find((x) => x.startsWith(`${id}"`))?.split("</li>")[0] ?? "";
const shelves = ["/laws/", "/learning-list/", "/teachers/"];
let links = 0;
for (const f of walk(join(out, "tools")).filter((x) => x.endsWith("index.html"))) {
  const from = f.slice(out.length, -"index.html".length);
  for (const [, url, id] of readFileSync(f, "utf8").matchAll(/href="(\/(?:laws|learning-list|teachers)\/)#([^"]+)"/g)) {
    links++;
    if (!entry(load(url), id).includes(`href="${from}"`)) fail(`${from} links to ${url}#${id}, which doesn't link back`);
  }
}
for (const url of shelves) for (const [, block] of load(url).matchAll(/<li id="(.*?)<\/li>/gs)) {
  const id = block.split('"')[0];
  for (const [, to, hash] of block.matchAll(/href="([^"#]+)(?:#([^"]+))?"/g)) {
    links++;
    if (!load(to)) fail(`${url}#${id} links to ${to}, which isn't there`);
    else if (to.startsWith("/tools/") && !load(to).includes(`href="${url}#${id}"`)) fail(`${url}#${id} links to ${to}, which doesn't link back`);
    else if (shelves.includes(to) && !entry(load(to), hash).includes(`href="${url}#${id}"`)) fail(`${url}#${id} links to ${to}#${hash}, which doesn't link back`);
  }
}
if (links < 1200) fail(`the knowledge framework has only ${links} links`);
// The laws page never leaves a law without a tool.
for (const [, block] of load("/laws/").matchAll(/<li id="(.*?)<\/li>/gs)) if (!block.includes('href="/tools/')) fail(`the law ${block.split('"')[0]} has no tool`);

// Tools that were cut or folded in still lead somewhere (D-060, D-061, D-065).
const moved = [...readFileSync(join(out, ".htaccess"), "utf8").matchAll(/"\^\/tools\/\(?([^)/]+)\)?\/\?\$" "([^"#]+)(?:#([^"]+))?"/g)];
if (moved.length < 30) fail(`only ${moved.length} old tool addresses lead somewhere`);
for (const [, old, to, id] of moved) {
  for (const slug of old.split("|")) if (load(`/tools/${slug}/`)) fail(`/tools/${slug}/ is a page and an old address`);
  if (!load(to) || (id && !load(to).includes(`id="${id}"`))) fail(`/tools/${old}/ leads to ${to}#${id || ""}, which isn't there`);
}

// One quote per tool at most, each with its credit (D-046).
const quoted = walk(join(out, "tools")).filter((x) => x.endsWith("index.html")).map((f) => [f, readFileSync(f, "utf8").split('<figure class="quote">').slice(1)]).filter(([, q]) => q.length);
for (const [f, q] of quoted) if (q.length > 1 || !/<figcaption>[^<]/.test(q[0])) fail(`${f} needs exactly one quote with a credit`);
if (!quoted.length) fail("no tool page shows its quote");

if (failures) { console.error(`${failures} check(s) failed`); process.exit(1); }
console.log("All build checks passed.");
