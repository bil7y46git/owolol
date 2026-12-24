// The book's structure, in the order of its table of contents (Dec 24, 2026).
const ch = (n, title) => ({ n, title });
const parts = [
  { n: "I", title: "Defining the Game", chapters: [ch(1, "Success is Happiness"), ch(2, "The Odds and Luck"), ch(3, "Karma, Faith and the Unexplained")] },
  { n: "II", title: "Mindset", chapters: [ch(4, "Good Things, Bad Things, Ugly Things"), ch(5, "Character and Positive Thinking"), ch(6, "Gratitude and Mindfulness"), ch(7, "Purpose and Passion")] },
  { n: "III", title: "Do the Work", chapters: [ch(8, "Hard Work and Working Smart"), ch(9, "Habits and Discipline"), ch(10, "Be a Professional"), ch(11, "Continuous Learning and Unlearning"), ch(12, "Failure, Persistence and Smart Quitting"), ch(13, "Health")] },
  { n: "IV", title: "Putting It to Work", chapters: [ch(14, "People Skills"), ch(15, "Selling, Marketing and Negotiation"), ch(16, "Business 101"), ch(17, "Technology, Innovation and Change"), ch(18, "Leadership"), ch(19, "Money and Investing")] },
  { n: "V", title: "What Really Matters", chapters: [ch(20, "Love, Family and Parenting"), ch(21, "Giving Back")] },
];
export default {
  parts,
  // Chapter titles by number.
  titles: Object.fromEntries(parts.flatMap((p) => p.chapters.map((c) => [c.n, c.title]))),
  // The title's spectrum. Wording follows the framework drawing in the Introduction.
  spectrum: [
    { push: "Outwork", pushMeans: "Put in the effort", ease: "Chill Out", easeMeans: "Rest from doing" },
    { push: "Outlearn", pushMeans: "Improve the direction", ease: "Zone Out", easeMeans: "Rest from thinking" },
    { push: "Outlast", pushMeans: "Stay in the game", ease: "Check Out", easeMeans: "Walk away from the wrong thing" },
  ],
  // Free to read on the site. The rest of the book is sold (Dec 22, 2026).
  free: ["How to Read This Book", "Introduction", "Chapter 1: Success is Happiness"],
  // Life check-in, ten questions. Question 7 is reworded so it can be rated 1 to 5. The last item is the tool for that area.
  checkin: [
    ["Success and happiness", "Am I pursuing my own definition of success?", "write-your-own-definitions"],
    ["Preparation and opportunity", "Am I doing what I can to improve my <i>odds</i>?", "stack-your-1s"],
    ["Character", "Am I proud of how I am doing things?", "score-the-how"],
    ["Gratitude", "Am I appreciating what I already have?", "water-your-own-grass"],
    ["Purpose", "Does my effort have a clear purpose?", "write-your-why-in-one-sentence"],
    ["Outwork", "Am I working hard on the right things?", "find-your-20"],
    ["Outlearn", "Am I still learning, and changing my mind when I should?", "run-an-unlearning-audit"],
    ["Outlast", "Is my current pace sustainable?", "set-your-20-mile-march"],
    ["Capacity", "Am I investing in my health and relationships?", "run-a-balance-check"],
    ["Contribution", "Am I leaving things better than I found them?", "police-the-campground"],
  ],
};
