// Reading paths, the same as the Pick Your Path page in the book. Keep the two matching.
// Everyone starts with the chapters in `start`. A path is [id, who, what they're after, chapters].
import book from "./book.js";
const start = [1, 2, 3];
const paths = [
  ["young-adult", "The young adult", "Finding your direction", [5, 7, 8, 9, 11, 19]],
  ["entrepreneur", "The entrepreneur", "Building something worthwhile", [7, 8, 10, 12, 14, 15, 16, 17, 18, 19]],
  ["parent", "The parent", "Helping someone else grow", [4, 5, 6, 7, 14, 18, 20, 21]],
  ["athlete", "The athlete", "Reaching your potential", [5, 7, 8, 9, 10, 12, 13]],
  ["lifelong-learner", "The lifelong learner", "Keeping your mind growing", [4, 7, 11, 12, 17]],
  ["search-for-happiness", "The search for happiness", "Discovering what matters", [4, 5, 6, 7, 13, 20, 21]],
];
for (const n of Object.keys(book.titles).map(Number)) {
  if (!start.includes(n) && !paths.some((p) => p[3].includes(n))) throw new Error(`Reading paths: Chapter ${n} is on no path`);
}
const line = (n) => {
  if (!book.titles[n]) throw new Error(`Reading paths: there is no Chapter ${n}`);
  return { n, title: book.titles[n] };
};
export default { start: start.map(line), list: paths.map(([id, who, after, chapters]) => ({ id, who, after, chapters: chapters.map(line) })) };
