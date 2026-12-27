// Stamps, called merit badges until Dec 25, 2026 (D-042): do a real task, write what you did, print the stamp.
// Self-reported. Nothing is remembered unless the reader turns it on, and then it stays in the reader's browser. Stamps never lock or unlock anything on the site.
export default {
  // Levels. "at" is the number of stamps. David picked Crew and Skipper on Dec 24, 2026, and asked for levels at 6 and 9 on Dec 26.
  // Mate and First Mate are placeholders until he names them.
  titles: [{ at: 3, name: "Crew" }, { at: 6, name: "Mate" }, { at: 9, name: "First Mate" }, { at: 11, name: "Skipper" }],
  // The Big 3-0 is the one stamp earned in a game (David, Dec 24). It has no notes to write.
  list: [
    { id: "grinder", name: "The Grinder", task: "Hold a pace you can sustain for 20 days. Set a floor for your worst day and a ceiling for your best day, and stay between them. The days don't have to be in a row.",
      ask: ["What were your floor and ceiling?", "What got done in the 20 days?"], tools: ["set-your-20-mile-march"], alt: "a paddler climbing a wave" },
    { id: "question-asker", name: "Question Asker", task: "Have five real conversations where you ask more than you tell.",
      ask: ["Conversation 1: what did you learn?", "Conversation 2: what did you learn?", "Conversation 3: what did you learn?", "Conversation 4: what did you learn?", "Conversation 5: what did you learn?"], tools: ["go-in-curious"], alt: "Hokusai's fisherman leaning out over the water" },
    { id: "smart-quitter", name: "Smart Quitter", task: "Look hard at something that isn't working. Decide whether to push, change something or quit, then do it.",
      ask: ["What did you look at, and did you push, change something or quit?", "How did you know, and what would change your mind?"], tools: ["dip-or-dead-end", "set-your-quit-point-before-you-start"], alt: "a windsurfer upside down in a forward roll" },
    { id: "toolbuilder", name: "Toolbuilder", task: "Use each of the book's six pictures once on something real.",
      ask: ["The right dose: what needed more, or less?", "The shape of a life: what does the trend line say?", "Stack the odds: which small edges did you add?", "Tip it back: what was out of balance?", "The flywheel: what feeds what?", "Dip or dead end: which one was it?"], tools: ["take-stress-in-doses", "read-the-trend-line-not-the-day", "stack-your-1s", "run-a-balance-check", "draw-your-flywheel", "dip-or-dead-end"], alt: "a crossed saw and mallet" },
    { id: "bookworm", name: "The Bookworm", task: "Read five books and use one idea from each.",
      ask: ["Book 1: which idea did you use?", "Book 2: which idea did you use?", "Book 3: which idea did you use?", "Book 4: which idea did you use?", "Book 5: which idea did you use?"], tools: ["pick-a-daily-number", "teach-it"], alt: "the owolol owl" },
    { id: "campground-keeper", name: "Campground Keeper", task: "Leave three places or people a little better than you found them.",
      ask: ["The first one: what did you do?", "The second one: what did you do?", "The third one: what did you do?"], tools: ["police-the-campground"], alt: "Mount Fuji" },
    { id: "unlearner", name: "The Unlearner", task: "Take something you've believed for a long time and look hard for the case against it. Then decide what you believe now.",
      ask: ["What did you believe, and what was the strongest case against it?", "What do you believe now, and why?"], tools: ["run-an-unlearning-audit", "hunt-for-the-case-against"], alt: "a wing foiler riding above a wave" },
    { id: "odds-stacker", name: "Odds Stacker", task: "Before each of five decisions, write down the odds you give it. Then see how each one turns out.",
      ask: ["Decision 1: your odds, and what happened?", "Decision 2: your odds, and what happened?", "Decision 3: your odds, and what happened?", "Decision 4: your odds, and what happened?", "Decision 5: your odds, and what happened?"], tools: ["stack-your-1s", "run-a-luck-or-skill-review"], alt: "rows of dots with a few filled in" },
    { id: "pay-it-forward", name: "Pay It Forward", task: "Teach three ideas to three people.",
      ask: ["The first idea: who learned it, and what did they do with it?", "The second idea: who learned it, and what did they do with it?", "The third idea: who learned it, and what did they do with it?"], tools: ["teach-it", "pay-it-forward"], alt: "a paddler reaching down with both hands to pull someone out of the water, with Mount Fuji behind" },
    { id: "navigator", name: "The Navigator", task: "Make three real decisions where two pieces of good advice disagree. Work out which one fits, and why.",
      ask: ["First decision: what were the two pieces of advice, which one fit and what would have changed your mind?", "Second decision: what were the two pieces of advice, which one fit and what would have changed your mind?", "Third decision: what were the two pieces of advice, which one fit and what would have changed your mind?"], tools: ["weigh-both-sides", "flyer-or-cover"], alt: "two signs on one post, pointing opposite ways" },
    { id: "big-3-0", name: "The Big 3-0", task: "Answer 30 questions from across the book. The ones you miss come back until you get all 30 right.",
      ask: [], game: "/big-3-0/", tools: [], alt: "3-0 above a breaking wave" },
  ],
};
