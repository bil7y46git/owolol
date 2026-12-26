// The Shape of a Life page (/shape-of-a-life/). Each wave: heading, one line, its pictures and one tool.
// Pictures are in site/assets/img/book/. h is the height at 1500 wide. Every picture carries the "just an illustration" note.
const note = "Just an illustration, not to scale. Real life waves are far more complex.";
export default [
  { id: "whole-life", name: "A whole life", ch: 3, tool: "read-the-trend-line-not-the-day",
    line: "Days spin up and down. Seasons rise and fall. The long arc is the one to watch.",
    pics: [{ file: "shape-of-a-life", h: 982, alt: "A life drawn as waves, from birth to death. Days spin up and down and seasons rise and fall, with deep dips after the death of a loved one and after being fired from a job. The long arc of growth climbs through them, then turns down near the end. " + note }] },
  { id: "one-day", name: "One day", ch: 3, tool: "read-the-trend-line-not-the-day",
    line: "Up close, it was a bad day. From far away, life is still going up.",
    pics: [{ file: "wave-one-day", h: 1088, alt: "Two views of the same life. In a small picture from far away, the wave climbs. Up close, one day slopes down from morning to night, with dips after eating something bad and catching a cold. " + note }] },
  { id: "morning-and-evening", name: "Morning person, evening person", ch: 3, tool: "read-the-trend-line-not-the-day",
    line: "Know when your day peaks. Put the hard work there and the easy stuff in the low.",
    pics: [{ file: "wave-morning-evening", h: 1284, alt: "Two days, one above the other. The morning person peaks before noon and does the hard work then. The evening person peaks in the evening and does the hard work then. Each does the easy stuff in the low part, and both days finish higher than they started. " + note }] },
  { id: "company", name: "Good company, bad company", ch: 5, tool: "the-five-cs-audit",
    line: "The people around you can lift your wave or pull it down.",
    pics: [
      { file: "wave-good-company", h: 1172, alt: "Good Company. The waves of the five people you spend the most time with crest together. Your wave gets lifted by theirs and climbs above where it would go alone. " + note },
      { file: "wave-bad-company", h: 1172, alt: "Bad Company. The low points of the five waves line up. Your wave gets pulled down by theirs and drops below where it would go alone. " + note },
    ] },
  { id: "one-wave-moves-another", name: "One wave moves another", ch: 20, tool: "play-the-hand-youre-dealt",
    line: "When someone you love is in a low, your wave feels it too. Theirs can rise again, and so can yours.",
    help: true,
    pics: [{ file: "wave-moves-another", h: 1312, alt: "A child's wave and a parent's wave. The child's wave drops into a deep low with addiction, and it pulls the parent's wave down below where it was headed. The child recovers, and both waves climb again. " + note }] },
];
