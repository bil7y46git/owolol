// Stack the Odds. Paddle is more shots, practice is a better chance on each one, rest keeps you in long enough for the odds to work.
// Nothing is saved or sent.
(function () {
  var box = document.getElementById("odds"), R = JSON.parse(document.getElementById("odds-rules").textContent);
  var MOVES = [
    ["paddle", "Paddle for a wave", "Outwork. Uses " + R.cost + " energy."],
    ["practice", "Practice", ""],
    ["rest", "Rest", "Outlast. Adds " + R.rest + " energy."]
  ];
  var MARKS = { caught: ["●", "caught a wave"], miss: ["○", "missed"], wipeout: ["×", "wiped out"], practice: ["P", "practiced"], rest: ["R", "rested"] };
  var s, ui;

  function add(parent, tag, html, cls) {
    var el = document.createElement(tag);
    if (html) el.innerHTML = html;  // Only text from this script and numbers.
    if (cls) el.className = cls;
    parent.appendChild(el);
    return el;
  }
  // Each practice helps a little less than the one before, so there is a right dose of it.
  function gain(g) { return Math.max(0, R.better - g.drills); }
  function fresh() { return { turn: 0, drills: 0, energy: R.energy, chance: R.chance, caught: 0, tries: 0, expected: 0, plan: [], log: [] }; }
  // One turn. Returns what happened.
  function step(g, move) {
    var out = move;
    g.turn += 1;
    g.plan.push(move);
    if (move === "practice") { g.chance += gain(g); g.drills += 1; }
    else if (move === "rest") g.energy = Math.min(R.most, g.energy + R.rest);
    else {
      g.tries += 1;
      g.expected += g.chance / 100;
      if (Math.random() * 100 < g.chance) { g.caught += 1; out = "caught"; }
      else out = Math.random() * 100 < R.wipeout ? "wipeout" : "miss";
      g.energy = Math.max(0, g.energy - (out === "wipeout" ? R.fall : R.cost));
    }
    g.log.push(out);
    return out;
  }
  function over(g) { return g.turn >= R.turns || g.energy <= 0; }
  function waves(n) { return n + (n === 1 ? " wave" : " waves"); }

  function start(focus) {
    s = fresh();
    box.textContent = "";
    ui = { stats: {}, buttons: {} };
    var dl = add(box, "dl", "", "stats");
    [["turns", "Turns left"], ["energy", "Energy"], ["chance", "Your chance"], ["caught", "Waves caught"]].forEach(function (x) {
      var d = add(dl, "div");
      add(d, "dt", x[1]);
      ui.stats[x[0]] = add(d, "dd");
    });
    ui.say = add(box, "p", "What's your first move?", "ask");
    ui.say.setAttribute("aria-live", "polite");
    var ul = add(box, "ul", "", "answers");
    MOVES.forEach(function (m) {
      var b = add(add(ul, "li"), "button", "<span><b>" + m[1] + "</b><br><span>" + m[2] + "</span></span>");
      b.type = "button";
      b.addEventListener("click", function () { take(m[0]); });
      ui.buttons[m[0]] = b;
    });
    ui.trail = add(box, "ol", "", "trail");
    ui.trail.setAttribute("aria-label", "Your turns so far");
    ui.key = add(box, "p", "● caught, ○ missed, × wiped out, P practiced, R rested", "from");
    draw();
    if (focus) ui.buttons.paddle.focus();
  }

  function draw() {
    ui.stats.turns.textContent = R.turns - s.turn;
    ui.stats.energy.textContent = s.energy + " of " + R.most;
    ui.stats.chance.textContent = s.chance + "%";
    ui.stats.caught.textContent = s.caught;
    ui.buttons.practice.querySelector("span span").textContent = gain(s) ? "Outlearn. Adds " + gain(s) + (gain(s) === 1 ? " point" : " points") + " to your chance." : "You're at " + s.chance + "%. More practice won't raise it.";
    var full = { rest: s.energy >= R.most && "Your energy is full." };
    MOVES.forEach(function (m) {
      var b = ui.buttons[m[0]], why = full[m[0]], had = document.activeElement === b;
      if (m[0] === "rest") b.querySelector("span span").textContent = why || m[2];
      b.disabled = !!why;
      if (why && had) ui.buttons.paddle.focus();
    });
  }

  function take(move) {
    var before = s.chance, out = step(s, move), li = add(ui.trail, "li", '<span aria-hidden="true">' + MARKS[out][0] + '</span><span class="visually-hidden">' + MARKS[out][1] + "</span>", out === "caught" ? "got" : "");
    li.title = "Turn " + s.turn + ": " + MARKS[out][1];
    ui.say.textContent = { caught: "You caught it.", miss: "You missed. It only cost you " + R.cost + " energy.", wipeout: "Wipeout. That cost you " + R.fall + " energy.", practice: s.chance === before ? "You're already as good as practice gets you today." : "You got better. Your chance is " + s.chance + "%.", rest: "You rested. Your energy is " + s.energy + "." }[out];
    if (over(s)) done(); else draw();
  }

  function light() {
    var n = function (m) { return s.plan.filter(function (x) { return x === m; }).length; };
    if (s.energy <= 0 && s.turn < R.turns) return n("rest") ? "You ran out of energy with " + (R.turns - s.turn) + " turns left. Rest a little sooner." : "You never rested, so you were out of the water with " + (R.turns - s.turn) + " turns left.";
    if (!s.tries) return "You never paddled. You can't catch a wave from the beach.";
    if (!n("practice")) return "You never practiced, so every wave was a long shot.";
    if (s.tries < 8) return "You left little time to paddle. A good chance only helps if you use it.";
    if (n("practice") > R.better) return "You kept practicing after it stopped helping. At some point you have to paddle.";
    if (!n("rest")) return "You never rested. This time you got away with it.";
    return "You used all three. That's how you stack the odds.";
  }

  function again() {
    var runs = [], sum = 0;
    for (var i = 0; i < 1000; i++) {
      var g = fresh();
      for (var k = 0; k < s.plan.length && !over(g); k++) step(g, s.plan[k]);
      runs.push(g.caught);
      sum += g.caught;
    }
    runs.sort(function (a, b) { return a - b; });
    return [sum / 1000, runs[100], runs[899]];
  }

  function done() {
    if (window.owololCount) window.owololCount("finished");
    var trail = ui.trail, key = ui.key;
    box.textContent = "";
    var h = add(box, "h2", "You caught " + waves(s.caught) + ".");
    h.tabIndex = -1;
    add(box, "p", light());
    var dl = add(box, "dl", "", "stats");
    [["Waves tried", s.tries], ["Final chance", s.chance + "%"], ["What the odds said", s.expected.toFixed(1)]].forEach(function (x) { var d = add(dl, "div"); add(d, "dt", x[0]); add(d, "dd", String(x[1])); });
    var gap = s.caught - s.expected;
    add(box, "p", "On the waves you tried, the odds said about " + s.expected.toFixed(1) + ". You caught " + s.caught + ". " + (Math.abs(gap) < 0.05 ? "No luck in it either way." : "The rest was luck, " + (gap > 0 ? "good this time." : "bad this time.")));
    box.appendChild(trail);
    box.appendChild(key);
    var row = add(box, "div", "", "row"), result = add(box, "p", "", "ask");
    result.setAttribute("aria-live", "polite");
    var sim = add(row, "button", "Run this plan 1,000 times", "btn");
    sim.type = "button";
    sim.addEventListener("click", function () {
      var r = again();
      result.innerHTML = "The same choices, 1,000 times. The average is " + r[0].toFixed(1) + " waves. " + (r[1] === r[2] ? "Most runs caught " + r[1] + "." : "Eight runs in ten caught between " + r[1] + " and " + r[2] + ".");
    });
    var re = add(row, "button", "Play again", "btn quiet");
    re.type = "button";
    re.addEventListener("click", function () { start(true); });
    var n = add(box, "div", "", "nudge");
    add(n, "p", "<b>That's enough for today.</b> Look at something real with <a href=\"/tools/run-a-luck-or-skill-review/\">Run a luck-or-skill review</a>, or see <a href=\"/chapters/2/\">Chapter 2</a>.");
    h.focus();
  }

  box.hidden = false;
  start(false);
})();
