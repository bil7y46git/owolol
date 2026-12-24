// Find a nugget. The ideas are shuffled like a deck, so none comes back until all have been seen. Nothing is saved or sent.
(function () {
  var box = document.getElementById("nugget"), list = JSON.parse(document.getElementById("nugget-data").textContent), deck = [], last;
  function at(name) { return box.querySelector('[data-n="' + name + '"]'); }
  function shuffle() {
    deck = list.slice();
    for (var i = deck.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), x = deck[i];
      deck[i] = deck[j];
      deck[j] = x;
    }
    // The first of a new deck is never the one just shown.
    if (deck[deck.length - 1] === last) deck.unshift(deck.pop());
  }
  function next() {
    if (!deck.length) shuffle();
    last = deck.pop();
    // The idea comes from this site's own build, so its italics are safe to use as HTML.
    at("idea").innerHTML = last.idea;
    at("tool").textContent = last.tool[1];
    at("tool").href = "/tools/" + last.tool[0] + "/";
    at("ch").textContent = last.ch;
    ["credit", "note"].forEach(function (k) { at(k).textContent = last[k]; at(k).hidden = !last[k]; });
  }
  box.querySelector("button").addEventListener("click", next);
  next();
  box.hidden = false;
})();
