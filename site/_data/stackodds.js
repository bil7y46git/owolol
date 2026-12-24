// Stack the Odds, the game (David, Dec 24, 2026: "add it. I may delete it later."). To take it out, see docs/runbook.md.
export default {
  // The numbers the game runs on. A chance is out of 100.
  rules: { turns: 30, energy: 6, most: 10, chance: 10, better: 4, top: 50, wipeout: 20, rest: 3, cost: 1, fall: 3 },
  how: {
    goal: "Catch as many waves as you can in 30 turns.",
    steps: [
      ["Pick one thing each turn.", "Paddle for a wave, practice or rest."],
      ["Watch your energy.", "Paddling uses it and rest brings it back. At zero, you're out of the water."],
      ["Watch your chance.", "Practice raises it. A better chance means more of your paddling pays off."],
      ["See what was luck.", "At the end you get your waves, what the odds said, and the same plan run 1,000 times."],
    ],
    know: "No clock, and nothing is saved.",
  },
};
