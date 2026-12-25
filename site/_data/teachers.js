// The teachers, joined to their tools, laws and books. The writing is in content/tools/teachers.js.
// Each link comes from a credit that's already on the site, so nothing is matched by hand.
import { readFileSync } from "node:fs";
import { first, more } from "../../content/tools/teachers.js";
import laws from "./laws.js";
import deep from "./deep.js";
import quotes from "./quotes.js";
const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const tools = read("./tools.json"), learning = read("./learning.json");
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// "Nassim Taleb" and "Nassim Nicholas Taleb" are one person, and so are "the Dalai Lama" and "The Dalai Lama".
const plain = (s) => (s || "").replace("Nassim Taleb", "Nassim Nicholas Taleb").replace("the Dalai Lama", "The Dalai Lama").replace("Stephen R. Covey", "Stephen Covey");
// The person who said it, not the book or the friend that passed it on.
const quoted = (slug) => quotes[slug]?.[1].replace(/, as (quoted|told).*/, "");
const books = [...new Map(learning.flatMap((c) => c.items.filter((i) => i[0] === "Book").map((i) => [i[1], i[2]])))];
const join = (primary) => ([name, line]) => {
  const names = name.split(" and "), by = (s) => names.some((n) => plain(s).includes(n));
  const t = {
    name, line, primary, slug: slugify(name),
    tools: tools.filter((x) => by(x.credit) || by(deep[x.slug].law?.by?.join(", ")) || by(deep[x.slug].read?.[1]) || by(quoted(x.slug))),
    laws: laws.filter((x) => by(x.by?.join(", "))),
    books: books.filter((x) => by(x[1])).map((x) => x[0]),
  };
  if (!t.tools.length) throw new Error(`Teachers: ${name} has no tool`);
  if (!primary && t.tools.length + t.laws.length + t.books.length < 3) throw new Error(`Teachers: ${name} is behind fewer than three things`);
  return t;
};
export default [...Object.entries(first).map(join(true)), ...Object.entries(more).map(join(false))];
