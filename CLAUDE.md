# owolol: rules for every session

## What this is
owolol is a free, community-improved wiki that turns the book Outwork, Outlearn, Outlast into a practical toolkit. The book is a snapshot in time; the wiki is where the toolkit lives and improves. The product is a gym for life skills: help people discover, learn, apply, reflect and share, not merely read. Each year the book is updated from approved wiki changes.

## Hard constraints
- Hosting: SiteGround StartUp shared hosting, its own account. PHP 8 and MySQL on the server. No Node.js, no long-running processes, no Docker on the server.
- Reading pages are static HTML built off the server (GitHub Actions) and uploaded over SSH/SFTP.
- No CMS. No third-party plugins on the server. Keep server dependencies to a minimum and pinned.
- No outbound email of any kind, including sign-in links and notices.
- No reader accounts. Only approved contributors and admins sign in. Reader progress and private reflections are local by default. Offer export, import and deletion without sign-in. No automatic upload of private notes.
- Ordinary toolkits, advice, reading pages and accessibility features must never be gated by scores or achievements. Personalized achievement certificates may be earned.
- Do not optimize for screen time, compulsory streaks, life scores or engagement at the expense of real-world application.
- Claude (the AI) is optional. Every Claude job has a manual path. The site launches with Claude off and must work fully with Claude off.
- Year-one budget is $500 including hosting. Anything that adds cost needs David's approval.
- Content in Git is the permanent public record. Every approved change is a commit with attribution.

## Content rules
- The name is owolol, always lowercase, even at the start of a sentence and in headings. Never use the site's old name.
- Never say how the book or the wiki content was written, in page copy, templates, about pages, contributor guides or governance text. AI as a topic the book teaches is fine.
- The book is the center. Sources, in order: the book; the teacher's own books and talks; peer-reviewed research; established quote-verification sources. Podcasts and blogs are pointers, not proof.
- No personal stories from the book appear on the wiki. Tool pages use plain, general examples.
- Wiki voice: practical, fact-based, plain, short sentences, second person. No humor in page copy. No flowery language.
- Tools assume the reader has not read the book. No humor and no phrases that only make sense from the book, in a tool's name, questions, answers or results (David, Dec 30, 2026).
- Never use em dashes in any copy, code comments shown to users, or docs. Use commas, colons or restructure.
- Math words are plain on the website: no italics (David, Dec 25, 2026). The printed book keeps its math italics, so never carry this rule back to the book. Book and chapter titles keep theirs.
- Every quote shows its verification status: Verified, Adapted from [person] (paired with the original), or Often credited to (unverified, marked ??).
- Off-limits: politics, religion, stock picks, market timing, recommended asset allocations. Money content is rules of thumb only.
- Health and fitness pages carry a "not medical advice, at your own risk" note. Money pages carry a "not financial advice" note.
- Never invent content. Use marked SAMPLE content until the final book is supplied.

## Security
- Admin sign-in requires an authenticator-app second factor.
- Passwords hashed with PHP's password_hash. Recovery codes hashed too.
- Real names and emails are private and stored apart from public data.
- Secrets live outside the web root. Never commit secrets.
- No file uploads from the public. No PHP execution in any data or asset folder.
- CSRF protection on every form, rate limits on every public write, prepared statements for every query.

## Working style
- The master build guide is docs/owolol - Instructions.md. Follow it.
- Build in phases and stop for David's approval after each.
- Log decisions in docs/decisions.md and keep docs/runbook.md current.
- Ask before adding dependencies, services or costs.
