// SITE_ENV is "staging" unless the deploy sets it to "production".
// Staging is never indexed by search engines.
export default {
  name: "Successapedia",
  tagline: "Outwork. Outlearn. Outlast.",
  env: process.env.SITE_ENV || "staging",
  // Ads and affiliate links were approved in principle on Dec 7, 2026.
  // The ad network is not chosen yet, so slots render nothing until this is true.
  adsEnabled: false,
  // PayPal hosted donate link (D-007), for example https://www.paypal.com/donate/?hosted_button_id=XXXX. Empty hides the button.
  donateUrl: "",
  buildTime: new Date().toISOString(),
};
