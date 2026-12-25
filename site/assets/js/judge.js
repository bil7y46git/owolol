// The Right Dose and Dip or Dead End. The date picks five situations. Nothing is scored, saved or sent.
(function () {
  var box = document.getElementById("judge"), list = JSON.parse(document.getElementById("judge-data").textContent);
  var dose = box.dataset.game === "dose", EACH = 5, at = 0, missed = null;
  var calls = dose ? ["Too little", "The right dose", "Too much"] : ["Push through", "Adapt", "Quit smartly"];
  var hints = ["More effort is making it better.", "The goal still makes sense. The way you're doing it doesn't.", "More effort won't change it."];
  var now = new Date(), day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  var from = day % Math.floor(list.length / EACH) * EACH, set = list.slice(from, from + EACH);

  function add(parent, tag, html, cls) {
    var el = document.createElement(tag);
    if (html) el.innerHTML = html;  // Only text from this site's own build.
    if (cls) el.className = cls;
    parent.appendChild(el);
    return el;
  }

  // The Right Dose asks twice: once as it stands, then with one thing changed.
  function ask(focus, turned) {
    var one = set[at], x = turned ? { q: one.turn, right: one.right2, why: one.why2, tool: one.tool, ch: one.ch, note: one.note, what: one.what, turned: true } : one;
    box.textContent = "";
    if (turned) add(box, "p", "Before: " + one.q, "note");
    add(box, "p", (turned ? "Now one thing is different" : x.what || "The judgment call") + " <span>" + (at + 1) + " of " + EACH + "</span>", "which");
    var h = add(box, "h2", x.q);
    h.tabIndex = -1;
    add(box, "p", dose ? (turned ? "Did the right dose move? Move the red dot." : "Is that too little, the right dose or too much? Move the red dot.") : "What's your judgment call?", "ask");
    if (dose) slider(x); else buttons(x);
    if (focus) h.focus();
  }

  function buttons(x) {
    var ul = add(box, "ul", "", "answers"), all = calls.map(function (c, i) {
      var b = add(add(ul, "li"), "button", "<span><b>" + c + "</b><br>" + hints[i] + "</span>");
      b.type = "button";
      b.addEventListener("click", function () {
        all.forEach(function (o, n) {
          o.disabled = true;
          if (n === x.right) { o.className = "right"; add(o, "span", "Good call", "mark"); }
          else if (n === i) { o.className = "picked"; add(o, "span", "Your call", "mark"); }
        });
        why(x, i);
      });
      return b;
    });
  }

  // The curve in the drawing, so the marker rides the wave. Numbers are measured from the picture, 1500 by 610.
  function crest(v) { var d = (v * 15 - 750) / 215.7; return (492 - 403 * Math.exp(-d * d / 2)) / 6.1; }
  function zone(v) { return v < 35 ? 0 : v > 65 ? 2 : 1; }

  function slider(x) {
    var wave = add(box, "div", "", "wave"), img = add(wave, "img");
    img.src = box.dataset.wave; img.alt = ""; img.draggable = false; img.width = 1500; img.height = 610;
    var dot = add(wave, "i", "", "rider"), range = add(box, "input", "", "slide");
    range.type = "range"; range.min = 0; range.max = 100; range.value = 50; range.setAttribute("aria-label", "How much?");
    var names = add(box, "div", "<span>Too little</span><span>The right dose</span><span>Too much</span>", "zones");
    names.setAttribute("aria-hidden", "true");
    var go = add(box, "button", "", "btn");
    go.type = "button";
    function move() {
      var v = Number(range.value), z = zone(v);
      dot.style.left = v + "%"; dot.style.top = crest(v) + "%";
      range.setAttribute("aria-valuetext", calls[z]);
      go.textContent = "My judgment call: " + calls[z].toLowerCase();
      Array.prototype.forEach.call(names.children, function (s, i) { s.className = i === z ? "on" : ""; });
    }
    range.addEventListener("input", move);
    // The dot can be dragged on the wave too.
    function drag(e) {
      if (range.disabled || (e.type === "pointermove" && !e.buttons)) return;
      var r = wave.getBoundingClientRect();
      range.value = Math.round((e.clientX - r.left) / r.width * 100);
      move();
    }
    wave.addEventListener("pointerdown", function (e) { if (wave.setPointerCapture) wave.setPointerCapture(e.pointerId); drag(e); });
    wave.addEventListener("pointermove", drag);
    go.addEventListener("click", function () {
      var i = zone(Number(range.value));
      range.disabled = true; go.hidden = true;
      if (i !== x.right) { var r = add(wave, "i", "", "rider good"), v = [18, 50, 82][x.right]; r.style.left = v + "%"; r.style.top = crest(v) + "%"; }
      why(x, i);
    });
    move();
  }

  function why(x, i) {
    var w = add(box, "div", "", "why"), more = !x.turned && x.turn;
    if (i !== x.right) missed = missed || x;
    var p = add(w, "p", (i === x.right ? "<b>Yes, " + calls[i].toLowerCase() + ".</b> " : "<b>Look again. It's " + (dose ? calls[x.right].toLowerCase() : "time to " + calls[x.right].toLowerCase()) + ".</b> ") + x.why);
    p.tabIndex = -1;
    if (!more) add(w, "p", 'Tool: <a href="/tools/' + x.tool[0] + '/">' + x.tool[1] + "</a><br>From " + x.ch);
    if (x.note && !more) add(w, "p", x.note, "note");
    var next = add(w, "button", more ? "Change one thing" : at < EACH - 1 ? "Next one" : "Finish", "btn");
    next.type = "button";
    next.addEventListener("click", function () { if (more) return ask(true, true); at += 1; if (at < EACH) ask(true); else done(); });
    p.focus();
  }

  function done() {
    if (window.owololCount) window.owololCount("finished");
    box.textContent = "";
    var h = add(box, "h2", "That's enough for today.");
    h.tabIndex = -1;
    var x = missed || set[day % EACH];
    window.owololEnd(box, { remember: x.why, tool: x.tool, ch: x.ch, note: x.note });
    h.focus();
  }

  box.hidden = false;
  ask(false);
})();
