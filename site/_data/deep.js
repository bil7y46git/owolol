// The fuller tool page: steps, an example, the right dose, a worksheet and where to go deeper.
// Two tools so far (David, Dec 24). Keyed by tool slug.
// turn.type picks the working part: "rate" is a calculator, "list" is a worksheet. A tool without an entry keeps the short page.
export default {
  "count-your-nos": {
    gain: "Your numbers, and one thing to change",
    time: "Two minutes now, then a minute after each try",
    steps: [
      ["Pick one thing to count.", "Calls, applications, pitches. One kind of try, and one clear definition of a yes."],
      ["Mark every try.", "A tally on paper is enough. Count the tries that went nowhere too."],
      ["Work out your ratio.", "Once a week, divide your tries by your yeses. That's about how many tries a yes takes you."],
      ["Change one thing.", "Try a new opening line, a better list or a different time of day. See if the ratio moves."],
    ],
    example: ["You make 50 sales calls and get 5 yeses. That's 10 calls for each yes.", "The next no isn't a verdict on you. It's one of the calls a yes costs. Now you try a shorter opening. If the next 50 calls bring 7 yeses, keep it and test it again."],
    dose: ["You remember the no's and forget how many times you tried.", "You log every try, check the ratio weekly and change one thing.", "You chase more tries and never work on getting better."],
    turn: { type: "rate" },
    law: ["What gets measured gets managed", "Track a number and it gets attention, and usually improves."],
    read: ["Moneyball", "Michael Lewis"],
  },
  "prepare-for-objections": {
    gain: "Your own answers, ready before the next conversation",
    time: "15 minutes, then practice",
    steps: [
      ["List what you hear most.", "In any line of work, the same handful of objections keep coming up."],
      ["Look for what's behind each one.", "\"It's too expensive\" might mean the price. It might mean they don't see the value yet."],
      ["Write your answer.", "Show them you heard the concern, ask a question, then answer."],
      ["Practice it out loud.", "Keep going until it sounds like you and not a script."],
      ["Add the new ones.", "When one catches you flat, put it on the list."],
    ],
    example: ["A customer says, \"Your price is too high.\" You say, \"I understand. Can you tell me a little more about that?\"", "They tell you they're comparing it with a cheaper model that has half the warranty. Now you know the real concern, and you can talk about the warranty.", "Sometimes an objection is just a no. Respect that one."],
    dose: ["You wing it, and the same question catches you every time.", "You know your answers and you still listen first.", "You recite a script and answer a question they didn't ask."],
    turn: { type: "list", item: "Objection", title: "My answers to objections", intro: "Change these to the ones you hear, write what you'd say, then practice out loud.", start: ["Your price is too high.", "I'm happy with who I use now.", "I need more time to decide."] },
    law: ["Interests, not positions", "Find what each side needs behind what it says it wants. From Roger Fisher and William Ury."],
    read: ["To Sell Is Human", "Daniel Pink"],
  },
};
