// Working tools: the "Your turn" part of a tool page. Nothing typed here is saved or sent.
// What to draw comes from #turn-data (see content/tools/kit.js).
(function () {
  var place = document.querySelector(".turn .works"), data = document.getElementById("turn-data");
  if (!place || !data) return;
  var specs = JSON.parse(data.textContent), ids = 0;

  // ---- small helpers ----
  function put(node, text) { node.textContent = text; return node; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) put(n, text); return n; }
  function button(text, cls, fn) { var b = el("button", cls, text); b.type = "button"; b.addEventListener("click", fn); return b; }
  function live(cls) { var p = el("p", cls); p.setAttribute("role", "status"); return p; }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function val(f) { return f.value.trim(); }
  function count(n, one, many) { return n.toLocaleString("en-US") + " " + (n === 1 ? one : many || one + "s"); }

  // A label, its hint and its field. Returns the field.
  function field(box, label, hint, kind, value) {
    var id = "t" + (++ids), l, f;
    if (kind === "tick") {
      l = el("label", "tick"); f = document.createElement("input"); f.type = "checkbox"; f.id = id; l.htmlFor = id;
      l.appendChild(f); l.appendChild(el("span", "", label)); box.appendChild(l);
      f.checked = value === true;
      return f;
    }
    l = el("label", "", label); l.htmlFor = id; box.appendChild(l);
    if (hint) { var h = el("p", "hint", hint); h.id = id + "h"; box.appendChild(h); }
    f = document.createElement(kind === "long" ? "textarea" : "input");
    if (kind === "long") { f.rows = 2; f.maxLength = 2000; } else { f.type = "text"; f.maxLength = kind === "num" ? 14 : 200; if (kind === "num") f.inputMode = "decimal"; }
    f.id = id; f.autocomplete = "off"; f.value = value === undefined || value === true || value === false ? "" : value;
    if (hint) f.setAttribute("aria-describedby", id + "h");
    box.appendChild(f);
    return f;
  }
  function number(f) { var v = f.value.replace(/[$,%\s]/g, ""); return /^\d*\.?\d+$|^\d+\.$/.test(v) ? Number(v) : NaN; }
  function plain(n, places) { var p = Math.pow(10, places === undefined ? 1 : places); return (Math.round(n * p) / p).toLocaleString("en-US"); }
  function money(n) { return "$" + Math.round(n).toLocaleString("en-US"); }

  // ---- calculators ----
  // Each one has fields [name, label, sample, "text"?, lowest, highest] and work(v), which returns an error string
  // or { out: [[label, value]...], say: [lines], dots: number in every hundred }.
  var CALCS = {
    grow: {
      title: "What time does",
      fields: [["m", "Dollars a month", 100, "", 1, 1e6], ["y", "Years", 30, "", 1, 80], ["r", "Yearly return to try, in %", 7, "", 0, 20], ["w", "Years you wait to start", 10, "", 0, 80]],
      note: "This is arithmetic, not a forecast. Real returns go up and down, you can lose money, and it leaves out fees, taxes and inflation.",
      work: function (v) {
        if (v.w >= v.y) return "Waiting has to be shorter than the total years.";
        var f = function (y) { var i = v.r / 1200, n = Math.round(y * 12); return i ? v.m * (Math.pow(1 + i, n) - 1) / i : v.m * n; };
        var now = f(v.y), late = f(v.y - v.w), put = v.m * Math.round(v.y * 12);
        return { out: [["You put in", money(put)], ["Growth", money(now - put)], ["It comes to about", money(now)]], say: v.w ? ["Start " + count(v.w, "year") + " later and it comes to about " + money(late) + ". Waiting costs about " + money(now - late) + "."] : [] };
      },
    },
    fee: {
      title: "What the fee costs",
      fields: [["a", "Dollars invested", 100000, "", 1, 1e9], ["y", "Years", 30, "", 1, 80], ["r", "Yearly return before fees, in %", 7, "", 0, 20], ["lo", "Lower fee, in % a year", 0.1, "", 0, 10], ["hi", "Higher fee, in % a year", 1, "", 0, 10]],
      note: "This is arithmetic, not a forecast. It assumes the same return every year, and real returns move around.",
      work: function (v) {
        if (v.hi < v.lo) return "Put the smaller fee first.";
        var f = function (x) { return v.a * Math.pow(1 + (v.r - x) / 100, v.y); };
        return { out: [["With the lower fee", money(f(v.lo))], ["With the higher fee", money(f(v.hi))], ["The difference", money(f(v.lo) - f(v.hi))]], say: ["Same investment, same " + count(v.y, "year") + ". The higher fee costs you about " + money(f(v.lo) - f(v.hi)) + "."] };
      },
    },
    debt: {
      title: "My payoff",
      fields: [["b", "What you owe", 5000, "", 1, 1e8], ["r", "Interest rate, in %", 22, "", 0, 100], ["p", "What you pay each month", 150, "", 1, 1e8], ["x", "Extra you could add each month", 100, "", 0, 1e8]],
      note: "This assumes you add nothing new to the balance and the rate stays the same.",
      work: function (v) {
        var f = function (pay) { var b = v.b, n = 0, t = 0; while (b > 0.005 && n < 1200) { var i = b * v.r / 1200; if (pay <= i) return null; b += i - pay; t += i; n++; } return n < 1200 ? { n: n, t: t } : null; };
        var time = function (n) { var y = Math.floor(n / 12), m = n % 12; return [y ? count(y, "year") : "", m ? count(m, "month") : ""].filter(Boolean).join(" and "); };
        var now = f(v.p), more = f(v.p + v.x);
        if (!now) return more ? "That payment doesn't cover the interest, so the balance never goes away. With the extra " + money(v.x) + ", it's gone in " + time(more.n) + "." : "That payment doesn't cover the interest, so the balance never goes away. Try a bigger one.";
        return { out: [["Months to zero", plain(now.n)], ["Interest you pay", money(now.t)]], say: ["At this pace you're done in " + time(now.n) + "."].concat(v.x ? ["Add " + money(v.x) + " a month and you're done in " + time(more.n) + ". You save about " + money(now.t - more.t) + " in interest."] : []) };
      },
    },
    detour: {
      title: "Detour or distance",
      fields: [["l", "Years left to go", 30, "", 0.1, 80], ["d", "Years the detour takes", 1, "", 0.05, 40], ["g", "How much faster you'd go after, in %", 10, "", 0, 1000]],
      note: "Your guess about the speed matters most here. Try a lower one and see if the answer holds. Money, joy and risk count too.",
      work: function (v) {
        if (v.d >= v.l) return "The detour takes as long as the whole trip. Stay the course.";
        var yr = function (n) { var t = plain(n); return t + (t === "1" ? " year" : " years"); }, after = (v.l - v.d) * (1 + v.g / 100), even = v.g ? v.d * (1 + v.g / 100) / (v.g / 100) : 0, gain = after - v.l;
        return { out: [["Stay the course", yr(v.l) + " of progress"], ["Take the detour", yr(after) + " of progress"]], say: [Math.abs(gain) < 0.05 ? "It comes out about even." : gain > 0 ? "The detour comes out ahead by about " + yr(gain) + " of progress at today's pace." : "The detour costs more than it gives back, by about " + yr(-gain) + " of progress."].concat(v.g ? ["It pays off when you have more than about " + yr(even) + " left."] : []) };
      },
    },
    save: {
      title: "Pay yourself first",
      fields: [["p", "Take-home pay, each paycheck", 2000, "", 1, 1e7], ["s", "Percent you pay yourself", 5, "", 0, 100], ["n", "Paychecks a year (26 if you're paid every two weeks, 24 if twice a month)", 26, "", 1, 366]],
      note: "Pick an amount you can keep up without leaning on a credit card.",
      work: function (v) { var s = v.p * v.s / 100; return { out: [["Move on payday", money(s)], ["Left to live on", money(v.p - s)], ["Saved in a year", money(s * v.n)]], say: ["In five years that's " + money(s * v.n * 5) + ", before any growth."] }; },
    },
    house: {
      title: "What's left after the house",
      fields: [["i", "Take-home pay each month", 6000, "", 1, 1e7], ["m", "Mortgage payment, without taxes and insurance", 1700, "", 0, 1e7], ["o", "Property tax, insurance and dues", 500, "", 0, 1e7], ["r", "Set aside for repairs", 200, "", 0, 1e7], ["b", "Other bills you must pay", 1500, "", 0, 1e7]],
      note: "Use your own numbers. A lender may approve more than you can comfortably carry.",
      work: function (v) { var h = v.m + v.o + v.r, left = v.i - h - v.b; return { out: [["The house, each month", money(h)], ["Share of your pay", plain(h / v.i * 100, 0) + "%"], ["Left for everything else", (left < 0 ? "-" : "") + money(Math.abs(left))]], say: [left < 0 ? "The bills are bigger than the paycheck. This house carries you." : money(left) + " a month has to cover food, fun, savings and surprises. Could you do that for years?"] }; },
    },
    insure: {
      title: "A rough coverage number",
      fields: [["n", "Dollars a year they'd need", 50000, "", 0, 1e7], ["y", "For how many years?", 15, "", 0, 80], ["d", "Debts you'd want paid off", 200000, "", 0, 1e9], ["h", "Savings and life insurance you have", 100000, "", 0, 1e9]],
      note: "This is a starting point for a talk with a licensed professional. It leaves out inflation, taxes and what savings could earn.",
      work: function (v) { var t = v.n * v.y + v.d, g = t - v.h; return { out: [["They'd need about", money(t)], ["You already have", money(v.h)], ["The gap", money(Math.max(0, g))]], say: [g > 0 ? "The gap is a rough size for a term policy." : "On these numbers, what you have already covers it."] }; },
    },
    risk: {
      title: "What the guarantee costs",
      fields: [["s", "Sales a month", 100, "", 1, 1e7], ["p", "Profit on each sale, in dollars", 40, "", 0.01, 1e7], ["u", "Out of 100 buyers, how many would use it?", 5, "", 0, 100], ["c", "Cost each time, in dollars", 60, "", 0, 1e7]],
      note: "Your guess about how many will use it is the weak spot. Test it small first.",
      work: function (v) { var c = v.s * v.u / 100 * v.c, net = v.p - v.u / 100 * v.c, more = c ? net > 0 ? Math.ceil(c / net - 1e-9) : 0 : 0; return { out: [["Cost each month", money(c)], ["Extra sales to cover it", c && !more ? "It can't" : plain(more)], ["Cost if twice as many use it", money(Math.min(v.s * v.c, c * 2))]], say: [c && !more ? "On these numbers the promise costs more than you make on each sale, so extra sales can't cover it. Make it smaller, or find out why so many would use it." : c ? "If the promise brings at least " + count(more, "extra sale") + " a month, it pays for itself. Could you still honor it in the bad month?" : "On this guess, the promise costs you nothing. Try a higher guess and see if you could still keep it."] }; },
    },
    links: {
      title: "How many connections",
      fields: [["n", "People on the team", 12, "", 2, 10000]],
      work: function (v) { if (v.n % 1) return "Use a whole number of people."; var f = function (n) { return n * (n - 1) / 2; }, teams = Math.ceil(v.n / 7), lo = Math.floor(v.n / teams), hi = Math.ceil(v.n / teams); return { out: [["People", plain(v.n)], ["Pairs to keep in the loop", plain(f(v.n))]], say: [v.n < 8 ? "That's a small team. Keep it that way." : "Split into " + plain(teams) + " teams of " + (lo === hi ? lo : lo + " or " + hi) + ", and each one has " + (lo === hi ? "" : "at most ") + plain(f(hi)) + " pairs to keep in the loop."] }; },
    },
    fraction: {
      title: "The number behind the number",
      fields: [["a", "How many before?", 2, "", 0, 1e12], ["b", "How many after?", 4, "", 0, 1e12], ["n", "Out of how many?", 10000, "", 1, 1e12]],
      work: function (v) {
        if (v.a > v.n || v.b > v.n) return "The total has to be the biggest number.";
        var d = v.b - v.a, ch = v.a ? Math.round(d / v.a * 1000) / 10 : null, word = d === 0 ? "No change" : d > 0 ? "up" : "down";
        return { out: [["The headline", d === 0 ? "No change" : ch === null ? "Up from zero" : (d > 0 ? "Up " : "Down ") + plain(Math.abs(ch)) + "%"], ["The count", d === 0 ? "0" : plain(Math.abs(d)) + (d > 0 ? " more" : " fewer")], ["The share", plain(v.a / v.n * 100, 2) + "% to " + plain(v.b / v.n * 100, 2) + "%"]], say: ["Same facts, three ways to say them. Out of " + plain(v.n) + ", it went from " + plain(v.a) + " to " + plain(v.b) + "."] };
      },
    },
    march: {
      title: "My 20 mile march",
      fields: [["what", "What are you counting?", "minutes of practice", "text"], ["lo", "Floor: your worst day", 10, "", 0.01, 1e6], ["hi", "Ceiling: your strongest day", 40, "", 0.01, 1e6], ["d", "Days a week", 5, "", 1, 7], ["w", "Weeks", 12, "", 1, 520]],
      work: function (v) {
        if (v.hi < v.lo) return "The ceiling has to be at least as high as the floor.";
        var n = v.d * v.w, u = v.what || "minutes";
        return { out: [["Days on the march", plain(n)], ["At your floor", plain(v.lo * n, 0)], ["At your ceiling", plain(v.hi * n, 0)]], say: ["Hit the floor every time and you'll have " + plain(v.lo * n, 0) + " " + u + " after " + count(v.w, "week") + ".", v.hi / v.lo > 10 ? "Your ceiling is far above your floor. Bring it down so a good day doesn't cost you the next one." : "On a great day, stop at " + plain(v.hi) + ". Save some for tomorrow."] };
      },
    },
    visits: {
      title: "Times left",
      fields: [["who", "Who are you thinking of?", "An old friend", "text"], ["n", "Times a year you see them", 2, "", 0, 366], ["y", "Years to look ahead", 10, "", 1, 80], ["x", "Times a year you could add", 2, "", 0, 366]],
      note: "Nobody knows the real number. This one is just your current pace.",
      work: function (v) { return { out: [["At today's pace", count(v.n * v.y, "visit")], ["If you add a few", count((v.n + v.x) * v.y, "visit")]], say: ["Put the next one on the calendar before you close this page."] }; },
    },
    weekends: {
      title: "Weekends left at home",
      fields: [["a", "Your kid's age", 8, "", 0, 30], ["g", "Age they might move out", 18, "", 1, 40]],
      note: "They'll still be yours after that. This is only the time under one roof.",
      work: function (v) { if (v.g <= v.a) return "They're already past that age. Put a dinner on the calendar."; var w = Math.round((v.g - v.a) * 52); return { out: [["Weekends", plain(w)], ["Summers", plain(Math.floor(v.g - v.a))]], say: [w > 104 ? "It sounds like a lot, and it only goes down. Pick what you'll protect this week." : "That isn't many. Pick what you'll protect this week."] }; },
    },
    dead: {
      title: "My dead time",
      fields: [["m", "Minutes a day you could use", 30, "", 1, 1440], ["d", "Days a week", 5, "", 1, 7], ["h", "Hours in one book or course", 10, "", 0.5, 1000]],
      work: function (v) { var y = v.m * v.d * 52 / 60; return { out: [["Hours in a year", plain(y, 0)], ["Finished in a year, about", plain(y / v.h)]], say: ["You were going to spend those " + plain(y, 0) + " hours anyway."] }; },
    },
  };

  // ---- the working parts. Each returns a function that gives its text for copying ----
  var MAKE = {
    ask: function (box, s) {
      var list = s.questions.map(function (q) {
        q = [].concat(q);
        var short = q[0].charAt(0) === "-", label = short ? q[0].slice(1) : q[0];
        return [label, field(box, label, q[1], short ? "text" : "long")];
      });
      if (s.words) {
        var f = list[0][1], p = live("count"); f.after(p);
        var tell = function () { var n = val(f) ? val(f).split(/\s+/).length : 0; put(p, n > s.words ? n + " words. Cut " + count(n - s.words, "more word", "more words") + "." : n ? count(n, "word") + ". It fits." : "Aim for " + s.words + " words or fewer."); };
        f.addEventListener("input", tell); tell();
      }
      return function () {
        var some = list.some(function (x) { return val(x[1]); });
        return some ? list.map(function (x) { return x[0] + "\n" + (val(x[1]) || "(not yet)"); }).join("\n\n") : "";
      };
    },

    check: function (box, s) {
      var tally = box.appendChild(el("p", "tally")), set = box.appendChild(el("div", "checks")), list = s.items.map(function (t) { return [t[0], field(set, t[0], "", "tick"), t[1]]; });
      var say = box.appendChild(el("div", "verdict"));
      say.setAttribute("role", "status");
      function run(e) { // The first empty box gives the next thing to do.
        var open = list.filter(function (x) { return !x[1].checked; }), more = open.length - 1;
        put(tally, list.length - open.length + " of " + list.length);
        say.textContent = "";
        if (!open.length) { say.appendChild(el("p", "lead", s.done)); return; }
        if (!e) { say.appendChild(el("p", "", "Tick what's already true, and you'll see what to do next.")); return; }
        say.appendChild(el("p", "lead", "Do this next: " + open[0][2]));
        if (more) say.appendChild(el("p", "", "Then there " + (more === 1 ? "is 1" : "are " + more) + " to go. If this one is too big for today, pick an easier one from what's left."));
      }
      box.addEventListener("change", run); run();
      return function () { return list.some(function (x) { return x[1].checked; }) ? list.map(function (x) { return x[1].checked ? "[x] " + x[0] : "[ ] " + x[0] + "\n    To do: " + x[2]; }).join("\n") : ""; };
    },

    score: function (box, s) {
      var say = el("div", "verdict"), list = s.items.map(function (it) {
        var row = box.appendChild(el("div", "slider")), id = "t" + (++ids), l = row.appendChild(el("label", "", it[0])), o = row.appendChild(el("output", "", "?")), f = document.createElement("input"), x = [it, f, false];
        l.htmlFor = o.htmlFor = f.id = id; f.type = "range"; f.min = 1; f.max = 10; f.value = 5;
        row.appendChild(f);
        function scored() { if (x[2] && o.textContent === f.value) return; x[2] = true; o.textContent = f.value; run(); }
        f.addEventListener("input", scored); f.addEventListener("click", scored);  // A click keeps it at 5.
        f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); scored(); } });
        return x;
      });
      box.insertBefore(el("p", "hint", s.scale || "1 is low, 10 is high."), box.querySelector(".slider"));
      say.setAttribute("role", "status");
      box.appendChild(say);
      function name(x) { return x[0][0].split(":")[0]; }
      // One part: what to do this week, and a tool that helps.
      function advise(x, named) {
        var p = say.appendChild(el("p", "", (named ? name(x) + ". " : "") + x[0][1]));
        if (x[0][2]) { p.appendChild(document.createTextNode(" A tool that helps: ")); var a = p.appendChild(el("a", "", x[0][2][1])); a.href = "/tools/" + x[0][2][0] + "/"; p.appendChild(document.createTextNode(".")); }
      }
      function run() {
        say.textContent = "";
        var left = list.filter(function (x) { return !x[2]; }).length;
        if (left) { say.appendChild(el("p", "", left === list.length ? "Score each one, and you'll see " + (s.high ? "which way it leans." : "where to start.") : "Score " + (left === 1 ? "the last one" : "the other " + left) + " too. If it's a 5, tap the slider.")); return; }
        var nums = list.map(function (x) { return Number(x[1].value); }), least = Math.min.apply(null, nums), most = Math.max.apply(null, nums), end = s.high ? most : least;
        var first = list.filter(function (x, i) { return nums[i] === end; }), even = first.length === list.length && list.length > 1, several = first.length > 1;
        if (s.high && even) { say.appendChild(el("p", "lead", "It's a tie at " + end + ". Give it a day and score it again.")); return; }
        if (!s.high && least >= 8) { say.appendChild(el("p", "lead", s.good || "Nothing is low right now. Keep doing what you're doing.")); return; }
        if (!s.high && most <= 3 && s.low) { say.appendChild(el("p", "lead", s.low)); list.forEach(function (x) { advise(x, true); }); return; }
        say.appendChild(el("p", "lead", even && s.both && end <= 4 ? "Both are low, at " + end + ". " + s.both : even ? "They're all even at " + end + ". Pick the one that would help the most." : several ? first.map(name).join(", ").replace(/, ([^,]*)$/, " and $1") + " came out the same, at " + end + ". Pick one." : (s.high ? "The higher one: " : s.first ? "The lower one: " : "Start here: ") + "\"" + name(first[0]) + "\" at " + end + "."));
        if (s.first && !several) say.appendChild(el("p", "", s.first));
        first.forEach(function (x) { advise(x, several); });
        if (!s.high && !several && !s.first) say.appendChild(el("p", "", "If a different one matters more to you right now, start there."));
      }
      run();
      return function () { return list.every(function (x) { return x[2]; }) ? list.map(function (x) { return x[0][0] + ": " + x[1].value + " out of 10"; }).join("\n") + "\n\n" + Array.prototype.map.call(say.children, function (p) { return p.textContent; }).join("\n") : ""; };
    },

    // Three lines with two markers each: now, and the next couple of weeks. It answers with the widest gap.
    pairs: function (box, s) {
      var moved = false, told = "", list = s.items.map(function (p) {
        var set = box.appendChild(el("fieldset", "ends-pair")), top = set.appendChild(el("legend"));
        [[p.a, p.aMeans], [p.b, p.bMeans]].forEach(function (x, i) {
          if (i) top.appendChild(el("span", "visually-hidden", " to "));
          var end = top.appendChild(el("span", "end")); end.appendChild(el("b", "", x[0])); end.appendChild(el("span", "", x[1]));
        });
        function mark(label, kind) {
          var row = set.appendChild(el("div", "mark-row " + kind)), l = row.appendChild(el("label", "", label)), f = document.createElement("input");
          l.htmlFor = f.id = "t" + (++ids); f.type = "range"; f.min = 0; f.max = 10; f.value = 5;
          row.appendChild(f); f.setAttribute("aria-valuetext", mix(p, 5));
          f.addEventListener("input", function () { moved = true; f.setAttribute("aria-valuetext", mix(p, Number(f.value))); put(hint, ""); if (told) answer(); });
          return f;
        }
        return [p, mark("Where I am", "now"), mark("What the next couple of weeks need", "need")];
      });
      var row = box.appendChild(el("div", "row")); row.appendChild(button("Show my widest gap", "btn", answer)); row.appendChild(button("Start over", "btn quiet", clear));
      var hint = box.appendChild(el("p", "hint")), say = box.appendChild(el("div", "verdict gaps"));
      hint.setAttribute("role", "status"); say.setAttribute("role", "status"); say.hidden = true;
      function mix(p, v) { // 0 is all one end, 5 is even, 10 is all the other.
        var d = Math.abs(v - 5), more = (v < 5 ? p.a : p.b).toLowerCase(), less = (v < 5 ? p.b : p.a).toLowerCase();
        return !d ? "an even mix" : d <= 2 ? "a little more " + more + " than " + less : d <= 4 ? "mostly " + more : "all " + more;
      }
      function draw(g, on) {
        var line = say.appendChild(el("div", "gap-row" + (on ? " on" : ""))), track;
        line.setAttribute("aria-hidden", "true");
        line.appendChild(el("span", "", g.p.a)); track = line.appendChild(el("span", "track")); line.appendChild(el("span", "", g.p.b));
        var bar = track.appendChild(el("i", "bar")), need = track.appendChild(el("i", "need")), now = track.appendChild(el("i", "now"));
        bar.style.left = Math.min(g.now, g.need) * 10 + "%"; bar.style.width = g.size * 10 + "%"; need.style.left = g.need * 10 + "%"; now.style.left = g.now * 10 + "%";
      }
      function answer() {
        if (!moved) { put(hint, "Move at least one marker first."); return; }
        var gaps = list.map(function (x) { var a = Number(x[1].value), b = Number(x[2].value); return { p: x[0], now: a, need: b, size: Math.abs(a - b) }; });
        var g = gaps.reduce(function (m, x) { return x.size > m.size ? x : m; }), ties = gaps.filter(function (x) { return x !== g && x.size === g.size; }), calm = g.size <= 1, lines, act;
        if (calm) lines = ["Leave it alone.", "You're about where the next couple of weeks need you to be on all three.", "Change nothing for now. Look again in a couple of weeks."];
        else {
          var a = mix(g.p, g.now), b = mix(g.p, g.need), left = g.need < g.now;
          if (a === b) b = Math.abs(g.need - 5) > Math.abs(g.now - 5) ? "even more of it" : "a little less of it";
          act = left ? g.p.toA : g.p.toB;
          lines = ["Lean toward " + (left ? g.p.a : g.p.b).toLowerCase() + ".", "Right now it's " + a + ". The next couple of weeks need " + b + "." + (ties.length ? "" : " That's your widest gap."), act[0],
            (g.size >= 6 ? "It's a big gap, so aim for halfway first. " : "") + (!ties.length ? "The other two can wait." : (ties.length > 1 ? "The other two are" : ties[0].p.a + " to " + ties[0].p.b + " is") + " just as far off. Work on one at a time. If this one doesn't matter most, pick the one that does.")];
        }
        say.textContent = ""; say.hidden = false; told = lines.join("\n");
        say.appendChild(el("p", "lead", lines[0])); say.appendChild(el("p", "", lines[1]));
        gaps.forEach(function (x) { draw(x, x === g && !calm); });
        var key = say.appendChild(el("p", "key")); key.setAttribute("aria-hidden", "true");
        [["now", "You now"], ["need", "The next couple of weeks"]].forEach(function (k) { var x = key.appendChild(el("span")); x.appendChild(el("i", k[0])); x.appendChild(document.createTextNode(k[1])); });
        say.appendChild(el("p", "move", lines[2]));
        if (act) {
          say.appendChild(el("p", "", lines[3]));
          var p = say.appendChild(el("p", "", "A tool that helps: ")), to = p.appendChild(el("a", "", act[1][1])); to.href = "/tools/" + act[1][0] + "/";
          told += "\nA tool that helps: " + act[1][1];
        }
      }
      function clear() { list.forEach(function (x) { [x[1], x[2]].forEach(function (f) { f.value = 5; f.setAttribute("aria-valuetext", mix(x[0], 5)); }); }); moved = false; told = ""; say.hidden = true; say.textContent = ""; put(hint, ""); }
      return function () { return told ? list.map(function (x) { return x[0].a + " to " + x[0].b + "\n  Now: " + mix(x[0], Number(x[1].value)) + "\n  The next couple of weeks: " + mix(x[0], Number(x[2].value)); }).join("\n") + "\n\n" + told : ""; };
    },

    // Two true things, a rough weight between them, a decision and what would change it.
    weigh: function (box) {
      var a = field(box, "One thing that's true", "Like \"Master one thing.\"", "text"), b = field(box, "Another thing that's also true", "Like \"Keep your options open.\"", "text");
      var row = box.appendChild(el("div", "slider weigh")), l = row.appendChild(el("label", "", "How much weight does each one get right now?")), o = row.appendChild(el("output", "", "50/50")), f = document.createElement("input"), moved = false, told = [];
      l.htmlFor = o.htmlFor = f.id = "t" + (++ids); f.type = "range"; f.min = 0; f.max = 100; f.step = 10; f.value = 50;
      row.appendChild(f);
      var ends = row.appendChild(el("div", "ends")), left = ends.appendChild(el("span")), right = ends.appendChild(el("span"));
      var say = box.appendChild(el("div", "verdict")); say.setAttribute("role", "status");
      var call = field(box, "So here's what I'll do", "One decision, even if it's a small one.", "text"), turn = field(box, "I'll weigh it again if", "A fact, a date or a change that would move the slider.", "text");
      function clean(x, other) { return val(x).replace(/[.\s]+$/, "") || other; }
      function read(second, one, two) {
        var most = Math.max(second, 100 - second), to = "\"" + (second > 50 ? two : one) + "\"", from = "\"" + (second > 50 ? one : two) + "\"";
        if (most === 50) return ["It's even.", "You still have to pick. Choose the one that's easier to undo, and write down what would tip it."];
        if (most === 60) return ["It leans toward " + to + ", and it's close.", "Go that way with a step you can take back. Check it again soon."];
        if (most < 100) return ["You land on " + to.slice(0, -1) + ".\"", "The other side still has a point. Keep the part of " + from + " that's true in your plan, and say so out loud."];
        return ["It's all " + to.slice(0, -1) + ".\"", "Some calls are a plain yes or no, like safety or honesty. If this isn't one of those, ask somebody who believes the other side what you're missing."];
      }
      function run() {
        var n = Number(f.value), one = clean(a, "The first one"), two = clean(b, "The second one");
        put(o, (100 - n) + "/" + n); put(left, one); put(right, two);
        f.setAttribute("aria-valuetext", (100 - n) + " for " + one + ", " + n + " for " + two);
        told = moved ? read(n, one, two) : [];
        var text = told.join(" ") || "Name both sides, then move the slider. A rough weight is enough. If it's even, tap the middle.";
        if (say.dataset.now === text) return;
        say.dataset.now = text; say.textContent = "";
        if (!moved) say.appendChild(el("p", "", text));
        else { say.appendChild(el("p", "lead", told[0])); say.appendChild(el("p", "", told[1])); }
      }
      function set() { moved = true; run(); }
      f.addEventListener("input", set); f.addEventListener("click", set);
      f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(); } });
      a.addEventListener("input", run); b.addEventListener("input", run); run();
      return function () {
        if (!moved && ![a, b, call, turn].some(val)) return "";
        return [val(a) && "True: " + val(a), val(b) && "Also true: " + val(b), moved && "Weight: " + o.textContent, moved && told.join(" "), val(call) && "What I'll do: " + val(call), val(turn) && "I'll weigh it again if: " + val(turn)].filter(Boolean).join("\n");
      };
    },

    // Practice: a moment and three replies, one round at a time. The first reply in the data is the one that fits.
    talk: function (box, s) {
      var area = box.appendChild(el("div", "talk"));
      function round(n, focus) {
        var r = s.rounds[n], replies = r.slice(1), shift = (r[0].length + n) % 3, order = [0, 1, 2].map(function (i) { return (i + shift) % 3; });
        area.textContent = "";
        area.appendChild(el("p", "count", (n + 1) + " of " + s.rounds.length));
        var h = area.appendChild(el("h3", "", r[0])); h.tabIndex = -1;
        var ul = area.appendChild(el("ul", "answers")), all = order.map(function (i) {
          var b = ul.appendChild(el("li")).appendChild(button("", "", function () {
            all.forEach(function (o, k) {
              o.disabled = true;
              if (order[k] === 0) { o.className = "right"; o.appendChild(el("span", "mark", i ? "Try this" : "That's it")); }
              else if (order[k] === i) { o.className = "picked"; o.appendChild(el("span", "mark", "Your pick")); }
            });
            var why = area.appendChild(el("div", "why")), p = why.appendChild(el("p", "", replies[i][1])); p.tabIndex = -1;
            if (i) { var q = why.appendChild(el("p")); q.appendChild(el("b", "", "Try this. ")); q.appendChild(el("span", "", replies[0][1])); }
            var last = n === s.rounds.length - 1;
            why.appendChild(button(last ? "Finish" : "Next one", "btn", function () { if (last) end(); else round(n + 1, true); }));
            p.focus();
          }));
          b.appendChild(el("span", "", replies[i][0]));
          return b;
        });
        if (focus) h.focus();
      }
      function end() {
        area.textContent = "";
        var h = area.appendChild(el("h3", "", "Now try it with your own.")); h.tabIndex = -1;
        area.appendChild(button("Practice again", "btn quiet", function () { round(0, true); }));
        h.focus();
      }
      round(0);
      return function () { return ""; };
    },
    pick: function (box, s) {
      var keys = Object.keys(s.nodes), path = [], area = box.appendChild(el("div", "guide")), end = null;
      function show(id, focus) {
        var n = s.nodes[id];
        area.textContent = ""; end = null;
        if (Array.isArray(n)) {
          var h = area.appendChild(el("h3", "", n[0])); h.tabIndex = -1;
          var ul = area.appendChild(el("div", "choices"));
          n.slice(1).forEach(function (a) { ul.appendChild(button(a[0], "btn quiet", function () { path.push([id, n[0], a[0]]); show(a[1], true); })); });
        } else {
          end = n;
          var b = area.appendChild(el("div", "numbers")), t = b.appendChild(el("h3", "", n.t)); t.tabIndex = -1;
          b.appendChild(el("p", "", n.p));
          if (s.flips) { var w = b.appendChild(el("p", "flips")); w.appendChild(el("b", "", "What would change this. ")); w.appendChild(document.createTextNode(s.flips)); }
        }
        if (path.length) area.appendChild(button("Go back one", "remove", function () { show(path.pop()[0], true); }));
        if (focus) area.querySelector("h3").focus();
      }
      show(keys[0]);
      return function () { return path.length ? path.map(function (p) { return p[1] + " " + p[2]; }).concat(end ? ["", end.t, end.p] : [], end && s.flips ? ["What would change this. " + s.flips] : []).join("\n") : ""; };
    },

    rows: function (box, s) {
      var tally = s.max || s.ticked || s.share !== undefined ? live("tally") : null, list = el("div", "rows"), all = [];
      if (tally) box.appendChild(tally);
      box.appendChild(list);
      function run() {
        all.forEach(function (r, i) { put(r.head, s.item + " " + (i + 1)); r.cut.setAttribute("aria-label", "Remove " + s.item.toLowerCase() + " " + (i + 1)); });
        if (!tally) return;
        var tick = s.cols.findIndex(function (c) { return c[1] === "tick"; }), n = all.length;
        if (!n) { put(tally, "Your list is empty. Add one."); return; }
        if (s.max) {
          n = all.filter(function (r) { return r.f.some(function (f) { return val(f); }); }).length;
          put(tally, !n ? "Nothing written yet." : n > s.max ? n + " is too many. " + (s.over || "Cut " + (n - s.max) + ".") : s.fits); return;
        }
        if (s.ticked) { put(tally, all.filter(function (r) { return r.f[tick].checked; }).length + " of " + n + " " + s.ticked); return; }
        var nums = all.map(function (r) { return [val(r.f[0]), number(r.f[s.share])]; }).filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; });
        var sum = nums.reduce(function (t, x) { return t + x[1]; }, 0);
        if (nums.length < 3) { put(tally, "Add numbers to at least three to see who carries the load."); return; }
        var part = 0, k = 0; while (part < sum * 0.7) part += nums[k++][1];
        put(tally, k + " of " + nums.length + (k === 1 ? " brings" : " bring") + " in " + Math.round(part / sum * 100) + "% of the total: " + nums.slice(0, k).map(function (x) { return x[0] || "(no name)"; }).join(", ") + ".");
      }
      function add(values) {
        var r = { box: el("div", "work-row") }, top = r.box.appendChild(el("div", "top"));
        r.head = top.appendChild(el("h3"));
        r.cut = top.appendChild(button("Remove", "remove", function () { all.splice(all.indexOf(r), 1); r.box.remove(); run(); more.focus(); }));
        var cells = r.box.appendChild(el("div", "cells"));
        r.f = s.cols.map(function (c, i) { return field(cells.appendChild(el("div", c[1])), c[0], "", c[1], values[i]); });
        all.push(r); list.appendChild(r.box); run();
        return r;
      }
      var more = button("Add another", "btn quiet add", function () { add([]).f[0].focus(); });
      (s.start || [[], [], []]).forEach(function (v) { add([].concat(v)); });
      box.appendChild(more);
      box.addEventListener("input", run); box.addEventListener("change", run);
      return function () {
        var out = all.map(function (r) {
          return r.f.some(function (f) { return f.type !== "checkbox" && val(f); }) ? s.cols.map(function (c, i) { return c[0] + ": " + (c[1] === "tick" ? (r.f[i].checked ? "yes" : "not yet") : val(r.f[i]) || "(blank)"); }).join("\n") : "";
        }).filter(Boolean);
        return out.length ? out.concat(tally && s.share !== undefined ? [tally.textContent] : []).join("\n\n") : "";
      };
    },

    calc: function (box, s) {
      var c = CALCS[s.kind], start = s.start || {}, text = "", f = {};
      box.appendChild(el("p", "hint", "These are sample numbers. Type over them with yours."));
      var grid = box.appendChild(el("div", "fields"));
      c.fields.forEach(function (x) { var d = grid.appendChild(el("div", x[3] === "text" || c.fields.length === 4 || c.fields.length === 2 ? "wide" : "")); f[x[0]] = field(d, x[1], "", x[3] === "text" ? "text" : "num", start[x[0]] !== undefined ? start[x[0]] : x[2]); });
      var err = box.appendChild(live("say")), panel = box.appendChild(el("div", "numbers")), big = panel.appendChild(el("dl", "big")), dots = null, says = panel.appendChild(live("plan"));
      if (s.kind === "rate") { dots = el("div", "dots"); dots.setAttribute("aria-hidden", "true"); for (var i = 0; i < 100; i++) dots.appendChild(document.createElement("i")); panel.insertBefore(dots, says); }
      if (c.note) panel.appendChild(el("p", "note", c.note));
      function run() {
        var v = {}, bad = "", r;
        c.fields.forEach(function (x) {
          if (x[3] === "text") { v[x[0]] = val(f[x[0]]); return; }
          var n = v[x[0]] = number(f[x[0]]), lo = x[4] || 0;
          f[x[0]].removeAttribute("aria-invalid");
          if (bad) return;
          if (isNaN(n)) bad = "\"" + x[1] + "\" needs a number.";
          else if (n < lo) bad = "\"" + x[1] + "\" should be " + plain(lo, 2) + " or more.";
          else if (x[5] !== undefined && n > x[5]) bad = "\"" + x[1] + "\" should be " + plain(x[5]) + " or less.";
          if (bad) f[x[0]].setAttribute("aria-invalid", "true");
        });
        r = bad || c.work(v);
        bad = typeof r === "string" ? r : "";
        put(err, bad); panel.hidden = !!bad;
        if (bad) { text = ""; return; }
        big.textContent = "";
        r.out.forEach(function (o) { var d = big.appendChild(el("div")); d.appendChild(el("dt", "", o[0])); d.appendChild(el("dd", o[1].length > 9 ? "long" : "", o[1])); });
        put(says, r.say.join(" "));
        if (dots) each(dots.children, function (d, n) { d.className = n < r.dots ? "on" : ""; });
        text = c.fields.map(function (x) { return x[1] + " " + (val(f[x[0]]) || "(blank)"); }).concat([""], r.out.map(function (o) { return o[0] + ": " + o[1]; }), r.say).join("\n");
      }
      box.addEventListener("input", run); run();
      return function () { return text; };
    },

    timer: function (box, s) {
      var total = s.minutes * 60, left = total, tick = null, until = 0, done = false;
      var cue = box.appendChild(el("p", "cue")), clock = box.appendChild(el("p", "clock")), bar = box.appendChild(el("div", "bar")), fill = bar.appendChild(document.createElement("i")), say = live("say");
      var round = s.cues.reduce(function (t, c) { return t + c[1]; }, 0);
      var go = button("Start", "btn", function () { if (tick) stop(); else { if (done || left <= 0) reset(); until = Date.now() + left * 1000; tick = setInterval(run, 200); go.textContent = "Pause"; say.textContent = ""; run(); bell(true); awake(true); } });
      var row = el("div", "row"); row.appendChild(go); row.appendChild(button("Start over", "btn quiet", function () { stop(); bell(false); reset(); }));
      box.appendChild(say); box.appendChild(row);
      var ring = field(box, "Play a soft sound when it ends", "", "tick"), Sound = window.AudioContext || window.webkitAudioContext, audio = null, tones = [], lock = null, title = document.title;
      if (!Sound) ring.parentNode.hidden = true;
      ring.addEventListener("change", function () { if (tick) bell(true); });
      // The sound is set for the end when you press Start, so it's on time even if you're in another tab.
      function bell(on) {
        tones.forEach(function (o) { o.disconnect(); }); tones = [];
        if (!on || !ring.checked || !Sound) return;
        audio = audio || new Sound(); audio.resume();
        [0, 0.8, 1.6].forEach(function (d) {
          var o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + Math.max(0, (until - Date.now()) / 1000) + d;
          o.frequency.value = 528; o.connect(g); g.connect(audio.destination);
          g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.25, at + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, at + 1.4);
          o.start(at); o.stop(at + 1.5); tones.push(g);
        });
      }
      // Keeps a phone's screen on while you follow along.
      function awake(on) {
        if (lock) { lock.release(); lock = null; }
        if (on && s.cues.length && navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { if (tick) lock = l; else l.release(); }, function () {});
      }
      document.addEventListener("visibilitychange", function () { if (!document.hidden) { document.title = title; if (tick) awake(true); } });
      function stop() { if (left > 0) bell(false); clearInterval(tick); tick = null; awake(false); go.textContent = left < total && left > 0 ? "Keep going" : "Start"; }
      function reset() { left = total; done = false; say.textContent = ""; draw(); go.textContent = "Start"; }
      function draw() {
        var whole = Math.ceil(left - 0.001), at = (total - left) % (round || 1), i = 0;
        clock.textContent = Math.floor(whole / 60) + ":" + ("0" + whole % 60).slice(-2);
        fill.style.width = (total - left) / total * 100 + "%";
        if (!s.cues.length) { cue.hidden = true; return; }
        while (i < s.cues.length - 1 && at >= s.cues[i][1]) at -= s.cues[i++][1];
        var words = left === total ? "Ready when you are." : left <= 0 ? "Done." : s.cues[i][0];
        if (cue.textContent !== words) put(cue, words);
      }
      function run() { left = Math.max(0, (until - Date.now()) / 1000); draw(); if (left <= 0) { done = true; stop(); put(say, s.after || "Time's up."); if (document.hidden) document.title = "Time's up: " + title; } }
      reset();
      return function () { return ""; };
    },

    loop: function (box, s) {
      var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), wrap = el("div", "loop"), left = wrap.appendChild(el("div")), list = [];
      function node(tag, at, parent) { var n = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { n.setAttribute(k, at[k]); }); (parent || svg).appendChild(n); return n; }
      for (var i = 0; i < 6; i++) list.push(field(left, "Part " + (i + 1) + (i > 2 ? " (if you need it)" : ""), "", "text", s.start[i] || ""));
      var closes = field(left, s.closes || "The last part really does lead back to the first", "", "tick");
      // The part to push. Its choices follow what's typed above.
      var pushId = "t" + (++ids), pushLabel = left.appendChild(el("label", "", "Which part turns slowest?")), slow = left.appendChild(document.createElement("select")), slowAt = -1;
      pushLabel.htmlFor = slow.id = pushId;
      slow.addEventListener("input", function () { slowAt = Number(slow.value); });  // Before the drawing hears it.
      svg.setAttribute("viewBox", "0 0 520 480"); svg.setAttribute("role", "img"); wrap.appendChild(svg); box.appendChild(wrap);
      var say = box.appendChild(live("say"));
      function lines(t) { var out = [""]; t.split(/\s+/).forEach(function (w) { var l = out[out.length - 1]; if (l && (l + " " + w).length > 17) out.push(w); else out[out.length - 1] = l ? l + " " + w : w; }); return out.slice(0, 4).map(function (l) { return l.length > 19 ? l.slice(0, 18) + "…" : l; }); }
      function parts() { return list.map(val).filter(Boolean); }
      function run() {
        var p = parts(), n = p.length, R = 158, cx = 260, cy = 240;
        if (slowAt >= n) slowAt = -1;
        slow.textContent = "";
        [["Not sure yet", -1]].concat(p.map(function (t, i) { return [t, i]; })).forEach(function (o) { var x = slow.appendChild(document.createElement("option")); x.textContent = o[0]; x.value = o[1]; });
        slow.value = slowAt;
        svg.textContent = ""; svg.setAttribute("aria-label", n ? "A loop: " + p.join(", then ") + (closes.checked ? ", then back to the start." : ".") + (slowAt < 0 ? "" : " The slow part is " + p[slowAt] + ".") : "An empty loop");
        node("circle", { cx: cx, cy: cy, r: R, "class": "ring" + (closes.checked ? "" : " open") });
        p.forEach(function (t, i) {
          var a = -Math.PI / 2 + i * 2 * Math.PI / n, m = a + Math.PI / n, x = cx + R * Math.cos(m), y = cy + R * Math.sin(m), g;
          if (n > 1 && (i < n - 1 || closes.checked)) node("path", { d: "M-9 -11 L11 0 L-9 11 Z", "class": "tip", transform: "translate(" + x + " " + y + ") rotate(" + (m * 180 / Math.PI + 90) + ")" });
          x = cx + R * Math.cos(a); y = cy + R * Math.sin(a);
          g = lines(t);
          node("rect", { x: x - 82, y: y - 16 - g.length * 11, width: 164, height: 32 + g.length * 22, rx: 6, "class": i === slowAt ? "part slow" : "part" });
          g.forEach(function (l, k) { node("text", { x: x, y: y + 6 + (k - (g.length - 1) / 2) * 22, "text-anchor": "middle" }).textContent = l; });
        });
        put(say, n < 3 ? "A loop needs at least three parts." : closes.checked ? (slowAt < 0 ? "The loop closes. Now pick the part that turns slowest." : "Push here: " + p[slowAt] + ".") : "Read it out loud: this leads to that. Tick the box when the end leads back to the start.");
      }
      box.addEventListener("input", run); box.addEventListener("change", run); run();
      return function () { var p = parts(); return p.length ? p.map(function (t, i) { return i + 1 + ". " + t; }).join("\n") + (closes.checked ? "\nBack to 1." : "\nThe loop doesn't close yet.") + (slowAt < 0 ? "" : "\nPush here: " + p[slowAt]) : ""; };
    },

    line: function (box) {
      var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), wrap = el("div", "loop trend"), left = wrap.appendChild(el("div"));
      var what = field(left, "What are you looking at?", "Health, work, money or a relationship.", "text");
      left.appendChild(el("p", "hint", "Now give it three scores. 1 is low, 10 is high."));
      var picks = ["Three years ago", "A year ago", "Today"].map(function (t) {
        var l = left.appendChild(el("label", "", t)), f = left.appendChild(document.createElement("select"));
        l.htmlFor = f.id = "t" + (++ids);
        for (var i = 0; i <= 10; i++) { var o = f.appendChild(document.createElement("option")); o.value = i || ""; o.textContent = i || "Pick a number"; }
        return f;
      });
      svg.setAttribute("viewBox", "0 0 420 330"); svg.setAttribute("role", "img"); wrap.appendChild(svg); box.appendChild(wrap);
      var say = box.appendChild(el("div", "verdict"));
      say.setAttribute("role", "status");
      var next = field(box, "One new thing I'll add this week", "A new place, a new skill or a new person.", "text"), told = [];
      function node(tag, at, text) { var n = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { n.setAttribute(k, at[k]); }); if (text) n.textContent = text; svg.appendChild(n); return n; }
      function read(a, b, c) { // Which way it's going, then what to do about it.
        if (c > a && c > b) return ["Your line is rising.", b < a ? "It dropped, and you've climbed past where you were. Whatever you started doing in the last year, keep doing it." : "Today is one point on it. Keep doing what got you here, and add one new thing this week."];
        if (c > a && c === b) return ["Your line rose, then went flat.", "You're ahead of three years ago, but the last year held still. One new thing this week is how it starts up again."];
        if (c > a) return ["You're above where you were three years ago and below last year.", "Is this a bad day or a longer slide? Three points can't tell you, but you may know. If it's a bad day, don't change the whole plan over it. If it's been sliding for months, find out what changed. Score it again in a month."];
        if (c === a && b === a) return ["Your line is flat.", "Steady is fine if this is where you want it. If it isn't, the same weeks will keep giving you the same line. Add one new thing this week."];
        if (c === a) return b > a ? ["You went up, then came back down.", "Think about what you were doing a year ago that you've stopped. Start with that."] : ["You dropped, and you've climbed back.", "You already know how to climb. Keep doing what turned it around."];
        if (c > b) return ["Your line has turned up.", "You're not back to where you were three years ago, but you've been climbing for a year. Keep doing what turned it around."];
        if (c === b) return ["Your line fell, then leveled off.", "The drop has stopped. Pick the one thing that would lift it a point, and do that this week."];
        return ["Your line is falling.", "This may be more than a bad day. Name one thing that changed, and work on that first. Tell someone you trust this week. If it's your health, see a professional."];
      }
      function run() {
        var v = picks.map(function (f) { return Number(f.value); }), xs = [62, 262, 362], names = ["3 years ago", "1 year ago", "Today"], full = v.every(Boolean), pts = [];
        function y(n) { return 270 - (n - 1) * 25; }
        svg.textContent = "";
        [1, 5, 10].forEach(function (n) { node("path", { d: "M40 " + y(n) + "H400", "class": "rule" }); node("text", { x: 30, y: y(n) + 6, "text-anchor": "end" }, String(n)); });
        xs.forEach(function (x, i) { node("text", { x: x, y: 312, "text-anchor": "middle" }, names[i]); if (v[i]) pts.push([x, y(v[i]), v[i]]); });
        if (pts.length > 1) node("path", { d: "M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join("L"), "class": "run" });
        pts.forEach(function (p) { node("circle", { cx: p[0], cy: p[1], r: 8, "class": "dot" }); node("text", { x: p[0], y: p[1] - 17, "text-anchor": "middle", "class": "at" }, String(p[2])); });
        svg.setAttribute("aria-label", pts.length ? "Your line. " + names.map(function (t, i) { return v[i] ? t + ", " + v[i] + ". " : ""; }).join("") : "An empty chart, from 1 to 10.");
        told = full ? read(v[0], v[1], v[2]) : [];
        var text = full ? told.join(" ") : "Pick all three numbers to see your line.";
        if (say.dataset.now === text) return;
        say.dataset.now = text; say.textContent = "";
        if (!full) say.appendChild(el("p", "", text));
        else { say.appendChild(el("p", "lead", told[0])); say.appendChild(el("p", "", told[1])); }
      }
      picks.forEach(function (f) { f.addEventListener("change", run); }); run();
      return function () {
        var some = picks.some(function (f) { return f.value; });
        return [val(what) && "Looking at: " + val(what)].concat(picks.map(function (f, i) { return f.value && ["Three years ago", "A year ago", "Today"][i] + ": " + f.value + " out of 10"; }), some && told.length ? told.join(" ") : "", val(next) && "One new thing this week: " + val(next)).filter(Boolean).join("\n");
      };
    },
  };

  var texts = specs.map(function (s) {
    var box = place.appendChild(el("div", "work work-" + s.type)), title = s.title || CALCS[s.kind].title;
    if (specs.length > 1 && s.type !== "pick") box.appendChild(el("h3", "", title));
    if (s.intro) box.appendChild(el("p", "", s.intro));
    return [title, MAKE[s.type](box, s)];
  });

  // ---- take it with you ----
  if (specs.some(function (s) { return s.type !== "timer"; })) {
    var row = place.appendChild(el("div", "row take")), status = place.appendChild(live("copied"));
    row.appendChild(button("Copy my answers", "btn copy", function () {
      var parts = texts.map(function (t) { var body = t[1](); return body ? t[0] + "\n\n" + body : ""; }).filter(Boolean);
      if (!parts.length) { status.textContent = "There's nothing to copy yet."; return; }
      copy([document.querySelector("h1").textContent.trim()].concat(parts).join("\n\n"));
    }));
    row.appendChild(button("Print this page", "btn quiet", function () { window.print(); }));
    place.addEventListener("input", function () { status.textContent = ""; });
  }
  function copy(text) {
    function ok() { status.textContent = "Copied. Paste it wherever you keep notes."; }
    function old() {
      var t = document.createElement("textarea"), worked = false;
      t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { worked = document.execCommand("copy"); } catch (e) {}
      t.remove();
      if (worked) ok(); else status.textContent = "Your browser wouldn't copy it. You can print the page instead.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, old); else old();
  }
})();
