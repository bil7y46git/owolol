// The Big 3-0. Thirty questions, ten for each O. A missed question goes to the back of the line until it's right.
// The place in the game and the stamp are kept only if the reader has pressed "Remember my stamps", and then in this browser only.
(function () {
  var KEY = "owolol-big30", BADGES = "owolol-badges", KEEP = "owolol-keep", TOTAL = 30;
  var keep = false;
  try { keep = localStorage.getItem(KEEP) === "1" || !!localStorage.getItem(BADGES); } catch (e) {}
  var box = document.getElementById("big30"), raw = document.getElementById("big30-data").textContent, data = JSON.parse(raw);
  var all = [].concat.apply([], data.days);
  var stamp = raw.length;  // If the questions change, a half-played game starts over.
  var game = null, saves = true, missed = null, last = null;

  function add(parent, tag, html, cls) {
    var el = document.createElement(tag);
    if (html) el.innerHTML = html;  // Only text from this site's own build.
    if (cls) el.className = cls;
    parent.appendChild(el);
    return el;
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function deal() {
    var piles = ["Outwork", "Outlearn", "Outlast"].map(function (o) {
      return shuffle(all.map(function (x, i) { return x.o === o ? i : -1; }).filter(function (i) { return i >= 0; }));
    });
    var left = [];
    for (var n = 0; n < TOTAL / 3; n++) piles.forEach(function (p) { left.push(p[n]); });
    return { stamp: stamp, left: left };
  }
  function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function write(key, v) { if (!keep) return false; try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function saved() {
    var g = read(KEY);
    return g && g.stamp === stamp && Array.isArray(g.left) && g.left.length > 0 && g.left.length <= TOTAL && g.left.every(function (i) { return all[i]; }) ? g : null;
  }
  function right() { return TOTAL - game.left.length; }

  function start() {
    box.textContent = "";
    var old = saved();
    var h = add(box, "h2", old ? "You have " + (TOTAL - old.left.length) + " of 30 right so far." : "Ready?");
    add(box, "p", old ? "Pick up where you left off, or start over with a new set." : "Thirty questions. Take your time.");
    var row = add(box, "div", "", "row");
    function button(text, cls, fn) { var b = add(row, "button", text, cls); b.type = "button"; b.addEventListener("click", fn); }
    button(old ? "Keep going" : "Start", "btn", function () { game = old || deal(); saves = write(KEY, game); ask(); });
    if (old) button("Start over", "btn quiet", function () { game = deal(); saves = write(KEY, game); ask(); });
    return h;
  }

  function bar() {
    add(box, "p", right() + " of 30 right", "which");
    var b = add(box, "div", "", "bar");
    b.setAttribute("aria-hidden", "true");
    add(b, "i").style.width = right() / TOTAL * 100 + "%";
  }

  function ask() {
    var x = all[game.left[0]];
    box.textContent = "";
    bar();
    if (!saves) add(box, "p", keep ? "Your browser isn't saving your place, so finish in one sitting." : "Your place isn't being remembered, so finish in one sitting.", "note");
    var h = add(box, "h2", x.q);
    h.tabIndex = -1;
    var list = add(box, "ul", "", "answers");
    var buttons = shuffle(x.answers.map(function (a, i) { return i; })).map(function (i) {
      var b = add(add(list, "li"), "button", x.answers[i]);
      b.type = "button";
      b.addEventListener("click", function () { answer(x, i, b, buttons); });
      if (i === x.right) b.dataset.right = "1";
      return b;
    });
    h.focus();
  }

  function answer(x, i, picked, buttons) {
    var ok = i === x.right, id = game.left.shift();
    last = x;
    if (!ok) { game.left.push(id); missed = missed || x; }
    if (game.left.length) saves = write(KEY, game);
    else win();
    buttons.forEach(function (b) {
      b.disabled = true;
      if (b.dataset.right) { b.className = "right"; add(b, "span", "Good answer", "mark"); }
      else if (b === picked) { b.className = "picked"; add(b, "span", "Your answer", "mark"); }
    });
    box.querySelector(".which").textContent = right() + " of 30 right";
    box.querySelector(".bar i").style.width = right() / TOTAL * 100 + "%";
    var why = add(box, "div", "", "why");
    var p = add(why, "p", (ok ? "<b>Yes.</b> " : "<b>Not quite.</b> ") + x.why + (ok ? "" : " This one comes back later."));
    p.tabIndex = -1;
    add(why, "p", 'Tool: <a href="/tools/' + x.tool[0] + '/">' + x.tool[1] + "</a><br>From " + x.ch);
    if (x.note) add(why, "p", x.note, "note");
    var next = add(why, "button", game.left.length ? "Next question" : "Finish", "btn");
    next.type = "button";
    next.addEventListener("click", function () { if (game.left.length) ask(); else done(); });
    p.focus();
  }

  // Adds the stamp to the same notes the Stamps page keeps.
  function win() {
    var b = read(BADGES), d = new Date();
    if (!b || typeof b !== "object" || Array.isArray(b)) b = { name: "", badges: {} };
    if (!b.badges || typeof b.badges !== "object") b.badges = {};
    if (!(b.badges["big-3-0"] && b.badges["big-3-0"].done)) b.badges["big-3-0"] = { notes: [], done: d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2) };
    saves = write(BADGES, b);
    try { localStorage.removeItem(KEY); } catch (e) {}
  }

  function done() {
    if (window.owololCount) window.owololCount("finished");
    box.textContent = "";
    var h = add(box, "h2", "That's all 30. You earned the Big 3-0.");
    h.tabIndex = -1;
    var link = '<a class="btn" href="/stamps/#big-3-0">See and print your stamp</a>', cant = "Your browser isn't saving anything for this site, so the stamp can't be kept.";
    if (saves) add(box, "p", link);
    else if (keep) add(box, "p", cant);
    else {
      // The reader hasn't asked owolol to remember anything. Offer it here, once, where the stamp was earned.
      var ask = add(box, "div", "", "keep");
      add(ask, "p", "Your stamp isn't being remembered yet. If you'd like to keep it, owolol can remember your stamps in this browser. They're never sent to us.");
      var yes = add(ask, "button", "Remember my stamps", "btn");
      yes.type = "button";
      yes.addEventListener("click", function () {
        keep = true;
        try { localStorage.setItem(KEEP, "1"); } catch (e) {}
        win();
        ask.textContent = "";
        if (saves) { add(ask, "p", "Done. Your stamp is in your panel."); add(ask, "p", link).querySelector("a").focus(); }
        else { keep = false; var p = add(ask, "p", cant); p.tabIndex = -1; p.focus(); }
      });
    }
    var x = missed || last;
    window.owololEnd(box, { remember: x.why, tool: x.tool, ch: x.ch, note: x.note, enough: true });
    h.focus();
  }

  box.hidden = false;
  start();
})();
