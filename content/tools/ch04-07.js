import { ask, pick, timer } from "./kit.js";

export default {
  // Chapter 4
  "run-the-maybe-test": {
    gain: "A way to wait before you decide what it means", time: "One minute",
    steps: [["Say \"maybe\" out loud.", "Do it when your gut says \"disaster\" and when it says \"jackpot.\""], ["Ask the farmer's question.", "\"How could I know whether this is good or bad yet?\""], ["List one way it could turn.", "If it feels bad, one way it could help you. If it feels great, one way it could cost you."], ["Do the next useful thing.", "You can act without knowing how the story ends."]],
    eg: ["Your flight is canceled and you miss a meeting. Disaster. Maybe.", "You take the call from the airport instead, and it's shorter and clearer than the meeting would have been. Or it isn't. Either way, you didn't spend an hour being furious about something you couldn't judge yet."],
    dose: ["Every piece of news is a catastrophe or a miracle.", "You wait to judge and still act.", "You say \"maybe\" to everything and never decide."],
    law: "reappraise", read: "Stumbling on Happiness",
  },
  "take-the-new-ceo-test": {
    gain: "What a smart stranger would do on day one", time: "15 minutes",
    steps: [["Imagine you were let go this morning.", "A smart stranger starts in your place at noon."], ["Write what they'd notice first.", "They have no history here and nobody to protect."], ["Write what they'd stop and what they'd start.", "One of each is enough."], ["Walk out the door and come back in.", "Really do it. Then act on the first item."]],
    eg: ["You've run a weekly report for four years. Nobody has ever asked a question about it.", "The stranger would ask who reads it. When the answer is \"nobody,\" they'd stop. You send one email asking if anyone would miss it, and get three hours a week back."],
    dose: ["You keep doing it because you've always done it.", "Fresh eyes a few times a year, then real changes.", "A new direction every month, and nobody can keep up."],
    law: "unlearn", read: "Only the Paranoid Survive",
  },
  "check-the-story": {
    gain: "Three possible stories in place of one angry one", time: "Five minutes",
    steps: [["Write the facts.", "Only what a camera would have seen."], ["Write the story you're telling.", "\"They ignored me because they don't respect me.\""], ["Write two more that could be true.", "You don't have to believe them. You have to admit you don't know."], ["Ask, or let it go.", "If it matters, ask them what happened."]],
    eg: ["A coworker walks past you without a word. Your story is that they're angry about yesterday.", "Two others. They just got bad news on the phone. Or they didn't have their glasses on. You ask, \"Everything OK?\" It turns out their dog is at the vet."],
    dose: ["You treat your first guess as a fact.", "You hold three stories and ask which is true.", "You explain away a pattern that has happened ten times."],
    turn: ask("Three stories", [["What would a camera have seen?", "Facts only. No reasons."], "The story I'm telling myself", "Another story that could be true", "And one more", "-What could I ask them?"]),
    law: "attribution", read: "Dare to Lead",
  },
  "grieve-first": {
    gain: "Permission to not be OK, and some company", time: "As long as it takes",
    steps: [["Don't look for the lesson yet.", "Some things are just a loss."], ["Let yourself feel it.", "Cry, sit, walk or say it out loud. There's no right way."], ["Take breaks from it.", "You can laugh at something this afternoon. It doesn't mean you've stopped caring."], ["Lean on your people.", "Let someone bring dinner. Tell them what helps."], ["Let your life grow around it.", "It may not get smaller. Your life can get bigger."]],
    eg: ["You lose someone you love. A kind person tells you everything happens for a reason. You don't have to agree, and you don't have to argue.", "You say, \"Thank you for coming.\" You take a week. You eat what people bring. The rest can wait until you're ready for it."],
    law: "reappraise", read: "Man's Search for Meaning",
  },

  // Chapter 5
  "the-stockdale-check": {
    gain: "Two honest lines to stand on", time: "10 minutes",
    steps: [["Write the brutal facts.", "No spin and no softening. Numbers if you have them."], ["Write why you'll still prevail.", "Reasons, not wishes."], ["Check for a missing half.", "If you can't write the first line, you're the blind optimist. If you can't write the second, you're the pessimist."], ["Act on both.", "Pick one step that deals with the facts and one that feeds the faith."]],
    eg: ["The facts. You have four months of cash, and your largest customer just left. Why you'll prevail. You have 30 other customers who renewed, and you've cut costs this deep before.", "Now you can move. You call the 30 this week and cut two expenses today."],
    dose: ["Only faith. You say it'll work out and don't open the bills.", "Both lines, in writing, looked at every week.", "Only facts. You list everything wrong until you give up."],
    law: "stockdale", read: "Good to Great",
  },
  "the-five-cs-audit": {
    gain: "The one habit to catch tomorrow", time: "Two minutes at night",
    steps: [["Look back over the day.", "Did you criticize, complain, compare, compete or contend?"], ["Write down what you did.", "Nobody else sees the list."], ["Pick one.", "The one that did the most damage, or shows up most."], ["Catch it tomorrow.", "Before it leaves your mouth, if you can."]],
    eg: ["You run through the day. You compared your house with a friend's. You complained about the same meeting to three people.", "Complaining spread to three others, so that's the one. Tomorrow you'll take it to the person who runs the meeting, or keep it to yourself."],
    law: "cancers", read: "The 8th Habit",
  },
  "the-spinach-rule": {
    gain: "The words to tell them, kindly and soon", time: "Five minutes",
    steps: [["Check that it's for them.", "Do they need to know, or do you just not like it?"], ["Get them alone.", "Nobody wants to hear it in front of the group."], ["Say it soon and say it plainly.", "One sentence. Don't bury it in compliments."], ["Help if you can.", "\"I have a mirror.\" \"Want me to look at the next one with you?\""]],
    eg: ["A new coworker keeps calling a client by the wrong name. Everyone has noticed and nobody has said a word.", "You catch them in the hall. \"Quick thing before the next call. It's Marta, not Maria. I'd want to know.\" It takes eight seconds and saves them months."],
    dose: ["You stay quiet and call it being nice.", "Private, kind and soon, about something they need.", "You give everyone your opinion on everything."],
    turn: [pick("Should I say something?", {
      a: ["Is it something they need to know, and not only your taste?", ["Yes", "b"], ["It's more my taste than their need", "no"]],
      b: ["Can they still do something about it?", ["Yes", "c"], ["No, it's done", "later"]],
      c: ["Can you get them alone soon?", ["Yes", "now"], ["Not right away", "soon"]],
      no: { t: "Keep it to yourself.", p: "This one is about you. Let them have their own taste." },
      now: { t: "Tell them now.", p: "Private, kind and one sentence long. If you stay quiet to spare their feelings, you're sparing yours." },
      soon: { t: "Set a time today.", p: "Send a note asking for two minutes. Don't put the news in the message." },
      later: { t: "Save it for next time.", p: "If it could happen again, tell them before the next one. If it can't, let it go." },
    }), ask("What I'll say", ["-The one sentence", "-How I'll offer to help"])],
    law: "ruinous", read: "Radical Candor",
  },
  "name-it-to-tame-it": {
    gain: "One word, and a little time before you answer", time: "10 seconds",
    steps: [["Stop before you answer.", "Close your mouth or lift your hands off the keyboard."], ["Name the feeling in one word.", "Say it to yourself. \"Embarrassed.\""], ["Get more exact.", "Under \"angry\" there's often something else, like hurt, scared or tired."], ["Then answer.", "You're talking about the feeling now, not from inside it."]],
    eg: ["Your boss questions your numbers in front of the team. Heat goes up your neck. You name it. Angry. No, embarrassed.", "That's a different problem. You say, \"Let me check that and get back to you this afternoon.\" You mean it, and nobody has to clean up after you."],
    law: "name",
  },
  "the-waiter-test": {
    gain: "An honest look at how you treat people", time: "One day of noticing",
    steps: [["Pick a day.", "Watch yourself with everyone who can't do anything for you."], ["Notice the small signals.", "Eye contact, a name, a thank-you, your tone when something goes wrong."], ["Find the gap.", "Is there a difference between how you talk to your boss and how you talk to the driver?"], ["Close it.", "Start with one person tomorrow."]],
    eg: ["You keep track for a day. You were warm on the client call. An hour later you barely looked up at the person who fixed the printer.", "Tomorrow you'll learn their name. It isn't a trick to look good. It's who you'd like to be when nobody's keeping score."],
    law: "waiter", read: "How to Win Friends and Influence People",
  },
  "the-window-and-the-mirror": {
    gain: "Who to thank, or what to own, in words you can say", time: "Five minutes",
    steps: [["After a win, look out the window.", "Name who made it happen. Say it out loud, where others can hear."], ["After a miss, look in the mirror.", "Start the sentence with \"I.\""], ["Leave out the \"but.\"", "\"I missed the date, but the vendor...\" is a window in disguise."], ["Say what happens next.", "Owning it includes fixing it."]],
    eg: ["The launch goes well. You tell the room, \"Priya caught the bug on Tuesday that would have sunk us.\"", "The next one ships late. You say, \"I set a date without asking the people doing the work. The new date is the 14th, and they picked it.\""],
    dose: ["You take the credit and hand out the blame.", "Credit out the window, blame in the mirror.", "You take blame for things you didn't do, and nobody learns what went wrong."],
    turn: ask("Window or mirror?", ["-What happened?", ["If it went well: who made it happen, and what exactly did they do?"], ["If it went badly: finish the sentence that starts with \"I\"", "No \"but.\""], "-Who needs to hear this, and when will I say it?"]),
    law: "level5", read: "Good to Great",
  },
  "stay-and-talk": {
    gain: "Something to offer, and a first line", time: "10 minutes",
    steps: [["Don't leave.", "Being new isn't the same as being unwanted."], ["Find something to contribute.", "Carry a table, bring the coffee, fix the thing nobody wants to fix."], ["Then sit down next to someone.", "Side by side is easier than face to face."], ["Ask about them.", "How long have you been coming? How did you start?"]],
    eg: ["You join a running club where everyone has been friends for years. After the first run they head for coffee and you head for your car.", "The second week you bring a bag of oranges, and you stay. \"How long have you all been doing this?\" By the fourth week someone saves you a seat."],
    law: "belong", read: "How to Win Friends and Influence People",
  },

  // Chapter 6
  "redirect-the-autopilot": {
    gain: "A way to settle your body in about a minute", time: "One minute",
    steps: [["Breathe.", "In through the nose, and a long way out through the mouth."], ["Wiggle your toes.", "Inside your shoes, where nobody can see. It pulls you out of your head."], ["Yawn on purpose.", "Nobody yawns when they're about to be eaten."], ["Grimace, then let go.", "Scrunch up your whole face, hold it and release."], ["Now talk.", "Calm the body first. The mind often follows."]],
    eg: ["You're next to speak and your heart is pounding. Trying to think your way out of it isn't working.", "You breathe out slowly, wiggle your toes and yawn behind your hand. The pounding eases a little. You still have nerves. Now you also have your first sentence."],
    turn: timer("The flight-response kit", 1, [["Breathe in through your nose", 3], ["Breathe out slowly", 9], ["Wiggle your toes", 10], ["Yawn on purpose", 8], ["Scrunch up your face", 5], ["Let it go", 5], ["Breathe in through your nose", 3], ["Breathe out slowly", 9], ["Look around the room", 8]], { after: "That's it. Go say your first line.", intro: "Press Start and follow along." }),
    law: "flight",
  },
  "water-your-own-grass": {
    gain: "Three good things from today, on paper", time: "Three minutes a night",
    steps: [["Do it at the same time each night.", "Next to your toothbrush is a good place for the notebook."], ["Write what went right.", "Three lines. Small counts."], ["Say why it happened.", "Often it's something you did, or someone who helped."]],
    eg: ["A friend posts photos from a beach. You were happy with your evening until you saw them.", "You put the phone down and write. \"The soup turned out. My daughter told me about her test. I finished the form.\" Your own grass looks fine tonight."],
    dose: ["You go to bed on whatever the phone showed you last.", "A few lines about what went right.", "You write only the good and never look at what needs fixing."],
    law: "trained", read: "The Art of Happiness",
  },
  "pay-it-forward": {
    gain: "One break you'll pass on", time: "Five minutes",
    steps: [["Name a break someone gave you.", "Pick one you can't repay."], ["Work out what it really was.", "Time, trust, money, an introduction or a second chance?"], ["Give the same thing to someone else.", "It doesn't have to be the same size."], ["Tell the first person, if you can.", "They'd like to know it kept going."]],
    eg: ["Years ago a manager hired you with no experience. You can't pay that back, because they've retired.", "What they really gave you was a first chance. So when a résumé comes in with a gap and a good letter, you make the call."],
    law: "karma", read: "The Science of Getting Rich",
  },
  "find-your-water": {
    gain: "The activity that holds your whole attention", time: "10 minutes",
    steps: [["Remember when time disappeared.", "Gardening, swimming, playing guitar or fixing a bike."], ["Check that it holds you.", "If you can do it and worry at the same time, keep looking."], ["Do it often.", "A short, regular dose beats one long weekend a year."], ["Come back.", "It's a place to rest, not a place to hide."]],
    eg: ["You try to relax in front of the TV, and your mind keeps running through tomorrow.", "On Saturday you bake bread. For an hour you think about nothing but dough. That's your water. You put it on the calendar for Wednesday nights too."],
    dose: ["You tell yourself you'll do it when things calm down.", "Often enough to settle you, and then back to life.", "You're out there every day because you don't want to go home."],
    law: "body", read: "The Art of Happiness",
  },
  "learn-to-breathe": {
    gain: "A slower breath you can use anywhere", time: "Five minutes a day",
    steps: [["Sit or stand tall.", "Drop your shoulders."], ["In through the nose.", "Count to three. Let your belly move."], ["Out through the mouth.", "Take about three times as long, up to nine. The long exhale does the calming."], ["Go for five minutes.", "If that's too long, use a count that feels easy. Keep the out-breath longer than the in-breath. If you feel dizzy, stop and breathe normally."]],
    eg: ["You practice for five minutes each morning while the coffee brews. It feels like nothing.", "Two weeks later a call goes badly. You take three of those breaths before you answer. They work because your body already knows them."],
    turn: timer("Breathe with me", 5, [["Breathe in through your nose", 3], ["Breathe out through your mouth", 9]], { after: "Five minutes done.", intro: "In for three, out for nine. Stop any time." }),
    law: "sigh",
  },
  "get-an-outside-view": {
    gain: "A fair opinion from someone who isn't you", time: "One conversation",
    steps: [["Notice who's judging.", "When you're hard on yourself, you're the worst judge in the room."], ["Pick a friend who tells the truth.", "Not one who only says what you want to hear."], ["Tell the story out loud.", "Include the hard part, if you trust them with it."], ["Ask the question.", "\"Am I being fair to myself?\""], ["Know when it's time for more help.", "If the same weight keeps coming back, or it gets in the way of your sleep, your work or the people you love, talk to a professional. It's the next tool."]],
    eg: ["You lost your temper with your kid and you've decided you're a terrible parent. You tell a friend the whole thing.", "\"You yelled once this month and then you apologized,\" they say. \"Would you call me a terrible parent for that?\" You wouldn't."],
    law: "view",
  },

  // Chapter 7
  "write-your-why-in-one-sentence": {
    gain: "One sentence that fits on a sticky note", time: "15 minutes",
    steps: [["Write it long.", "What do you have to get done, or get back to? Who needs you?"], ["Cut it in half.", "Take out anything that would be true of anybody."], ["Cut again until it fits.", "One sentence on one sticky note."], ["Test it on a bad day.", "Picture the worst morning of the year. Would this get you out of bed?"], ["Put it where you'll see it.", "Read it when you don't feel like going on."]],
    eg: ["The long version. \"I want to make a difference in education and use my skills to help the community grow.\" Anybody could say that.", "The short version. \"I teach so the quiet kids get heard.\" That one gets you through a Tuesday in February."],
    dose: ["You work hard and can't say what for.", "One sentence you believe, where you'll see it.", "You polish the words for months and change nothing."],
    law: "logo", read: "Man's Search for Meaning",
  },
  "run-the-three-circle-check": {
    gain: "Your overlap, or an honest look at what's missing", time: "15 minutes",
    steps: [["Draw three circles that overlap.", "A napkin is fine."], ["Fill in each one.", "What you're deeply passionate about. What you could be the best at. What pays."], ["Look at the middle.", "Is there anything that's in all three?"], ["If it's empty, find the closest.", "Two out of three is a place to start. Work on the missing circle."]],
    eg: ["You love cooking, you're great at organizing people, and event planning pays well where you live. Nothing sits in all three at first.", "Then you see catering. You'd need a food license to make it real. Now you know which circle to work on."],
    dose: ["You take whatever comes along.", "You look for the overlap and build toward it.", "You wait for a perfect overlap and never start."],
    law: "hedgehog", read: "Good to Great",
  },
  "find-your-daily-ikigai": {
    gain: "Three small reasons to get up tomorrow", time: "Two minutes at night",
    steps: [["Write three small things.", "Things that make tomorrow worth getting up for."], ["Keep them small.", "Good coffee, a friend at lunch or the next chapter."], ["Protect one.", "Make sure at least one of them happens."]],
    eg: ["Tomorrow is a long Wednesday with nothing special in it. You write, \"The walk before work. Finishing the birdhouse. Calling my brother.\"", "The day gets busy and two of them slip. You still take the walk."],
    law: "logo", read: "Man's Search for Meaning",
  },
  "take-the-journey-test": {
    gain: "A go or a no on the goal other people doubt", time: "10 minutes",
    steps: [["Say the goal and the odds.", "Be honest that most people don't get there."], ["Picture the ordinary days.", "Early mornings, slow progress and nobody watching."], ["Ask the question.", "\"Will the journey itself make me happier, win or lose?\""], ["If yes, go.", "Pack extra persistence. If all the happiness is at the finish line, listen to the crowd."]],
    eg: ["You want to write a novel. Everyone tells you how few get published. You picture two years of writing at six in the morning.", "You smile when you picture it. You'd be glad you did it even if it stays in a drawer. That's a yes."],
    turn: [pick("Is the road worth it?", {
      a: ["If you never reach it, would you still be glad you spent the years?", ["Yes", "b"], ["Not really", "crowd"], ["I don't know", "try"]],
      b: ["Can you and the people who count on you afford the attempt?", ["Yes", "go"], ["Not yet", "small"]],
      go: { t: "Go.", p: "You win something either way. Pack extra persistence, because the crowd will keep talking." },
      crowd: { t: "Listen to the crowd.", p: "All the happiness is at the finish line, and most people don't reach it. Look for a goal whose ordinary days you'd enjoy." },
      try: { t: "Try the ordinary days.", p: "Live the routine for two weeks. Early mornings and all. Then ask again." },
      small: { t: "Start small.", p: "Keep the goal and shrink the first step. Do it on the side until the numbers work." },
    }, { flips: "Living the routine. Two weeks of ordinary days will tell you more than picturing them." }), ask("The ordinary days", ["-The goal", "What does a normal Tuesday look like on this road?"])],
    law: "ensue", read: "The War of Art",
  },
  "build-your-stack-then-master-it": {
    gain: "Your rare mix, and the one skill to go deep on", time: "20 minutes",
    steps: [["List what you're good at.", "Look for two or three where you could be in the top 25 percent."], ["Look for the odd combination.", "Which pair do you almost never see in one person?"], ["Check that somebody needs it.", "Who would pay for that mix, or be helped by it?"], ["Pick one and go deep.", "Choose the one you're most passionate about."]],
    eg: ["You're a good nurse, and there are lots of good nurses. You're also good at drawing. There are lots of people who draw.", "There aren't many who can draw a procedure so clearly that a scared patient understands it. You start with one handout, and take a class in medical illustration."],
    dose: ["You try to be the top person in the world at one thing.", "Two or three strong skills, combined, with one you master.", "You keep adding skills nobody needs."],
    law: "stack", read: "Mastery",
  },
  "do-a-one-rig-audit": {
    gain: "One setup to keep, and a list to let go", time: "20 minutes",
    steps: [["Pick a pile.", "Apps, projects, gear, notebooks or subscriptions."], ["List everything in it.", "Seeing it all in one place is half the job."], ["Find the one that's right 80 percent of the time.", "It won't be perfect. It'll be there when you need it."], ["Let the rest go.", "Sell it, delete it or put it in a box with a date on it."], ["Learn the one cold.", "Now you're adjusting your skill, not your gear."]],
    eg: ["You have five note-taking apps, and you can never find anything. One of them does most of what you need.", "You move everything there and delete the other four. Within a month you know every shortcut, and you've stopped reading reviews of note-taking apps."],
    dose: ["You own one thing and it's wrong for half your days.", "One setup for most days, known cold.", "Ten setups, and you spend the good weather choosing."],
    law: "pareto",
  },
  "grow-it-before-you-judge-it": {
    gain: "A fair trial with an end date", time: "Five minutes to set up",
    steps: [["Pick the interest.", "Something you're curious about, even if it hasn't grabbed you."], ["Set the hours before you start.", "Enough to get past the awkward part. Twenty is a reasonable try."], ["Don't judge until you've done them.", "The first few hours of anything feel bad."], ["Then decide.", "Ask if you want hour 21."]],
    eg: ["You try tennis twice, miss every ball and decide it isn't for you.", "You give it 20 hours instead. Around hour 12 you have your first real rally. At hour 20 you can't wait for Saturday. Or you can, and now you know."],
    dose: ["You quit after two bad tries.", "A set number of hours, then an honest look.", "The hours keep telling you no and you don't listen."],
    law: "growth", read: "Talent Is Overrated",
  },
};
