// Working tools: the "Your turn" part of a tool page. Nothing typed here is saved or sent.
(function () {
  function copy(text, status) {
    function ok() { status.textContent = "Copied. Paste it wherever you keep notes."; }
    function old() {
      var t = document.createElement("textarea");
      t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      var done = false;
      try { done = document.execCommand("copy"); } catch (e) {}
      t.remove();
      if (done) ok(); else status.textContent = "Your browser wouldn't copy it. You can print the page instead.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, old); else old();
  }

  // Calculator: tries, wins and a goal.
  Array.prototype.forEach.call(document.querySelectorAll("[data-work=rate]"), function (box) {
    var get = function (n) { return box.querySelector("[name=" + n + "]"); };
    var out = box.querySelector(".numbers"), say = box.querySelector(".say"), status = box.querySelector(".copied"), button = box.querySelector(".copy");
    var dots = box.querySelector(".dots"), text = "";
    for (var i = 0; i < 100; i++) dots.appendChild(document.createElement("i"));
    function whole(el) { var v = el.value.trim(); return /^\d{1,7}$/.test(v) ? Number(v) : NaN; }
    function show(name, v) { box.querySelector("[data-out=" + name + "]").textContent = v; }
    function round(n) { return String(Math.round(n * 10) / 10); }
    function run() {
      var tries = whole(get("tries")), wins = whole(get("wins")), goal = get("goal").value.trim() === "" ? 0 : whole(get("goal")), msg = "";
      status.textContent = "";
      if (!(tries > 0)) msg = "Enter how many times you've tried. Use a whole number above zero.";
      else if (isNaN(wins)) msg = "Enter how many yeses you've had. Use a whole number. Zero is fine.";
      else if (wins > tries) msg = "You can't have more yeses than tries. Check the two numbers.";
      else if (isNaN(goal)) msg = "Use a whole number for your goal, or leave it empty.";
      else if (wins === 0) msg = "No yeses yet, so there isn't a ratio to work out. Keep counting, and change one thing.";
      out.hidden = button.hidden = !!msg;
      say.textContent = msg;
      if (msg) return;
      var per = tries / wins, rate = wins / tries * 100, what = get("what").value.trim() || "tries", yes = get("yes").value.trim() || "a yes";
      show("per", round(per)); show("rate", round(rate) + "%"); show("nos", tries - wins);
      var full = Math.round(rate);
      Array.prototype.forEach.call(dots.children, function (d, n) { d.className = n < full ? "on" : ""; });
      box.querySelector(".dots-say").textContent = full < 1 ? "Fewer than 1 in every 100 tries is a yes." : "About " + full + " in every 100 tries " + (full === 1 ? "is a yes." : "are yeses.");
      var need = goal ? Math.ceil(goal * tries / wins) : 0;
      var plan = goal ? "At this ratio, " + goal + (goal === 1 ? " yes takes" : " yeses take") + " about " + need + (need === 1 ? " try." : " tries.") : "";
      box.querySelector(".plan").textContent = plan;
      text = ["My numbers", "Counting: " + what, "A yes is: " + yes, "Tries: " + tries, "Yeses: " + wins, "No's: " + (tries - wins), "Success rate: " + round(rate) + "%", "Tries for each yes: about " + round(per)]
        .concat(plan ? [plan] : [], get("change").value.trim() ? ["What I'll change next: " + get("change").value.trim()] : []).join("\n");
    }
    box.addEventListener("input", run);
    button.addEventListener("click", function () { copy(text, status); });
    run();
  });

  // Worksheet: a list you build, answer and practice.
  Array.prototype.forEach.call(document.querySelectorAll("[data-work=list]"), function (box) {
    var rows = box.querySelector(".rows"), model = box.querySelector("template"), count = box.querySelector(".tally"), status = box.querySelector(".copied"), id = 0;
    function each(fn) { Array.prototype.forEach.call(rows.children, fn); }
    function tally() {
      var done = rows.querySelectorAll("[type=checkbox]:checked").length, n = rows.children.length;
      count.textContent = n ? done + " of " + n + " practiced out loud" : "Your list is empty. Add one.";
      each(function (r, i) { r.querySelector("h3").textContent = box.dataset.item + " " + (i + 1); r.querySelector(".remove").setAttribute("aria-label", "Remove " + box.dataset.item.toLowerCase() + " " + (i + 1)); });
    }
    function add(text) {
      var r = model.content.firstElementChild.cloneNode(true);
      id += 1;
      Array.prototype.forEach.call(r.querySelectorAll("[data-for]"), function (l) { l.htmlFor = l.dataset.for + "-" + id; });
      Array.prototype.forEach.call(r.querySelectorAll("[data-id]"), function (f) { f.id = f.dataset.id + "-" + id; });
      r.querySelector("[data-id=they]").value = text;
      r.querySelector(".remove").addEventListener("click", function () { r.remove(); tally(); box.querySelector(".add").focus(); });
      rows.appendChild(r);
      tally();
      return r;
    }
    JSON.parse(box.dataset.start).forEach(add);
    box.addEventListener("change", tally);
    box.addEventListener("input", function () { status.textContent = ""; });
    box.querySelector(".add").addEventListener("click", function () { add("").querySelector("[data-id=they]").focus(); });
    box.querySelector(".copy").addEventListener("click", function () {
      var parts = [];
      each(function (r) {
        var they = r.querySelector("[data-id=they]").value.trim(), you = r.querySelector("[data-id=you]").value.trim();
        if (they || you) parts.push("They say: " + (they || "(blank)") + "\nI say: " + (you || "(not written yet)") + "\nPracticed out loud: " + (r.querySelector("[type=checkbox]").checked ? "yes" : "not yet"));
      });
      if (!parts.length) { status.textContent = "There's nothing to copy yet."; return; }
      copy([box.dataset.title].concat(parts).join("\n\n"), status);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-work]"), function (b) { b.hidden = false; });
})();
