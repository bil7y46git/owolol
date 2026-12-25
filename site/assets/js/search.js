// Search runs in the browser over /search.json. What you type is not sent anywhere.
(function () {
  var input = document.getElementById("find"), list = document.getElementById("results"), status = document.getElementById("search-status");
  var skip = " a an and are at be better can do for get help how i im in is it me my need of on or so the this to too want what when with you your ";
  var index = null;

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

  function show() {
    var q = input.value.trim(), found = find(q);
    list.textContent = "";
    found.forEach(function (r) {
      var li = document.createElement("li"), a = document.createElement("a"), s = document.createElement("span"), k = document.createElement("small");
      a.href = r.row.raw[0]; a.textContent = r.row.raw[1]; s.textContent = r.row.raw[2]; k.textContent = r.row.raw[4];
      li.append(a, " ", k, s); list.appendChild(li);
    });
    status.textContent = !q ? "" : found.length ? found.length + (found.length === 1 ? " result" : " results") : "Nothing matched. Try one plain word, like work, money or sleep.";
  }

  input.value = new URLSearchParams(location.search).get("q") || "";
  status.textContent = "Loading";
  fetch("/search.json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (rows) {
    index = rows.map(function (r) { return { raw: r, name: words(r[1]).map(stem), line: words(r[2]).map(stem), more: words(r[3]).map(stem) }; });
    show(); countEmpty();
    input.addEventListener("input", show);
    input.form.addEventListener("submit", function (e) {
      e.preventDefault(); show(); countEmpty();
      history.replaceState(null, "", "?q=" + encodeURIComponent(input.value.trim()));
    });
  }).catch(function () { status.textContent = "Search didn't load. Try again, or browse the Toolbox."; });
})();
