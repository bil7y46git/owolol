# Runbook

How owolol is built, deployed and handed over. Keep this current every phase.

## People
- Owner: David Wells.
- Successor steward: Haile Wells. Credentials are in LastPass with Emergency Access for Haile (C15).

## Build
- Node 22 and `npm ci`, then `npm run build` (writes `_site/`) and `npm run check` (contrast, em dash, noindex on staging).
- Local preview: `npm run serve`, then open http://localhost:8080.

## Deploy
Every push to `main` runs `.github/workflows/build-deploy.yml`: build, checks, then rsync to the SiteGround staging folder. Pull requests build and check but do not deploy.

### One-time setup: SiteGround SSH key and GitHub secrets
1. In SiteGround Site Tools for the owolol site, open Devs > SSH Keys Manager. Create a new key named `github-deploy`. SiteGround requires a password on it; save that password as SG_SSH_PASSPHRASE. Note the host name, username and port (SiteGround uses port 18765).
2. Create the staging folder. Suggested: add the subdomain `staging.owolol.com` in Domain > Subdomains. Its folder is usually `www/staging.owolol.com/public_html`.
3. In GitHub, open the repository's Settings > Environments, create an environment named `staging`, and add these secrets:
   - `SG_HOST`: the SSH host name from step 1
   - `SG_PORT`: `18765`
   - `SG_USER`: the SSH username
   - `SG_SSH_KEY`: the private key from step 1 (the whole text, including the BEGIN and END lines)
   - `SG_SSH_PASSPHRASE`: the password SiteGround made you set on the key
   - `SG_STAGING_PATH`: the folder from step 2, for example `www/staging.owolol.com/public_html`
   - `SG_KNOWN_HOSTS` (optional at first): after the first deploy, copy the host key line printed in the deploy log and save it here.
4. Re-run the latest workflow from the Actions tab. The deploy step should upload the site.

### Before the repo goes private
On GitHub's free plan a private repo ignores environment secrets, so the deploy would skip with a warning and staging would stop updating. GitHub Pro keeps them working. On the free plan:
1. In Settings > Secrets and variables > Actions, under Repository secrets, add SG_HOST, SG_PORT, SG_USER, SG_STAGING_PATH, SG_SSH_KEY and SG_SSH_PASSPHRASE with the same values as in `staging`. GitHub never shows a saved secret, so the values come from SiteGround. If the old key wasn't kept, make a new one in SSH Keys Manager.
2. Run the workflow. The build log should say "set" for each one.
3. Make the repo private, then run the workflow again and look for "Staging serves this build."

### If a deploy fails
- Read the failed step in the Actions tab. "Permission denied (publickey)" means the key or username is wrong. "Host key verification failed" means SG_KNOWN_HOSTS no longer matches; check with SiteGround before replacing it.

## Staging rules
- Every staging page carries a noindex tag, an orange "Staging site" banner, and robots.txt blocks all crawlers. `SITE_ENV=production` removes these at launch only.
- At launch, check that the live robots.txt lets visitors' AI agents in, then ask a real one (Muse, Instinct and Grok) to pick a tool and use it. If one is turned away, look at SiteGround's bot protection. The agents' guide is at /llms.txt (D-107).

## Not set up yet
- PHP API, database, backups and cron jobs (Phase 3). The suggestion box and the usage count are the only PHP so far, and their files are not backed up beyond SiteGround's own backups.
- Ads (see docs/decisions.md D-006).
- Donation button: set `donateUrl` in `site/_data/site.js` to the provider's hosted checkout link (D-007).

## Caching on staging
- Pages (.html) are sent with `Cache-Control: no-cache`, so the SiteGround page cache and browsers fetch the new copy after each deploy (`site/.htaccess`).
- CSS and JS links carry a content hash (`site.css?v=...`), so a changed file always gets a new URL.
- After each upload the deploy checks that staging serves the new build. SiteGround refuses purge requests from the deploy, so it cannot clear the cache itself. The footer shows the build time, so you can compare it with the deploy time.
- If the deploy log warns that staging is stale: in Site Tools, open Speed, then Caching, and flush the Dynamic Cache. If it is still stale, check SG_STAGING_PATH.

## Updating the free pieces
The text of the Introduction, How to Read This Book and Chapter 1 is in `site/_includes/free/`. It is made from the book's working documents, not edited by hand. Export each document as .docx, run `free.py` (kept with the project files, in website/source) with this repo's path and the three files, then build, check and push. The same run updates the section lists in `site/_data/free.json`.

## The usage count
- **Read it:** SiteGround Site Tools > Site > File Manager. Open the site's folder, then `owolol-private`, then `counts`. There is one table a month, such as `counts-2027-02.csv`, and it opens in Excel. Each line is what happened, the page and how many times.
- `visit` is a page opened, `used` is a tool someone started, `finished` is a game played to the end and `no-results` is a search that found nothing.
- It can't tell people apart, so 100 visits could be 100 people or one. Robots that run a browser can add a few.
- Your own visits count too. Turn on "Do Not Track" or "Global Privacy Control" in your browser to stay out of it.
- Every deploy asks `/count/add.php?check=1` if it can save. If it can't, check that the site's folder lets PHP make `owolol-private/counts`.
- To turn it off, take the last block out of `site/assets/js/site.js`, and update `/privacy/` and the home page line.

## The suggestion box
- **Read the ideas:** SiteGround Site Tools > Site > File Manager. Open the site's folder (`staging.owolol.com` or `owolol.com`), then `owolol-private`, then `suggestions`. There is one text file a month. Staging and the live site have separate boxes.
- **Delete an idea:** edit that month's file. If someone asks for theirs to be removed, search for their words.
- **Never** move `owolol-private` into `public_html`, and never copy its files into this repo. Both are public.
- `form-key` signs the form. If it is deleted, a new one is made and any half-finished form has to be sent again. `limits.json` counts ideas to stop spam and can be deleted at any time.
- Every deploy asks `/suggestion-box/send.php?check=1` if the box can save. To send one real test idea, run the workflow by hand and tick "Send a test idea."

## Search and the book
- `site/_data/topics.json` is made by `topics.py` from `book-topics.txt`. Both are kept with the project files, in website/source, because the text file names the book's sections. Don't edit the JSON by hand.
- After a chapter changes: export the chapters again, turn them into text with `booktext.py`, then run `topics.py` with the chapter folder, `book-topics.txt` and the path of `topics.json`. It stops if a section is gone or too short.
- To add a topic, read the section first. It has to answer the search, not just mention it.
- Test with `booksearch.mjs` (searches that should and shouldn't match) and `booksearch-ui.mjs` (the page itself).
- When the book is on sale, change `bookLine` in `site/_data/site.js`, take out the email link and add the link to buy it in `showBook` in `site/assets/js/search.js`.

## The back door check
The site must never give the book away. `backdoor.py` (kept with the project files, in website/source) counts how much of each chapter this repo repeats word for word. Run it before a deploy that adds words, with this repo's path and a folder of the chapters. Never put the chapters in this repo, because it is public.

## Taking out Stack the Odds
1. Delete `site/stack-the-odds.njk`, `site/_data/stackodds.js` and `site/assets/js/stack-the-odds.js`, and the `odds:` entry in `site/_data/site.js`.
2. In `site/_data/chapters.js`, remove `odds` from GAMES and give Chapter 2 another game.
3. Remove its card in `site/play.njk`, its line in `site/help.njk`, its search entry in `eleventy.config.js`, and change five games to four in `site/index.njk` and `site/explore.njk`.

## Reading paths
The paths in `site/_data/paths.js` match the Pick Your Path page in the book. Change both together. The build stops if a chapter is on no path.

## Changing a tool page
- Name, idea, "Use it when" and related tools: `site/_data/tools.json`.
- The twelve pages under "Start here" on the Toolbox page: `site/_data/first.js`.
- Search reads the steps in `content/tools`. Never put the book's toolkit wording in `tools.json`. The build stops if a "how" field comes back.
- Steps, example, right dose and "Your turn": `content/tools/ch*.js`. The parts you can use are listed in `content/tools/kit.js`.
- Exercises: `content/tools/exercises.js`, one "Go do it" line each. A page has a "Your turn" or a "Go do it," never both. To turn an exercise back into a tool, delete its line there and give it a `turn` in `content/tools/ch*.js`.
- To test every tool after a change: build, then run `node toolqa.mjs` (in the project's website/source folder) from the repo.
- Tools folded into another one: `content/tools/folds.js`. Each needs a line in `site/.htaccess` so its old address still works.
- Laws and books: `content/tools/shelf.js`.
- Starting points on Toolbox by need: `site/_data/starts.js`.
- Practice rounds: `content/tools/practice.js`. The reply that fits is always written first. The page moves it.
- The time filter reads the Time line on each tool. Start it with a length, such as "10 minutes to plan." Anything else counts as "Longer, or as you go."
- Scenarios for When Good Advice Collides: `site/_data/collide.js`. Each one carries its own "use both" line. Keep the count a multiple of three.
- Then run `npm run build` and `npm run check`.

## The contact address
`happy@owolol.com` is printed on the About, Help, Privacy and Terms pages. Make the mailbox before launch in SiteGround Site Tools > Email > Accounts, on owolol.com, then send it a test note. To change the address, edit `contact` in `site/_data/site.js`.

## Learning list
- The page is built from `site/_data/learning.json`, which comes from the learning lists in the live Toolkits doc.
- To refresh it: export the Toolkits doc as markdown and run `python3 -I learning.py <repo> <file.md>` (kept with the other source scripts in the project's website folder). Then build and check. The build stops if a tool names a book that isn't on any list.

## The Quiver
- The books are in `site/_data/quiver.js`: the Tier 1 books in My Curated List, the list at the back of the book. When that list changes, change this one.
- **Turn on paid links:** when Bookshop.org gives David an affiliate number, put it in `bookshopId` in `site/_data/site.js`. Every link changes, each one says "Paid," and the notes on the page and the privacy page appear. Then click one link on staging and check that Bookshop.org shows owolol as the affiliate.
- Twice a year, click the links. A new edition gets a new number, and an old one can show as unavailable.

## The newsletter
- **Set up Brevo:** make three lists, Weekly, Monthly and Book. Turn on anonymous tracking (Settings, Default settings, Tracking). Verify owolol.com as the sending domain. Make a signup form with an email field and a multi-list block with all three lists shown as checkboxes, and set it to double opt-in. Make a profile update form with the same block, and link it in every issue so readers can switch.
- **Turn it on:** open the form's Simple HTML code. Copy the form's `action`, the checkbox `name`, and the three checkbox values into `newsletter` in `site/_data/site.js`. Check that the email and hidden field names match `site/newsletter.njk`. Build, check and push. Then sign up on staging with a test address, pick all three, confirm, switch and unsubscribe.
- **Send:** write the issue in Brevo, send it to one list, and schedule it. The free plan sends 300 emails a day, so a list past 300 readers needs a paid plan.
- **The book email:** send one issue to the Book list on the day the book is on sale, with the link to buy it. Send that list nothing else. Then take the third checkbox out.
- **Turn it off:** empty the `action`. The live site drops the page and every link to it.
- US law (CAN-SPAM) requires a postal address in every issue. A post office box is fine.

## Porchlight links
The section is on `/tools/let-the-house-work-for-you/`. Its settings are `porchlight` in `site/_data/site.js`.
1. Have Porchlight's compliance person approve the wording, the disclosure and any license details that must show.
2. Paste the two addresses into `mortgage` and `homebuying`. An empty one says "Coming soon."
3. Set `on: true` to show the section on the live site. Staging always shows it.

## The homebuying guide preview
- `homebuying/` holds a finished copy of the homebuying education site from Porchlight, for showing people on staging. It opens at `staging.owolol.com/homebuying/`. No owolol page links to it.
- The build copies the folder as it is, and only when `SITE_ENV` is not `production`, so it never reaches the live site.
- **Never edit these files here.** They are made by the homebuying site's own build. To update them, replace the whole folder with a new copy, then build, check and push.
- Since Dec 30, 2026 the copy is the current draft as one page, with addresses such as `/homebuying/#calculator`. The site editor page, code comments and the draft's own helper scripts are taken out, and share buttons and newsletter sign-up are off.
- Every page has a noindex tag and a draft notice. Staging has no password, so anyone with the address can open it.
- **To take it down:** delete the folder and its line in `eleventy.config.js`, then push. The next deploy removes it from the server.

## Share and Follow
- **Turn on a Follow link:** paste the account's full address into `follow` in `site/_data/site.js`, then build, check and push. Staging shows "(coming)" next to an account with no address. The live site hides it.
- **After launch, test the preview:** Facebook, X and LinkedIn can only read public pages. Once owolol.com is open, put a tool page's address into Facebook's Sharing Debugger, LinkedIn's Post Inspector and a draft post on X, and check the picture and the words.

## Stamps and what the browser remembers
- Nothing is kept until a reader presses "Remember my stamps" (D-098). The switch is the `owolol-keep` entry in the browser's storage. Stamps and notes are in `owolol-badges`, and the Big 3-0 place is in `owolol-big30`.
- To rename a level or move it, change `titles` in `site/_data/badges.js`. The panel, the count line and the page text follow.
- If you add anything else the browser remembers, put it behind the same switch and add it to the Privacy page first.
- After a change, run `node keepqa.mjs` from the repo (the script is in the project's website/source folder).
