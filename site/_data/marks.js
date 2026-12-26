// The three symbols from the book, doing the same job here (David, Dec 24, 2026). They go on tools, never alone: always with words.
// mine: ideas on the book's "From My Campsite" page. waterman: tools whose lesson comes from the water.
import { readFileSync } from "node:fs";
import folds from "../../content/tools/folds.js";
const tools = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url)));
const names = new Set([...tools.map((t) => t.slug), ...Object.values(folds).flat().map((x) => x[0])]);
const lists = {
  mine: ["score-yourself-on-a-spectrum", "shorten-the-distance", "the-karma-ledger", "read-the-trend-line-not-the-day", "stay-rigged", "tune-it", "cut-one-negative-first", "take-the-new-ceo-test", "redirect-the-autopilot", "do-a-one-rig-audit", "double-time", "count-your-nos", "diagnose-the-fall", "check-the-tube", "charge-a-toll", "practice-mental-hygiene", "build-a-business-in-a-box", "play-the-hand-youre-dealt", "run-the-90-10-check", "trojan-horse-marketing", "police-the-campground"],
  waterman: ["flyer-or-cover", "read-the-wave", "brace", "run-an-unlearning-audit", "weigh-the-detour-against-the-distance", "check-your-heading"],
};
const kinds = {
  mine: { id: "mine", name: "From my campsite", says: "An idea David Wells worked out, or put a name on, along the way." },
  waterman: { id: "waterman", name: "The waterman", says: "A lesson from the water." },
};
const of = {};
for (const [kind, slugs] of Object.entries(lists)) for (const slug of slugs) {
  if (!names.has(slug)) throw new Error(`Symbols: no tool called ${slug}`);
  if (of[slug]) throw new Error(`Symbols: ${slug} has two`);
  of[slug] = kinds[kind];
}
export default { of, kinds: Object.values(kinds).map((k) => ({ ...k, slugs: lists[k.id] })) };
