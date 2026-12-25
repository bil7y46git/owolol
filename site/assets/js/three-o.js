// Three-O. The date picks today's three questions. Nothing is scored, saved or sent.
(function () {
  var box = document.getElementById("three-o");
  var data = JSON.parse(document.getElementById("three-o-data").textContent);
  var now = new Date();
  var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  var set = data.days[day % data.days.length];
  var nudge = data.nudges[day % data.nudges.length];
  var at = 0;

  // The questions come from this site's own build, so they're safe to use as HTML.
  function add(parent, tag, html, cls) {
    var el = document.createElement(tag);
    if (html) el.innerHTML = html;
    if (cls) el.className = cls;
    parent.appendChild(el);
    return el;
  }

  function ask(focus) {
    var x = set[at];
    box.textContent = "";
    add(box, "p", x.o + " <span>" + (at + 1) + " of 3</span>", "which");
    var h = add(box, "h2", x.q);
    h.tabIndex = -1;
    var list = add(box, "ul", "", "answers");
    // The answers go up in a different order each time, so the place never gives it away.
    var order = x.answers.map(function (a, i) { return i; });
    for (var n = order.length - 1; n > 0; n--) { var j = Math.floor(Math.random() * (n + 1)), t = order[n]; order[n] = order[j]; order[j] = t; }
    var buttons = [];
    order.forEach(function (i) {
      var b = buttons[i] = add(add(list, "li"), "button", x.answers[i]);
      b.type = "button";
      b.addEventListener("click", function () { answer(i, buttons); });
    });
    if (focus) h.focus();
  }

  function answer(i, buttons) {
    var x = set[at];
    buttons.forEach(function (b, n) {
      b.disabled = true;
      if (n === x.right) { b.className = "right"; add(b, "span", "Good answer", "mark"); }
      else if (n === i) { b.className = "picked"; add(b, "span", "Your answer", "mark"); }
    });
    var why = add(box, "div", "", "why");
    var p = add(why, "p", (i === x.right ? "<b>Yes.</b> " : "<b>Not quite.</b> ") + x.why);
    p.tabIndex = -1;
    add(why, "p", 'Tool: <a href="/tools/' + x.tool[0] + '/">' + x.tool[1] + "</a><br>From " + x.ch);
    if (x.note) add(why, "p", x.note, "note");
    var next = add(why, "button", at < 2 ? "Next question" : "Finish", "btn");
    next.type = "button";
    next.addEventListener("click", function () { at += 1; if (at < 3) ask(true); else done(); });
    p.focus();
  }

  function done() {
    if (window.owololCount) window.owololCount("finished");
    box.textContent = "";
    var h = add(box, "h2", "That's enough for today. Go use one.");
    h.tabIndex = -1;
    var list = add(box, "ul", "", "links");
    set.forEach(function (x) { add(list, "li", '<a href="/tools/' + x.tool[0] + '/">' + x.tool[1] + "</a> <span>" + x.o + "</span>"); });
    var n = add(box, "div", "", "nudge");
    add(n, "p", "<b>" + nudge[0] + "</b> " + nudge[1]);
    add(box, "p", 'Did one for real? <a href="/stamps/">Earn a stamp</a>.');
    h.focus();
  }

  box.hidden = false;
  ask(false);
})();
