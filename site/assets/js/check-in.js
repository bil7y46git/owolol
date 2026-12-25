// Life check-in. Shows the one or two lowest areas, each with a tool. No total. Nothing is saved or sent.
(function () {
  var form = document.getElementById("check-in"), out = document.getElementById("check-in-result");
  function add(parent, tag, text) { var el = document.createElement(tag); el.textContent = text; parent.appendChild(el); return el; }
  // One focus, one tool, one action, to print or copy by hand. Gone when the page closes.
  function plan(list) {
    var box = document.createElement("div"), said, card = document.getElementById("certificate");
    box.className = "quarter";
    add(box, "h3", "Pick one for the next three months");
    var l = add(box, "label", "My focus"), pick = add(box, "select", "");
    l.htmlFor = pick.id = "focus";
    list.forEach(function (x, i) { add(pick, "option", x.area).value = i; });
    var tool = add(box, "p", "");
    function show() { var x = list[pick.value]; tool.textContent = "Start with "; var a = add(tool, "a", x.name); a.href = "/tools/" + x.tool + "/"; tool.append("."); }
    pick.addEventListener("change", show); show();
    l = add(box, "label", "One thing I'll do this week"); var act = add(box, "input", ""); act.type = "text"; act.maxLength = 160; act.autocomplete = "off";
    l.htmlFor = act.id = "action";
    var b = add(box, "button", "Print it"); b.type = "button"; b.className = "btn";
    said = add(box, "p", ""); said.setAttribute("role", "status");
    b.addEventListener("click", function () {
      if (!act.value.trim()) { said.textContent = "Write one thing you'll do first."; act.focus(); return; }
      said.textContent = "";
      var x = list[pick.value], next = new Date(); next.setDate(1); next.setMonth(next.getMonth() + 3);
      card.textContent = "";
      add(card, "h2", "My next three months");
      [["My focus", x.area], ["My tool", x.name + ", owolol.com/tools/" + x.tool], ["This week I'll", act.value.trim()], ["I'll check in again in", next.toLocaleDateString(undefined, { month: "long", year: "numeric" })], ["What changed?", ""]].forEach(function (r) { var p = add(card, "p", ""); add(p, "b", r[0]); add(p, "span", r[1]); });
      window.print();
    });
    add(box, "p", "Put it where you'll see it. Bring it to your next check-in and write down what changed.");
    out.appendChild(box);
  }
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
    }
    if (rated.length) plan(low.length ? low : rated);
    out.focus();
  });
})();
