// When Good Advice Collides. The date picks three scenarios. Nothing is scored, saved or sent.
(function () {
  var box = document.getElementById("collide"), list = JSON.parse(document.getElementById("collide-data").textContent);
  var EACH = 3, at = 0, missed = null, now = new Date(), day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  var from = day % (list.length / EACH) * EACH, set = list.slice(from, from + EACH);

  function add(parent, tag, html, cls) {
    var el = document.createElement(tag);
    if (html) el.innerHTML = html;  // Only text from this site's own build.
    if (cls) el.className = cls;
    parent.appendChild(el);
    return el;
  }

  // Two pieces of advice to pick from. label(i) is the small line under each one.
  function choose(x, fit, label, then) {
    var ul = add(box, "ul", "", "answers"), all = [];
    x.order.forEach(function (i) {
      var a = x.advice[i], small = label(i), b = all[i] = add(add(ul, "li"), "button", "<span><b>" + a + "</b>" + (small ? "<br>" + small : "") + "</span>");
      b.type = "button";
      b.addEventListener("click", function () {
        all.forEach(function (o, n) {
          o.disabled = true;
          if (n === fit) { o.className = "right"; add(o, "span", n === i ? "Your pick fits" : "Fits better", "mark"); }
          else if (n === i) { o.className = "picked"; add(o, "span", "Your pick", "mark"); }
        });
        if (i !== fit) missed = missed || x;
        then(i);
      });
    });
  }

  function why(html, button, go) {
    var w = add(box, "div", "", "why"), p = add(w, "p", html);
    p.tabIndex = -1;
    var next = add(w, "button", button, "btn");
    next.type = "button";
    next.addEventListener("click", function () { next.remove(); go(); });
    p.focus();
    return w;
  }

  function start(focus) {
    var x = set[at];
    x.order = Math.random() < 0.5 ? [0, 1] : [1, 0];  // Which advice comes first is a coin flip, and it stays put for the second question.
    box.textContent = "";
    add(box, "p", x.ch + " <span>" + (at + 1) + " of " + EACH + "</span>", "which");
    var h = add(box, "h2", x.q);
    h.tabIndex = -1;
    add(box, "p", "Both are good advice. What's your judgment call?", "ask");
    choose(x, x.fit, function () { return ""; }, function () { why("<b>The judgment call.</b> " + x.why, "Change one thing", function () { turn(x); }); });
    if (focus) h.focus();
  }

  function turn(x) {
    add(box, "p", "Now one thing is different", "which");
    var h = add(box, "h2", x.turn);
    h.tabIndex = -1;
    add(box, "p", "Does your judgment call change?", "ask");
    choose(x, x.fit2, function (i) { return i === x.fit ? "Stay with it" : "Switch"; }, function () {
      why((x.fit2 === x.fit ? "<b>The judgment call stays the same.</b> " : "<b>The judgment call changes.</b> ") + x.why2, "Use both", function () { both(x); });
    });
    h.focus();
  }

  // The last step: how the two pieces of advice work together.
  function both(x) {
    var w = why("<b>Use both.</b> " + x.both, at < EACH - 1 ? "Next one" : "Finish", function () { at += 1; if (at < EACH) start(true); else done(); });
    var last = w.lastChild;
    w.insertBefore(add(w, "p", "<span>Ask yourself</span> " + x.keep, "keep"), last);
    w.insertBefore(add(w, "p", 'Tool: <a href="/tools/' + x.tool[0] + '/">' + x.tool[1] + "</a>"), last);
    if (x.note) w.insertBefore(add(w, "p", x.note, "note"), last);
  }

  function done() {
    if (window.owololCount) window.owololCount("finished");
    box.textContent = "";
    var h = add(box, "h2", "That's enough for today.");
    h.tabIndex = -1;
    add(box, "p", "Three questions to keep:");
    var ul = add(box, "ul", "", "links");
    set.forEach(function (x) { add(ul, "li", "<b>" + x.keep + "</b>"); });
    var x = missed || set[day % EACH];
    window.owololEnd(box, { remember: x.both, tool: x.tool, ch: x.ch, note: x.note });
    h.focus();
  }

  box.hidden = false;
  start(false);
})();
