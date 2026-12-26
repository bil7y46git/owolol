// Short ways to describe the working part ("Your turn") of a tool page. site/assets/js/worktool.js draws them.
// A question or label can be a string, or [label, hint]. Start a label with "-" for a one-line answer.

// Guided questions. opts: intro, words (a word limit for the first answer).
export const ask = (title, questions, opts = {}) => ({ type: "ask", title, questions, ...opts });
// Tick boxes. items: [what's true when it's done, what to do if it isn't]. done is what it says once every box is ticked.
export const check = (title, items, done, opts = {}) => ({ type: "check", title, items, done, ...opts });
// Sliders from 1 to 10. items: [label, what to do if it's the lowest, a tool that helps (optional slug)].
// opts.high points at the highest score instead. opts.low is said when every score is 3 or under, opts.good when every score is 8 or over. opts.first is a question to ask about the gap before acting on it.
export const score = (title, items, opts = {}) => ({ type: "score", title, items, ...opts });
// A decision guide. Questions: id: [question, [answer, next id]...]. Results: id: { t: heading, p: text }. Starts at the first one.
// opts.flips is one line on what would change the answer. It shows under every result.
export const pick = (title, nodes, opts = {}) => ({ type: "pick", title, nodes, ...opts });
// A list you build. cols: [label, "text" | "long" | "num" | "tick"]. opts: intro, start (rows of values), max, over, ticked, share.
export const rows = (title, item, cols, opts = {}) => ({ type: "rows", title, item, cols, ...opts });
// A calculator. The kinds are in worktool.js. opts.start changes the sample numbers.
export const calc = (kind, opts = {}) => ({ type: "calc", kind, ...opts });
// A timer. cues: [what to do, seconds], repeated until the time is up.
export const timer = (title, minutes, cues = [], opts = {}) => ({ type: "timer", title, minutes, cues, ...opts });
// A drawing of a loop, built from the parts typed in.
export const loop = (title, start, opts = {}) => ({ type: "loop", title, start, ...opts });
// A line drawn from three scores: three years ago, a year ago and today. It says which way the line is going and what to do next.
export const line = (title, opts = {}) => ({ type: "line", title, ...opts });
// Two true things on one spectrum, a rough weight between them and a decision.
export const weigh = (title, opts = {}) => ({ type: "weigh", title, ...opts });
// Practice rounds. rounds: [the moment, [reply, what it does]...]. The reply that fits comes first, and the page moves it around.
export const talk = (title, rounds) => ({ type: "talk", title, rounds });
// Two ends on a line, with two markers on each: where I am, and what the next couple of weeks need. The widest gap gives the answer.
// items: { a, aMeans, b, bMeans, toA, toB }. toA and toB are [what to do this week, a tool that helps (slug)].
export const pairs = (title, items, opts = {}) => ({ type: "pairs", title, items, ...opts });
