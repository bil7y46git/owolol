// Stamps. They were called merit badges until Dec 25, 2026, and the saved notes keep that name so nobody loses theirs.
// Nothing is kept unless the reader presses "Remember my stamps" (David, Dec 26, 2026). Then it stays in this browser and is never sent anywhere.
(function () {
  var KEY = "owolol-badges", KEEP = "owolol-keep", WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven"];
  var keep = false, panel = document.getElementById("panel"), slots = Array.prototype.slice.call(panel.querySelectorAll(".slot")), keepSay = document.getElementById("keep-say"), keepBtn = document.getElementById("badge-keep");
  var titles = JSON.parse(document.getElementById("badge-titles").textContent);
  var cards = Array.prototype.slice.call(document.querySelectorAll(".badge"));
  var status = document.getElementById("notes-status"), who = document.getElementById("badge-who");
  var state = { name: "", badges: {} };

  // Keeps only what this page knows about, so an old or edited copy can't break it.
  function clean(raw) {
    var out = { name: "", badges: {} };
    if (!raw || typeof raw !== "object") return out;
    if (typeof raw.name === "string") out.name = raw.name.slice(0, 60);
    cards.forEach(function (c) {
      var b = raw.badges && raw.badges[c.id];
      if (!b || !Array.isArray(b.notes)) return;
      out.badges[c.id] = {
        notes: Array.prototype.map.call(c.querySelectorAll("textarea"), function (t, i) { return typeof b.notes[i] === "string" ? b.notes[i].slice(0, 2000) : ""; }),
        doing: b.doing === true,
        done: /^\d{4}-\d{2}-\d{2}$/.test(b.done) ? b.done : ""
      };
    });
    return out;
  }
  // Writes only when the reader has asked owolol to remember.
  function store() {
    if (!keep) return false;
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { status.textContent = "Your browser isn't saving notes. Save a copy before you leave."; return false; }
  }
  function count() { return cards.filter(function (c) { return state.badges[c.id] && state.badges[c.id].done; }).length; }
  function title(n) { return titles.reduce(function (t, x) { return n >= x.at ? x.name : t; }, ""); }
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }

  function draw() {
    var n = count(), t = title(n);
    var next = titles.filter(function (x) { return x.at > n; })[0], more = next ? next.at - n : 0;
    document.getElementById("badge-count").textContent = n + " of " + cards.length + " stamps." + (t ? " You're " + t + "." : "") + (next ? " " + (WORDS[more] || more) + " more " + (more === 1 ? "makes" : "make") + " you " + next.name + "." : "");
    // The panel fills in the order the stamps were earned.
    var earned = cards.filter(function (c) { return state.badges[c.id] && state.badges[c.id].done; }).sort(function (a, b) { return state.badges[a.id].done < state.badges[b.id].done ? -1 : state.badges[a.id].done > state.badges[b.id].done ? 1 : 0; });
    slots.forEach(function (s, i) {
      var c = earned[i], at = s.dataset.id || "";
      if ((c ? c.id : "") === at && s.firstChild) return;
      s.textContent = ""; s.dataset.id = c ? c.id : ""; s.classList.toggle("filled", !!c);
      if (!c) { var num = document.createElement("span"); num.textContent = i + 1; s.appendChild(num); return; }
      var a = document.createElement("a"), img = c.querySelector(".patch").cloneNode(true);
      a.href = "#" + c.id; img.alt = c.dataset.name + " stamp"; a.appendChild(img); s.appendChild(a);
    });
    Array.prototype.forEach.call(panel.querySelectorAll(".panel-group"), function (g) {
      var at = Number(g.dataset.at), got = n >= at;
      g.classList.toggle("reached", got);
      g.querySelector(".at").textContent = got ? "reached" : "at " + at;
    });
    keepSay.textContent = keep ? "owolol is remembering your stamps and notes in this browser. They're never sent to us." : "Your panel isn't being remembered yet. If you leave this page, it starts over.";
    keepBtn.textContent = keep ? "Stop remembering" : "Remember my stamps";
    keepBtn.className = keep ? "btn quiet" : "btn";
    var now = document.getElementById("badge-now"), doing = cards.filter(function (c) { var b = state.badges[c.id]; return b && b.doing && !b.done; });
    now.textContent = doing.length ? "You're working on " : "";
    doing.forEach(function (c, i) {
      var a = document.createElement("a");
      a.href = "#" + c.id; a.textContent = c.dataset.name;
      now.append(i ? (i === doing.length - 1 ? " and " : ", ") : "", a);
    });
    if (doing.length) now.append(".");
    cards.forEach(function (c) {
      var b = state.badges[c.id], done = !!(b && b.done), started = b && b.notes.some(function (x) { return x.trim(); });
      c.classList.toggle("earned", done);
      c.querySelector(".state").textContent = done ? "Earned" : b && b.doing ? "In progress" : started ? "Started" : "";
      var on = c.querySelector(".work-on");
      if (on) { on.hidden = done; on.textContent = b && b.doing ? "Stop working on this" : "I'm working on this"; }
      c.querySelector(".print").hidden = !done;
      c.querySelector("[type=submit], .play-link").hidden = done;
    });
  }
  function fill() {
    who.value = state.name;
    cards.forEach(function (c) {
      c.querySelectorAll("textarea").forEach(function (t, i) { t.value = state.badges[c.id] ? state.badges[c.id].notes[i] : ""; });
      c.querySelector(".saved").textContent = "";
    });
    draw();
  }

  var NOT = "It isn't being remembered. Press \"Remember my stamps\" in your panel, or save a copy before you leave.";
  keepBtn.addEventListener("click", function () {
    if (!keep) {
      keep = true;
      try { localStorage.setItem(KEEP, "1"); } catch (e) {}
      if (!store()) { keep = false; draw(); status.textContent = ""; keepSay.textContent = "Your browser won't let this site remember anything. Save a copy before you leave."; return; }
      draw(); keepSay.textContent = "Done. " + keepSay.textContent;
    } else {
      keep = false;
      try { localStorage.removeItem(KEY); localStorage.removeItem(KEEP); localStorage.removeItem("owolol-big30"); } catch (e) {}
      draw(); keepSay.textContent = "owolol has stopped remembering and cleared what it kept. What's on this page stays until you leave.";
    }
    Array.prototype.forEach.call(document.querySelectorAll(".badge .saved"), function (s) { s.textContent = ""; });
  });

  cards.forEach(function (c) {
    var areas = Array.prototype.slice.call(c.querySelectorAll("textarea")), saved = c.querySelector(".saved");
    c.addEventListener("input", function () {
      var b = state.badges[c.id] || { notes: [], done: "" };
      b.notes = areas.map(function (t) { return t.value; });
      state.badges[c.id] = b;
      saved.textContent = store() ? "Saved in this browser." : keep ? "Not saved." : NOT;
      draw();
    });
    var on = c.querySelector(".work-on");
    if (on) on.addEventListener("click", function () {
      var b = state.badges[c.id] || { notes: areas.map(function (t) { return t.value; }), done: "" };
      b.doing = !b.doing;
      state.badges[c.id] = b;
      store();
      saved.textContent = (b.doing ? "It's on your list at the top of this page." : "It's off your list. Your notes are still here.") + (keep ? "" : " " + NOT);
      draw();
    });
    c.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var empty = areas.filter(function (t) { return !t.value.trim(); })[0];
      if (empty) { saved.textContent = "Write a line in each box first."; empty.focus(); return; }
      var before = title(count());
      state.badges[c.id].done = today();
      store(); draw();
      var now = title(count());
      saved.textContent = "You earned " + c.dataset.name + "." + (now !== before ? " That makes you " + now + "." : "") + (keep ? "" : " " + NOT);
      c.querySelector(".print").focus();
    });
    c.querySelector(".print").addEventListener("click", function () {
      var cert = document.getElementById("certificate"), b = state.badges[c.id], t = title(count());
      cert.textContent = "";
      var patch = c.querySelector(".patch").cloneNode(true);
      cert.appendChild(patch);
      [["h2", c.dataset.name], ["p", state.name], ["p", new Date(b.done + "T12:00:00").toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })], ["p", t], ["p", "owolol"]].forEach(function (x) {
        if (!x[1]) return;
        var el = document.createElement(x[0]); el.textContent = x[1]; cert.appendChild(el);
      });
      var go = function () { window.print(); };
      patch.decode().then(go, go); // the seal has to be ready before the page prints
    });
  });

  who.addEventListener("input", function () { state.name = who.value; store(); });
  document.getElementById("badge-save").addEventListener("click", function () {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
    a.download = "owolol-stamps.json"; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    status.textContent = "Saved a copy to your device.";
  });
  var file = document.getElementById("badge-file");
  document.getElementById("badge-load").addEventListener("click", function () { file.click(); });
  file.addEventListener("change", function () {
    if (!file.files[0]) return;
    file.files[0].text().then(function (t) {
      var raw = JSON.parse(t);
      if (!raw || typeof raw.badges !== "object" || !raw.badges) throw new Error("not a copy");
      state = clean(raw); store(); fill();
      status.textContent = "Loaded your copy. It replaced the notes that were here.";
    }).catch(function () { status.textContent = "That file isn't a saved copy from this page. Nothing changed."; })
      .then(function () { file.value = ""; });
  });
  var del = document.getElementById("badge-delete"), sure = false;
  del.addEventListener("click", function () {
    if (!sure) { sure = true; del.textContent = "Yes, delete them all"; status.textContent = "This can't be undone."; return; }
    sure = false; del.textContent = "Delete my stamps and notes";
    try { localStorage.removeItem(KEY); localStorage.removeItem("owolol-big30"); } catch (e) {}
    state = clean(null); fill(); status.textContent = "Your stamps and notes are deleted.";
  });
  del.addEventListener("blur", function () { if (sure) { sure = false; del.textContent = "Delete my stamps and notes"; status.textContent = ""; } });

  // Stamps kept before the switch existed count as a yes, so nobody loses theirs.
  try {
    var had = localStorage.getItem(KEY);
    keep = localStorage.getItem(KEEP) === "1" || !!had;
    if (keep) { localStorage.setItem(KEEP, "1"); state = clean(JSON.parse(had)); }
  } catch (e) {}
  panel.hidden = false;
  fill();

  // A link such as /stamps/#grinder opens that stamp.
  function openLinked() {
    var c = cards.filter(function (x) { return "#" + x.id === location.hash; })[0];
    if (c) { c.open = true; c.scrollIntoView(); }
  }
  window.addEventListener("hashchange", openLinked);
  openLinked();
})();
