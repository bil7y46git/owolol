import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import folds from "./content/tools/folds.js";
import site from "./site/_data/site.js";

const folded = Object.entries(folds).flatMap(([slug, list]) => list.map(([at, name, ch, when, idea]) => ({ slug, at, name, ch, when, idea })));

// Build-time only. Nothing in this file runs on SiteGround.
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "site/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "site/robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({ "site/.htaccess": ".htaccess" });
  // Two things run on the server: the suggestion box (D-033) and the usage count (D-036).
  eleventyConfig.addPassthroughCopy({ "site/suggestion-box/send.php": "suggestion-box/send.php" });
  eleventyConfig.addPassthroughCopy({ "site/count/add.php": "count/add.php" });
  eleventyConfig.addPassthroughCopy("site/favicon.ico");
  eleventyConfig.addPassthroughCopy("site/apple-touch-icon.png");
  // The homebuying guide preview (D-102): finished files, copied as they are, on staging only. The live site never gets them.
  if (process.env.SITE_ENV !== "production") eleventyConfig.addPassthroughCopy({ homebuying: "homebuying" });
  // The judgment tool, Robots Argue, You Decide (D-105): a test copy on staging only until David says it can go public.
  if (process.env.SITE_ENV !== "production") eleventyConfig.addPassthroughCopy({ "robots-argue": "robots-argue" });

  // Address of a book drawing or a badge picture, with a short hash so browsers fetch the new file when it changes.
  const versioned = (file) => `/assets/img/${file}?v=${createHash("sha1").update(readFileSync(`site/assets/img/${file}`)).digest("hex").slice(0, 10)}`;
  eleventyConfig.addFilter("drawing", (name) => versioned(`book/${name}.webp`));
  eleventyConfig.addFilter("numberWord", (n) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"][n] || String(n));
  // Each tool page gets its own wave: height, where the crests fall, which crest carries the swirl, its size and which way it curls (David, Jan 1, 2027).
  eleventyConfig.addFilter("waveStyle", (slug) => {
    let h = 2166136261;
    for (const c of String(slug)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    const pick = (n) => { const v = h % n; h = Math.floor(h / n); return v; };
    const hs = [0.88, 1, 1.1, 1.22][pick(4)], p = -[90, 120, 150, 180][pick(4)], ss = [0.8, 0.95, 1.1][pick(3)], k2 = pick(2), k3 = pick(3), flip = pick(2);
    return { style: `--hs:${hs};--p:${p};--ss:${ss};--k2:${k2};--k3:${k3}`, flip };
  });
  // Plain text for the agents' guide, /llms.txt (D-107): no tags, no HTML codes, one line.
  eleventyConfig.addFilter("plainText", (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&rsquo;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim());
  eleventyConfig.addFilter("badgePicture", (id) => versioned(`badges/${id}.webp`));
  // Pages with a Share button: tools, chapters, free pieces, games and stamps.
  eleventyConfig.addFilter("canShare", (url) => /^\/(tools\/.+|chapters\/.+|read\/.+|three-o|big-3-0|right-dose|dip-or-dead-end|collide|stack-the-odds|stamps|shape-of-a-life)\/$/.test(url || ""));
  eleventyConfig.addFilter("endStop", (s) => (/[.?!]$/.test(s) ? s : s + "."));
  eleventyConfig.addFilter("withLink", (list) => list.filter((f) => f.url));
  // Finds a tool by its slug or its name. A name that was folded into another tool leads to its part of that page.
  eleventyConfig.addFilter("toolBy", (tools, key) => {
    const same = (slug, name) => slug === key || name.toLowerCase() === String(key).toLowerCase();
    const tool = tools.find((t) => same(t.slug, t.name)) || folded.find((t) => same(t.at, t.name));
    if (!tool) throw new Error(`No tool called ${key}`);
    return tool;
  });
  eleventyConfig.addFilter("toolUrl", (t) => `/tools/${t.slug}/${t.at ? `#${t.at}` : ""}`);
  eleventyConfig.addFilter("tagged", (tools, tag) => {
    const list = tools.filter((t) => t.tags.includes(tag));
    if (!list.length) throw new Error(`No tools tagged ${tag}`);
    return list;
  });
  eleventyConfig.addFilter("inChapter", (tools, n) => tools.filter((t) => t.ch[0] === n));
  eleventyConfig.addFilter("mentions", (tools, n) => tools.filter((t) => t.ch.includes(n)));
  // Every fourth tool, for "Today's tool" on the home page. Health and money tools are left out because they need their note.
  eleventyConfig.addFilter("dailyTools", (tools, deep) => tools.filter((t) => !t.note && !deep[t.slug].go).filter((t, i) => i % 2 === 0).map((t) => [t.slug, t.name, t.when]));
  eleventyConfig.addFilter("lowFirst", (s) => s.charAt(0).toLowerCase() + s.slice(1));
  eleventyConfig.addFilter("capFirst", (s) => s.charAt(0).toUpperCase() + s.slice(1));
  // Plain words people may search for that the tool's own page doesn't use.
  const alsoFinds = { "give-it-your-rules-and-verify-everything": "delegate", "bundle-it": "audiobook podcast", "the-dose-check": "spending", "run-a-balance-check": "burnout burned out exhausted", "set-your-20-mile-march": "burnout", "do-a-one-rig-audit": "declutter", "check-all-three-legs": "stretching", "police-the-campground": "tidy clean", "build-a-business-in-a-box": "procedure", "do-the-regret-math": "failing", "label-reframe-picture-replace": "distract" };
  // What the search page looks through: [address, name, line under it, extra words, kind].
  eleventyConfig.addFilter("searchIndex", (tools, problems, book, free, paths, ideas, chapters, deep, learning, laws, teachers) => [
    ...problems.map((p) => [`/problems/#${p.id}`, p.say, "Three tools and one thing to do today.", p.tools.map((t) => t[0]).join(" "), "Problem"]),
    ...tools.map((t) => [`/tools/${t.slug}/`, t.name, t.when, [t.plain, t.idea, deep[t.slug].gain, ...deep[t.slug].steps.flat(), t.credit, ...t.tags, alsoFinds[t.slug]].filter(Boolean).join(" "), deep[t.slug].go ? "Exercise" : "Tool"]),
    ...folded.map((t) => [`/tools/${t.slug}/#${t.at}`, t.name, t.when, t.idea, "Tool"]),
    ...book.parts.flatMap((p) => p.chapters.map((c) => [`/chapters/${c.n}/`, c.title, `Chapter ${c.n}. Tools to try, a question and a game.`, chapters[c.n - 1].ask, "Chapter"])),
    ...free.map((f) => [`/read/${f.slug}/`, f.title, "Free to read.", f.parts.map((p) => p[1].replace(/<[^>]+>/g, "")).join(" "), "Free reading"]),
    ...paths.list.map((p) => [`/paths/#${p.id}`, p.who, `A reading path. ${p.after}.`, "path read order start", "Reading path"]),
    ...ideas.map((x) => [`/ideas/#${x.id}`, x.name, x.line, x.stops.map((s) => s.tool.name).join(" "), "Idea"]),
    ...laws.map((x) => [`/laws/#${x.slug}`, x.name, x.line, x.from || "", "Law or theory"]),
    ...teachers.map((x) => [`/teachers/#${x.slug}`, x.name, x.line, "", "Teacher"]),
    ...[...new Map(learning.flatMap((c) => c.items.filter((x) => x[0] === "Book").map((x) => [x[1], x[2]])))].map(([title, by]) => [eleventyConfig.getFilter("onLearningList")(learning, title, []), title, by, "", "Book"]),
    ["/teachers/", "Teachers", "The people the book learns from.", "author expert mentor", "Page"],
    ["/laws/", "Laws and theories", "The ideas behind the tools, chapter by chapter.", "law theory principle effect research science", "Page"],
    ["/ideas/", "Ideas that travel", "Follow one idea across the book.", "connections across chapters", "Page"],
    ["/paths/", "Pick your path", "Six ways to read the book.", "reading paths order where to start", "Page"],
    ["/nugget/", "Find a nugget", "Discover something you weren't looking for.", "random surprise idea", "Page"],
    ["/toolbox/by-need/", "Toolbox by need", "Every tool, grouped by what you're dealing with.", "need calm habit people money health sell lead family", "Page"],
    ["/shape-of-a-life/", "The Shape of a Life", "Read the trend line, not the day.", "wave waves sine trend line season low bad day morning evening person company friends addiction parent child", "Page"],
    ["/quiver/", "The Quiver", "The books to read cover to cover.", "tier 1 books buy bookshop bookstore shop marketplace bookshelf read", "Page"],
    ["/gym/", "Judgment Gym", "Six games to practice your judgment.", "play games train brain practice", "Page"],
    ["/learning-list/", "Learning list", "Books and videos, chapter by chapter.", learning.flatMap((c) => c.items.filter((x) => x[0] !== "Book").flatMap((x) => [x[1], x[2]])).join(" ") + " book video read", "Page"],
    ["/campsite/", "From My Campsite", "Ideas David Wells worked out, or put a name on, along the way.", "author tent symbol david wells own ideas", "Page"],
    ["/formula/", "The formula", "Success and happiness on one page.", "math equation preparation opportunity contentment contentedness luck", "Page"],
    ["/greeaatt/", "GREEAATT", "Eight steps for selling without the push.", "sell sales selling customer greeting research educate explore ask add-ons tether thank interview", "Page"],
    ["/three-o/", "Three-O", "Three questions a day.", "game quiz play train brain", "Page"],
    ["/big-3-0/", "The Big 3-0", "Thirty questions. Get them all right and earn a stamp.", "game quiz play train brain thirty", "Page"],
    ["/right-dose/", "The Right Dose", "Five situations a day. Too little, the right dose or too much?", "game play spectrum balance", "Page"],
    ["/dip-or-dead-end/", "Dip or Dead End", "Five situations a day. Push through, adapt or quit smartly?", "game play quit persistence", "Page"],
    ["/collide/", "When Good Advice Collides", "Three scenarios a day. Two pieces of good advice. Which one fits?", "game play conflict judgment decide spectrum", "Page"],
    ["/stack-the-odds/", "Stack the Odds", "Thirty turns in the water. How much was luck?", "game play chance luck probability waves", "Page"],
    ["/stamps/", "Stamps", "Do it, write it down, print the stamp.", "badge patch seal certificate achievement", "Page"],
    ["/check-in/", "Life check-in", "Ten questions about where to look next.", "quarterly review", "Page"],
    ["/weekly/", "Read one, use one, teach one", "Three picks a week.", "week book", "Page"],
    ...(!site.newsOn ? [] : [["/newsletter/", "Newsletter", "Pick the weekly, the monthly or one email when the book is out.", "email signup sign up subscribe weekly monthly unsubscribe mailing list", "Page"]]),
    ["/suggestion-box/", "Suggestion box", "Have an idea that would make owolol better? Drop it in.", "suggest feedback contact mistake fix error typo contribute improve", "Page"],
    ["/read/", "Read free", "Three pieces of the book.", "introduction chapter free book", "Page"],
  ]);
  // Which chapter answers which search (D-109). Topics in our own words, made by topics.py. No book text.
  eleventyConfig.addFilter("bookTopics", (topics, chapters, buy, mail) => {
    const names = { 0: { name: "Introduction", free: "/read/introduction/" }, "0b": { name: "How to Read This Book", free: "/read/how-to-read-this-book/" }, 22: { name: "Chapter 22: Judgment" }, 23: { name: "Epilogue" } };
    chapters.forEach((c) => { names[c.n] = { name: `Chapter ${c.n}: ${c.title}`, tools: `/chapters/${c.n}/`, note: c.note || undefined, free: c.n === 1 ? "/read/chapter-1/" : undefined }; });
    topics.forEach((t) => { if (!names[t[0]]) throw new Error(`Book topics: no chapter ${t[0]}`); });
    return { buy, mail: mail ? "/newsletter/#book" : undefined, chapters: names, topics };
  });
  // Three-O gets each tool's name and address.
  eleventyConfig.addFilter("threeoData", ({ days, nudges }, tools, titles) => ({
    nudges,
    days: days.map((day) => day.map((x) => {
      const tool = tools.find((t) => t.slug === x.tool);
      if (!tool) throw new Error(`Three-O: no tool called ${x.tool}`);
      const n = x.ch || tool.ch[0], title = titles[n] || { 22: "Judgment" }[n];
      if (!title) throw new Error(`Three-O: no Chapter ${n}`);
      return { o: x.o, q: x.q, answers: x.answers, right: x.right, why: x.why, tool: [tool.slug, tool.name], ch: `Chapter ${n}, ${title}`, note: tool.note || "" };
    })),
  }));
  eleventyConfig.addFilter("judgmentData", (list, tools, titles) => list.map((row) => {
    // Right Dose rows carry one change of situation. Dip rows start with the situation and have none.
    const [what, q, right, why, turn, right2, why2] = row.length === 8 ? row : ["", ...row.slice(0, 3)], slug = row.at(-1);
    const t = tools.find((x) => x.slug === slug);
    if (!t) throw new Error(`Judgment games: no tool called ${slug}`);
    return { what, q, right, why, turn, right2, why2, tool: [t.slug, t.name], ch: `Chapter ${t.ch[0]}, ${titles[t.ch[0]]}`, note: t.note || "" };
  }));
  eleventyConfig.addFilter("collideData", (list, titles) => list.map((x) => ({
    ch: `Chapter ${x.ch}, ${titles[x.ch]}`, advice: x.advice, q: x.q, fit: x.fit, why: x.why, turn: x.turn, fit2: x.fit2, why2: x.why2, keep: x.keep, both: x.both,
    tool: [x.tool.slug, x.tool.name], note: x.tool.note || "",
  })));
  // The learning lists (site/_data/learning.json, from the Toolkits at the back of the book).
  const groupName = (x) => x[3] || (x[0] === "Video" ? "Videos" : x[0] === "Book" ? "Books" : "Also worth a look");
  eleventyConfig.addFilter("listGroups", (items) => ["Books", "Videos", "Also worth a look", ...new Set(items.map((x) => x[3]).filter(Boolean))]
    .map((name) => ({ name, items: items.filter((x) => groupName(x) === name) })).filter((g) => g.items.length));
  eleventyConfig.addFilter("withoutAuthors", (items) => items.filter((x) => x[0] !== "Author"));
  // Titles on at least this many lists, in A to Z order, so nothing reads as a ranking.
  eleventyConfig.addFilter("onLists", (learning, least) => {
    const seen = new Map();
    for (const c of learning) for (const [kind, title, by] of c.items) {
      if (!seen.has(kind + title)) seen.set(kind + title, { kind, title, by, ch: [] });
      seen.get(kind + title).ch.push(c.n);
    }
    return [...seen.values()].filter((x) => x.ch.length >= least).sort((a, b) => a.title.replace(/^The /, "").localeCompare(b.title.replace(/^The /, "")));
  });
  // Where a book sits on the Learning list: the tool's own chapter if it's there, or the first list that has it.
  eleventyConfig.addFilter("onLearningList", (learning, title, chapters) => {
    const has = (c) => c.items.some((x) => x[0] === "Book" && x[1] === title);
    const c = learning.find((x) => chapters.includes(x.n) && has(x)) || learning.find(has);
    if (!c) throw new Error(`Learning list: no book called ${title}`);
    return `/learning-list/#c${c.n}-${eleventyConfig.getFilter("slugify")(title)}`;
  });
  // The knowledge framework (D-045): each link between a tool, a law and a book is written once and drawn at both ends.
  const usesLaw = (deep, tools, law) => tools.filter((t) => deep[t.slug].law?.id === law.id || law.also === t.slug);
  eleventyConfig.addFilter("lawTools", (law, deep, tools) => usesLaw(deep, tools, law));
  eleventyConfig.addFilter("lawsIn", (laws, n) => laws.filter((x) => x.ch === n));
  // The tools and laws that point to a book, shown where their link lands on the Learning list.
  eleventyConfig.addFilter("pointToBook", (title, n, learning, tools, deep, laws, teachers) => {
    const lands = (ch) => eleventyConfig.getFilter("onLearningList")(learning, title, ch).startsWith(`/learning-list/#c${n}-`);
    return { tools: tools.filter((t) => deep[t.slug].read?.[0] === title && lands(t.ch)), laws: laws.filter((x) => x.book === title && lands([x.ch])), teachers: lands([]) ? teachers.filter((x) => x.books.includes(title)) : [] };
  });
  // Teachers (D-046): the primary experts or everyone else, and who is behind one tool or law.
  eleventyConfig.addFilter("whoLead", (teachers, primary) => teachers.filter((x) => x.primary === primary));
  eleventyConfig.addFilter("teachersOf", (teachers, kind, slug) => teachers.filter((x) => x[kind].some((y) => y.slug === slug)));
  // One game to practice a tool in, if a game asks about it. The judgment games come before the quiz.
  eleventyConfig.addFilter("practiceIn", (slug, collide, judgment, threeo) =>
    collide.some((x) => x.tool.slug === slug) ? ["/collide/", "When Good Advice Collides"]
      : judgment.dose.some((x) => x.at(-1) === slug) ? ["/right-dose/", "The Right Dose"]
      : judgment.dip.some((x) => x.at(-1) === slug) ? ["/dip-or-dead-end/", "Dip or Dead End"]
      : threeo.days.flat().some((x) => x.tool === slug) ? ["/big-3-0/", "The Big 3-0"] : null);
  // Every kind of working part, for the Toolbox filter.
  // Tools give something back. Exercises are one thing to go do (content/tools/exercises.js). Tools lead.
  eleventyConfig.addFilter("sorted", (list, deep) => [{ title: "Tools", list: list.filter((t) => !deep[t.slug].go) }, { title: "Exercises", list: list.filter((t) => deep[t.slug].go) }].filter((x) => x.list.length));
  eleventyConfig.addFilter("howMany", (list, deep) => {
    const go = list.filter((t) => deep[t.slug].go).length, say = (n, one) => n ? [`${n} ${one}${n === 1 ? "" : "s"}`] : [];
    return [...say(list.length - go, "tool"), ...say(go, "exercise")].join(" and ");
  });
  eleventyConfig.addFilter("formats", (deep) => [...new Set(Object.values(deep).map((t) => t.kind))].sort());
  eleventyConfig.addFilter("ideasWith", (list, slug) => list.filter((x) => x.stops.some((s) => s.tool.slug === slug)));
  eleventyConfig.addFilter("badgesWith", (list, slug) => list.filter((b) => b.tools.includes(slug)));
  eleventyConfig.addFilter("weeklyPicks", (list, tools) => list.map(([book, author, ch, use, teach]) => {
    const get = (slug) => { const t = tools.find((x) => x.slug === slug); if (!t) throw new Error(`Weekly: no tool called ${slug}`); return t; };
    const u = get(use), t = get(teach);
    return { book, author, ch, use: [u.slug, u.name, u.when], teach: [t.slug, t.name, t.idea] };
  }));
  // Find a nugget: every tool's idea, with its tool and chapter.
  eleventyConfig.addFilter("nuggets", (tools, titles) => tools.map((t) => ({ idea: t.idea, credit: t.credit ? `Adapted from the work of ${t.credit}.` : "", tool: [t.slug, t.name], ch: `${t.ch[0]}, ${titles[t.ch[0]]}`, note: t.note || "" })));
  // JSON that is safe inside a script tag.
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));

  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "site", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
