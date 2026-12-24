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
