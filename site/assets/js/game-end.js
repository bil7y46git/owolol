// Every game ends the same way: one thing to remember, one tool to use, one chapter, and permission to stop.
// x: remember, tool [slug, name], ch "Chapter 2, The Odds and Luck", note (health or money), enough (when the heading doesn't say it).
(function () {
  var nudges = JSON.parse(document.getElementById("nudges").textContent), now = new Date();
  var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  window.owololEnd = function (box, x) {
    var part = x.ch.match(/^Chapter (\d+), (.*)$/), n = nudges[day % nudges.length], el = document.createElement("div");
    // Only text from this site's own build.
    el.innerHTML = '<dl class="further"><div><dt>One thing to remember</dt><dd>' + x.remember + "</dd></div>" +
      '<div><dt>Put it to work</dt><dd><a href="/tools/' + x.tool[0] + '/">' + x.tool[1] + "</a></dd></div>" +
      // Chapter 22 has no page yet, so it's named without a link.
      '<div><dt>See the chapter</dt><dd>' + (part[1] === "22" ? x.ch : '<a href="/chapters/' + part[1] + '/">' + x.ch + "</a>") + "</dd></div></dl>" +
      (x.note ? '<p class="note">' + x.note + "</p>" : "") +
      '<div class="nudge"><p>' + (x.enough ? "That's enough for today. " : "") + "<b>" + n[0] + "</b> " + n[1] + "</p></div>" +
      '<p>Did it for real? <a href="/stamps/">Earn a stamp</a>. Or see <a href="/gym/">all the games</a>.</p>';
    box.appendChild(el);
  };
})();
