// Decides if a chapter of the book answers a search. It runs in the browser over /book-topics.json and holds no book text (docs/runbook.md, "Search and the book").
// "yes": a chapter covers every word that matters. "near": a chapter covers part of it. "none": no chapter clearly does.
(function (root) {
  // Words that don't change what a search is about.
  var plain = {};
  ("a about actually after again all always am an and any anyone anything are as at be become been before being best better but by can cant could deal dealing did do does doing dont " +
   "easily effective everyone explain find for from get gets getting give go going good great had handle handling has have having help helping her him his how i if ill im improve in into is it its ive " +
   "just keep know learn like lot make making many matter matters me more most much my myself need never no not now of off on one or our out over past people person please practice really right should so some " +
   "someone something start stop still strategies tell than that thats the their them then there these they thing things this those through tips to too true try trying understand up us use very want was way ways we what whats when where which who why will with work working works would you your yourself")
    .split(" ").forEach(function (w) { plain[w] = 1; });
  // A search like this gets help, never a pointer to a book.
  var danger = /\b(suicid\w*|kill(ing)? (my ?self|him|her|them)|end(ing)? (it all|my life|my own life)|want to die|don'?t want to (live|be alive)|hurt(ing)? my ?self|self[- ]?harm\w*|cut(ting)? my ?self|overdos\w*|abus(e|ed|es|ive|ing)|rap(e|ed|ist)|molest\w*|assault\w*|hits? me|hitting me|beats? me|domestic violence)\b/;

  function words(s) { return s.toLowerCase().replace(/['\u2019]/g, "").replace(/(\d)[\/-](\d)/g, "$1 $2").split(/[^a-z0-9]+/).filter(Boolean); }
  // Every shape a word could have come from, so "hiring" finds "hire" and "worries" finds "worry".
  function forms(w) {
    var f = [w], add = function (x) { if (x.length > 2 && f.indexOf(x) < 0) f.push(x); };
    if (w.length > 3) {
      if (/ies$|ied$/.test(w)) add(w.slice(0, -3) + "y");
      if (/[^s]s$/.test(w)) add(w.slice(0, -1));
      if (/(ss|sh|ch|x|z)es$/.test(w)) add(w.slice(0, -2));
      var m = w.match(/^(.+?)(ing|ed)s?$/);
      if (m && m[1].length > 2) { add(m[1]); add(m[1] + "e"); if (/([^aeiou])\1$/.test(m[1])) add(m[1].slice(0, -1)); }
    }
    return f;
  }
  function meets(a, b) { return a.some(function (x) { return b.indexOf(x) >= 0; }); }
  function inAny(w, list) { return list.some(function (x) { return meets(w.f, x.f); }); }
  function pack(s) { return words(s).map(function (w) { return { w: w, f: forms(w) }; }); }

  function load(rows) {
    return rows.map(function (r) {
      var searches = r[2].map(pack);
      return { ch: r[0], about: r[1], searches: searches, known: searches.concat([pack(r[1])]).reduce(function (a, b) { return a.concat(b); }, []) };
    });
  }

  function match(topics, q) {
    if (danger.test(q.toLowerCase().replace(/\u2019/g, "'"))) return { is: "danger" };
    var all = pack(q), key = all.filter(function (w) { return !plain[w.w]; });
    if (!all.length) return { is: "empty" };
    var hits = [];
    topics.forEach(function (t, i) {
      var best = 0;
      t.searches.forEach(function (s) {
        // Every word of the topic's search has to be in what was typed.
        if (!s.every(function (x) { return inAny(x, all); })) return;
        var real = s.filter(function (x) { return !plain[x.w]; }).length;
        best = Math.max(best, real * 10 + s.length);
      });
      if (!best) return;
      var left = key.filter(function (w) { return !inAny(w, t.known); });
      hits.push({ ch: t.ch, about: t.about, left: left.map(function (w) { return w.w; }), score: best, i: i });
    });
    hits.sort(function (a, b) { return a.left.length - b.left.length || b.score - a.score || a.i - b.i; });
    if (!hits.length) return { is: key.length ? "none" : "empty" };
    var top = hits[0];
    if (top.left.length) return key.length - top.left.length > top.left.length ? { is: "near", hits: [top] } : { is: "none" };
    // One more chapter at most, and only if it fits as well.
    var second = hits.filter(function (h) { return h.ch !== top.ch && !h.left.length && h.score === top.score; })[0];
    return { is: "yes", hits: second ? [top, second] : [top] };
  }
  root.owololBook = { load: load, match: match };
})(typeof window === "undefined" ? globalThis : window);
