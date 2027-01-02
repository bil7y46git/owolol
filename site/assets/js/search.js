// Search runs in the browser over /search.json and /book-topics.json. What you type is not sent anywhere.
(function () {
  var input = document.getElementById("find"), list = document.getElementById("results"), status = document.getElementById("search-status"), box = document.getElementById("in-the-book");
  var skip = " a an and are at be better can do for get help how i im in is it me my need of on or so the this to too want what when with you your ";
  var index = null, topics = null, titles = {};

  function words(s) {
    return s.toLowerCase().replace(/['’]/g, "").split(/[^a-z0-9%]+/).filter(function (w) { return w && skip.indexOf(" " + w + " ") < 0; });
  }
  // "selling", "sells" and "sell" find each other.
  function stem(w) { return w.length > 4 ? w.replace(/ships?$/, "").replace(/(ings?|ers?|ed|es|s|e|y)$/, "") : w; }
  function has(text, w) { return text.some(function (t) { return t === w || (w.length > 3 && t.indexOf(w) === 0); }); }

  function find(q) {
    var want = words(q).map(stem);
    if (!want.length) return [];
    return index.map(function (row, i) {
      var score = 0, hits = 0;
      want.forEach(function (w) {
        var s = (has(row.name, w) ? 6 : 0) + (has(row.line, w) ? 3 : 0) + (has(row.more, w) ? 1 : 0);
        if (s) { hits += 1; score += s; }
      });
      return { row: row, i: i, score: score * hits / want.length };
    }).filter(function (r) { return r.score > 0; })
      .sort(function (a, b) { return b.score - a.score || a.i - b.i; }).slice(0, 30);
  }

  // Counts that a finished search came up empty. The words stay here.
  function countEmpty() { if (input.value.trim() && !list.children.length && window.owololCount) window.owololCount("no-results"); }

  function line(text, cls) { var p = document.createElement("p"); p.textContent = text; if (cls) p.className = cls; return p; }
  function link(text, href) { var a = document.createElement("a"); a.textContent = text; a.href = href; return a; }

  // Says which chapter answers the search, and nothing about what the answer is. "done" means the reader finished typing.
  function showBook(found, done) {
    box.textContent = ""; box.className = ""; box.hidden = true;
    if (!topics) return;
    var q = input.value.trim(), m = window.owololBook.match(topics, q), want = words(q).map(stem);
    if (m.is === "danger") {
      box.append(line("If you or someone else is in danger, call 911.", "lead"), line("If you're thinking about hurting yourself, call or text 988 in the US, any time. It's free. Outside the US, call your local emergency number."));
    } else if (m.is === "yes") {
      m.hits.forEach(function (h) {
        var c = titles[h.ch], more = document.createElement("p");
        box.append(line(c.free ? "You can read this one free." : "The answer is in the book.", "lead"), line(c.name, "chapter"), line("It covers " + h.about + "."));
        if (c.free) more.append(link("Read it free", c.free));
        else { more.append(topics.buy + " "); if (topics.mail) more.append(link("Get an email when it is", topics.mail), ". "); if (c.tools) more.append(link("Free tools for this chapter", c.tools)); }
        box.append(more);
        if (c.note) box.append(line(c.note, "note"));
      });
    } else if (m.is === "near") {
      var h = m.hits[0];
      box.append(line("The book covers part of this.", "lead"), line(titles[h.ch].name, "chapter"), line("It covers " + h.about + ". We can't promise it answers the part about \u201c" + h.left.join(" ") + "\u201d."));
    } else if (m.is === "none" && done && !found.slice(0, 3).some(function (r) { return want.every(function (w) { return has(r.row.name, w); }) && r.row.raw[4] !== "Exercise" && r.row.raw[4] !== "Problem"; })) {
      box.className = "no"; box.append(line("No chapter clearly answers this, so we won't send you to the book for it."));
    } else return;
    box.hidden = false;
  }

  function show(done) {
    var q = input.value.trim(), found = find(q);
    list.textContent = "";
    found.forEach(function (r) {
      var li = document.createElement("li"), a = document.createElement("a"), s = document.createElement("span"), k = document.createElement("small");
      a.href = r.row.raw[0]; a.textContent = r.row.raw[1]; s.textContent = r.row.raw[2]; k.textContent = r.row.raw[4];
      li.append(a, " ", k, s); list.appendChild(li);
    });
    status.textContent = !q ? "" : found.length ? found.length + (found.length === 1 ? " result" : " results") : "Nothing matched. Try one plain word, like work, money or sleep.";
    showBook(found, done === true);
  }

  input.value = new URLSearchParams(location.search).get("q") || "";
  status.textContent = "Loading";
  fetch("/search.json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (rows) {
    index = rows.map(function (r) { return { raw: r, name: words(r[1]).map(stem), line: words(r[2]).map(stem), more: words(r[3]).map(stem) }; });
    show(true); countEmpty();
    input.addEventListener("input", show);
    input.form.addEventListener("submit", function (e) {
      e.preventDefault(); show(true); countEmpty();
      history.replaceState(null, "", "?q=" + encodeURIComponent(input.value.trim()));
    });
    // Search still works if this list doesn't load.
    return fetch("/book-topics.json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (b) {
      titles = b.chapters; topics = window.owololBook.load(b.topics); topics.buy = b.buy; topics.mail = b.mail; show(true);
    }).catch(function () {});
  }).catch(function () { status.textContent = "Search didn't load. Try again, or browse the Toolbox."; });
})();
