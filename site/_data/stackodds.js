// Stack the Odds, the game (David, Dec 24, 2026: "add it. I may delete it later."). To take it out, see docs/runbook.md.
export default {
  // The numbers the game runs on. A chance is out of 100. The first practice adds `better` points, and each one after adds one less.
  // Six or seven practices is about right. With a flat 4 points, practicing to the top first was always the winning plan (D-047).
  rules: { turns: 30, energy: 6, most: 10, chance: 10, better: 8, wipeout: 20, rest: 3, cost: 1, fall: 3 },
  how: {
    goal: "Catch as many waves as you can in 30 turns.",
    steps: [
      ["Pick one thing each turn.", "Paddle for a wave, practice or rest."],
      ["Watch your energy.", "Paddling uses it and rest brings it back. At zero, you're out of the water."],
      ["Watch your chance of catching a wave.", "Practice raises it, a little less each time. The higher it is, the more often paddling gets you a wave."],
      ["See if it was the plan or the luck.", "At the end, your same choices run 1,000 times. That shows how good the plan was, whatever happened today."],
    ],
    know: "No clock, and nothing is saved.",
  },
};
