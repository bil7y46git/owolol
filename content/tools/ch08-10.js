import { ask, score, pick, calc, timer } from "./kit.js";

export default {
  // Chapter 8
  "the-think-pause": {
    gain: "A yes, a no or a simpler way", time: "One minute",
    steps: [["Stop before you start.", "Hands off the keyboard. One minute, no phone."], ["Ask if it's the right thing to do.", "What happens if nobody does it?"], ["Ask if there's a simpler way.", "Could you do a smaller version, or use something that already exists?"], ["Then do it hard.", "You've decided. Stop deciding."]],
    eg: ["You're about to build a spreadsheet to track every customer request. It'll take a week. You stop for one minute.", "What happens if nobody builds it? Not much. The team only needs the ten requests that came up twice. You write them on a whiteboard before lunch."],
    dose: ["You jump in and find out on Thursday it was the wrong job.", "One minute, then full effort.", "You think about it for a month."],
    turn: [timer("One minute to think", 1, [], { after: "Time's up. What did you decide?" }), ask("Before I start", ["-What am I about to do?", "Is it the right thing to do? What happens if nobody does it?", "Is there a simpler way?", "-So what will I do?"])],
    law: "drucker", read: "The Essential Drucker",
  },
  "three-priorities": {
    gain: "Three priorities with time on the calendar", time: "15 minutes",
    steps: [["Write down everything that feels important.", "Get it all out of your head."], ["Cut until there are three.", "Cross it out, hand it off or save it for later."], ["Put them on the calendar.", "Real blocks of time, before anything urgent gets there."], ["Say no with the list.", "When something new shows up, ask which of the three it replaces."]],
    eg: ["You write down nine things. The new website, hiring, taxes, a sick parent, the marathon and four more. You cut to three. Hiring, your parent and the taxes.", "The website doesn't disappear. It waits. On Monday morning there's a two-hour block that says \"hiring,\" and when a meeting request lands on it, you say no."],
    dose: ["Everything matters, so whoever shouts loudest wins.", "Three, written down, with time set aside.", "You guard the three so hard that you ignore a real emergency."],
    law: "switching", read: "The Essential Drucker",
  },
  "find-your-20": {
    gain: "The few things carrying the load", time: "20 minutes",
    steps: [["List your tasks, customers or products.", "Ten or so is enough."], ["Put a number on each one.", "What does it produce? Dollars, results or thank-yous. Pick one measure and use it for every line."], ["Circle the few carrying the load.", "It's often a short list."], ["Feed the few.", "Give them your freshest hours."], ["Deal with the rest.", "Cut it, shrink it or hand it off."]],
    eg: ["You run a landscaping business with 20 customers. You add up last year. Four of them brought in most of the money. Three of the smallest made most of the angry calls.", "You call the four to ask what else they need. You raise the price for the three. Two of them leave, and you get your Fridays back."],
    dose: ["Every task gets the same hour.", "The few get your freshest hours, and the rest gets less.", "You skip small things that matter, like the last lines of a safety check."],
    law: "pareto", read: "The 4-Hour Workweek",
  },
  "good-or-great": {
    gain: "A decision about how much effort a job deserves", time: "Two minutes",
    steps: [["Decide before you start.", "Good and done, or truly great?"], ["Ask what depends on it.", "If it isn't money, safety or trust and nobody will notice, it's good and done."], ["Set the finish line.", "Write down what \"done\" looks like, and stop there."], ["Save great for the few.", "You only have so much great in a week."]],
    eg: ["You've spent two hours on the font for an internal memo. Nobody will notice. That's a good-and-done job.", "The proposal due Friday decides whether you hire two people. That's a great job. You move the two hours."],
    dose: ["Everything is rushed, including the thing that mattered.", "Most jobs good and done, a few truly great.", "You polish everything and finish nothing."],
    law: "pareto", read: "Good to Great",
  },
  "pour-gasoline-on-it": {
    gain: "A small test, and the sign that says go big", time: "15 minutes to plan",
    steps: [["Shrink the idea to a cheap test.", "One customer, one weekend, one process or one page."], ["Decide what \"working\" means.", "Pick the number before you start."], ["Run it more than once.", "One lucky win isn't a trend."], ["If it catches, go all in.", "Move the money, the people and your own hours to it."], ["If it doesn't, stop.", "It cost you little and taught you something."]],
    eg: ["You think people would pay for home-cooked lunches at the office park. You don't rent a kitchen. You make 20 lunches on three Tuesdays and see what happens.", "You sell 6, 14 and then 20, with a waiting list. That's a fire. Now you rent the kitchen."],
    dose: ["You bet everything on an idea nobody has tried.", "Small tests, then all in on what works.", "It's working, and you're still running tiny tests."],
    law: "bricolage", read: "The 4-Hour Workweek",
  },
  "weigh-the-detour-against-the-distance": {
    gain: "Whether the long way around pays off", time: "10 minutes",
    steps: [["Measure what's left.", "How many years, months or miles do you have to go?"], ["Measure the detour.", "Include the time it takes to get back up to speed."], ["Guess how much faster you'd go after.", "Be modest. Try the math with half that number too."], ["Compare.", "A year at the start of a 30-year career is a bargain. The same year a month from the end isn't."]],
    eg: ["You're 35 and thinking about a one-year program. You have about 30 working years left. If it makes you even 10 percent faster, the year pays for itself almost three times over.", "Your uncle is 64 and thinking about the same program so he can earn more before he retires at 65. The arithmetic says no. If he'd love the classes, that's a different question."],
    turn: calc("detour"),
    law: "drucker",
  },
  "write-your-job-down": {
    gain: "A page someone else could follow", time: "30 minutes to start",
    steps: [["List what you do in a week.", "Everything, even the thing only you know about."], ["Write the steps for one of them.", "Simple enough that a new person could do it tomorrow."], ["Automate or teach it.", "If a tool can do it, let it. If not, show someone."], ["Tell your boss you have time.", "\"This runs without me now. Where can I help?\""]],
    eg: ["You're the only one who can run payroll, so you haven't taken a real vacation in three years, and you were passed over for a new role because nobody could replace you.", "You write it down. Two pages. You teach a coworker, watch them do it twice and take a week off. When the next role opens, there's no reason to say no."],
    dose: ["It's all in your head, and you're stuck in the chair.", "Written down, taught to someone, and you're free to move.", "A 90-page manual that nobody opens."],
    law: "pareto", read: "The 4-Hour Workweek",
  },
  "run-a-balance-check": {
    gain: "Which side is low, and one move to tip it back", time: "Five minutes a month",
    steps: [["Score both sides.", "Work and life, for the last month."], ["Ask how long the low one has been low.", "A busy week is normal. A busy season is a warning."], ["Tip it back on purpose.", "One real change, with a date on it."], ["Expect to overshoot.", "Then correct again. That's how it works."], ["Check it next month.", "Same day each month."]],
    eg: ["Work gets a 9 and life gets a 3, and it's been that way since September. You've been telling yourself it'll settle down.", "You put three dinners at home on the calendar, and you tell your team you're offline after six on those nights. In January you overdo it and miss a deadline. You correct again."],
    dose: ["You don't notice until someone at home tells you.", "A look each month, and a real correction when one side stays low.", "You measure it every day and never enjoy either side."],
    turn: [score("This month", [["Work", "Give it a real push for the next few weeks. Pick the project that matters and clear time for it."], ["Life", "Put three things with your people on the calendar this month, and protect them like a client meeting."]], { scale: "1 has been neglected, 10 has had plenty.", both: "Even isn't the same as balanced. Pick the one that would help the most and start there." }), pick("How long has the low side been low?", {
      a: ["How long?", ["A week or two", "ok"], ["About a month", "watch"], ["A season or more", "tip"]],
      ok: { t: "That's life.", p: "It moves around. Look again next month." },
      watch: { t: "Keep an eye on it.", p: "Make one small correction now, while it's easy." },
      tip: { t: "Tip it back on purpose.", p: "It won't fix itself. Make a change big enough that someone else would notice." },
    }), ask("My correction", ["-The one change I'll make", "-Starting when?", "-Who needs to know?"])],
    law: "balance",
  },

  // Chapter 9
  "set-your-20-mile-march": {
    gain: "A pace you can keep, and a plan you can print", time: "Five minutes",
    steps: [["Pick one thing you keep starting and stopping.", "Writing, running, saving or practice."], ["Set the floor.", "The least you'll do, even on your worst day. If you're not sure, go lower."], ["Set the ceiling.", "The most you'll do, even on a great day. Stop there, so you have something left for tomorrow."], ["Keep going.", "Every day you planned, land anywhere between the two. If you're sick or hurt, rest. Then start again at the floor."]],
    eg: ["You want to write a book. Last time you wrote ten pages on a Saturday and nothing for a month. Now your floor is 200 words and your ceiling is 1,000.", "On a bad day you write 200 in the parking lot. On a great day you stop at 1,000 even though you could keep going. Five days a week, even the floor alone gives you 52,000 words in a year."],
    dose: ["You go when you feel like it.", "Between the floor and the ceiling, in any weather.", "You go as hard as you can on the good days and need a week to recover."],
    turn: [calc("march"), ask("The rest of my plan", ["-When and where will I do it?", "-Who will I show this to?"])],
    law: "march", read: "Great by Choice",
  },
  "first-things-first-and-the-end-in-mind": {
    gain: "The one thing to do first today", time: "Two minutes each morning",
    steps: [["Ask where you're going.", "The end in mind. One line."], ["Ask what moves you there today.", "One thing, small enough to finish."], ["Do it first.", "Before email, before the news and before anyone needs you."]],
    eg: ["You're building a business on the side. Most mornings vanish into email.", "Today you ask the two questions. Going to ten paying customers. Today's thing is to call the two people who asked for a price. It's done by 8:20, and the rest of the day can be as messy as it likes."],
    law: "delay", read: "The 8th Habit",
  },
  "design-the-practice": {
    gain: "A practice session aimed at the weak spot", time: "10 minutes to design",
    steps: [["Pick one sharp piece.", "Not \"get better at tennis.\" The second serve."], ["Work at the edge.", "You should miss some. If you never miss, it's too easy."], ["Get feedback right away.", "A coach, a video, a timer or a score."], ["Practice in race conditions.", "Tired, watched or on the clock, the way it'll really happen."], ["Rest.", "Work at the edge needs recovery."]],
    eg: ["You've played guitar for ten years and you're no better than you were at year three. You play the songs you know.", "You pick one thing. The chord change that always buzzes. You play only that, slowly, for ten minutes with a metronome, and record it. In two weeks it's clean."],
    dose: ["You repeat what you're already good at.", "One sharp piece, at the edge, with feedback and rest.", "All grind and no recovery, and you start to hate it."],
    law: "deliberate", read: "Talent Is Overrated",
  },
  "bundle-it": {
    gain: "One should tied to one want", time: "Five minutes",
    steps: [["Name the thing you should do.", "The one you keep skipping."], ["Name a treat you'd look forward to.", "A show, a podcast or a good coffee."], ["Tie them together.", "You only get the treat while you do the thing."], ["Keep the deal.", "The treat only works if you save it. If you slip, start again tomorrow."]],
    eg: ["You should fold the laundry and you never want to. You love a certain podcast.", "New rule. That podcast only plays when you're folding. By Wednesday you're checking whether there's enough laundry for an episode."],
    law: "bundling", read: "Atomic Habits",
  },
  "nudges": {
    gain: "One change that makes the right choice the easy one", time: "10 minutes",
    steps: [["Pick a choice you keep getting wrong.", "What you eat, when you go to bed or how often you check your phone."], ["Look at the room, not at yourself.", "What's closest? What takes the fewest steps?"], ["Make the good choice easier.", "Put it in reach, in sight and ready to go."], ["Make the other one harder.", "One more step is often enough."]],
    eg: ["You want to eat more fruit. The chips are on the counter and the apples are in a drawer.", "You swap them. A bowl of apples on the counter, the chips on a high shelf behind the flour. You didn't get any stronger. You only moved two things."],
    law: "past", read: "Nudge",
  },
  "tie-yourself-to-the-mast": {
    gain: "A commitment that's hard to wiggle out of", time: "10 minutes",
    steps: [["Do it while you're thinking clearly.", "Sunday afternoon, not Friday night."], ["Pick a lock.", "Pay up front, set an automatic transfer or tell a friend who'll ask."], ["Make breaking it cost something.", "Money, a promise or a little embarrassment."], ["Leave one honest exit.", "If you get sick or things truly change, you can stop."]],
    eg: ["You always mean to go to the early class, and you always sleep in. On Sunday you pay for ten classes and text a friend. \"I'll pick you up at 6:15 on Tuesday.\"", "Tuesday at 5:50 you'd love to stay in bed. But someone's standing on a porch."],
    dose: ["You trust tomorrow's you to be stronger.", "Locked in ahead of time, with one honest exit.", "You've locked yourself into something that no longer makes sense."],
    law: "ulysses", read: "Nudge",
  },
  "label-reframe-picture-replace": {
    gain: "A plan for the next time the urge hits", time: "15 minutes",
    steps: [["Label it.", "Say it plainly. \"I check my phone every time I'm bored.\""], ["Reframe it.", "What does it get you? Comfort, a break or company?"], ["Picture the new way.", "See yourself doing it, and how it feels after."], ["Replace it.", "When the urge comes, do the other thing. Most urges pass in a few minutes."]],
    eg: ["\"I bite my nails when I'm on hard calls.\" It gets you something to do with your hands.", "You picture a call with a smooth stone in your palm and your nails looking fine. You put the stone by the phone. On the next hard call, you pick it up."],
    law: "reversed", read: "Psycho-Cybernetics",
  },
  "five-minutes-every-day": {
    gain: "A version of the habit too small to skip", time: "Five minutes a day",
    steps: [["Take the habit you keep dropping.", "Name the size you've been trying."], ["Shrink it to five minutes.", "If you'd still skip that, go to two."], ["Do it every day for two weeks.", "The point is showing up."], ["Then check the size.", "If five minutes gives you what you want, keep it there. If you want more, add a little."]],
    eg: ["You planned to practice piano for an hour a day. You did it twice in March.", "Now it's five minutes, right after dinner. Most days it stays five. Some days it turns into thirty. In April you've played every day, and you know a song."],
    dose: ["An hour a day that never happens.", "Five minutes, every day, and more only if the goal needs it.", "You want to play the concert, and you're still at five minutes a year from now."],
    law: "gradual", read: "Atomic Habits",
  },

  // Chapter 10
  "keep-a-numbers-notebook": {
    gain: "Two or three numbers to write down every time", time: "10 minutes to set up",
    steps: [["Pick two or three numbers.", "The ones that tell you whether you're improving at the thing you care about."], ["Pick at least one you control.", "Calls made, not only deals closed."], ["Write them down every time.", "Same notebook, same page."], ["Show it to someone when you're stuck.", "They can't help with \"it's going badly.\" They can help with a page of numbers."]],
    eg: ["You want to run a faster 5K. You write down the distance, the time and how many hours you slept.", "After a month you're stuck, and you show a friend. They point at the sleep column. Every bad run follows a short night. You'd never have seen it."],
    dose: ["You go by feel and can't tell if you're better.", "A few numbers, every time, used to change something.", "The number becomes the goal, and you forget what it was for."],
    law: "measured", read: "Moneyball",
  },
  "find-your-on-base-percentage": {
    gain: "One measure worth more than the one everyone watches", time: "15 minutes",
    steps: [["Name the number everyone chases.", "Total sales, followers, hours or grades."], ["Ask what really wins.", "Which thing, if it went up, would make the rest easier?"], ["Look for a number for that.", "It may be boring. It may be free."], ["Track it for a month.", "See if it moves before the big number does."]],
    eg: ["Every gym in town counts new members. You look at your books and see that the money is in the people who stay past month six.", "So you count how many new members came at least eight times in their first month. It's a dull little number. When it goes up, everything else follows."],
    law: "measured", read: "Moneyball",
  },
  "ask-three-questions-of-any-number": {
    gain: "Three questions that show what a number leaves out", time: "Five minutes",
    steps: [["What's on top, and what's on the bottom?", "Every percentage is a fraction in disguise. Whoever picks the two numbers picks the answer."], ["How many, and who?", "Four people or four thousand? Which ones were left out?"], ["What else could explain it?", "Two things that move together may both be moved by a third."], ["Then decide how much it should move you.", "Maybe a lot. Maybe not at all."]],
    eg: ["A headline says a food doubles your risk of a rare illness. You find the numbers. It went from 2 people in 10,000 to 4 in 10,000.", "\"Doubled\" is true. So is \"two more people in ten thousand.\" You still get to decide, and now you know what you're deciding about."],
    dose: ["You believe any number with a decimal point.", "Three questions, then you make up your mind.", "You trust no number at all, including the good ones."],
    turn: [calc("fraction"), ask("The three questions", ["-The number I was shown", "What's on top, and what's on the bottom?", "How many, and who?", "What else could explain it?"])],
    law: "correlation", read: "How to Lie with Statistics",
  },
  "run-the-incentive-check": {
    gain: "What the reward is really buying", time: "10 minutes",
    steps: [["Name the behavior.", "What do people keep doing?"], ["Find what it's rewarded for.", "Money, praise, less work or staying out of trouble."], ["Before you set a reward, picture what it will buy.", "Include the sneaky version."], ["Check what you might crowd out.", "Some people already do it for a better reason."]],
    eg: ["You pay your support team for every call they close. Calls closed goes up. So do repeat calls.", "Of course. You're paying for hang-ups. You switch to paying for problems that stay solved for a week, and the calls get longer and rarer."],
    law: "incentives", read: "Freakonomics",
  },
  "score-the-how": {
    gain: "An honest score for the win", time: "Five minutes",
    steps: [["Enjoy it first.", "You won."], ["Ask who paid for it.", "Your team, your family, a supplier or your health?"], ["Ask if they'd do it again.", "With you. Better yet, ask them."], ["Make it right.", "Rest, thanks, credit or a different plan next time."]],
    eg: ["You hit the deadline and the client is thrilled. Two of your people worked every weekend for a month, and one of them missed a birthday.", "It wasn't a clean win. You tell them so, give them the week off, and turn down the next deadline that would need the same thing."],
    turn: [score("How clean was the win?", [["My team would do it again", "Ask them what it cost, then give something back. Time off is a good start."], ["The people at home would do it again", "Tell them you know what it cost, and plan something with them this week."], ["The other side feels fairly treated", "Call them. Ask what would have made it better."], ["I'd be fine with everyone knowing how I did it", "Fix the part you wouldn't want told."]]), ask("Making it right", ["-Who paid for this win?", "-What will I do about it this week?"])],
    law: "respect", read: "Freakonomics",
  },
};
