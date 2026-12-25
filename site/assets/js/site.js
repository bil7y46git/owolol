// Light/dark toggle. The choice is stored only in this browser.
(function () {
  var btn = document.querySelector(".theme-toggle");
  if (!btn) return;
  var root = document.documentElement;
  function isDark() {
    if (root.dataset.theme) return root.dataset.theme === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function label() { btn.textContent = isDark() ? "Light mode" : "Dark mode"; }
  label();
  btn.addEventListener("click", function () {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("sp-theme", root.dataset.theme); } catch (e) {}
    label();
  });
})();

// A link such as /problems/#busy opens that problem.
(function () {
  function openTarget() {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView(); }
  }
  openTarget();
  window.addEventListener("hashchange", openTarget);
})();

// Today's tool on the home page. The date picks it, so everyone sees the same one.
(function () {
  var card = document.querySelector("[data-todays-tool]"), data = document.getElementById("daily-tools");
  if (!card || !data) return;
  var list = JSON.parse(data.textContent), now = new Date();
  var t = list[Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5) % list.length];
  card.href = "/tools/" + t[0] + "/";
  card.querySelector("strong").textContent = t[1];
  card.querySelector("strong + span").textContent = t[2];
})();

// Counts how the site is used, in monthly totals. No cookie, no address, nothing about who (see /privacy/).
(function () {
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl || navigator.webdriver) return;
  var sent = {};
  window.owololCount = function (what) {
    if (sent[what]) return;  // Once for each page opened.
    sent[what] = true;
    try { fetch("/count/add.php", { method: "POST", body: new URLSearchParams({ what: what, page: location.pathname }), credentials: "omit", keepalive: true }).catch(function () {}); } catch (e) {}
  };
  window.owololCount("visit");
  var turn = document.querySelector(".turn");
  if (turn) ["input", "click"].forEach(function (e) { turn.addEventListener(e, function (ev) { if (ev.target.closest("button, input, textarea, select")) window.owololCount("used"); }); });
})();

// Share this. A phone opens its own share menu. Anywhere else the links open, and Copy link works.
(function () {
  var box = document.querySelector(".share");
  if (!box) return;
  var d = box.dataset, copy = box.querySelector(".copy-link"), said = box.querySelector("[role=status]");
  if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
    box.querySelector("summary").addEventListener("click", function (e) {
      if (box.open) return;
      e.preventDefault();
      navigator.share({ title: d.title, text: d.text, url: d.url }).catch(function (err) { if (err.name !== "AbortError") box.open = true; });
    });
  }
  function byHand() { said.textContent = "Copy this address: " + d.url; }
  copy.hidden = false;
  copy.addEventListener("click", function () {
    if (!navigator.clipboard) return byHand();
    navigator.clipboard.writeText(d.url).then(function () { said.textContent = "Copied. Paste it anywhere."; }, byHand);
  });
})();
