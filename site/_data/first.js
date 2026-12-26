// The "Start here" row on the Toolbox page: twelve pages that say the most about owolol (David, Dec 26, 2026: "Yes, do the whole plan").
// Keep it at twelve. To change one, swap the address.
import { readFileSync } from "node:fs";
const tools = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url)));
const first = ["score-yourself-on-a-spectrum", "the-dose-check", "read-the-trend-line-not-the-day", "weigh-both-sides", "take-the-journey-test", "dip-or-dead-end",
  "flub-or-knievel", "weigh-the-detour-against-the-distance", "score-the-how", "find-your-surfskis", "invest-in-your-crew", "protect-the-play"];
export default first.map((slug) => {
  const t = tools.find((x) => x.slug === slug);
  if (!t) throw new Error(`Start here: no tool called ${slug}`);
  return t;
});
