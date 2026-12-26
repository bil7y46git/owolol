// Draw your wave. Everything stays in this page. It's kept in this browser only if the reader asks.
(function () {
  var box = document.getElementById("draw"), KEY = "owolol-wave", MOST = 10, small = matchMedia("(max-width: 40rem)"), W = small.matches ? 640 : 1000, H = 560, TOP = 70, LOW = 400, MID = (TOP + LOW) / 2;
  var NS = "http://www.w3.org/2000/svg", INK = "#14284C", RED = "#B93A22", FOAM = "#FDFAF2";
  var NOTE = "Just an illustration. Real life waves are far more complex.";
  var SPANS = { week: ["A week", "Seven days ago", "Today"], year: ["A year", "A year ago", "Today"], life: ["My life so far", "Birth", "Today"] };
  var CALLS = [
    ["A bad day", "It hurts, and it's one day.", "Then let it be one day. Step back and look at the whole wave.", "zoom-out", "Zoom out"],
    ["A low season", "It's gone on for a while.", "A low season is part of the shape. You can't stop every wave, but you can get low and stay in the boat.", "brace", "Brace"],
    ["A turn in the long arc", "Things are heading somewhere new.", "Then it deserves a good look, and some company. Pick one thing you can change and one person to talk to about it.", "read-the-trend-line-not-the-day", "Read the trend line, not the day"],
    ["I can't tell yet", "It's too soon to know.", "That's a judgment call too. You usually can't know yet whether something is good or bad.", "run-the-maybe-test", "Run the Maybe test"],
  ];
  // x and y run from 0 to 100. y is how it felt: 0 is the hardest, 100 is the best.
  var state = { span: "year", at: [], arc: false }, next = 1, kept = false, open = 0;
  try { var old = JSON.parse(localStorage.getItem(KEY)); if (old && SPANS[old.span] && Array.isArray(old.at)) {
    state.span = old.span; state.arc = !!old.arc; kept = true;
    state.at = old.at.slice(0, MOST).map(function (m) { return { id: next++, x: hold(m.x), y: hold(m.y), say: String(m.say || "").slice(0, 24) }; });
  } } catch (e) {}

  function hold(v) { v = Math.round(+v); return isFinite(v) ? Math.min(100, Math.max(0, v)) : 50; }
  function el(parent, tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  function svg(parent, tag, set, text) { var e = document.createElementNS(NS, tag); for (var k in set) e.setAttribute(k, set[k]); if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function button(parent, text, cls, go) { var b = el(parent, "button", text, cls); b.type = "button"; b.addEventListener("click", go); return b; }
  function px(m) { return 40 + m.x * (W - 80) / 100; }
  function py(m) { return LOW - m.y / 100 * (LOW - TOP); }
  function sorted() { return state.at.slice().sort(function (a, b) { return a.x - b.x || a.id - b.id; }); }

  // The page
  var spans = el(box, "fieldset", "", "spans"); el(spans, "legend", "How far back?");
  Object.keys(SPANS).forEach(function (k) {
    var l = el(spans, "label"), i = el(l, "input"); i.type = "radio"; i.name = "span"; i.value = k; i.checked = state.span === k;
    el(l, "span", SPANS[k][0]); i.addEventListener("change", function () { state.span = k; paint(); });
  });
  var frame = el(box, "div", "", "sheet"), pic = svg(frame, "svg", { role: "img" });
  var hint = el(box, "p", "", "ask"); hint.setAttribute("aria-live", "polite");
  var list = el(box, "ol", "", "moments");
  var row = el(box, "div", "", "row"), addBtn = button(row, "Add a moment", "btn", function () { add(50, 50, true); });
  var arcBtn = button(row, "", "btn quiet", function () { state.arc = !state.arc; paint(); });
  var call = el(box, "section", "", "call"), keep = el(box, "div", "", "row keep");
  var keepBtn = button(keep, "", "btn quiet", function () {
    try { localStorage.setItem(KEY, JSON.stringify({ span: state.span, arc: state.arc, at: state.at.map(function (m) { return { x: m.x, y: m.y, say: m.say }; }) })); kept = true; tell("Kept in this browser. Anyone who uses it can see your wave."); }
    catch (e) { tell("This browser won't let the page keep it. You can save the picture instead."); }
    buttons();
  });
  var saveBtn = button(keep, "Save the picture", "btn quiet", save);
  var wipe = button(keep, "Start over", "btn quiet", function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    kept = false; state.at = []; state.arc = false; rows(); paint(); tell("Cleared. Nothing is kept."); addBtn.focus();
  });
  var told = el(box, "p", "", "note"); told.setAttribute("role", "status");
  function tell(t) { told.textContent = t; }

  // The judgment call shows once there's a wave to look at.
  el(call, "h2", "Look at a low. What is it?");
  el(call, "p", "Only you can make this call. You can change your mind.");
  var answers = el(call, "ul", "", "answers"), after = el(call, "div", "", "why"); after.setAttribute("aria-live", "polite");
  var picks = CALLS.map(function (c) {
    var b = button(el(answers, "li"), "", "", function () {
      picks.forEach(function (o) { o.className = o === b ? "right" : ""; o.setAttribute("aria-pressed", o === b); });
      after.textContent = ""; el(after, "p", c[2]);
      var p = el(after, "p", "A tool that may help: "), a = el(p, "a", c[4]); a.href = "/tools/" + c[3] + "/";
    }), s = el(b, "span"); el(s, "b", c[0]); el(s, "br"); s.appendChild(document.createTextNode(c[1])); b.setAttribute("aria-pressed", "false");
    return b;
  });

  function add(x, y, focus) {
    if (state.at.length >= MOST) return tell("Ten moments is the most this picture holds.");
    var m = { id: next++, x: hold(x), y: hold(y), say: "" };
    state.at.push(m); open = m.id; tell(""); rows(); paint();
    if (focus) document.getElementById("say-" + m.id).focus();
    return m;
  }

  // Every moment also has a row, so the whole thing works from a keyboard.
  function rows() {
    list.textContent = "";
    state.at.forEach(function (m, n) {
      var name = "Moment " + (n + 1), li = el(el(list, "li"), "details"), top = el(li, "summary");
      function title() { top.textContent = name + (m.say.trim() ? ": " + m.say : ""); }
      title(); li.open = open === m.id;
      li.addEventListener("toggle", function () { if (li.open) open = m.id; else if (open === m.id) open = 0; });
      var l = el(li, "label", "Name it (optional)"), t = el(li, "input"); t.type = "text"; t.maxLength = 24; t.value = m.say; t.id = "say-" + m.id; l.htmlFor = t.id; t.autocomplete = "off";
      t.addEventListener("input", function () { m.say = t.value; title(); paint(); });
      [["x", "When", "Earlier", "Later"], ["y", "How it felt", "Harder", "Better"]].forEach(function (d) {
        var w = el(li, "div", "", "range"), r = document.createElement("input"), rl = el(w, "label", d[1]);
        r.type = "range"; r.min = 0; r.max = 100; r.value = m[d[0]]; r.id = d[0] + "-" + m.id; rl.htmlFor = r.id;
        r.setAttribute("aria-label", name + ", " + d[1].toLowerCase());
        function say() { r.setAttribute("aria-valuetext", r.value < 34 ? d[2] : r.value > 66 ? d[3] : "In the middle"); }
        say(); r.addEventListener("input", function () { m[d[0]] = hold(r.value); say(); paint(); });
        el(w, "span", d[2]); w.appendChild(r); el(w, "span", d[3]);
      });
      var x = button(li, "Remove", "remove", function () { state.at.splice(state.at.indexOf(m), 1); rows(); paint(); addBtn.focus(); });
      x.setAttribute("aria-label", "Remove " + name.toLowerCase());
    });
  }

  // A smooth line through the moments that never overshoots them.
  function path() {
    var p = sorted().map(function (m) { return [px(m), py(m)]; }).filter(function (q, i, a) { return !i || q[0] > a[i - 1][0]; });
    if (!p.length) p = [[40, MID]];
    p.unshift([-60, (p[0][1] + MID) / 2]); p.push([W + 60, (p[p.length - 1][1] + MID) / 2]);
    var n = p.length, s = [], t = [], i;
    for (i = 0; i < n - 1; i++) s.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
    for (i = 0; i < n; i++) t.push(!i ? s[0] : i === n - 1 ? s[n - 2] : s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]));
    return function (x) {
      for (var k = 0; k < n - 2 && x > p[k + 1][0];) k++;
      var h = p[k + 1][0] - p[k][0], u = (x - p[k][0]) / h, a = u * u, b = a * u;
      return (2 * b - 3 * a + 1) * p[k][1] + (b - 2 * a + u) * h * t[k] + (3 * a - 2 * b) * p[k + 1][1] + (b - a) * h * t[k + 1];
    };
  }

  function line(f, down) { var d = ""; for (var x = -10; x <= W + 10; x += 5) d += (d ? "L" : "M") + x + "," + (f(x) + (down || 0)).toFixed(1); return d; }

  // The long line: straight through the middle of the moments.
  function arc() {
    var p = state.at.map(function (m) { return [px(m), py(m)]; }), n = p.length, sx = 0, sy = 0, a = 0, b = 0;
    p.forEach(function (q) { sx += q[0] / n; sy += q[1] / n; });
    p.forEach(function (q) { a += (q[0] - sx) * (q[1] - sy); b += (q[0] - sx) * (q[0] - sx); });
    return b < 400 ? null : function (x) { return sy + a / b * (x - sx); };
  }

  function paint() {
    W = small.matches ? 640 : 1000;  // A phone gets a squarer picture, so the words stay readable.
    pic.setAttribute("viewBox", "0 0 " + W + " " + H);
    pic.textContent = "";
    var f = path(), g, x, names = SPANS[state.span];
    var grad = svg(svg(pic, "defs", {}), "linearGradient", { id: "sky", x1: 0, y1: 0, x2: 0, y2: 1 });
    svg(grad, "stop", { offset: 0, "stop-color": "#F6E6C2" }); svg(grad, "stop", { offset: 1, "stop-color": "#DCCFBF" });
    svg(pic, "rect", { width: W, height: H, fill: "url(#sky)" });
    svg(pic, "path", { d: line(f) + "L" + (W + 10) + "," + H + "L-10," + H + "Z", fill: INK });
    [46, 74, 108].forEach(function (d, i) { svg(pic, "path", { d: line(f, d), fill: "none", stroke: "#1F5F9C", "stroke-width": 7 - i * 2, opacity: 0.75 - i * 0.2 }); });
    // Foam: a pale edge with claws hanging from it.
    var claw = "";
    for (x = -10; x < W + 10; x += 22) { var y = f(x), z = f(x + 22), h = 20 + (x * 7 % 13); claw += "M" + x + "," + y.toFixed(1) + "L" + (x + 22) + "," + z.toFixed(1) + "Q" + (x + 18) + "," + (z + h * 0.5).toFixed(1) + " " + (x + 6) + "," + (y + h).toFixed(1) + "Q" + (x + 9) + "," + (y + h * 0.4).toFixed(1) + " " + x + "," + y.toFixed(1) + "Z"; }
    svg(pic, "path", { d: claw, fill: FOAM });
    svg(pic, "path", { d: line(f, 3), fill: "none", stroke: FOAM, "stroke-width": 9 });
    svg(pic, "path", { d: line(f, -2), fill: "none", stroke: INK, "stroke-width": 3 });
    var a = state.arc && state.at.length > 2 && arc();
    if (a) { var d = "M20," + a(20).toFixed(1) + "L" + (W - 20) + "," + a(W - 20).toFixed(1); svg(pic, "path", { d: d, stroke: FOAM, "stroke-width": 9 }); svg(pic, "path", { d: d, stroke: RED, "stroke-width": 5, "stroke-dasharray": "18 11" }); }
    var ends = [];
    sorted().forEach(function (m) {
      var cx = px(m), cy = py(m), r = 17 + Math.abs(m.y - 50) / 50 * 11;
      g = svg(pic, "g", { "data-id": m.id, class: "dot", transform: "translate(" + cx + "," + cy.toFixed(1) + ")" });
      svg(g, "circle", { r: 46, fill: "transparent" });
      svg(g, "circle", { r: r, fill: FOAM, stroke: INK, "stroke-width": 3.5 });
      var s = ""; for (var k = 0; k <= 40; k++) { var w = k / 40 * 4.4 * Math.PI, q = r * 0.74 * k / 40; s += (k ? "L" : "M") + (q * Math.cos(w)).toFixed(1) + "," + (q * Math.sin(w)).toFixed(1); }
      svg(g, "path", { d: s, fill: "none", stroke: "#1F5F9C", "stroke-width": 3.5, "stroke-linecap": "round" });
      if (m.say.trim()) {
        // A name sits above its high or under its low. A crowded one moves a line further.
        var low = m.y < 40, wide = m.say.length * 13 + 16, tx = Math.min(W - wide / 2 - 8, Math.max(wide / 2 + 8, cx)), ty = low ? cy + r + 27 : cy - r - 16;
        for (var tries = 0; tries < 8 && ends.some(function (e) { return Math.abs(e[0] - tx) < (e[2] + wide) / 2 && Math.abs(e[1] - ty) < 28; }); tries++) ty += low ? 28 : -28;
        ty = Math.min(478, Math.max(28, ty)); ends.push([tx, ty, wide]);
        svg(pic, "text", { x: tx, y: ty, "text-anchor": "middle", "font-size": 25, "font-weight": 600, "font-family": "Inter, Arial, sans-serif", fill: low ? FOAM : INK, stroke: low ? INK : "#F1E2C4", "stroke-width": 6, "paint-order": "stroke", "stroke-linejoin": "round" }, m.say);
      }
    });
    svg(pic, "path", { d: "M40,488H" + (W - 40), stroke: FOAM, "stroke-width": 3 });
    svg(pic, "text", { x: 40, y: 520, "font-size": 25, "font-weight": 700, "font-family": "Shippori Mincho, Georgia, serif", fill: FOAM }, names[1]);
    svg(pic, "text", { x: W - 40, y: 520, "text-anchor": "end", "font-size": 25, "font-weight": 700, "font-family": "Shippori Mincho, Georgia, serif", fill: FOAM }, names[2]);
    svg(pic, "text", { x: W / 2, y: 546, "text-anchor": "middle", "font-size": 19, "font-family": "Inter, Arial, sans-serif", fill: FOAM }, NOTE);
    pic.setAttribute("aria-label", state.at.length ? "Your wave, with " + state.at.length + (state.at.length === 1 ? " moment. " : " moments. ") + NOTE : "A calm sea, waiting for your first moment.");
    buttons();
  }

  function buttons() {
    var n = state.at.length, can = n > 2 && arc();
    hint.textContent = !n ? "Tap the picture where a moment belongs. Start with a good one if you like." : n < 3 ? "Add " + (3 - n) + " more to see the shape." : state.arc && can ? "The dashed line runs through the middle of your moments. It only knows what you put in." : "That's your wave. Keep adding, or show the long line.";
    arcBtn.hidden = !can; arcBtn.textContent = state.arc ? "Hide the long line" : "Show the long line";
    addBtn.disabled = n >= MOST; call.hidden = n < 3; keep.hidden = !n;
    keepBtn.textContent = kept ? "Keep my changes" : "Keep my wave on this device";
  }

  // Tap to add, drag to move. A swipe up or down on open water still scrolls the page.
  var held = null, from = null;
  function spot(e) { var b = pic.getBoundingClientRect(); return [((e.clientX - b.left) / b.width * W - 40) / (W - 80) * 100, (LOW - (e.clientY - b.top) / b.height * H) / (LOW - TOP) * 100]; }
  pic.addEventListener("pointerdown", function (e) {
    var g = e.target.closest(".dot"); from = [e.clientX, e.clientY]; held = null;
    if (g) { held = state.at.filter(function (m) { return m.id === +g.dataset.id; })[0]; try { pic.setPointerCapture(e.pointerId); } catch (x) {} }
  });
  pic.addEventListener("touchstart", function (e) { if (e.target.closest(".dot")) e.preventDefault(); }, { passive: false });
  pic.addEventListener("pointermove", function (e) {
    if (!held) return;
    var s = spot(e); held.x = hold(s[0]); held.y = hold(s[1]);
    ["x", "y"].forEach(function (k) { var r = document.getElementById(k + "-" + held.id); r.value = held[k]; });
    paint();
  });
  pic.addEventListener("pointerup", function (e) {
    if (!held && from && Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 8) { var s = spot(e); add(s[0], s[1]); }
    if (held) rows();
    held = from = null;
  });
  pic.addEventListener("pointercancel", function () { held = from = null; });

  // The picture is made in the browser. Nothing is uploaded.
  function save() {
    var c = pic.cloneNode(true); c.setAttribute("xmlns", NS); c.setAttribute("width", W * 2); c.setAttribute("height", H * 2);
    var img = new Image();
    img.onload = function () {
      var cv = document.createElement("canvas"); cv.width = W * 2; cv.height = H * 2; cv.getContext("2d").drawImage(img, 0, 0, W * 2, H * 2);
      cv.toBlob(function (b) {
        if (!b) return tell("The picture didn't save. A screenshot works too.");
        var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "my-wave.png"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); tell("Saved to your device.");
      }, "image/png");
    };
    img.onerror = function () { tell("The picture didn't save. A screenshot works too."); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(c));
  }

  small.addEventListener("change", paint);
  rows(); paint(); box.hidden = false;
})();
