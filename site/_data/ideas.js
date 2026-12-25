// Ideas that travel: one idea followed across chapters. Each stop is a chapter, a short label, what the idea means there and a tool.
// *word* is a math word, set in italics. The build stops if a stop names a tool that isn't in its chapter.
import { readFileSync } from "node:fs";
import book from "./book.js";
const tools = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url)));
const list = [
 {
  "id": "kaizen",
  "name": "Kaizen",
  "line": "Small, steady improvement with no finish line.",
  "stops": [
   {
    "ch": 2,
    "where": "The Buffalo Bills",
    "says": "A team gets a little better every season, takes the heartbreak and goes back to work.",
    "tool": "get-more-at-bats"
   },
   {
    "ch": 7,
    "where": "A reason to get up",
    "says": "Purpose can be small, daily and close to home.",
    "tool": "find-your-daily-ikigai"
   },
   {
    "ch": 9,
    "where": "Habits",
    "says": "It's the quiet engine under every habit. You can cut a bad one the same way, one notch at a time.",
    "tool": "five-minutes-every-day"
   },
   {
    "ch": 11,
    "where": "Learning",
    "says": "Learn a little today, then do it again tomorrow.",
    "tool": "pick-a-daily-number"
   },
   {
    "ch": 16,
    "where": "Change at work",
    "says": "Start small, stack up early wins and celebrate the people who go first.",
    "tool": "lead-the-change-and-keep-a-debt-ledger"
   },
   {
    "ch": 17,
    "where": "New technology",
    "says": "Pick one process, try the new tool there and fix what breaks.",
    "tool": "steer-it"
   },
   {
    "ch": 21,
    "where": "Giving back",
    "says": "Leave the team, the customer and the neighborhood a little better, every day.",
    "tool": "police-the-campground"
   }
  ]
 },
 {
  "id": "right-dose",
  "name": "The right dose",
  "line": "More helps, until it hurts.",
  "stops": [
   {
    "ch": 3,
    "where": "Generosity",
    "says": "Sometimes the most generous thing you can do is take care of yourself first.",
    "tool": "the-dose-check"
   },
   {
    "ch": 8,
    "where": "Hard work",
    "says": "The right dose of a medicine helps. Too much does harm. It's the same with hard work.",
    "tool": "run-a-balance-check"
   },
   {
    "ch": 12,
    "where": "Persistence and stress",
    "says": "A little more effort helps, until it doesn't. A little stress makes you stronger if you can recover from it.",
    "tool": "take-stress-in-doses"
   },
   {
    "ch": 13,
    "where": "Health",
    "says": "A body gets stronger from small doses it can recover from. Even water has a dose.",
    "tool": "build-your-plan"
   },
   {
    "ch": 14,
    "where": "Asking and persuading",
    "says": "Less is more. Give one reason, then stop.",
    "tool": "one-reason-then-stop"
   },
   {
    "ch": 19,
    "where": "Borrowed money",
    "says": "Leverage is a dose question. A little can help.",
    "tool": "the-dose-check"
   },
   {
    "ch": 20,
    "where": "Parenting",
    "says": "Some hardship builds a kid. Too much breaks one.",
    "tool": "let-them-fall"
   },
   {
    "ch": 21,
    "where": "Giving",
    "says": "If you're keeping a list of who never said thanks, you may have gone past the dose.",
    "tool": "take-the-scorekeeping-test"
   }
  ]
 },
 {
  "id": "compounding",
  "name": "*Compounding*",
  "line": "Small gains that build on each other.",
  "stops": [
   {
    "ch": 3,
    "where": "Good reinforcing good",
    "says": "Not every improvement *compounds*. When they build on one another, that's where the *math* gets good.",
    "tool": "stack-your-1s"
   },
   {
    "ch": 9,
    "where": "Daily habits",
    "says": "Get 1 *percent* better, 30 times, and you're about 35 *percent* better.",
    "tool": "set-your-20-mile-march"
   },
   {
    "ch": 11,
    "where": "Knowledge",
    "says": "What you learn builds up like *compound* interest.",
    "tool": "pick-a-daily-number"
   },
   {
    "ch": 13,
    "where": "Health",
    "says": "Sleep well and you have the legs to play. Play hard and you sleep better.",
    "tool": "learn-one-new-thing-every-month"
   },
   {
    "ch": 19,
    "where": "Money",
    "says": "Your money earns money, and then that money earns money too.",
    "tool": "start-the-clock"
   },
   {
    "ch": 20,
    "where": "Love and family",
    "says": "One kind word won't change much. Years of them build trust that can carry you through a bad month.",
    "tool": "protect-the-play"
   },
   {
    "ch": 21,
    "where": "Giving back",
    "says": "Small good acts add up the same way, quietly, and then all at once.",
    "tool": "police-the-campground"
   }
  ]
 },
 {
  "id": "odds",
  "name": "Stack the *odds*",
  "line": "You can't control it. You can tilt it.",
  "stops": [
   {
    "ch": 1,
    "where": "Success and happiness",
    "says": "Somebody else could do everything right and still struggle. Do what you can to stack the *odds*.",
    "tool": "have-i-done-the-work"
   },
   {
    "ch": 2,
    "where": "Luck",
    "says": "You can't control luck, but you can give it more chances to find you.",
    "tool": "get-more-at-bats"
   },
   {
    "ch": 3,
    "where": "How you live",
    "says": "The way you treat people tilts the *odds*, for you and for your community.",
    "tool": "make-one-deposit-a-day"
   },
   {
    "ch": 9,
    "where": "Practice",
    "says": "Couple training, play and work, and you show up more.",
    "tool": "bundle-it"
   },
   {
    "ch": 13,
    "where": "Health",
    "says": "You can do everything right and still get a bad break. You can still improve your *odds* every day.",
    "tool": "build-your-plan"
   }
  ]
 },
 {
  "id": "spectrum",
  "name": "The spectrum",
  "line": "Most answers sit somewhere between two ends. Finding your spot is judgment.",
  "stops": [
   {
    "ch": 1,
    "where": "Money and happiness",
    "says": "Popular advice is often partly true. The real answer sits somewhere on the line.",
    "tool": "score-yourself-on-a-spectrum"
   },
   {
    "ch": 5,
    "where": "Optimism and humility",
    "says": "Pessimism sits at one end and blind optimism at the other. Both will hurt you.",
    "tool": "the-stockdale-check"
   },
   {
    "ch": 8,
    "where": "Good or great",
    "says": "Both. Judgment is knowing where on the line each job sits.",
    "tool": "good-or-great"
   },
   {
    "ch": 10,
    "where": "The what and the how",
    "says": "Results matter, and so does how you got them.",
    "tool": "score-the-how"
   },
   {
    "ch": 15,
    "where": "Selling",
    "says": "At one end is the salesperson who bullies you into something you don't need. Where you should stand is a judgment call.",
    "tool": "persuade-without-pushing"
   },
   {
    "ch": 18,
    "where": "Leading",
    "says": "When the building is on fire, nobody wants a group discussion. Most of the time, they do.",
    "tool": "disagree-then-commit"
   },
   {
    "ch": 20,
    "where": "Raising kids",
    "says": "Between too little structure and too much protection, there's room to fall.",
    "tool": "expect-more"
   },
   {
    "ch": 21,
    "where": "Always and never",
    "says": "Those words usually mean someone planted a flag at one end.",
    "tool": "mask-first"
   }
  ]
 },
 {
  "id": "practice",
  "name": "Deliberate practice",
  "line": "Practice built for one purpose, getting better.",
  "stops": [
   {
    "ch": 9,
    "where": "Design it",
    "says": "It gives you feedback every time. And it isn't much fun.",
    "tool": "design-the-practice"
   },
   {
    "ch": 10,
    "where": "Keep score",
    "says": "You can't run a plan of deliberate practice without a way to keep score.",
    "tool": "keep-a-numbers-notebook"
   },
   {
    "ch": 11,
    "where": "Learn from better people",
    "says": "Watch the stroke in front of you, copy it and feel the difference.",
    "tool": "find-your-surfskis"
   }
  ]
 },
 {
  "id": "trust",
  "name": "Drops and buckets",
  "line": "Trust is built in drops and lost in buckets.",
  "stops": [
   {
    "ch": 3,
    "where": "The lopsided *math*",
    "says": "Bad outweighs good, so cut one negative before you add a positive.",
    "tool": "cut-one-negative-first"
   },
   {
    "ch": 5,
    "where": "Taking the hit",
    "says": "The leader who takes the hit for the team earns trust a résumé can't buy.",
    "tool": "the-window-and-the-mirror"
   },
   {
    "ch": 12,
    "where": "The small nick",
    "says": "It holds fine until the big day, then lets go at the weakest point.",
    "tool": "check-the-tube"
   },
   {
    "ch": 15,
    "where": "Selling",
    "says": "People buy from people they trust.",
    "tool": "reverse-the-risk"
   },
   {
    "ch": 18,
    "where": "Leading",
    "says": "Trust builds up a drop at a time. When somebody has to go out on a limb, you draw on it.",
    "tool": "the-after-he-makes-it-huddle"
   },
   {
    "ch": 20,
    "where": "Marriage",
    "says": "The 10 *percent* will always try to grab the microphone.",
    "tool": "run-the-90-10-check"
   }
  ]
 },
 {
  "id": "ledger",
  "name": "The karma ledger",
  "line": "Good acts are deposits, and the balance shows up over time.",
  "stops": [
   {
    "ch": 3,
    "where": "The ledger",
    "says": "It fills slowly and empties fast.",
    "tool": "the-karma-ledger"
   },
   {
    "ch": 5,
    "where": "Promises to yourself",
    "says": "Every promise you keep to yourself is a deposit.",
    "tool": "five-minutes-early-voice-down-first"
   },
   {
    "ch": 8,
    "where": "Credit",
    "says": "Give someone the credit they earned, and you make a deposit in a goodwill account.",
    "tool": "give-the-credit-away"
   },
   {
    "ch": 14,
    "where": "Your network",
    "says": "Give first, ask for nothing and let the network do what networks do.",
    "tool": "know-your-sponsors-and-be-one"
   },
   {
    "ch": 20,
    "where": "Home",
    "says": "Make the deposits on purpose, every day.",
    "tool": "run-the-90-10-check"
   },
   {
    "ch": 21,
    "where": "When you're keeping score",
    "says": "If you expect it back, that's smart business. It isn't giving.",
    "tool": "take-the-scorekeeping-test"
   }
  ]
 },
 {
  "id": "shape-of-a-life",
  "name": "The shape of a life",
  "line": "Read the trend line, not the day.",
  "stops": [
   {
    "ch": 3,
    "where": "The shape",
    "says": "Short swings ride longer curves.",
    "tool": "read-the-trend-line-not-the-day"
   },
   {
    "ch": 4,
    "where": "Bad days",
    "says": "A bad day inside a good month is still a good month.",
    "tool": "run-the-maybe-test"
   },
   {
    "ch": 6,
    "where": "Perspective",
    "says": "Days spin up and down inside months that trend up.",
    "tool": "zoom-out"
   },
   {
    "ch": 12,
    "where": "Failure",
    "says": "A low is part of the shape. It isn't a verdict.",
    "tool": "diagnose-the-fall"
   },
   {
    "ch": 17,
    "where": "Change",
    "says": "Each cycle comes back around, but it never lands in the same spot.",
    "tool": "run-the-rhyme-check"
   },
   {
    "ch": 19,
    "where": "Money",
    "says": "Down days live inside up decades.",
    "tool": "start-the-clock"
   }
  ]
 },
 {
  "id": "strategic-fortitude",
  "name": "Strategic fortitude",
  "line": "Faith that you'll win in the end, with your eyes open to the facts now.",
  "stops": [
   {
    "ch": 5,
    "where": "The optimists didn't make it",
    "says": "James Stockdale kept faith in the end of the story and faced the facts in front of him.",
    "tool": "the-stockdale-check"
   },
   {
    "ch": 7,
    "where": "Meaning over deadlines",
    "says": "Hope tied to a deadline can be fragile. Meaning gives you something to hold on to.",
    "tool": "write-your-why-in-one-sentence"
   },
   {
    "ch": 16,
    "where": "Running a business",
    "says": "Optimism gets you to open the doors. Honesty keeps them open.",
    "tool": "face-one-brutal-fact"
   }
  ]
 },
 {
  "id": "feedback",
  "name": "The feedback loop",
  "line": "Measure it, learn from it and go again.",
  "stops": [
   {
    "ch": 9,
    "where": "Practice",
    "says": "The kind of practice that makes you better gives you feedback every time.",
    "tool": "design-the-practice"
   },
   {
    "ch": 10,
    "where": "Losing",
    "says": "Feed every result back into your preparation. That's how a loss turns into a win.",
    "tool": "review-every-result"
   },
   {
    "ch": 18,
    "where": "Leading",
    "says": "Hear the tough things from your team, and don't punish them for it.",
    "tool": "thank-the-messenger"
   }
  ]
 }
];
const italics = (s) => s.replace(/\*(.+?)\*/g, "<i>$1</i>");
const plain = (s) => s.replace(/\*/g, "");
export default list.map((idea) => {
  const stops = idea.stops.map((s) => {
    const tool = tools.find((t) => t.slug === s.tool);
    if (!tool || !tool.ch.includes(s.ch)) throw new Error(`Ideas that travel: ${idea.id} has no tool called ${s.tool} in Chapter ${s.ch}`);
    return { ch: s.ch, title: book.titles[s.ch], where: italics(s.where), says: italics(s.says), tool };
  });
  // Health (Chapter 13) and money (Chapter 19) stops carry a note, and so does any tool that has one.
  const chapterNote = { 13: "This is not medical advice. Use it at your own risk.", 19: "This is not financial advice." };
  const notes = [...new Set(stops.flatMap((s) => [chapterNote[s.ch], s.tool.note]).filter(Boolean))];
  return { id: idea.id, name: italics(idea.name), plainName: plain(idea.name), line: italics(idea.line), plainLine: plain(idea.line), stops, notes };
});
