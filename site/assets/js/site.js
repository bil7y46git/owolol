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
