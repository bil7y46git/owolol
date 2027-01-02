# Decisions log

Newest last. Each entry: date, decision, who decided, why, and what it changes.

## D-001. Open items in Part 0 (Dec 7, 2026, David)
- 1 Launch scope: Release 1 complete on staging by Jan 1, 2027. Public launch on the book's release day (C1). Primary metric as proposed, no numeric targets.
- 2 Successor steward: Haile Wells.
- 3 "Not financial advice" note on money pages: yes.
- 4 Learning lists at launch: the book's lists only.
- 5 Content license: CC BY-NC-SA 4.0 for original wiki text (was CC BY-SA 4.0, changed Dec 24, 2026, D-030).
- 6 SiteGround: account is set up.
- 7 PBC, 8 trademark search, 9 counsel review: skipped for now by David.
- 10, 11, 12: wait for the final book. SAMPLE content until then.
- 13 Mockups: David approves real pages on staging instead of static mockups.
- 14 Releases 2 and 3 each need separate approval after launch.
- 15 No reader accounts. No tracking by the site itself (see D-006 for ads).
- 16 Evidence rules accepted as drafted. Review again at content import.
- 17 Moderation: manual review, at most 20 open cases, no promised turnaround.

## D-002. Static site generator: Eleventy 3.1.8 (Dec 7, 2026, Claude)
Runs only in GitHub Actions at build time, never on SiteGround (C3). Pinned to an exact version. Chosen for plain HTML output, no client framework, and Markdown with front matter.

## D-003. Workflow location (Dec 7, 2026, Claude)
GitHub requires workflows in `.github/workflows/`, not `deploy/` as C3 proposed. Deploy helper scripts and build checks live in `deploy/`.

## D-004. Deploy by rsync over SSH (Dec 7, 2026, Claude)
The workflow uploads `_site/` to the staging folder with rsync over SSH using a deploy key stored as a GitHub secret. The deploy is skipped, not failed, until the secrets exist.

## D-005. Fonts (Dec 7, 2026, Claude)
Phase 1 uses system fonts only. A self-hosted open-license condensed display font (for example one under the SIL Open Font License) can be added after David approves it. No third-party font services.

## D-006. Ads and affiliate links (Dec 7, 2026, David)
David chose both ads and affiliate links. This replaces C2 "No ads" and the home page line "Free. No ads." (now "Free. No reader account required."). Still to decide before any ad goes live: which ad network (a third-party service, so David approves), cookie consent, privacy page changes and affiliate disclosure wording. Contributors still may not add their own affiliate or self-promotion links. Phase 1 reserves an ad slot that renders nothing while `adsEnabled` is false in `site/_data/site.js`.

## D-007. Donations (Dec 7, 2026, David)
The site accepts donations from people who want to support the work. Gifts are never called tax deductible (C2). Release 1 includes a "Support" page, linked from the footer and the home page, next to the public cost page. Payment runs through a hosted checkout link so no card data touches SiteGround. The payment provider is a third-party service with fees, so David picks it before the button goes live. Until then the page shows the wording and no button.
- Dec 7, 2026: David chose a PayPal donate button. Set `donateUrl` to the hosted link PayPal gives, in the form `https://www.paypal.com/donate/?hosted_button_id=...`.

## D-008. Ad network, affiliate program, book status (Dec 7, 2026, David)
- Ads: Google AdSense. Needs, before ads go live: an approved AdSense account (Google reviews a live site with real content), `ads.txt` at the site root, a Google-certified consent banner for visitors from the EEA, UK and Switzerland, and a privacy page that names Google advertising cookies. Ads stay off staging and off reading pages until David approves placement.
- Affiliates: Amazon Associates, for books on learning lists. Each page with an Amazon link carries the required disclosure: "As an Amazon Associate I earn from qualifying purchases." Links are added by the site, never by contributors.
- The book is finished. Content import (Phase 9 work) can start once David supplies the final manuscript.
- Items 7 (PBC), 8 (trademark) and 9 (counsel) stay deferred.

## D-009. Rename to Owolol (Dec 7, 2026, David)
The site is renamed from its first working name to Owolol. The name plays on OWO (Outwork, Outlearn, Outlast) and LOL. The mascot is an owl whose face is the OwO emoticon: two round O eyes and a w-shaped beak (David, Dec 7: no wink). The header uses a placeholder owl in that style until the mascot is designed. On Dec 8 the old name was removed from earlier entries (D-013). Assumed domain: owolol.com with staging at staging.owolol.com, to confirm with David. The "no humor in page copy" rule still applies to reading pages; the playful tone belongs to the brand, mascot and game areas unless David says otherwise. The GitHub repository was renamed `owolol` on Dec 8.

## D-010. Look and feel: "Card Catalog" in ocean colors (Dec 8, 2026, David)
David found the first staging design weak and chose a warm, bookish "modern library" direction. From three home page mockups (A Reading Room, B Card Catalog, C Bookplate; files in the project's design folder) he picked B, Card Catalog, recolored in ocean colors. After a first darker pass, David asked for light blue and sea green, then for some darker blues back (Dec 8). It uses a deep ocean-blue header, darkest-blue footer and headings, a pale aqua page, a ruled index-card hero with the owl on a teal plate, the four ways in as catalog drawers in a sea-green cabinet, and sea-green links and buttons. Type uses serif and mono fonts already on readers' devices (no web font, no cost, no third-party request). Dark mode uses the same layout on deep blue-black. All text pairs are checked for WCAG AA in the build. The owl is the curved-wing variant (lol-abstract variant 1) as one SVG symbol in the base layout, so swapping it is a one-place change if David picks another.

## D-011. Look and feel: "Lagoon" (Dec 8, 2026, David)
David found Card Catalog (D-010) still boring and drab. He asked for a polished, premium look with a more vivid ocean palette, a layout started over from a blank page, a redesigned owl, and a first impression that says welcome. From three new home page mockups (1 Lagoon, 2 Shoreline, 3 Open Water; files in the project's design/redesign folder) he picked Lagoon. This replaces D-010.
- Layout: bright page, a rounded hero with a blue to turquoise gradient and waves, the four ways in as white cards with colored icons, and today's tool as a soft band. Reading pages sit on a white rounded card.
- Fonts: Plus Jakarta Sans for headings and Inter for body text. Both are under the SIL Open Font License and are stored in `site/assets/fonts/` with their license files. No cost and no outside font service. This replaces D-005.
- Owl: David dropped the OwO letter face as a little silly, then asked for a more realistic owl in colors that contrast with the site. The owl is now a tawny brown and cream bird with golden eyes, perched on a branch, with no letter shapes. The artwork is one SVG group in the base layout (the header shows the head, and the home page shows the whole bird as a small accent, since David asked for it much smaller and less featured), plus `site/assets/img/owl.svg` for the browser tab icon. This replaces the OwO face in D-009.
- Dark mode keeps the same layout on deep navy. All text pairs are checked for WCAG AA in the build.

## D-012. Three-O replaces Five-O; home page trims (Dec 8, 2026, David)
- David is dropping the Five-O tie-in entirely. The daily game is now **Three-O** in name and in function (three questions a day instead of five). The page moves to `/three-o/` and the home page card says "Play today's Three-O". This replaces the Five-O name and the Five-O homage rules in spec C10 and C13. Open item 8 (trademark search on "Five-O") no longer applies to the game name. David's answers (Dec 8): one question per O each day (an Outwork question, an Outlearn question and an Outlast question); the cop-show theme is out, so the game uses plain words (no "today's case", "case closed", "cracks a clue" or "quote detective"); the yearly tournament is renamed The Big Three-O (planned as three rounds of three harder questions, to confirm when the game is built). Each O question can use any of the spec's question formats (quote, law, tool, luck or skill, spectrum). Which chapters feed which O is set when the puzzle bank is planned.
- Home page: the "Welcome to Owolol" pill is removed, the hero banner and the logo bar are shorter, and the search prompt reads "Help me with..." instead of "I'm struggling with...".

## D-013. Name, writing-process and purpose rules (Dec 8, 2026, David)
- The name is owolol, always lowercase, including at the start of a sentence and in headings. The old name is retired everywhere, including file names and dated logs. Lowercase applies to current and public files; dated log entries and old mockups keep the spelling they had (the mockups get a design review later).
- No reference to how the book or the wiki content was written may appear in the book or in any public wiki content. AI as a subject the book teaches (Ch 17, the "afraid AI will change my job" problem and the like) stays. The optional Claude features in spec C8 stay. Private working records stay internal.
- The wiki exists to institutionalize the book's lessons and improve them through community contributions.
- The master build guide is "owolol - Instructions", kept in the project folder and in `docs/` here, in sync.
- The page plan question on an About page AI disclosure is answered: no disclosure on the wiki.

## D-014. Ad placement (Dec 8, 2026, David)
Ads show only in boxes the site places, each labeled "Advertisement". Google's Auto ads stay off. The first boxes go on the home page and browse pages (Problems, Explore, Toolbox). No ads on tool, quote or law pages, on Three-O, on Support, or on staging. Any new placement needs David's approval. This settles the placement question left open in D-008.

## D-015. Content calls from the book (Dec 8, 2026, David)
- Ch 3 faith: left off the wiki.
- Ch 16 Atlas Shrugged: kept as "support the builders", with the book on the learning list.
- Politics-adjacent examples (the Hanoi rat bounty, the debit card fee cap, the invisible hand and free markets): kept, written neutrally.
- The Anthropic IPO and Warren Buffett's death: both confirmed true, so they stay.
- Quotes from the author's father: credited "Steve Wells", with no mention that he is the author's father.
- About page shop name: Redwood Water Sports.
- How the book or the wiki was written is not mentioned on the wiki (see D-013).

## D-016. Owl mark: "Shield" icon (Dec 12, 2026, David)
David dropped the cartoon tawny owl from D-011 and asked for an icon. The letters of the name draw the owl: the two O's are the eyes, the w is the beak, and the l, o, l are two wings around a belly. From three mockups (1 Shield, 2 Letters only, 3 App tile; files in the project's branding/icon-owl folder) he picked Shield: letter strokes on an owl body with ear tufts. He then asked for shades of brown, so the body is a tawny to dark brown blend with cream strokes and an amber beak, which also stands out against the blue page. The artwork is one SVG group in the base layout, used for the header logo and the small owl on the home page panel, plus `site/assets/img/owl.svg` for the browser tab icon. This replaces the owl in D-011.

## D-017. Look and feel: "The Wave", from the book cover (Dec 24, 2026, David)
David approved the final book cover on Dec 24 and asked to extend its artwork, fonts and design to the site. This replaces the Lagoon look in D-011. David approved the preview for staging the same day.
- Art: Hokusai's Great Wave, the same public domain scan as the cover, with the paddle surfer from the back cover. Files are `wave-wide.webp` (home, wide screens), `wave-tall.webp` (home on small screens), `wave-crest.webp` (page headers) and `foiler.webp` (free reading: David asked for a wing foiler there in place of the paddle surfer, drawn in the same style). The footer credits Hokusai with the same wording as the book's copyright page.
- Colors: navy #14284C, sand #F4E2BE, cream #F8ECD2 and stamp red #B93A22, all from the cover. All text pairs are checked for WCAG AA in the build.
- Fonts: Shippori Mincho for headings, Slackey for Chill Out, Zone Out and Check Out only, Cormorant Garamond italic for "and when to", Inter for body text. Slackey is under the Apache License, the rest under the SIL Open Font License. All are stored in `site/assets/fonts/` with their license files. Plus Jakarta Sans is removed.
- Logo: the woodblock OWO LOL stamp from the cover is in the header on its own, with no owolol wordmark beside it (David). The Shield owl (D-016) moves to the footer and stays as the browser tab icon.
- Header: Hokusai's fisherman stands beside the stamp and his lines run down into the wave (David picked it from three mock-ups on Dec 24). He is cut from "Kajikazawa in Kai Province", a CC0 scan from Cooper Hewitt, Smithsonian (1941-31-117). The lines and the coil are redrawn as SVG so they stretch to the menu and show in dark mode. The file is `fisherman.webp`.
- Dark mode keeps the art as printed and turns the page deep navy.

## D-018. Book decisions carried to the site (Dec 24, 2026)
David asked to gather every other change made since the last site update. These were decided in the book project on the dates shown.
- Subtitle is "A User Guide for Advice", without "Good" (Dec 14).
- The title's other ends are Chill Out, Zone Out and Check Out (Dec 23). They have their own section on the home page.
- Chapters are grouped in five parts, and Chapter 1 is "Success is Happiness" (Dec 23). See `site/_data/book.js`.
- Two features are added: read one, use one, teach one (weekly), and the ten-question life check-in (Dec 23). The pages are laid out and marked SAMPLE. Their timing, phase and the new wording of question 7 are proposals.
- Free on the site: How to Read This Book, the Introduction and Chapter 1. The rest of the book is sold (Dec 22). The page is in place, the text is not.
- Ads and affiliates (Dec 14): no ads at launch, an ad network later once traffic qualifies, and no ads on health and money pages. Book links go through Bookshop.org only, each labeled "Paid". This replaces AdSense and Amazon Associates in D-008. The placement rules in D-014 still hold if ads are added later.
- Still to build in later phases: the full GREEAATT playbook, Pick your problem and the formula page (needed on day one), the spectrum words page, "When good advice collides" pages, "Breaks down when" lines on laws and theories, and the book's drawings on idea pages.

## D-019. Solve a problem (Dec 24, 2026, David)
David is working through outside website feedback one idea at a time. Idea 1: each problem ends with one thing to do today (his pick from four options).
- The 16 problems, their chapters and the first tool match the book's Pick Your Problem list. The other tools come from the chapter toolkits. All of it lives in `site/_data/problems.js`.
- The first actions, the second and third tools, and the note on the "Things are tense at home" answer are proposals until David has read them. The page carries the SAMPLE tag until the final book is in.
- Each problem has its own link, for example `/problems/#busy`. The page works without JavaScript.

## D-020. One build from the outside feedback (Dec 24, 2026, David)
David decided all 18 ideas and asked for one build. He likes the site simple.
- In: Solve a problem (D-019); one page per tool in the same layout; pages for the three free pieces only; GREEAATT and the formula, words and drawings only; Three-O with the reason after each question; merit badges; the book's color drawings on tool pages; Three-O ends with "That's enough for today. Go use one."
- Skipped: Stack the Odds simulator, Read the Water, 20 mile march tracker, Logbook, growing campground, skill tree, teacher pages, word games, new symbols, founder note, "did you use this" button and the other games.
- Merit badges replace Collect the Toolbox. You do a real task, write what you did and print the patch. They are self-reported and gate nothing. Titles are Crew at three badges and Skipper at all nine. Skipper and Crew are David's pick, the count of three is a proposal.
- Badge notes stay in the browser, with save a copy, load a copy and delete. Three-O keeps nothing.
- David couldn't find the game or the badges (Dec 24), so both are in the menu (Play, Badges) and have their own panels high on the home page. The badges page opens with three steps, each patch has a "See the task" button, the game's last screen links to the badges, and tool pages name the badges they help with. The menu is Chapters, Tools, Play, Badges, Search and Help. Support, Help and Privacy are in the footer, and Help leaves the menu on phones.
- Three-O draws on every chapter (David asked for the chapters' content in the games, Dec 24): 84 questions, 28 days, each written from a tool and naming its chapter. The wording is a proposal until David has read it.
- Tools live in `site/_data/tools.json`, taken from the chapter toolkits and reworded for the site. "Breaks down when" shows only where the book has one. David is OK with the "Use it when" lines (Dec 24).
- Three tools are left out because stock picking and market timing are off limits here: Watch the pendulum, Read the chart and the story, and The 3-1 portfolio. David confirmed this on Dec 24.
- GREEAATT is the book's short version, with credit to Rick Segel and Matthew Hudson. The full version waits for their permission.
- The free pieces carry the working draft's text (David asked to load it on Dec 24), marked SAMPLE until the final manuscript is in.
- Search runs in the browser over `/search.json`. Nothing typed is sent anywhere. No new dependencies.
- David asked for the forward roll drawing and The Unlearner badge in the Japanese style (Dec 24). The windsurfer now matches the wing foiler, with Mount Fuji behind.

## D-021. Finish what's there, no new features (Dec 24, 2026, David)
An outside review of staging came in, written before the D-020 build. David chose to finish the open pages and add no features.
- Tools is in the menu.
- Life check-in works: ratings 1 to 5, skips allowed, the lowest one or two areas with a tool each, no total, nothing saved.
- Weekly picks work: 26 weeks, changing on Monday. Books come only from the chapters' learning lists. The pairings are a proposal until David has read them.
- Help is written, and there is a privacy page. The privacy page is a draft until a lawyer has reviewed it.
- Not taken from the review: more games, the Logbook, the skill tree, chapter experiences and the luck slider.
- Still open: the donate button (needs the payment account), the cost page (needs real costs) and a public contact address.

## D-022. Four games, working tools and a terms page (Dec 24, 2026, David)
- The Big 3-0 (David's idea): 30 questions, ten for each O, from the Three-O questions. A missed question comes back until it's right. All 30 right earns The Big 3-0 merit badge, so there are ten badges and Skipper takes all ten. This replaces the yearly tournament of that name in D-012. The place in the game is kept in the browser.
- Two new games, both David's yes: The Right Dose and Dip or Dead End. Twenty situations each, five a day by date. They reopen part of the Dec 24 "skip the other games" call. The situations are a proposal until David has read them.
- Play in the menu opens a page with all four games.
- Tool pages: David approved the six-section layout, then an outside review of the toolbox asked for tools that do something. He chose to start with two, Count your no's (calculator) and Prepare for objections (worksheet), and try them before any others are built. Other tools keep the short page. No tracker and no Logbook.
- Working parts are shared: `work-rate.njk` and `work-list.njk` with `worktool.js`, chosen by `turn.type` in `site/_data/deep.js`. Nothing typed is saved or sent.
- A plain-language terms page, asked for by David. It is a draft until a lawyer has reviewed it. Site text is CC BY-NC-SA 4.0 (changed the same day, D-030); the book, the name, the logo and the drawings are not.

## D-023. Every tool page rewritten (Dec 24, 2026, David: "Rewrite the 240 tools.")
- All 241 tools now use the fuller page: steps, a general example, "Your turn" and Go deeper. The short page is gone. The right dose appears only where it fits, so small tools stay shorter.
- This replaces the "two tools first" part of D-022.
- The writing is in `content/tools`, one file per group of chapters, from the chapter toolkits. Laws and books are in `content/tools/shelf.js`, and a book is used only if it's on that chapter's learning list. The steps, examples and doses are a proposal until David has read them.
- "Your turn" has eight working parts (questions, checklist, rating, decision guide, list, calculator, timer, loop drawing), described in `content/tools/kit.js` and drawn by `worktool.js`. Nothing typed is saved or sent.
- The Toolbox can be opened by need as well as by chapter. Each tool shows what it gives you to work with.
- The build stops if a tool has no page, or a guide has an answer that leads nowhere.

## D-024. The site keeps the book's promises (Dec 24, 2026, David: "Fix the promises statement")
- The book says more problems live on owolol.com, so Solve a problem has ten more, 26 in all. The first 16 match the book. The wording of the ten is a proposal until David has read it.
- owolol.com/1 to owolol.com/21 open that chapter's page (its tools, before D-029). They are redirects in `site/.htaccess`. The book is set to print these and owolol.com/problems, so they must keep working.
- The build checks all 22 addresses, and each deploy tries three on the server. A full check there set off SiteGround's robot check.

## D-025. Find a nugget and reading paths (Dec 24, 2026, David chose "Everything, with three symbols")
- Find a nugget shows one tool's idea at a time, at random. None comes back until all have been seen. Nothing is saved.
- Pick your path has six reading paths, matching the page proposed for the book.
- All three sit at the top of Chapters, not in the menu, to keep the menu short.
- Ideas that travel follows eleven ideas across chapters, as a simple list. The wording is a proposal until David has read it. Chapter pages, Stack the Odds and new symbols on the site stay out.

## D-026. Instructions on every game (Dec 24, 2026, David: "Make sure each game has instructions.")
- Each game opens with a "How to play" box: the goal, three steps and what to know. The text is in `site/_data/howto.js`. The build fails if a game on the Play page has none.
- In The Right Dose, the red dot can now be dragged on the wave as well as with the slider.

## D-027. New art for two badges (Dec 24, 2026, David)
- Pay It Forward shows a paddler giving someone in the water a hand up. Toolbuilder shows a crossed saw and mallet. David picked each from three ideas because the old art didn't say what the badge was for.

## D-028. Free pieces refreshed, with the book's symbols (Dec 24, 2026)
- David accepted the open cards in How to Read This Book, so the three free pieces were loaded again from the working documents.
- The book's three symbols (Go deeper, The waterman, Mine) show inside the free pieces, because those show the book's own pages. They are nowhere else on the site (D-020).
- The book now names Find a nugget, the page where ideas travel, and owolol.com/8 as an example. Keep those names and addresses.

## D-029. Chapter pages, Stack the Odds and symbols (Dec 24, 2026, David)
- David reopened three calls from D-020 and said yes to all three.
- Every chapter has a page at /chapters/N/, and the printed addresses open it. His condition: it can't be a back door to getting the book free. So the page points at the book: tools first, one question, one thing to teach, a game and links. Never a summary, section names, stories, quotes or drawings from the chapter. The build stops if a page's own words go over 60.
- Before a deploy that adds words, run the back door check (runbook).
- Stack the Odds is the fifth game. David may take it out later. The runbook has the steps.
- The book's three symbols now work on the site too: Mine and The waterman on the tools that carry them, Go deeper at the bottom of tool pages, and a key on the Toolbox. Not on the home page, the menu, the games or the badges.

## D-030. No resale of the site's free text (Dec 24, 2026, David chose "Yes, no resale")
- The site's text moves from CC BY-SA 4.0 to CC BY-NC-SA 4.0. People may share and adapt it with credit, and may not sell it. A lawyer still reads this with the rest of the terms.

## D-031. "Use next" always leads to another chapter (Dec 24, 2026, David: "lets finish it for the rest")
- All 723 links between tools go to a tool from a different chapter. The build stops if one doesn't. "More tools from Chapter N" covers the chapter itself.

## D-032. The tent symbol says "From my campsite" (Dec 24, 2026, David renamed the book page)
- The label was "Mine." David doesn't want to claim he had these ideas first. The key in `site/_data/marks.js` is still `mine`, which readers don't see.
- Seven more tools carry it, to match the book's From My Campsite page: Charge a toll, Practice mental hygiene, Build a business in a box, Play the hand you're dealt, Run the 90/10 check, Trojan horse marketing and Police the campground.
- The free pieces say it too, refreshed after David accepted the new wording in How to Read This Book.

## D-033. The suggestion box (Dec 24, 2026, David: "lets add a suggestion box on owolol for new ideas from the readers")
- `/suggestion-box/` takes a new idea, a better way to use a tool, a real example or a fix. The page or chapter and a name to credit are optional. It never asks for an email and never sends one.
- Ideas are saved as plain text in `owolol-private/suggestions/`, next to the web folder and never inside it. One file a month. Nothing is posted without David's OK.
- It is the first PHP on the server (`site/suggestion-box/send.php`). No database, no sign-in and no new dependency. A sign-in page to read ideas would need the second factor, so for now David reads them in SiteGround's File Manager.
- Guards: a signed token tied to a cookie, a check page before sending, a hidden field for robots, five ideas an hour from one address, 200 a day in all, and a 20 MB limit on the box.
- The draft Privacy and Terms pages cover it. Both still need the lawyer's read, above all the line that lets an idea be printed in the book.

## D-034. Scenarios where good advice conflicts (Dec 24, 2026, David: "The phase two scenarios where good advice conflicts, then the filters, then upgrade about 15 tools, not 20 to 30.")
- `/collide/`, When Good Advice Collides, is the sixth game. Three scenarios a day, 21 in all, one for each chapter. Pick between two good pieces of advice, then one fact changes and you decide again.
- The pairs match the book's "When good advice collides" boxes. The situations and reasons are new, so the site doesn't give the book away.
- In 5 of the 21 the right answer stays the same after the change, so switching every time doesn't work.
- No score, nothing saved. Add more only after David has read these.

## D-035. Toolbox filters and practice rounds (Dec 24, 2026, same message from David)
- The Toolbox has three filters: need, time and format. They use what each tool already had, so there are no new labels to keep up. Choices that would leave nothing are greyed out. Experience level and desired outcome were left out, and so was Outwork, Outlearn and Outlast, because many tools belong to more than one.
- 15 tools that are about what you say or think in the moment now open with three practice rounds, above the worksheet they already had: Say it back, Swap the pronouns, Yes and, Go in curious, The specific thank-you, Ask for the next step, Ask why, Have the conversation, Educate then stop, Thank the messenger, Say I don't know, A reputation to live up to, The window and the mirror, Check the story and Neutral thinking.
- The words are in `content/tools/practice.js`. Not yet read by David.

## D-036. The second outside review (Dec 24, 2026, David: "Agree ... Go ahead and execute on the plan")
- David called all 23 ideas. Built: his line "When good advice is bad advice" at the top of the home page, the six outs above the games, Ideas that travel on the home page, starting points on every need list of 20 tools or more, softer promises on 15 tools, comparing two batches in Count your no's, marking the slow part in Draw your flywheel, the odds behind Stack the Odds, badges in progress, new tasks for Smart Quitter and The Unlearner that reward the thinking, a From My Campsite page, and a check-in that ends with one focus to print.
- All 723 "Use next" links were read, and 185 weak ones changed. They still lead to a different chapter.
- On personal data David said: "we don't want the personal data we do want the data of how the user interacts with the site so we can improve it just not tied to any one person." So the home page says "We don't want your personal data," and `site/count/add.php` keeps monthly totals: pages opened, tools used, games finished and searches that found nothing. No cookie, address, time or typed words. This replaces "No tracking by the site itself" in D-001. Browsers that ask not to be tracked aren't counted. It has one limit for the whole site, because a limit for each visitor would mean keeping addresses.
- David said there will be no targeted ads. Before any ad goes live, check that the network can run without personal data or tracking cookies. AdSense (D-008, set aside in D-018) uses cookies even for ads that aren't personalized. If it can't, the home page line and the privacy page would no longer be true.
- When Good Advice Collides goes on the home page after David has read the scenarios.
- Parking lot: causes behind a problem, four-week learning paths, a Teach It section, comparing two plans in Stack the Odds, scenarios to share. Out: three kinds of links, a "why owolol exists" section, watching first-time visitors.
- The Navigator badge is in (David's card). He picked the art with two signs on one post. There are now eleven badges, and Skipper takes all eleven.
- The new words are a proposal until David has read them.

## D-037. The final cover's words, an About page and a contact address (Dec 25, 2026, David: "go on 1 to 5 / public contact will be happy@owolol.com")
- The home page follows the final cover: "The ingredients for happiness" under the title, "when mixed with" in place of "and when to", a larger "A user guide for advice", and the back cover's "The ingredients are here. The recipe is yours." at the end of the spectrum. "When good advice is bad advice" stays the headline.
- `/about/` carries the short bio from the back cover, word for word. The longer bio, the awards list and the note on Hokusai stay in the book.
- `happy@owolol.com` is on the About, Help, Privacy and Terms pages, set once as `contact` in `site/_data/site.js`. The site still sends no email. The privacy page says what happens when someone writes. The mailbox has to exist before launch.

## D-038. Judgment, next to the spectrum (Dec 25, 2026, David: "Make sure the judgment changes come to the website too")
- The book now pairs judgment with the spectrum, and its boxes end with "The judgment call." The site uses the same words: "The spectrum shows you the choices. Judgment makes the call." on the home page and Help, and "judgment call" in The Right Dose, Dip or Dead End and When Good Advice Collides.
- The spectrum trail in Ideas that travel follows the new lines in Chapters 8 and 15. The spelling is "judgment."
- The three free pieces are refreshed from the live docs, which also brings in smaller edits made in the Introduction since Dec 24.

## D-039. Share and Follow (Dec 25, 2026, David: "Lets also add social media integration to the website with 2 features," then "Go ahead on the social links")
- Share this: at the bottom of every tool, chapter page, free piece and game, and the badges page. A phone opens its own share menu. A computer gets Facebook, X, Email and Copy link. Instagram, TikTok and YouTube don't take a web link from another site, so Copy link covers them.
- What goes out is the address, the page's name and one line about it. Never book text beyond that, and never a reader's notes or answers.
- Follow owolol: Facebook, X, Instagram, YouTube and TikTok, in the footer and on About. The addresses go in `follow` in `site/_data/site.js`. An empty one doesn't show on the live site. LinkedIn was in the Dec 8 social plan and isn't in David's Dec 25 list, so it's left out.
- Plain links only, with no code from the social networks. That keeps the promise about personal data. The build fails if a page loads anything from another site.
- Shared links show the cover art (`site/assets/img/share.jpg`).

## D-040. Math words are plain on the website (Dec 25, 2026, David: "Lets remove all the italics from the Math terms on the website")
- Every page, game, worksheet and the formula page. The three free pieces too, though they're book text. The refresh script strips the italics.
- The printed book keeps its math italics. How to Read This Book has a section explaining them, so the site adds one line under that heading saying the math words are plain here.
- Titles of books and chapters stay in italics, and so do the cover's script lines ("The ingredients for happiness," "when mixed with"). The build fails if a word goes back into italics.

## D-041. The full learning lists go online (Dec 25, 2026, David: "Put the full lists on.")
- One page, /learning-list/, with every chapter's books and videos from the Toolkits at the back of the book. Chapter pages link to their list and tool pages link to their book.
- Titles and search words, no links out, the same as the book. Bookshop.org links stay off until David asks for them.
- Titles on three or more lists sit at the top in A to Z order, not ranked. Two personal asides in Chapter 20's list stay in the book. Chapter 13 has no list, by David's choice in the book.
- The rest of the knowledge map plan waits for his calls: laws page, teachers page, quotes on tools, practice links.

## D-042. Merit badges are now Stamps (Dec 25, 2026, David: "stamps it is. update it.")
- "Merit badge" is a Scouting America trademark, so the site uses Stamps, after the red woodblock seal on the cover. The line is "Earn your stamp." The page is /stamps/, and /badges/ leads there.
- Names, tasks, Crew and Skipper are the same. Notes already saved in a browser still open, and so do saved copies, because the storage name didn't change.
- The pictures are square red seals, like the owolol stamp on the cover (David picked style 3 of three, Dec 25). They're cut from the earlier color pictures. A stamp not yet earned shows faded.
- The tool Run the merit badge test and the law Merit badges vs. knowledge are the book's words for degrees and licenses (Chapter 11), not the site's awards. They stay unless David changes the book.

## D-043. Happiness comes first on the home page (Dec 25, 2026, David chose "Yes, put it on staging")
- The home page opens with the three outs mixed with Chill Out, Zone Out and Check Out. The spectrum section sits above the four ways in, with a button to the happiness check and a link to the happiness reading path. About is worded to match.
- The stamps shown on the home page are Campground Keeper, Smart Quitter and Pay It Forward.
- He chose the home page only. Wording on the other pages stays as it is.

## D-044. The Learning list sends readers to the books (Dec 25, 2026, David: "I agree with the change on the learning lists. Make it happen in book and website.")
- The page opens with the line from the Introduction: "This is not a cheat sheet for skipping the books. It's a guide for finding the right book in an ocean of books." Each chapter's list opens with "Go to the source." to match the book. Chapter 13 has no list, so it doesn't get the line.
- David changed "a sea of books" to "ocean" in the live Introduction the same day, so the site says "an ocean of books" in both places. The free Introduction and How to Read This Book are refreshed from the live docs.

## D-045. The knowledge framework, first part, and the copyright calls (Dec 25, 2026)
David: "list all the quotes and any other material you have copyright issues with and lets decision strategies for them. After that lets build the knowledge framework." He made the calls in Copyright and Permissions - Decisions and picked "Do it" on the rules for the website.
- **The rules.** Laws and theories get our own one or two lines, the author's name and the book, never the author's wording or a full list of steps. One quote per tool at most, 25 words or fewer, with its credit. Tolkien, Yoda, Kent Keith and Martin Luther King Jr. stay off the site. Teachers get a name and a line on what they teach, with no photos. No covers, blurbs or copied descriptions on the Learning list.
- **Laws and theories** is a page at /laws/, by chapter. The writing is in `content/tools/laws.js`. Lines that sat close to an author's own wording were rewritten.
- **Links run both ways** between a tool, a law and a book. Each link is written once and drawn at both ends, and the build fails if one is missing or only runs one way.
- **Practice this** is one game link on a tool that a game asks about. **See also** is a second law, where no tool has it as the main idea.
- **Cut back** to two of four: Covey's leadership roles, Tony Alessandra's styles and Kindra Hall's stories. Kent Keith's line is gone.
- **Terms and privacy:** the sentence about a lawyer is off both pages (his pick). Terms now cover company, product and program names, and say the Creative Commons license doesn't cover GREEAATT. The GREEAATT page is untouched, because it's on hold.
- Teachers and quotes followed the same day (D-046).

## D-046. Teachers and quotes (Dec 25, 2026, David: "This is a good plan. Make it happen.")
- He approved the list "Teachers and quotes for the website" with no edits: 40 entries for teachers and 89 quotes.
- **Teachers** is a page at /teachers/: a name, one line and links to tools, ideas and books. The writing is in `content/tools/teachers.js`. Links come from credits already on the site. The page says nobody listed has endorsed the book. Rick Segel and Matthew Hudson are left out while GREEAATT is on hold.
- **Quotes** are in `content/tools/quotes.js`, one on a tool page above Go deeper. The credit carries the status, the way How to Read This Book explains: a plain name is confirmed, "Often credited to" is not. The build stops on more than 25 words or a name on the keep-off list.
- **Search** finds teachers and each book. Teachers is linked from Chapters. The menu and home page stay as they are.
- The five C's audit keeps all five words, because the name depends on them. Story pointers were dropped, because every tool already links to its chapter.

## D-047. The six games are tested (Dec 25, 2026, David: "I just added a games testing document to the context. Go do it.")
- The 16-point test list in the outside review was run in a real browser: every question, answer, date, refresh, missed question, slider, link, printout, time zone, dark mode, phone width, screen reader rule and blocked storage. The script is `gameqa.mjs` in the project's website/source folder.
- **Fixed: answers gave themselves away.** Three-O and When Good Advice Collides now show answers in a random order. In Three-O and the Big 3-0 the right answer was the longest 45 times out of 84. After rewording 33 questions it's 12.
- **Fixed: one plan always won Stack the Odds.** Practicing to the top first was as good as any plan could be. Each practice now adds one point less than the one before (8, 7, 6 and so on), so six or seven is about right and too much costs you waves.
- **Fixed:** links in the sand box at the end of a game could not be read in dark mode.
- The review's new features are a list for David to call in, out or parking lot. None are built.

## D-048. Five game features from the outside review (Dec 25, 2026, David: "Implement all your suggestions on the list of 17")
- **The Right Dose** asks twice. After the first answer, one thing changes and the reader calls it again. Two of the 20 stay the same on purpose. The words are in `site/_data/judgment.js`.
- **When Good Advice Collides** has a third step, Use both: one line on how the two pieces of advice work together. The lines are in `both` in `site/_data/collide.js`.
- **Stack the Odds** ends with your waves, your plan's average over 1,000 runs and the luck between them. A plan that averages 5.5 waves or more counts as good. The strongest ones average about 7.
- **Every game ends the same way** (`site/assets/js/game-end.js`): one thing to remember, one tool, one chapter, and Chill Out, Zone Out or Check Out. If the reader missed one, the ending uses it.
- **The Play page** has three groups: daily workout, exercise your judgment, take on a challenge.
- **Waiting:** more scenarios for When Good Advice Collides, until David has read the first 21.
- **Parked for the next version:** clues in Dip or Dead End, a second question for each miss and more editions of the Big 3-0, how sure are you and missed ideas in Three-O, picking a chapter to practice, and comparing two plans in Stack the Odds.
- **Out:** changing surf, other versions of Stack the Odds, a shared scenario library and a twelfth stamp.

## D-049. Twenty-one more scenarios, and the game goes on the home page (Dec 25, 2026, David: "the first 21 are great.")
- When Good Advice Collides has 42 scenarios, two for each chapter, over 14 days. The new pairs are common sayings, not the book's boxes. Four of the new ones don't switch when the fact changes, on purpose.
- The game has a full-width card on the home page, above Three-O. This lifts the hold from Dec 24. The new wording is a proposal until David has read it.

## D-050. LinkedIn joins Share and Follow (Dec 25, 2026, David: "We'll have our own page and we'll want content sharing to that Platform.")
- LinkedIn is in the Share list on every page that has one, and in the Follow list. This replaces the line in D-039 that left it out. The Follow link stays hidden on the live site until the page's address is in `site/_data/site.js`.
- Still a plain link with no LinkedIn code. LinkedIn takes only the page's address and builds the preview itself.

## D-051. Two key features: learn, and the gym (Dec 26, 2026, David: "owolol - a gym for developing judgment... One is information sharing and education and then the gym is the other key feature.")
- The home page shows the two side by side, under the happiness lead and the spectrum. This replaces Four ways in. The same four links are still there.
- Play is now the Gym in the menu, at `/gym/`. The old `/play/` address leads there. David agreed to the split ("The separation you have outlined is good. Go ahead and implement it.") and named it. The site says Judgment Gym, without "the," in the book's spelling. The name is set once, as `gym` in `site/_data/site.js`.
- The rule for what goes where is in `docs/owolol - Instructions.md`.

## D-052. The Quiver (Dec 26, 2026, David: "We'll want a marketplace on the site that links to the tier one books that we stock with affiliate links," then "By stock I mean links. Quiver over bookshelf.")
- `/quiver/` lists the 33 Tier 1 books in My Curated List, with Bookshop.org links. It's on the Learn side. The Colin Powell presentation is Tier 1 too, but it isn't a book, so it has no link and isn't on the page.
- Plain links until David's affiliate account exists. Then one setting turns on the paid links, the "Paid" labels and the notes.
- No cover pictures. Covers belong to the publishers, and we have no permission to use them.
- Lines in quotation marks are David's words from the book or his list. The others are proposals until he has read them.
- This replaces "Bookshop.org links stay off until David asks for them" in D-041 for this page only. The learning lists still have no links out.

## D-053. The Bookworm owl gets its W back (Dec 26, 2026, David: "the bookworm stamp misses the owls W nose. lets fix that.")
- The W beak was lost when the owl became a one-color seal. It's now cut out like the eyes. The seal is made by `stamps/all.py` in the project's graphics folder, which is fixed too.

## D-054. Two stamps trade pictures, and a clearer rescue (Dec 26, 2026, David: "The old stamps were better. Just make the switch to show the current unlearner as the new Smart quitter. And the old smart quitter as the new unlearner.")
- The Unlearner is now the wing foiler, for the surfer who has to unlearn the back foot. The Smart Quitter is now the windsurfer in a forward roll, for the windsurfing David kept as a joy. Newly drawn versions of both were turned down.
- Pay It Forward is redrawn so the swimmer shows, with Mount Fuji kept behind them at David's ask. It's made by `stamps/story.py` in the project's graphics folder.

## D-055. The new Shape of a Life drawing (Dec 26, 2026, David: "approved")
- The approved version 9 replaces the old drawing on Read the trend line, not the day, the one page that shows it at full size. It dips deeper after "Death of a loved one," dips again after "Fired from a job," and carries David's note, "Just an illustration. Real life waves are far more complex."
- The other new wave drawings aren't on the site yet.

## D-056. The Shape of a Life page (Dec 26, 2026, David: "both," to this page and a mockup of Draw your wave)
- `/shape-of-a-life/` shows the approved wave drawings: a whole life, one day, morning and evening person, the good and bad company pair, and one wave moving another. Each has one line, a tool and a chapter. It's on the Learn side. The words are in `site/_data/waves.js` and are proposals until David has read them.
- Two drawings about illness and addiction wait for a medical review: Two Mindsets and The Early Turn. The Early Turn needs a line about where to get help when it goes up.
- One Wave Moves Another shows addiction in a family, so it has a help line beside it: SAMHSA's National Helpline, 1-800-662-4357, checked on SAMHSA's site on Dec 26, 2026. Check it again before launch.

## D-057. Draw your wave, tried and removed (Dec 26, 2026, David: "remove draw your wave from the site")
- A mockup was on staging for a few minutes, with nothing linking to it. The page, script, styles and instructions are all gone. The last commit that has them is the one titled "D-057: Draw your wave, a mockup on staging only." Don't bring it back unless David asks.

## D-058. Not to scale (Dec 26, 2026, David: "do it")
- The note on every wave drawing becomes "Just an illustration, not to scale. Real life waves are far more complex." The line at the top of The Shape of a Life says the same. All six drawings on the site and their alt text carry it too. Only the note in them changed.

## D-059. The happiness check leaves the home page (Dec 26, 2026, David: "seems to have no point," then "take it off")
- The button under the spectrum is now Follow the search for happiness. The four-part happiness check stays in the toolbox as a Chapter 1 tool. It's about a bad week at work, so don't present it as a check on your whole life.
- Same day, David: "even for happiness at work it doesn't seem to give any direction based on the input." It gave one short line. Now each part has a fuller first step and a tool that helps, a week that's low all around gets its own answer, and so does a good week. The other rating tools stop saying "start here" when nothing is low.

## D-060. Seven tools are cut (Dec 26, 2026, David: "Cut the seven")
- Off the site: Pay attention, Tune up your other autopilots, The quick check, Mirror with care, Define your terms, Ask what's priced in and Call your team a team. Their old addresses lead to their chapter.
- This began with David's worry that there are "too many tools and that some really dont work well." It replaces the earlier choice to keep all 241.

## D-061. Repeats are folded in (Dec 26, 2026, David: "Fold in the ones that repeat")
- 29 tools that did the same job as another one no longer have their own page. The page that stays shows each one by name under "Other ways to use it," with when to use it and what to do. That leaves 205 tools.
- The names stay because the toolkits at the back of the book print them. Search, Solve a problem and From My Campsite still find them by name, and their old addresses lead to the right part of the page.
- The writing is in `content/tools/folds.js`. The build stops if an old address leads nowhere.
- The tools that only ask questions came next. See D-062.

## D-062. Tools and exercises (Dec 26, 2026, David: "Yes")
- The toolbox now has two kinds of page. A tool gives something back: an answer, a number, a drawing or practice. An exercise is a short page with the idea, the steps and one thing to go do. It has no boxes to fill in.
- 124 tools that only asked questions or gave you a list are now exercises. Names and addresses didn't change. The example and the right dose are still there, folded shut. Tools come first in every list.
- The "Go do it" lines are in `content/tools/exercises.js` and are proposals until David has read them.
- Read the trend line, not the day now draws your line from three scores and says what to do next.
- GREEAATT is on hold, so its page didn't change.
- The book calls all of them tools. It may want one line about exercises. That's David's call.

## D-063. Every tool tested (Dec 26, 2026, David: "Test all tools.")
- `toolqa.mjs` in the project's website/source folder works every tool the way a reader would: every reply, every path through the decision guides, odd entries in every box, copy and print. It checks the calculators against sums worked out another way, and all 124 exercise pages.
- Nothing crashed and the sums were right. These were wrong or weak, and are fixed:
  - The six checklists only counted your ticks. Now each empty box has something to do, and the page shows the next one.
  - Ratings gave advice on sliders you hadn't touched. Now they wait until you've scored them all.
  - Count your show-ups used the sales calculator, so it talked about tries and yeses. It has its own count now.
  - Keep it to two pizzas split a team of 30 into two teams of 15. Now it splits into teams of seven or fewer.
  - Protect the play called one year of weekends "a lot."
  - Timers ended without a sound. There's a tick box for one, off until you pick it, and a phone's screen stays on for the ones you follow along with.
- The new checklist lines are proposals until David has read them.

## D-064. Three priorities is an exercise (Dec 26, 2026, David: "make it an excercise")
- Its worksheet was only a list that stopped you at three. The site now has 80 tools and 125 exercises.

## D-065. Thirty-five obvious pages are cut (Dec 26, 2026, David: "my general direction is less of everything and more focused. Obvious stuff dilutes from the valuable." Then "Yes, cut and fix.")
- 9 tools and 26 exercises are off the site. The test was whether you could guess the advice from the name, or whether another page already did the job. That leaves 170 pages, 71 tools and 99 exercises. The full list is in `site/.htaccess`, and the reasons are in the project's "Tools review" doc.
- Old addresses go to the closest page that stays, or to the chapter. Problems, games, stamps, weekly picks and laws use another page in their place. Change the input moved to Read the trend line, not the day.
- Ten approved quotes left with their pages. They stay approved, so they can be used again. The build check now expects at least 1,200 links between tools, laws and books.
- Four fixes from the same review: eight decision guides say what would change the answer (`flips` in kit.js), 16 tools with unusual names have a plain line under the name that search reads too (`plain` in tools.json), Respect the pain wall is more careful and has an "I'm not sure" answer, and ratings say to start with a different one if it matters more. The new lines are proposals until David has read them.
- Left out on purpose: a "put it to work" box on every result, sliders for importance, turning exercises back into tools, and softer versions of David's plain lines. Five ideas are parked for version 2.

## D-066. Weigh both sides comes back as a slider (Dec 26, 2026, David: "Do it.")
- It was cut in D-065, and that was a mistake. Weighing two true things and still deciding is the book's main idea, and no other tool did it. You name both sides, set a rough weight, make the call and note what would change it. It's the one exception to David's "no new tools." The site now has 72 tools and 99 exercises. It goes back in the Chapter 14 toolkit too.
- Score yourself on a spectrum no longer treats the lower score as a problem. It asks first if the gap is one you chose.
- Seven practice replies were too easy to spot as wrong. They're now things a smart person might say.
- These came from a second outside review. Turned down: more tools to even out the chapters, a "go do it" box on every tool, and tests with outside readers.
- The new words are proposals until David has read them.

## D-067. Two outside reviews of the 171 pages, joined in one plan (Dec 26, 2026, David: "Yes, do the whole plan")
- 167 pages now, 68 tools and 99 exercises. Four pages fold into others: Nothing new on race day (Have I done the work?), Count your show-ups (Keep a numbers notebook), Cut one negative first (The five C's audit) and Say "tell me more" (Go in curious). The names stay under "Other ways to use it", so the book's toolkits don't change. Brace and Practice mental hygiene are exercises.
- Answers that sounded too sure are softer or have a guardrail. Dip or dead end? asks what it's costing you before it says to push. "Breaks down when" now shows on every page that has one, and `care` in tools.json is a safety line near the top of a page.
- Grieve first has its own gentler note in place of "at your own risk". David approved that exception to the health note.
- Build a passive core no longer says to put most of your money there. That read like a recommended mix.
- Seventeen practice replies are harder to spot as wrong. Nine more names have a plain line.
- The Toolbox page opens with twelve pages under "Start here". The list is `site/_data/first.js`. Keep it at twelve.
- Turned down, with reasons, in the project's "Tools review, round 3" doc. Most of the calculator problems in the second review were already handled.
- The new words are proposals until David has read them, except where he read them in the plan.

## D-068. Last fixes from the third outside review (Dec 26, 2026, David: "Yes, do all four")
- Take the scorekeeping test is an exercise. The site has 67 tools and 100 exercises, and Chapter 21 has exercises only.
- Good or great? asks what depends on it first, so a safety or money job can't come out as "Good and done" because nobody would notice.
- Play tit for tat says to stop dealing with someone who keeps doing it. The first question in The burn-the-ships test is one sentence.
- Left out: five more plain lines, all four of Kindra Hall's stories (her full list), "a prayer" and two optional practice replies.

## D-069. A newsletter signup with a weekly and a monthly (Dec 26, 2026, David: "Lets add a newsletter signup feature to the site.")
- David wants two choices. The weekly is "3 things" and the monthly is "more focused on new stuff or changes." The weekly's three are one each for Outwork, Outlearn and Outlast, drawn from the site (David: "that works"). Readers pick one or both.
- owolol's own server still sends no email and stores no addresses. The form posts to an outside mail service. This is the one exception to "no outbound email", and to asking for personal data. The home page, Help and the privacy page say so.
- The service is Brevo (David: "brevo"). Its Simple HTML form code needs no JavaScript, so no outside script runs on owolol. It's free up to 300 emails a day with Brevo's logo on them. The paid plans start at $9 a month (checked Dec 26, 2026). Moving to a paid plan waits on David.
- Brevo's anonymous tracking is on. We get counts of opens and clicks with no email or IP address attached, which fits David's rule of data "not tied to any one person."
- Porchlight's HubSpot isn't used. The book stays separate.
- Until `newsletter` in `site/_data/site.js` has the form's address, staging shows a preview that sends nothing and the live site shows no trace of it.

## D-070. Round 3 review, section 4 (Dec 26, 2026, David: "implement the 6 do items")
- David is taking the Round 3 review one section at a time. Sections 1 to 3 asked for nothing.
- Read the trend line no longer calls a drop a dip. It says what the scores show and asks if it's a bad day or a longer slide.
- Respect the pain wall stops for new, unusual or worsening symptoms, not only sharp ones. It goes on the medical reviewer's list.
- Get more at-bats adds the odds of at least one yes. An average of one yes isn't a sure one.
- The dose check and Dip or dead end? ask what it's costing you first, so harm comes before every other answer.
- Give it your rules moves the privacy check to before anything is shared.
- Skipped: a way back in The burn-the-ships test (the tool already says to keep a ship when a miss could sink you), and changes to Draw your flywheel (it already works the way they asked).

## D-071. Round 3 review, section 5 (Dec 26, 2026, David: "Make the ten")
- Five minutes, every day no longer says the habit has to grow. Five minutes can be the right dose for good.
- Set your 20 mile march says to rest when sick or hurt. Wait for the window says not to wait on safety. Bundle it lets a slip be a slip.
- Find your 20 asks for one measure on every line. Run a balance check says so when both sides are low.
- Check your comparison, The four-part happiness check, Do the regret math and Know your value each promise a little less, so they stay true.
- Left as they are: The five C's audit, Keep it to two pizzas, Weigh both sides, Pour gasoline on it.

## D-072. Round 3 review, section 6 (Dec 26, 2026, David: "do the 6")
- Three easy wrong answers are now close ones, in Go in curious, The specific thank-you and A reputation to live up to.
- The window and the mirror now owns the miss and also states the other error, without naming anyone. Owning it doesn't mean leaving out a fact.
- Check the story asks its second question more clearly. Ask for the next step no longer says a customer who likes something has decided to buy it.

## D-073. Round 3 review, section 7 (Dec 26, 2026, David: "Lets do theses")
- Learn to breathe lets the reader pick an easy count. Redirect the autopilot names the emergencies in its safety note, above the timer.
- Earn the sundae no longer treats the treat as something that undoes the work. Brace says to act now if someone isn't safe. Get an outside view asks for the hard part only if you trust the person.
- Left as they are: The Stockdale check, "a prayer" in Practice mental hygiene, Find your water, and the cyclic sighing note, which already says our breath is a simpler version.

## D-074. Round 3 review, section 8 (Dec 26, 2026, David: "Do the 4.")
- The review's eight test cases for the money calculators all gave the expected answer, so no math changed.
- Four labels are clearer: paychecks a year, the mortgage payment without taxes and insurance, fees as a percent a year, and life insurance named in what you already have.

## D-075. Round 3 review, sections 9 to 13 (Dec 26, 2026, David: "Make these 7")
- No more cuts. 167 pages, now 66 tools and 101 exercises, because Pick a daily number is an exercise. Its calculator only multiplied.
- Five more plain subtitles: Brace, Shorten the distance, Score the how, Find your 20 and Master your gas tank.
- Run a balance check takes the place of Weigh the detour against the distance in the "Start here" row.
- This closes the Round 3 review. The one open item is a medical review of Respect the pain wall.

## D-076. Two last checks before v1.0 (Dec 26, 2026, David)
- Dip or dead end? asks each question once. The list for reviewers showed one question twice because two branches use it. The list now names each question once and counts the most a reader can be asked.
- The idea behind Learn to breathe is now called Long-exhale breathing, not Cyclic sighing. The page teaches one inhale and a long exhale.

## D-077. Final feedback, and v1.0 of the tools (Dec 26, 2026, David: "Make these 8 fixes.")
- Two calculators were wrong. Reverse the risk now counts the guarantee on the extra sales too, and says so when a promise can't pay for itself. Weigh the detour says "1 year."
- Once a mistake, twice a talk shows its exception above the questions. Have the conversation says when not to have it.
- Build a business in a box says where the passwords are kept, not the passwords. Let the house work for you says you owe less, which stays true when prices fall. Stack your 1%s says real life doesn't always multiply neatly.
- Five more plain subtitles.
- The scope is frozen for launch: 66 tools and 101 exercises. New ideas go to the version 2 list.

## D-078. Eight fixes from the full review (Dec 26, 2026, David: "Fix the 8")
- Every page was read again and every path through the decision guides walked. Eight small things were wrong or disagreed with themselves.
- Three priorities now credits its best-known line as "Often credited to Jim Collins," once, as the page's quote. The page and the Three-O question say the rest in our own words. No original source was found.
- Dip or dead end? has its own answer for something that's getting better but no longer wanted. It isn't called a dead end. Flyer or cover no longer tells an even player that following can't win.
- Once a mistake says to name each time it happened. The dose check asks about cost in the steps too. Learn to breathe says which number is too long.
- Get an outside view asks for as much as you're comfortable sharing, and no longer points at a next tool. Thank the messenger no longer says a reply said thanks when it didn't.

## D-079. Two quotes in their accurate wording (Dec 26, 2026, David's standing rule on quote wording)
- Check the story now quotes Epictetus as George Long translated him. Play the hand you're dealt uses the documented form of the proverb about wind and sails.
- Still to verify at the source: the "absence of conflict" line on Disagree, then commit, and the Covey line on Say it back.

## D-080. The last five from the full review (Dec 26, 2026, David: "All A")
- Grow it before you judge it says to finish all the hours you set. Teach it and Find the reason now say their point in full. The nail-biting example no longer mentions a wedding.
- Score the how now links to Respect multiplies, and the Eisenhower test at home to The four roles of a leader. Crowding out moved to Ask "and then what?", whose example is a fine for being late.
- This closes the review of the 66 tools and 101 exercises.

## D-081. Porchlight placeholders (Dec 26, 2026, David: "Lets create placeholders for links to porchlight for mortgage and the new homebuying tool we are building. They can be coming soon for now.")
- Let the house work for you has a "Buying a home" section with two lines, a mortgage and the new homebuying tool. Both say "Coming soon" and link nowhere yet.
- This changes the earlier call to keep the site separate from Porchlight. The newsletter still doesn't use Porchlight's HubSpot.
- The section says David is the CEO of Porchlight, so a reader knows about the connection. That wording waits for his OK.
- Staging shows it. The live site hides it until Porchlight's compliance person has approved it, which is Claude's default and David's to change.

## D-082. Have I done the work? asks earlier and asks more (Dec 26, 2026, David: "The question panel should move up. Are there more questions of readiness we could include. Can we make the text not be the day before but more like with enough time to be ready?")
- The questions sit right under the idea, before the summary box and the steps. A tool does this when its content says `top: true`.
- Seven questions became twelve. The new ones are the hours put in, someone who's done it before, the rules and time limit, the weakest part, an honest look from someone else, and a plan for what goes wrong. Rest and gear share one line.
- The page no longer says to ask the day before. It says to ask early, fix what takes longest first and ask again as the day gets closer.
- The book's Chapter 1 toolkit still says "the day before." That's David's call.

## D-083. Invest in your crew is only the number (Dec 26, 2026, David: "2. fix it")
- The "My crew" list is gone. The visits you have left with one person is the whole tool, and it sits right under the idea, the same as Have I done the work?
- The steps match it now: pick one person, look at the number, text them, make it repeat.

## D-084. The four-part happiness check is an exercise (Dec 26, 2026, David: "3, is an exercise.")
- The sliders are gone. The four parts are the steps, each with one thing to do when that part is low. The site has 65 tools and 102 exercises.

## D-085. Invest in your crew goes back, and the happiness check gets a timeframe (Dec 26, 2026, David: "2. It was better before. 3. add a timeframe to the 1-4 this past week or month for example.")
- Invest in your crew is exactly as it was before D-083, with the list and the steps first.
- Each of the four parts now asks about "this past week."

## D-086. Three more exercises, and The dose check comes off (Dec 26, 2026, David: "Make 4 and 5 and 6 an excercises / 7 is good / Cut 8")
- Get more at-bats, Flyer or cover and Stack your 1%s are exercises now. Their calculators and decision guide are gone, and so is the calculator code nothing else used.
- The dose check is cut. Its old address leads to the game The Right Dose, which practices the same call. The idea stays: Take stress in doses carries the right dose, and the trail on Ideas that travel has new stops for Chapters 3 and 19.
- Set your 20 mile march takes its place in the Start here row, because a floor and a ceiling are a dose. That's Claude's pick.
- Read the trend line, not the day stays as it is.
- The book's toolkits still name The dose check in Chapters 3, 19 and 20.

## D-087. A new Score yourself on a spectrum (Dec 26, 2026, David: "the new spectrum tool is good")
- It was two scores from 1 to 10. Now it's the book's three pairs, Outworking to Chilling Out, Outlearning to Zoning Out and Outlasting to Checking Out, with two markers on each: now, and what the next couple of weeks need.
- It answers with the widest gap, which way to lean, one thing to do this week and a tool that helps. When every gap is about zero it says to leave it alone.
- "ing" and "the next couple of weeks" are David's wording. The site now has 61 tools and 105 exercises.

## D-088. The spinach rule is an exercise, and the autopilot gets a second breath (Dec 26, 2026, David: "10. is an excercise," "12. Make #4 breathe again and get rid of grimace")
- The spinach rule loses its decision guide and boxes. It keeps its steps and has one thing to go do.
- Redirect the autopilot's fourth step is "Breathe again" in place of the grimace, on the page, in the one-minute guide and on Solve a problem.
- Check the story, The window and the mirror and Learn to breathe stay as they are.
- The site now has 60 tools and 106 exercises.

## D-089. Four more exercises, and a one-minute THINK pause (Dec 26, 2026, David: "14 is an excercise / 15, change to 1 minute / 16 Is an excercise / 17 is an excercise / 18 keep / 19 keep" and "21 excercise")
- Take the journey test, Find your 20, Good or great? and Five minutes, every day are exercises now. The list math only Find your 20 used is gone.
- The THINK pause is one minute everywhere: its timer, steps and example, Solve a problem, and its Three-O question.
- Take the journey test keeps its place in the Start here row, which already holds one other exercise.
- Weigh the detour against the distance and Run a balance check stay as they are.

## D-090. Set your 20-mile march is reworked (Dec 26, 2026, David: "there is a typo and it needs a rework to make more sense or its a delete")
- The typo was the missing hyphen in 20-mile. The address stays the same.
- It asks for the least on a worst day, the most on a best day and how many days a week, in those words. The answer says what to do on a bad day, where to stop on a great one and what the bad days alone add up to in a year. Weeks and the ceiling total are gone.
- "The idea behind it" now says where the name comes from, in one line.
- If it still doesn't land, it comes off. Lead its links to Pick a daily number or Stack your 1%s.
- The site now has 56 tools and 110 exercises.

## D-091. Ask three questions of any number is reworked, and Score the how and Diagnose the fall are exercises (Dec 26, 2026, David: "22. needs to be reworked. / 23. excercise" and "24 keep / 25 excercise")
- The calculator asked for a before, an after and a total, which is what nobody shows you. It's gone.
- The three questions are ones you can say out loud now: Compared with what? Who did you count? What else could explain it? There's a practice round for each, then four short boxes for a number of your own.
- The Three-O question about it matches.
- Diagnose the fall's steps now explain the four kinds in plain words, since the guide that did it is gone.
- The site now has 54 tools and 112 exercises.

## D-092. Three more exercises from Chapter 12 (Dec 26, 2026, David: "27 excercise / 28 keep / 29 excercise / 30 excercise")
- Do the regret math, Keep the hobby a hobby and Check the tube are exercises now. Dip or dead end? stays.
- The site now has 51 tools and 115 exercises.

## D-093. Respect the pain wall comes off, and Claude makes the exercise calls (Dec 26, 2026, David: "32 delete - liability scares me" and "From here on out if you think it should be an excercise than make it so. Just review the keeps here.")
- Respect the pain wall is cut and its address leads to Chapter 13. The Three-O question about knee pain is now one about sleep, and the Chapter 13 round of When Good Advice Collides is about being tired after work and needing a rest day. Nothing on the site sorts out pain any more. Don't bring it back.
- David's calls: Flub or Knievel?, Check all three legs and Yes, and are exercises. Go in curious, Say it back, Swap the pronouns, Have the conversation and Weigh both sides stay.
- Claude's calls under his rule: Keep it to two pizzas, The hallway check, Once a mistake and Say "I don't know" are exercises. The name or the steps already give the answer.
- Run a sleep audit has 13 checks, up from six ("Enhance this by add more to the checks"). They follow the book's list and the American Academy of Sleep Medicine's healthy sleep habits.
- The specific thank-you has six practice rounds, up from three, three before-and-after examples and shorter text ("can we add more examples and clean up the text"). A practice can have three rounds or more now.
- The site now has 43 tools and 122 exercises.

## D-094. Educate, then stop is a practice and nothing else (Dec 26, 2026, David: "41. Lots more scenarios would be good. Get rid of the text box questions the user inputs.")
- It has 12 practice rounds, up from three, and no text boxes.

## D-095. Reverse the risk is cut (Dec 26, 2026, David: "42 Keep / 43 delete / 44 keep / 45 keep / 46 Keep")
- Its address leads to Prepare for objections. Risk reversal stays on the laws page and points there too.
- The site now has 42 tools and 122 exercises.

## D-096. A fuller business in a box, and the AI checklist is an exercise (Dec 26, 2026, David: "47 Keep and add more / 48 excercise / 49keep / 50 keep / 51 keep / 52 keep")
- Build a business in a box has 18 checks, up from eight. The new ones cover what you sell, what good work looks like, opening and closing, bills, contracts, who does what, a new person's first week, what people can decide, unhappy customers and backups.
- Give it your rules, and verify everything is an exercise.
- The site now has 41 tools and 123 exercises.

## D-097. The tool review is done (Dec 26, 2026, David: "keep all but 58 and 59 are excercises.")
- Cover the people who count on you and Let them fall are exercises. The insurance page no longer works out a number. It has you write down what your family would need and take it to a licensed professional.
- Every tool on the site has now been called by David, or moved to an exercise under his standing rule (D-093). GREEAATT is still on hold.
- The site has 39 tools and 125 exercises.

## D-098. Stamps are remembered only if you ask, a panel that fills in, and levels at 6 and 9 (Dec 26, 2026, David: "can we create a way to keep the stamps on a browser cookie if the user opts in. Then build the full panel as they go. Lets also create levels for 6 and 9 badges.")
- Nothing about stamps is kept until the reader presses "Remember my stamps" on the Stamps page or at the end of the Big 3-0. Before that, stamps, notes, the name and the Big 3-0 place last only until they leave the page. "Stop remembering" clears what was kept.
- It uses the browser's own storage and not a real cookie. A cookie would be sent to the server with every page, which breaks "never sent to owolol," and it's too small for the notes. To the reader it works the same way.
- Stamps kept before this switch existed count as a yes, so nobody testing on staging loses theirs.
- The Stamps page has "Your panel": eleven squares that fill in the order the stamps were earned, in four groups that end at each level.
- Levels are Crew at 3, Mate at 6, First Mate at 9 and Skipper at 11. Mate and First Mate are Claude's placeholders, picked with the coordinator. David hasn't named them. They live in site/_data/badges.js.
- Privacy and Help say how it works now. Test: keepqa.mjs in website/source.

## D-099. The free pieces follow the book's new order (Dec 27, 2026, David, of the book: "should introduction come before how to read?" then "no cards. just make the switch")
- The book now runs Introduction, How to Read This Book, Pick Your Problem, Chapter 1. The site's free pieces are listed in that order on the home page, Free reading and Help, and each one's Next button follows it.
- The text of the three pieces is refreshed from the working documents. The Introduction no longer points back to How to Read This Book, and both now name the Judgment Gym.
- The order comes from free.py in website/source.

## D-100. Why Zebras Don't Get Ulcers joins The Quiver (Dec 27, 2026, David: "Add it to the list tier one and put it on list for chapter 6 and 13")
- Robert Sapolsky's book is in Tier 1 of My Curated List, so it is on The Quiver, under Mindset and getting better. The rack and the one line about it are Claude's and wait for David's read.
- It is on the learning list for Chapter 6. David took it off Chapter 13 minutes later ("skip 13 learning list take it off"), so Chapter 13 still has no list.

## D-101. A clarity pass over the games, exercises and tools (Dec 27, 2026, David: "do a check of all the games and excercises for clarity of language. Some read as unclear and I'd like them improved to be more clear as to the questions and the answers. No need for cards just fix them.")
- Every game question, answer and reason was read, and every exercise and tool page. About 190 lines were reworded. No right answer changed, no decision path changed, and nothing was added or cut.
- Most fixes swap a figure of speech for the plain thing it stands for: "the direction of the line" is "where things have been heading for months," "get low early" is "get ready early," "the nick" is "the small problem," "engine, frame and fuel" is "heart and lungs, strength and food."
- A tool's own name stays, and its page now says what the name means the first time it is used (flyer, cover, edge, flub, Knievel, requirement, catalyst, security blanket).
- Game answers that only made sense after reading the reason now stand without it. Second rounds in The Right Dose say what carried over from the first.
- GREEAATT is on hold and was not touched.

## D-102. The homebuying guide is previewed on staging (Dec 28, 2026, David: "Lets push this to staging.")
- The homebuying education site is a separate project. Its finished pages sit in `homebuying/` and open at `staging.owolol.com/homebuying/`, only to share the draft.
- It stays off the live owolol site, and no owolol page links to it. Its name, look and content rules are its own, so the owolol rules for copy don't apply inside that folder.
- Its name on the pages is Keylight (David, Dec 29, 2026: "Lets go with keylight"). It was Homebulb, a placeholder, before that.
- David, Dec 30, 2026: "I want to move homebuying to staging no password. No link goes on owolol menu." This ends the Dec 29 hold on the merge.

## D-103: The wave look on every tool and exercise page (Jan 1, 2027)
- David liked a style mock-up drawn for the judgment tool and said: "Lets apply this artistic style to all the tools."
- Every tool and exercise page now has a paper sky behind the title, a wave band, then cream cards with an ink outline on a navy sea. Step numbers are red seals. Buttons carry a red underline.
- The look is the same in light and dark mode. The styles are at the end of `site/assets/css/site.css`, and `sea: true` in `site/tool.njk` turns it on through `layouts/page.njk`.
- The wave band is `site/assets/img/wave-band.webp`, one wave cut from the book's Decision Loop color graphic so it repeats. The swirl he asked for ("Can we add a swirl to the wave at the top") is `site/_includes/swirl.svg`, set on one crest.
- Each tool has its own wave (David: "I wanted each tool to have slightly different wave and swirl"). The `waveStyle` filter in `eleventy.config.js` turns the tool's address into a wave height, where the crests fall, which crest carries the swirl, the swirl's size and which way the wave curls. The same tool always gets the same wave. The swirl is tied to a crest in the band's own units, which fixed it floating off the wave.
- This is a look change only. No tool wording changed.

## D-104: Each section has its own artwork (Jan 1, 2027)
- David asked for different artwork on the learning lists, the gym and stamps, so a reader knows where they are. Shown seven looks on one sheet, he said: "I like all accept chapters is boring. Redo that one."
- Built: Learning list (Mount Fuji on paper, blue accent, titles shown as search strings), the gym and its six games (the wing foiler on a dark ground), Stamps, Search (the whole Forward Roll sequence as one banner, his last word on it: "Just lay the full forward roll sequencee as one continuous banner"; David, same day: "Search needs a new one as it repeats the grahic. Lets use miyagi windsurfing," since the fisherman is already in the header) and Help (the paddler giving a hand up, on a blue ground).
- A page turns a look on with `look:` in its front matter. `lookShort: true` gives a shorter picture, used on the game pages. Styles are at the end of `site/assets/css/site.css`. Pictures are `site/assets/img/look-*.webp`.
- The gym and Help are dark in light and dark mode. The paper looks keep their picture in dark mode and the rest of the page follows the mode.
- Chapters (the list and each chapter page) uses the Great Wave from the cover on paper, with red seal numbers. He picked it from a second round: "A for chapters."
- Stamps is a wood board with a red double border, and only the inside of each stamp is white ("make the stamp backgound white," "just the area inside the stamp border," then "stamps is now done. good job"). The board is `look-wood.webp`, the approved drawing stacked with its mirror so it repeats down the page. The eleven stamp pictures in `site/assets/img/badges/` now have white insides everywhere they show. The page looks the same in light and dark mode.
- Whether exercises get a look apart from tools is his open call.

## D-105: The judgment tool is linked from the gym, on staging only (Jan 1, 2027)
- David: "lets add a link to the new judgement tool in the gym."
- The tool, Robots Argue, You Decide, is one page in `robots-argue/`, copied from the test version as it stood that day. It is served on staging only, like the homebuying preview, and the gym link shows on staging only. Going public needs his yes, a lawyer's read of its terms and a check of the name.
- Nothing typed there is saved or sent. The page loads no outside scripts. On owolol the download is made by the browser itself.
- When the tool changes, copy the new file over `robots-argue/index.html` and keep the short script at the top of its head that makes the download work.
- The search banner lost its six numbers the same day ("Let's remove the numbers"). The picture is `look-roll.webp`.

## D-106: The owl is the favicon.ico (Jan 1, 2027)
- David: "lets make the owl icon my favicon.ico. Go ahead and deploy."
- `site/favicon.ico` (16, 32 and 48 pixels) and `site/apple-touch-icon.png` (180 pixels, on sand, for phone home screens) are made from `site/assets/img/owl.svg`. Browsers that can use the SVG still do. If the owl changes, remake both.

## D-107: A guide for people's AI agents (Jan 1, 2027)
- David asked about the tools working "with peoples agents. like MUSE and Instinct and Grok" and picked "Yes, a guide for agents" on a card.
- `/llms.txt` lists every tool and exercise with when to use it, what it gives, the time it takes and its link, plus rules for the agent. It is built from the tool data by `site/llms.njk`, so it stays current by itself. It uses only words already on the site. Each page's head points to it.
- Readers don't see it in the menu. That keeps the Dec 8 call that readers never see AI on owolol.
- No connector or service was built. Nothing a person tells their agent reaches owolol.
- Test: `agent.mjs` in the project's website source folder opens every tool through the accessibility tree, fills it in and checks that it answers.

## D-108: Proofread of the whole site (Jan 1, 2027)
- David asked for "a full owolol tool check" for "typos, spelling, grammar etc. No content changes," and picked "Yes, all 24" on a card.
- All 24 are in, including two in Robots Argue, You Decide, copied over from its own source file.
- Spellings to keep: résumé, Frisbee, tax-deductible, real-life waves, U.S. No comma before the last "and" or "or" in a simple list.

## D-109: Search says which chapter has the answer (Jan 1, 2027)
- David wants the whole book to drive search and quizzes without the site giving the book away: "Search would only show a chapter and indicate the answer was there, but that to get it, they needed to purchase the book." And: "Be honest if the answer isn't actually in there, so that we don't, get people that are tricked into buying the book."
- The book's text isn't on the server at all. The site holds `site/_data/topics.json`, a list of what each chapter answers, in our own words, with the searches that should find it. This replaces the earlier idea of a locked folder with the full text. Search stays in the browser, so the privacy page still holds.
- A topic is on the list only if a whole section of the chapter is about it and gives an answer or something to do. A word in passing doesn't count.
- Search says "The answer is in the book" only if one topic covers every word that matters in the search. If it covers most of them, search names the part it can't promise. If not, it says no chapter clearly answers this.
- The Introduction, How to Read This Book and Chapter 1 link to the free pieces. Free tools still show under the chapter.
- A search about suicide, self-harm or abuse shows emergency help and never the book. Claude added this.
- Until the book is on sale the line says "The book isn't out yet." It is `bookLine` in `site/_data/site.js`. The final words are David's (see D-110).
- The six wave drawings on the Shape of a Life page now say "Real-life waves." The decision tool in the gym is now called The Decision Guide, at the same address, with David's two lines.

## D-110: An email when the book is out (Jan 1, 2027)
- David chose "Get an email when the book is out" for the line under a chapter in search. It reads "The book isn't out yet. Get an email when it is."
- The link opens the newsletter page with a third choice already ticked: one email when the book is on sale. It goes to its own list, so nobody gets the weekly or the monthly without picking them.
- It needs the Brevo account. Until that's set up, staging shows the preview, and the live site would show only "The book isn't out yet." with no link.

## D-111: 42 more quiz questions (Jan 1, 2027)
- David read all 42 and said "I liked all of them, so they're okay to move to the website." They're in Three-O and the Big 3-0, which now draw on 126 questions. Three-O repeats every 42 days.
- They come from the whole book, in our own words, for the chapters that had few questions. Chapter 22 has its first three.
- A question can name its own chapter when its tool belongs to another one.

## D-112: Contentment, not contentedness (Jan 1, 2027)
- David changed "contentedness" to "contentment" across the book, and the site matches, including the law now called Proximity to contentment.
- Search still finds the page for anyone who types the old word. The picture's file name and older entries in this log keep it too.
