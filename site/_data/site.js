import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// Short content hash for an asset, added to its URL so browsers and caches fetch the new file after each change.
const hashOf = (f) => createHash("sha1").update(readFileSync(new URL(`../assets/${f}`, import.meta.url))).digest("hex").slice(0, 10);

// The newsletter (D-069). The five values come from the form's Simple HTML code in Brevo (docs/runbook.md). No action: staging shows a preview and the live site shows nothing.
const newsletter = { action: "", field: "", weekly: "", monthly: "", book: "" };
if (newsletter.action && Object.values(newsletter).some((v) => !v)) throw new Error("newsletter in site.js has an empty value");

// Porchlight links on Let the house work for you (D-081). Paste an address and "Coming soon" becomes a link.
// Staging always shows the section. The live site shows it only when this is on, after the compliance check (docs/runbook.md).
const porchlight = { on: false, mortgage: "", homebuying: "" };

// SITE_ENV is "staging" unless the deploy sets it to "production".
// Staging is never indexed by search engines.
export default {
  name: "owolol",
  tagline: "Outwork. Outlearn. Outlast.",
  // The gym's name, used on every page (David, Dec 26, 2026). Change it here only.
  gym: "Judgment Gym",
  // Public contact address (David, Dec 25, 2026).
  contact: "happy@owolol.com",
  // Where shared links lead. Staging shares its own address, so a test link works before launch.
  url: process.env.SITE_ENV === "production" ? "https://owolol.com" : "https://staging.owolol.com",
  // Follow links. Paste each account's full address here when it exists. On the live site an empty one doesn't show.
  follow: [
    { name: "Facebook", url: "" },
    { name: "X", url: "" },
    { name: "Instagram", url: "" },
    { name: "YouTube", url: "" },
    { name: "TikTok", url: "" },
    { name: "LinkedIn", url: "" },
  ],
  // What search says under a chapter that has the answer (D-109). Change it here when the book goes on sale. While the newsletter is on, a link to the book email follows it (D-110).
  bookLine: "The book isn't out yet.",
  newsletter,
  porchlight,
  porchlightOn: porchlight.on || process.env.SITE_ENV !== "production",
  newsOn: Boolean(newsletter.action) || process.env.SITE_ENV !== "production",
  env: process.env.SITE_ENV || "staging",
  // Ads and affiliate links were approved in principle on Dec 7, 2026.
  // No ads at launch (D-018), so slots render nothing until this is true.
  adsEnabled: false,
  // Bookshop.org affiliate number (D-052). Empty means plain links with no "Paid" label. It changes every link in The Quiver.
  bookshopId: "",
  // PayPal hosted donate link (D-007), for example https://www.paypal.com/donate/?hosted_button_id=XXXX. Empty hides the button.
  donateUrl: "",
  buildTime: new Date().toISOString(),
  assetVersion: { css: hashOf("css/site.css"), js: hashOf("js/site.js"), search: hashOf("js/search.js"), bookmatch: hashOf("js/book-match.js"), threeo: hashOf("js/three-o.js"), badges: hashOf("js/badges.js"), checkin: hashOf("js/check-in.js"), judge: hashOf("js/judge.js"), worktool: hashOf("js/worktool.js"), big30: hashOf("js/big-3-0.js"), odds: hashOf("js/stack-the-odds.js"), toolbox: hashOf("js/toolbox.js"), collide: hashOf("js/collide.js"), gameend: hashOf("js/game-end.js"), nugget: hashOf("js/nugget.js"), weekly: hashOf("js/weekly.js"), foiler: hashOf("img/foiler.webp"), share: hashOf("img/share.jpg") },
};
