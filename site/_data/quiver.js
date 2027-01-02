// The Quiver: the Tier 1 books in My Curated List, the list at the back of the book (D-052).
// [title, author, Bookshop.org number (ISBN-13), one line on why, "his" if the line is David's own words from the book or his book list]
// Lines without "his" were written for the site and wait for David's read. Chapters come from the learning lists.
// Paid links: put the affiliate number in `bookshopId` in site.js. Every link and label on the page changes at once.
import { readFileSync } from "node:fs";
const learning = JSON.parse(readFileSync(new URL("./learning.json", import.meta.url), "utf8"));
const his = "his";
const racks = [
  ["Meaning and happiness", [
    ["Man's Search for Meaning", "Viktor Frankl", "9780807014271", "I didn't even think of [gratitude] as a skill until I read Frankl's Man's Search for Meaning.", his],
    ["Stumbling on Happiness", "Daniel Gilbert", "9781400077427", "Why you're a poor judge of what will make you happy, and what to do about it."],
    ["The Art of Happiness", "the Dalai Lama and Howard Cutler", "9781573227544", "You don't wait for it to show up. You practice it, like any other skill.", his],
    ["Delivering Happiness", "Tony Hsieh", "9780446576222", "How a shoe company was built around happy customers and happy employees."],
    ["Braving the Wilderness", "Brené Brown", "9780812985818", "How to belong without giving up who you are."],
    ["Factfulness", "Hans Rosling, Ola Rosling and Anna Rosling Rönnlund", "9781250123824", "There's a whole book on this, and it's a surprisingly fun read.", his],
  ]],
  ["Mindset and getting better", [
    ["Mindset", "Carol Dweck", "9780345472328", "What changes when you add the word \"yet.\""],
    ["Talent Is Overrated", "Geoff Colvin", "9781591842941", "What practice looks like when it's built to make you better."],
    ["Psycho-Cybernetics", "Maxwell Maltz", "9780399176135", "How the picture you carry of yourself shapes what you do."],
    ["The Science of Getting Rich", "Wallace Wattles", "9781939438485", "This is the one that started it all.", his],
    ["Think and Grow Rich", "Napoleon Hill", "9781585424337", "The classic on wanting something enough to plan for it."],
    ["The 8th Habit", "Stephen Covey", "9780743287937", "Find your voice, then help other people find theirs."],
    ["Outliers", "Malcolm Gladwell", "9780316017930", "How timing, place and practice add up to success."],
    ["The Answer", "John Assaraf and Murray Smith", "9781416562009", "How to train your thinking, then build a business with it."],
    ["Why Zebras Don't Get Ulcers", "Robert Sapolsky", "9780805073690", "What stress does to your body, and how to turn it down."],
  ]],
  ["Leading people", [
    ["Coach Wooden's Leadership Game Plan for Success", "John Wooden and Steve Jamison", "9780071626149", "Lessons on leading, from a coach who taught character first."],
    ["Leading with the Heart", "Mike Krzyzewski with Donald T. Phillips", "9781538741610", "How a coach builds a team on trust."],
    ["Good to Great", "Jim Collins", "9780066620992", "Settle for good and you never find out how great you could have been.", his],
    ["Built to Last", "Jim Collins and Jerry Porras", "9780060516406", "What long-lasting companies hold on to, and what they're willing to change."],
    ["In Search of Excellence", "Tom Peters and Robert Waterman", "9780060548780", "What well-run companies did, starting with staying close to people."],
    ["Crucial Conversations", "Kerry Patterson, Joseph Grenny and others", "9781260474183", "One of the most useful books I've ever read.", his],
    ["Crucial Accountability", "Kerry Patterson, Joseph Grenny and others", "9781264597543", "What to say when someone doesn't do what they said they'd do."],
  ]],
  ["Business, selling and numbers", [
    ["The Personal MBA", "Josh Kaufman", "9780525543022", "The main ideas of business in one book."],
    ["Guerrilla Marketing", "Jay Conrad Levinson", "9780618785919", "If you can't outspend the big guys, outthink them.", his],
    ["The New Rules of Marketing and PR", "David Meerman Scott", "9781394282166", "A marketing book worth reading.", his],
    ["Getting to Yes", "Roger Fisher and William Ury", "9780143118756", "The negotiation book I'd start with.", his],
    ["Stories That Stick", "Kindra Hall", "9781400211937", "How to tell a story that people remember and act on."],
    ["The Retail Sales Bible", "Rick Segel and Matthew Hudson", "9781934683040", "A working guide to helping customers in a store."],
    ["Freakonomics", "Steven Levitt and Stephen Dubner", "9780063494558", "If you know what people are rewarded for, you can predict what they'll do, sometimes better than they can.", his],
    ["Algorithms to Live By", "Brian Christian and Tom Griffiths", "9781250118363", "What computers can teach you about everyday choices."],
    ["The Intelligent Investor", "Benjamin Graham", "9780063497474", "The readable way into value investing, from the teacher Warren Buffett learned from."],
  ]],
  ["True stories", [
    ["Moneyball", "Michael Lewis", "9780393324815", "Before you measure, ask what actually wins.", his],
    ["The Boys in the Boat", "Daniel James Brown", "9780143125471", "A boy left on his own learns to trust eight other people."],
    ["Unbroken", "Laura Hillenbrand", "9780812974492", "It's a powerful book, and the story is amazing. Do yourself a favor and read it.", his],
  ]],
];
const stop = (m) => { throw new Error(`The Quiver: ${m}`); };
const seen = new Set();
const all = racks.map(([name, books]) => ({ name, books: books.map(([title, by, isbn, why, own]) => {
  const sum = [...isbn].reduce((a, d, i) => a + d * (i % 2 ? 3 : 1), 0);
  if (!/^97[89]\d{10}$/.test(isbn) || sum % 10) stop(`${title} has a bad book number`);
  if (seen.has(isbn) || seen.has(title)) stop(`${title} is here twice`);
  seen.add(isbn).add(title);
  const ch = learning.filter((c) => c.items.some((i) => i[0] === "Book" && i[1] === title)).map((c) => c.n);
  return { title, by, isbn, why, own: own === his, ch };
}) }));
export default { racks: all, count: seen.size / 2 };
