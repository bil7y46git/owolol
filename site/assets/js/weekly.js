// Weekly picks. The date picks the set, and it changes on Monday. Nothing is saved or sent.
(function () {
  var box = document.getElementById("weekly"), list = JSON.parse(document.getElementById("weekly-data").textContent);
  var now = new Date(), day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  var p = list[Math.floor((day + 3) / 7) % list.length];
  function at(name) { return box.querySelector('[data-pick="' + name + '"]'); }
  ["book", "author", "ch"].forEach(function (k) { at(k).textContent = p[k]; });
  ["use", "teach"].forEach(function (k) { at(k).textContent = p[k][1]; at(k).href = "/tools/" + p[k][0] + "/"; });
  // These come from this site's own build, so their italics are safe to use as HTML.
  at("when").innerHTML = p.use[2];
  at("idea").innerHTML = p.teach[2];
})();
