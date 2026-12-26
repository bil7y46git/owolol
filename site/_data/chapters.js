// The 21 chapter pages. Wording is a proposal until David has read it. Nothing here is copied from the book.
// These pages point at the book and never stand in for it: no summary, section names, stories, quotes or drawings from a chapter.
// ask: the question the chapter helps with. first: the tool that matches the book's "Try one thing" line. more: two more tools.
// reflect: one question to sit with. teach: one thing to pass on. play: a key in GAMES.
import { readFileSync } from "node:fs";
import book from "./book.js";
import ideas from "./ideas.js";
import badges from "./badges.js";
const tools = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url)));
const GAMES = { threeo: ["/three-o/", "Three-O"], dose: ["/right-dose/", "The Right Dose"], dip: ["/dip-or-dead-end/", "Dip or Dead End"], odds: ["/stack-the-odds/", "Stack the Odds"] };
const MOST_WORDS = 60;
const list = {
  1: { ask: "What would a good life look like if you got to write the definition?", first: "write-your-own-definitions", more: ["the-four-part-happiness-check", "find-the-bite"], reflect: "Whose idea of success have you been working toward?", teach: "Ask a friend to describe a good year without mentioning money or a job title. Then share yours.", play: "threeo" },
  2: { ask: "How do you get more good luck, and more out of it?", first: "run-a-luck-or-skill-review", more: ["get-more-at-bats", "flyer-or-cover"], reflect: "Which of your wins had more luck in it than you usually admit?", teach: "Explain to someone why a smart choice can still turn out badly. Use one of your own.", play: "odds" },
  3: { ask: "Does what you put into the world come back?", first: "make-one-deposit-a-day", more: ["read-the-trend-line-not-the-day", "stay-rigged"], reflect: "If you drew your life as a line, which way is it heading this year?", teach: "Have someone draw the ups and downs of their life. Ask what they learned at the bottom of one.", play: "threeo" },
  4: { ask: "What if you can't tell yet whether this is bad news?", first: "run-the-maybe-test", more: ["check-the-story", "grieve-first"], reflect: "What looked like a disaster five years ago and doesn't now?", teach: "When a friend is sure they know why somebody did something, help them come up with two other reasons.", play: "threeo" },
  5: { ask: "How do you stay hopeful without fooling yourself?", first: "the-stockdale-check", more: ["the-window-and-the-mirror", "name-it-to-tame-it"], reflect: "What hard fact have you been talking around?", teach: "Give someone credit today for something people assume you did alone.", play: "threeo" },
  6: { ask: "How do you calm down when your body won't listen to your head?", first: "learn-to-breathe", more: ["redirect-the-autopilot", "find-your-water"], reflect: "When was the last time you lost track of time in a good way?", teach: "Show a kid or a coworker the long exhale before they need it.", play: "threeo" },
  7: { ask: "Do you find your passion, or grow it?", first: "write-your-why-in-one-sentence", more: ["grow-it-before-you-judge-it", "do-a-one-rig-audit"], reflect: "What would you keep doing if nobody ever noticed?", teach: "Help someone younger list three things they're good at. Ask who might need them.", play: "threeo" },
  8: { ask: "When does more work stop helping?", first: "three-priorities", more: ["the-think-pause", "run-a-balance-check"], reflect: "What are you working hard at that may not need doing?", teach: "Show someone how you decide what not to do this week.", play: "dose" },
  9: { ask: "How do you keep going after the motivation runs out?", first: "five-minutes-every-day", more: ["set-your-20-mile-march", "nudges"], reflect: "Which habit is running you right now, and who picked it?", teach: "Pair up with someone. Each of you picks one tiny habit, and you text each other when it's done.", play: "dose" },
  10: { ask: "How would you know if you were getting better?", first: "keep-a-numbers-notebook", more: ["get-more-at-bats", "ask-three-questions-of-any-number"], reflect: "What are you measuring because it's easy, not because it counts?", teach: "Tell someone about a loss, and what the numbers taught you about it.", play: "threeo" },
  11: { ask: "What do you know that isn't true anymore?", first: "teach-it", more: ["run-an-unlearning-audit", "disguise-the-hard-work"], reflect: "When did you last change your mind about something that mattered?", teach: "Explain something you're learning to someone who's never heard of it. Start over where they get lost.", play: "threeo" },
  12: { ask: "Push on, or walk away?", first: "run-the-worst-case-drill", more: ["dip-or-dead-end", "check-the-tube"], reflect: "What are you still doing only because you've already put so much into it?", teach: "Tell someone about a time you quit and were right to.", play: "dip" },
  13: { ask: "What would you keep doing for your health because it's fun?", first: "come-out-and-play", more: ["check-all-three-legs", "run-a-sleep-audit"], reflect: "What do you want your body to be able to do 20 years from now?", teach: "Teach a friend a game or a sport you loved as a kid.", play: "dose" },
  14: { ask: "What makes people want to talk to you?", first: "say-tell-me-more", more: ["say-it-back-and-get-a-yes", "have-the-conversation"], reflect: "Who in your life listens the way you'd like to?", teach: "At dinner, have everyone ask two questions before they tell a story.", play: "threeo" },
  15: { ask: "How do you sell something without pushing?", first: "research-before-you-show", more: ["ask-why", "reverse-the-risk"], reflect: "When did someone sell you something and leave you glad they did?", teach: "Swap roles with a coworker. You play the customer, and they can only ask questions.", play: "threeo" },
  16: { ask: "Could you draw how your business works on one page?", first: "draw-your-system", more: ["draw-your-flywheel", "find-your-brown-m-m"], reflect: "What would break first if you took a month off?", teach: "Walk a new person through how money moves through your business. Notice where you get stuck.", play: "threeo" },
  17: { ask: "What do you do when everything changes at once?", first: "give-it-your-rules-and-verify-everything", more: ["run-the-rhyme-check", "take-the-kodak-test"], reflect: "Which new tool are you avoiding, and what's the real reason?", teach: "Sit with someone who's nervous about a new tool. Do one small, useful thing with it together.", play: "threeo" },
  18: { ask: "Why would anyone want to follow you?", first: "thank-the-messenger", more: ["ask-and-then-what", "eat-last"], reflect: "Who on your team has stopped telling you bad news?", teach: "Let someone else run the next meeting. Afterward, tell them one thing they did well.", play: "threeo" },
  19: { ask: "How does ordinary pay turn into real savings?", first: "pay-yourself-first", more: ["start-the-clock", "check-the-fee"], reflect: "How much is enough for you?", teach: "Show a teenager what $20 a month can become over 40 years.", play: "threeo" },
  20: { ask: "How do you show up for the people who matter most?", first: "protect-the-play", more: ["let-them-fall", "run-the-90-10-check"], reflect: "What will the people you love remember about this year?", teach: "Ask an older relative what they'd do again with their kids, and what they wouldn't.", play: "dose" },
  21: { ask: "How do you give without running yourself dry?", first: "give-your-skill", more: ["police-the-campground", "mask-first"], reflect: "Who helped you and never got thanked?", teach: "Bring a kid along the next time you leave a place better than you found it.", play: "dose" },
};
export default Object.keys(book.titles).map(Number).map((n) => {
  const c = list[n];
  const stop = (why) => { throw new Error(`Chapter pages: Chapter ${n} ${why}`); };
  if (!c) stop("is missing");
  const words = [c.ask, c.reflect, c.teach].join(" ").split(/\s+/).length;
  if (words > MOST_WORDS) stop(`has ${words} words. The most is ${MOST_WORDS}`);
  if (!GAMES[c.play]) stop(`has no game called ${c.play}`);
  const [first, ...more] = [c.first, ...c.more].map((slug) => tools.find((t) => t.slug === slug && t.ch.includes(n)) || stop(`has no tool called ${slug}`));
  const all = tools.filter((t) => t.ch.includes(n)).map((t) => t.slug);
  const part = book.parts.find((p) => p.chapters.some((x) => x.n === n));
  return {
    n, title: book.titles[n], part, ask: c.ask, first, more, reflect: c.reflect, teach: c.teach, game: GAMES[c.play],
    badges: badges.list.filter((b) => b.tools.some((t) => all.includes(t))),
    ideas: ideas.filter((x) => x.stops.some((s) => s.ch === n)),
    note: { 13: "This is not medical advice. Use it at your own risk.", 19: "This is not financial advice." }[n] || "",
  };
});
