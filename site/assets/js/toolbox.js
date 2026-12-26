// The Toolbox filters: need, time and format. The choices go in the page address, so a filtered list can be shared.
(function () {
  var form = document.getElementById("filters"), box = document.querySelector(".toolbox");
  if (!form || !box) return;
  var picks = ["need", "time", "format"].map(function (n) { return form.elements[n]; });
  var status = form.querySelector(".filters-count"), clear = form.querySelector("[type=reset]");
  var chapters = Array.prototype.slice.call(box.querySelectorAll("details")), was = null;
  chapters.forEach(function (d) { d.dataset.all = d.querySelector("summary > span").textContent; });

  var items = Array.prototype.slice.call(box.querySelectorAll("li"));
  function fits(li, i, value) { // i and value try one choice without picking it
    var v = picks.map(function (s, n) { return n === i ? value : s.value; }), need = v[0], time = v[1], format = v[2], m = Number(li.dataset.mins);
    return (!need || (" " + li.dataset.need + " ").indexOf(" " + need + " ") > -1) &&
      (!time || (time === "more" ? !m || m > 30 : m && m <= Number(time))) &&
      (!format || li.dataset.format === format);
  }

  function apply(first) {
    var on = picks.some(function (s) { return s.value; }), seen = {};
    if (on && !was) was = chapters.map(function (d) { return d.open; });
    chapters.forEach(function (d, i) {
      var n = 0;
      Array.prototype.forEach.call(d.querySelectorAll("li"), function (li) {
        li.hidden = on && !fits(li);
        if (!li.hidden) { n += 1; seen[li.querySelector("a").getAttribute("href")] = 1; }
      });
      d.hidden = !n;
      if (on) d.open = n > 0; else if (was) d.open = was[i];
      d.querySelector("summary > span").textContent = on ? n + (n === 1 ? " fits" : " fit") : d.dataset.all;
      Array.prototype.forEach.call(d.querySelectorAll("h4"), function (h) { h.hidden = !h.nextElementSibling.querySelector("li:not([hidden])"); });
    });
    if (!on) was = null;
    Array.prototype.forEach.call(box.querySelectorAll(".part"), function (p) { p.hidden = !p.querySelector("details:not([hidden])"); });
    var total = Object.keys(seen).length;
    status.textContent = !on ? "" : total ? total + (total === 1 ? " fits." : " fit.") : "Nothing fits all of that. Take one filter off.";
    clear.hidden = !on;
    document.body.classList.toggle("filtered", on);
    // Grey out the choices that would leave nothing.
    picks.forEach(function (s, i) {
      Array.prototype.forEach.call(s.options, function (o) { o.disabled = !!o.value && !items.some(function (li) { return fits(li, i, o.value); }); });
    });
    if (first) return;
    var q = picks.filter(function (s) { return s.value; }).map(function (s) { return s.name + "=" + encodeURIComponent(s.value); }).join("&");
    history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
  }

  var asked = new URLSearchParams(location.search);
  picks.forEach(function (s) { var v = asked.get(s.name); if (v && Array.prototype.some.call(s.options, function (o) { return o.value === v; })) s.value = v; });
  form.addEventListener("change", function () { apply(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  form.addEventListener("reset", function () { setTimeout(function () { apply(); picks[0].focus(); }); });
  form.hidden = false;
  apply(true);
})();
