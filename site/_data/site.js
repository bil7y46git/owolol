import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// Short content hash for an asset, added to its URL so browsers and caches fetch the new file after each change.
const hashOf = (f) => createHash("sha1").update(readFileSync(new URL(`../assets/${f}`, import.meta.url))).digest("hex").slice(0, 10);

// SITE_ENV is "staging" unless the deploy sets it to "production".
// Staging is never indexed by search engines.
export default {
  name: "owolol",
  tagline: "Outwork. Outlearn. Outlast.",
  // Public contact address (David, Dec 25, 2026).
  contact: "happy@owolol.com",
  env: process.env.SITE_ENV || "staging",
  // Ads and affiliate links were approved in principle on Dec 7, 2026.
  // No ads at launch (D-018), so slots render nothing until this is true.
  adsEnabled: false,
  // PayPal hosted donate link (D-007), for example https://www.paypal.com/donate/?hosted_button_id=XXXX. Empty hides the button.
  donateUrl: "",
  buildTime: new Date().toISOString(),
  assetVersion: { css: hashOf("css/site.css"), js: hashOf("js/site.js"), search: hashOf("js/search.js"), threeo: hashOf("js/three-o.js"), badges: hashOf("js/badges.js"), checkin: hashOf("js/check-in.js"), judge: hashOf("js/judge.js"), worktool: hashOf("js/worktool.js"), big30: hashOf("js/big-3-0.js"), odds: hashOf("js/stack-the-odds.js"), toolbox: hashOf("js/toolbox.js"), collide: hashOf("js/collide.js"), nugget: hashOf("js/nugget.js"), weekly: hashOf("js/weekly.js"), foiler: hashOf("img/foiler.webp") },
};
