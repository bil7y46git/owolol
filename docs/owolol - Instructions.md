# owolol - Instructions

The master build guide for owolol. Plain and short. Updated Dec 26, 2026.

A copy lives in the site repo at `docs/owolol - Instructions.md`. Keep the two in sync. When they differ, this project folder copy wins, then copy it to the repo.

## What owolol is

- owolol is the free companion wiki to the book *Outwork, Outlearn, Outlast* by David Wells, at owolol.com.
- The name is an acronym of the book title: OWO (Outwork, Outlearn, Outlast) plus LOL.
- The wiki exists to institutionalize the book's lessons and improve them through community contributions.
- The book is a snapshot in time. The wiki is where the toolkit lives and improves. Each year the book is updated from approved wiki changes.
- It is a gym for life skills: help people discover, learn, apply, reflect and share, not merely read.

### The two key features (David, Dec 26, 2026)

"owolol - a gym for developing judgment. Lets capture that as a key feature of the site. One is information sharing and education and then the gym is the other key feature."

1. **Learn.** Information sharing and education: Solve a problem, tools, chapters, paths, ideas that travel, laws, teachers, learning list, The Quiver, free reading.
2. **Judgment Gym.** A gym for developing judgment: the six games and the stamps, at `/gym/`.

The name is Judgment Gym, without "the," spelled "judgment" (David, Dec 26: "I like calling it The Judgement Gym and would consider dropping the"). The menu says Gym.

Every new page belongs to one of the two. A gym page asks the reader to make a call. A learning page helps them make a better one. The happiness lead stays at the top of the home page, above both.

## Settled rules (do not reopen)

1. The name is owolol, always lowercase. This holds at the start of a sentence and in headings. The old name is retired everywhere, including file names and logs.
2. Never say how the book or the wiki content was written. This covers the book and all public wiki content: page templates, about pages, contributor guides and governance text. AI as a subject the book teaches stays. Private working records stay internal and never go into public content.
3. Lowercase applies to current and public files. Dated log entries and old mockups keep the spelling they had.

## Style rules

- Plain, crisp, practical. Short sentences. Second person on wiki pages.
- No em dashes anywhere. Use commas, colons or restructure.
- No flowery language. No humor in page copy.
- Math words are plain on the website, no italics (David, Dec 25, 2026). The printed book keeps its math italics.
- Every quote shows its status: Verified, Adapted from [person] (with the original), or Often credited to (unverified, marked ??).

## Content rules

- The book is the center. Sources in order: the book; the teacher's own books and talks; peer-reviewed research; established quote-verification sources. Podcasts and blogs are pointers, not proof.
- No personal stories from the book on the wiki. Tool pages use plain, general examples.
- Off-limits: politics, religion, stock picks, market timing, recommended asset allocations.
- Money pages: high-level concepts and rules of thumb only, with a "not financial advice" note.
- Health and fitness pages: a "not medical advice, at your own risk" note.
- Never invent content. Mark sample content SAMPLE until the final text is in.

## Product limits

- Hosting: SiteGround StartUp shared hosting, PHP 8 and MySQL. No Node.js, no long-running processes, no Docker on the server.
- Reading pages are static HTML built in GitHub Actions and uploaded over SSH.
- No CMS. No third-party server plugins. No outbound email.
- No reader accounts. Reader progress and private notes stay in the reader's browser, with export, import and delete.
- Never gate tools, advice, reading pages or accessibility features behind scores or achievements.
- Do not optimize for screen time, forced streaks or life scores.
- The optional Claude features (spec C8) launch switched off. The site must work fully with them off.
- Year-one budget: $500 including hosting. Any added cost needs David's approval.
- Every approved change is a Git commit with attribution.

## Key decisions so far

- Daily game: Three-O, one question per O (Outwork, Outlearn, Outlast). Yearly tournament: The Big Three-O. The Five-O tie-in is dropped.
- Look: "The Wave", taken from the final book cover. Hokusai's Great Wave, navy, sand and stamp red, Shippori Mincho headings, Slackey for the three outs, Inter body text, OWO LOL stamp as the logo (D-017).
- Book decisions carried over on Dec 24: five parts, the three outs, free reading, weekly picks and life check-in (D-018).
- Money: no ads at launch, an ad network later, Bookshop.org links labeled "Paid", PayPal donate button. Gifts are never called tax deductible.
- Successor: Haile Wells, through LastPass Emergency Access.
- Full log: `docs/decisions.md` in the site repo.

## Source files

- Build spec: `owolol - Master Build Prompt.md` in this folder. Later decisions in the log win over it.
- Chapter notes: `book-notes/` in this folder (private working notes).
- Rules for build sessions: `CLAUDE.md` in the site repo.

## How we work

- Build in phases. Stop for David's approval after each.
- Log decisions in `docs/decisions.md`. Keep `docs/runbook.md` current.
- Ask before adding dependencies, services or costs.
