// What each tool page says and does. The writing is in content/tools, one file per group of chapters.
// This file joins it up and stops the build if something doesn't fit together.
import { readFileSync } from "node:fs";
import { books } from "../../content/tools/shelf.js";
import laws from "./laws.js";
import a from "../../content/tools/ch01-03.js";
import b from "../../content/tools/ch04-07.js";
import c from "../../content/tools/ch08-10.js";
import d from "../../content/tools/ch11-13.js";
import e from "../../content/tools/ch14-15.js";
import f from "../../content/tools/ch16-17.js";
import g from "../../content/tools/ch18-19.js";
import h from "../../content/tools/ch20-21.js";
import practice from "../../content/tools/practice.js";
import folds from "../../content/tools/folds.js";
import exercises from "../../content/tools/exercises.js";

// The time filter. "15 minutes to plan" is 15. Time that isn't a sitting ("Any conversation") is 0 and gets its own choice.
const WORDS = { a: 1, an: 1, one: 1, two: 2, three: 3, five: 5 };
function minutes(time) {
  const m = time.toLowerCase().match(/^(a few|an?|one|two|three|five|\d+) (seconds?|minutes?|hours?)\b(.*)/);
  if (!m) return 0;
  const n = m[1] === "a few" ? 5 : WORDS[m[1]] || Number(m[1]), then = m[3].match(/(\d+) to talk|a few (hours)/);
  return Math.ceil(m[2][0] === "s" ? n / 60 : m[2][0] === "h" ? n * 60 : n) + (then ? (then[2] ? 180 : Number(then[1])) : 0);
}

const all = {};
for (const part of [a, b, c, d, e, f, g, h]) for (const [slug, t] of Object.entries(part)) {
  if (all[slug]) throw new Error(`Tool pages: ${slug} is written twice`);
  all[slug] = t;
}
// What the tool gives you to work with, most distinctive first.
const KINDS = [["talk", "Practice"], ["calc", "Calculator"], ["timer", "Timer"], ["loop", "Drawing"], ["line", "Drawing"], ["pick", "Decision guide"], ["weigh", "Decision guide"], ["pairs", "Decision guide"], ["score", "Rating"], ["check", "Checklist"], ["rows", "Worksheet"], ["ask", "Worksheet"]];

const shelf = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url), "utf8"));
const tools = shelf.map((t) => t.slug);
// The steps live in content/tools only. The book's own toolkit wording stays in the book.
for (const t of shelf) if (t.how) throw new Error(`Tool pages: take "how" out of tools.json for ${t.slug}`);
// "Use next" always leads to another chapter.
for (const t of shelf) for (const r of t.related) {
  const to = shelf.find((x) => x.slug === r);
  if (!to || to.ch.some((n) => t.ch.includes(n))) throw new Error(`Use next: ${t.slug} can't lead to ${r}`);
}
for (const slug of Object.keys(practice)) if (!tools.includes(slug)) throw new Error(`Practice: no tool called ${slug}`);
for (const slug of Object.keys(all)) if (!tools.includes(slug)) throw new Error(`Tool pages: no tool called ${slug}`);
for (const [slug, go] of Object.entries(exercises)) {
  if (!all[slug]) throw new Error(`Exercises: no tool called ${slug}`);
  if (all[slug].turn || practice[slug]) throw new Error(`Exercises: ${slug} has a "Your turn" too. Pick one.`);
  all[slug].go = go;
}
for (const [slug, list] of Object.entries(folds)) {
  if (!all[slug]) throw new Error(`Folded tools: no tool called ${slug}`);
  for (const x of list) if (x.length !== 5 || tools.includes(x[0]) || !shelf.find((t) => t.slug === slug).ch.includes(x[2])) throw new Error(`Folded tools: check ${x[0]}`);
  all[slug].folds = list.map(([at, name, ch, when, how]) => ({ at, name, ch, when, how }));
}
for (const slug of tools) {
  const t = all[slug], bad = (m) => { throw new Error(`Tool pages: ${slug} ${m}`); };
  if (!t) bad("has no page");
  if (!t.gain || !t.time || !(t.steps?.length > 1) || !t.eg?.length || !(t.turn || practice[slug] || t.go)) bad("is missing a part");
  if (t.steps.some((s) => s.length !== 2)) bad("has a step without two parts");
  if (t.dose && t.dose.length !== 3) bad("needs three doses");
  if (t.law && !laws.some((x) => x.id === t.law)) bad(`points to a law that isn't there: ${t.law}`);
  if (t.read && !books[t.read]) bad(`points to a book that isn't there: ${t.read}`);
  t.turn = [].concat(practice[slug] || [], t.turn || []);
  for (const w of t.turn.filter((x) => x.type === "talk")) if (w.rounds.length < 3 || w.rounds.some((r) => r.length !== 4 || r.slice(1).some((x) => x.length !== 2))) bad("needs at least three practice rounds, each with three replies each");
  for (const w of t.turn.filter((x) => x.type === "check")) if (w.items.some((x) => x.length !== 2)) bad("needs something to do for every tick box");
  t.mins = minutes(t.time);
  // A page with only a practice or a timer has nothing to type, copy or print.
  t.keeps = t.turn.some((x) => x.type !== "talk" && x.type !== "timer");
  // A rating can send the reader to another tool. The page needs its name too.
  for (const w of t.turn.filter((x) => x.type === "score")) w.items = w.items.map(([label, act, to]) => {
    const x = to && shelf.find((y) => y.slug === to);
    if (to && !x) bad(`sends people to a tool that isn't there: ${to}`);
    return x ? [label, act, [to, x.name]] : [label, act];
  });
  for (const w of t.turn.filter((x) => x.type === "pairs")) w.items = w.items.map((p) => {
    const link = ([act, to]) => { const x = shelf.find((y) => y.slug === to); if (!x) bad(`sends people to a tool that isn't there: ${to}`); return [act, [to, x.name]]; };
    return { ...p, toA: link(p.toA), toB: link(p.toB) };
  });
  for (const w of t.turn.filter((x) => x.type === "pick")) {
    const next = Object.values(w.nodes).filter(Array.isArray).flatMap((n) => n.slice(1).map((x) => x[1]));
    for (const n of next) if (!w.nodes[n]) bad(`has an answer that leads nowhere: ${n}`);
    for (const id of Object.keys(w.nodes).slice(1)) if (!next.includes(id)) bad(`has a result nobody can reach: ${id}`);
  }
  t.kind = t.go ? "Exercise" : KINDS.find(([k]) => t.turn.some((w) => w.type === k))[1];
  if (t.law) t.law = laws.find((x) => x.id === t.law);
  t.also = laws.filter((x) => x.also === slug);
  if (t.read) t.read = [t.read, books[t.read]];
}
export default all;
