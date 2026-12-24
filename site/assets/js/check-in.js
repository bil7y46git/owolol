// Life check-in. Shows the one or two lowest areas, each with a tool. No total. Nothing is saved or sent.
(function () {
  var form = document.getElementById("check-in"), out = document.getElementById("check-in-result");
  function add(parent, tag, text) { var el = document.createElement(tag); el.textContent = text; parent.appendChild(el); return el; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var rated = Array.prototype.slice.call(form.querySelectorAll("fieldset")).map(function (f) {
      var on = f.querySelector("input:checked");
      return on && { area: f.dataset.area, tool: f.dataset.tool, name: f.dataset.name, n: Number(on.value) };
    }).filter(Boolean).sort(function (a, b) { return a.n - b.n; });
    out.textContent = "";
    out.hidden = false;
    var low = rated.filter(function (x) { return x.n <= 3; });
    if (!rated.length) add(out, "h2", "Rate at least one question first.");
    else if (!low.length) {
      add(out, "h2", "Nothing needs your attention right now.");
      add(out, "p", "Keep doing what you're doing. Come back in about three months.");
    } else {
      // Show two at most, unless more than two are tied for lowest. Then say so and let the reader choose.
      var tied = low.filter(function (x) { return x.n === low[0].n; }), show = tied.length > 2 ? tied : low.slice(0, 2);
      if (tied.length <= 2 && low.length > 2 && low[1].n === low[2].n) show = low.slice(0, tied.length);
      add(out, "h2", show.length > 1 ? "Look at these next" : "Look at this next");
      if (show.length > 2) add(out, "p", "These came out the same. Start with the one that matters most to you.");
      var list = add(out, "ul", "");
      list.className = "links";
      show.forEach(function (x) {
        var li = add(list, "li", x.area + ": "), a = add(li, "a", x.name);
        a.href = "/tools/" + x.tool + "/";
      });
      add(out, "p", "Pick one tool and try it this week. Come back in about three months.");
    }
    out.focus();
  });
})();
