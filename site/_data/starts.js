// Starting points for the long lists on Toolbox by need: [what's going on, tool]. The build fails if a long list has none.
import { readFileSync } from "node:fs";
import needs from "./needs.js";
const tools = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url)));
const LONG = 20;
const starts = {
  calm: [["Your heart is pounding.", "redirect-the-autopilot"], ["You can't stop thinking about what happened.", "run-the-maybe-test"], ["One bad day feels like a bad life.", "read-the-trend-line-not-the-day"]],
  risk: [["You can't decide whether to try.", "do-the-regret-math"], ["You want to quit.", "dip-or-dead-end"], ["Fear is stopping you.", "run-the-worst-case-drill"]],
  goal: [["You don't know what you want.", "write-your-own-definitions"], ["You're choosing a direction for your work.", "run-the-three-circle-check"], ["You have a goal and nothing is happening.", "set-your-20-mile-march"]],
  habit: [["You can't stick with it.", "five-minutes-every-day"], ["You want to drop a bad habit.", "label-reframe-picture-replace"], ["You go hard, then stop.", "set-your-20-mile-march"]],
  learn: [["You don't know where to begin.", "learn-one-new-thing-every-month"], ["You can't find the time.", "pick-a-daily-number"], ["You read it and it didn't stick.", "teach-it"]],
  pro: [["You keep hearing no.", "get-more-at-bats"], ["You put in the hours and don't improve.", "design-the-practice"], ["A big day is coming.", "nothing-new-on-race-day"]],
  review: [["Something failed.", "diagnose-the-fall"], ["You just finished something.", "run-a-luck-or-skill-review"], ["You had a bad week and can't say why.", "the-four-part-happiness-check"]],
  people: [["You're about to meet someone.", "go-in-curious"], ["You've been avoiding a talk.", "have-the-conversation"], ["Someone made you angry.", "check-the-story"]],
  family: [["Work is eating your evenings.", "protect-the-play"], ["You keep having the same fight.", "run-the-90-10-check"], ["You want to step in and fix it for your kid.", "let-them-fall"]],
  sell: [["You're about to pitch.", "research-before-you-show"], ["The same question keeps catching you.", "prepare-for-objections"], ["You're about to talk price or pay.", "know-your-value"]],
  biz: [["You're starting, or it feels messy.", "draw-your-system"], ["You have an idea and don't know if it will work.", "pour-gasoline-on-it"], ["The business stops when you do.", "build-a-business-in-a-box"]],
  lead: [["Someone brings you bad news.", "thank-the-messenger"], ["Nobody knows who decides.", "make-a-rasci-card-then-walk-around"], ["Someone on your team slipped up.", "once-a-mistake-twice-a-talk-three-times-a-pattern"]],
  health: [["You keep meaning to get in shape.", "check-all-three-legs"], ["You wake up tired.", "run-a-sleep-audit"], ["Exercise feels like a chore.", "come-out-and-play"]],
};
for (const [tag, name] of needs) {
  const long = tools.filter((t) => t.tags.includes(tag)).length >= LONG;
  if (long && !starts[tag]) throw new Error(`Starting points: "${name}" is a long list and has none`);
  for (const [, slug] of starts[tag] || []) if (!tools.find((t) => t.slug === slug)?.tags.includes(tag)) throw new Error(`Starting points: ${slug} isn't in "${name}"`);
}
export default starts;
