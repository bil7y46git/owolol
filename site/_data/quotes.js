// One quote per tool, joined to its page. The build stops if a quote breaks David's rules (D-045).
import { readFileSync } from "node:fs";
import { quotes } from "../../content/tools/quotes.js";
const tools = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url), "utf8"));
const seen = new Set();
for (const [slug, [text, credit]] of Object.entries(quotes)) {
  const bad = (m) => { throw new Error(`Quotes: ${slug} ${m}`); };
  if (!tools.some((t) => t.slug === slug)) bad("isn't a tool");
  if (!text || !credit) bad("needs a quote and its credit");
  if (text.split(/\s+/).length > 25) bad("is longer than 25 words");
  if (/Tolkien|Yoda|Kent M?\.? ?Keith|Martin Luther King/.test(credit)) bad("is on the keep-off list");
  if (seen.has(text)) bad("uses a quote that's already on another tool");
  seen.add(text);
}
export default quotes;
