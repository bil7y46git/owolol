// The laws and theories, joined to the rest of the site. The writing is in content/tools/laws.js.
// The build stops if a law points to a book, tool or idea that isn't there, or keeps its credit inside its line.
import { readFileSync } from "node:fs";
import { laws } from "../../content/tools/laws.js";
import ideas from "./ideas.js";
const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const tools = read("./tools.json"), learning = read("./learning.json");
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const list = Object.entries(laws).map(([id, x]) => {
  const bad = (m) => { throw new Error(`Laws: ${x.name} ${m}`); };
  if (!x.name || !x.line || !(x.ch >= 1 && x.ch <= 21)) bad("is missing a part");
  if (/ From [A-Z]/.test(x.line)) bad("has its credit in the line. Use from");
  if (x.line.split(/\s+/).length > 32) bad("is too long. Two short sentences at most");
  if (x.book && !learning.some((c) => c.items.some((i) => i[0] === "Book" && i[1] === x.book))) bad(`points to a book that isn't on the Learning list: ${x.book}`);
  if (x.also && !tools.some((t) => t.slug === x.also)) bad(`points to a tool that isn't there: ${x.also}`);
  const idea = x.idea && ideas.find((i) => i.id === x.idea);
  if (x.idea && !idea) bad(`points to an idea that isn't there: ${x.idea}`);
  return { ...x, id, slug: slugify(x.name), idea };
});
for (const x of list) if (list.filter((y) => y.slug === x.slug).length > 1) throw new Error(`Laws: two are called ${x.name}`);
export default list;
