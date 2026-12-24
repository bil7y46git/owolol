// Three-O: one question a day for each O. The date picks the set, and the sets repeat every 14 days.
// Question: [the question, right answer, other answer, other answer, why, tool slug]
// The right answer is written first here. The build moves it to a different place for each question.
const days = [
  [
    ["You have ten tasks and time for three. What do you do first?", "Count what each one produces and pick the three that carry the most", "Start with the quickest three to build speed", "Do a little of all ten", "A small share of the work usually produces most of the results. Find that share and give it your best hours.", "find-your-20"],
    ["You want to know if you really understand something. What tells you fastest?", "Explaining it to someone else", "Reading it again", "Highlighting the main points", "Reading again feels like learning. Explaining shows you where the gaps are.", "teach-it"],
    ["When is the right time to decide what would make you quit?", "Before you start", "When it gets hard", "After you've spent the budget", "You think more clearly before you're in the middle of it. Pick a date, a budget or a number while you're calm.", "set-your-quit-point-before-you-start"],
  ],
  [
    ["You're about to start something big. What's the first five minutes for?", "Asking whether it's the right thing to do", "Getting an early win", "Telling people about it", "Five minutes of thought can save weeks of effort. Think first, then do it hard.", "the-think-pause"],
    ["You made a good decision and it went badly. What do you do next time?", "Make the same kind of decision", "Do the opposite", "Stop trusting your judgment", "A good decision can lose and a bad one can win. Judge the decision apart from the result.", "run-a-luck-or-skill-review"],
    ["You've worked hard at something and it isn't getting better. What do you ask?", "Would more effort make this better?", "How much have you already put in?", "What will people think if you stop?", "If more effort helps, it's a dip, so push. If no amount of effort changes it, it's a dead end, so put the effort somewhere else.", "dip-or-dead-end"],
  ],
  [
    ["You keep skipping a new habit. What's the better fix?", "Shrink it until it's too small to skip", "Wait until you feel motivated", "Double it to make up for lost days", "A habit too small to skip gets done. You can grow it later.", "five-minutes-every-day"],
    ["You've fallen in love with a plan. What do you look for?", "The best case against it", "More people who agree", "A faster way to start", "We notice what agrees with us and miss what doesn't. Go looking for the other side before you commit.", "hunt-for-the-case-against"],
    ["Which pace gets you further over a year?", "A steady amount with a floor and a ceiling", "All out until you need a break", "Whatever each day allows", "A floor keeps you moving on a bad day. A ceiling keeps a good day from wearing you out.", "set-your-20-mile-march"],
  ],
  [
    ["A two-hour job always seems to take all day. What do you change?", "Give it less time", "Start it earlier", "Add more detail", "Work swells to fill the time you give it. A tight deadline makes you choose what matters.", "tight-deadlines"],
    ["You practice a skill every week but you've stopped improving. What's missing?", "Work on the part you're bad at, with feedback", "More hours of the same practice", "Better equipment", "Practice works when it's aimed at the edge of what you can do and someone or something tells you how it went.", "design-the-practice"],
    ["Which part of stress makes you stronger?", "The recovery after it", "Having no breaks", "Avoiding it altogether", "Stress plus recovery builds you up. Stress alone wears you down.", "take-stress-in-doses"],
  ],
  [
    ["You have seven priorities. How many do you really have?", "None", "Seven", "The most urgent one", "If you have more than three priorities, you don't have any. Cut until there are three, then put them on your calendar.", "three-priorities"],
    ["You're about to try something big for the first time. Who do you ask?", "Someone who's already done it", "Someone who'll be excited for you", "Nobody, so you can find your own way", "Someone has already made the mistake you're about to make. Ask what they'd do differently.", "borrow-a-mistake"],
    ["You had a terrible day in a good year. What do you look at?", "The direction of the line", "The size of the drop", "What everyone else is doing", "One low point tells you little. The direction of the line tells you a lot.", "read-the-trend-line-not-the-day"],
  ],
  [
    ["You need to go to the gym but don't feel like it. What helps most?", "Pair it with something you want", "Promise yourself you'll go tomorrow", "Read about the benefits", "Pairing a should with a want makes the should easier to start. The good audiobook only plays at the gym.", "bundle-it"],
    ["Someone shows you an impressive number. What do you ask first?", "What's on the top and the bottom of it?", "Can we share it?", "Is it higher than last year?", "Numbers can mislead without lying. Ask what was counted, how many there were and what else could explain it.", "ask-three-questions-of-any-number"],
    ["Small damage has been there for months and nothing has broken. When do you fix it?", "Now, while things are calm", "When it gets worse", "When the big load comes", "A small nick is where the break happens when the load comes. Fix it while the water is flat.", "check-the-tube"],
  ],
  [
    ["How do you add a new habit without having to remember it?", "Hang it on one you already have", "Set five alarms", "Do it at a different time each day", "A habit you already have is a ready-made reminder.", "piggybacking"],
    ["What do you do with a belief you feel sure about?", "Test it and go with the result", "Defend it", "Ask a friend who shares it", "A belief is a guess until you test it.", "test-it-like-a-scientist"],
    ["You're torn between trying and not trying. What do people tend to regret more over time?", "Not trying", "Trying and failing", "Both the same", "Failures sting more now. The things you never tried tend to bother you longer.", "do-the-regret-math"],
  ],
  [
    ["You feel rushed all day. What do you check?", "Whether you decided the plan or the day did", "Whether you can go faster", "Whether other people are busier", "Quick is a decision. Hurried is what happens when the day decides for you.", "the-quick-check"],
    ["You just finished a big project and it went well. What now?", "Ask what you'd change next time", "Move straight to the next one", "Assume the same plan will work again", "A result you learn from is worth more than one you only celebrate. Pick one thing to change.", "review-every-result"],
    ["What tends to win a whole season?", "Showing up", "One great day", "Raw talent", "Talent wins races. Showing up wins seasons.", "count-your-show-ups"],
  ],
  [
    ["You want more lucky breaks. What do you count?", "Your tries", "Your wins", "Other people's wins", "More tries give luck more chances to find you.", "get-more-at-bats"],
    ["How often do you check the beliefs your work runs on?", "Once a year, on purpose", "Only when something fails", "Never, if they've always worked", "Some of what you know has expired. List the big ones and ask when you last checked each.", "run-an-unlearning-audit"],
    ["A fear is stopping you from starting. What do you do with it?", "Write down the worst that could happen and how you'd handle it", "Ignore it", "Wait for it to pass", "A fear you've written down is smaller than one you haven't.", "run-the-worst-case-drill"],
  ],
  [
    ["Most of your jobs need to be what?", "Good and done", "Perfect", "Fast, whatever the quality", "Most jobs need to be good and done. A few need to be great. Decide which one this is before you start.", "good-or-great"],
    ["You want something you learned to stick. What do you do?", "Take it in two ways, then use it", "Read it twice", "Save it for later", "Seeing it, hearing it and then doing it helps it stay.", "stack-the-channels"],
    ["Something surprising happens and your gut says disaster. What do you say?", "\"Maybe\"", "\"Why me?\"", "\"It's fine\"", "You usually can't know yet whether an event is good or bad. Saying maybe gives you time to find out.", "run-the-maybe-test"],
  ],
  [
    ["You want to break an old habit. What do you change first?", "The cue that sets it off", "Your willpower", "Your friends", "Habits are tied to where and when they happen. Move the cue and you weaken the habit.", "change-the-setting"],
    ["You keep telling yourself what to do while you practice, and it's making you worse. What helps?", "Notice one thing and let your body work out the rest", "Give yourself more instructions", "Practice only when you feel confident", "Your body can work out a lot when your head stops giving orders.", "quiet-the-teller"],
    ["Something you love became a job and now you dread it. What's a good move?", "Turn it back into a hobby", "Push harder until the love comes back", "Never do it again", "Not everything you're good at has to pay.", "keep-the-hobby-a-hobby"],
  ],
  [
    ["You set a goal in January. What keeps it from becoming a wish?", "Checking the number every week", "Telling everyone about it", "Setting it higher", "A goal you never check is a wish.", "inspect-dont-expect"],
    ["You've been comfortable at the same level for a year. What do you add?", "Something hard enough that you're a beginner again", "More of what you're good at", "Nothing, because it's working", "Contentedness needs growth, or it turns into standing still.", "keep-growing"],
    ["Something you tried failed. What do you work out first?", "Which kind of failure it was", "Who to blame", "How to hide it", "Not knowing, bad luck and lack of practice each need a different fix.", "diagnose-the-fall"],
  ],
  [
    ["You've heard no nine times and yes once. What do you know now?", "About how many tries a yes takes", "That you should stop", "That the next one will be a yes", "Your ratio of tries to wins tells you what a yes costs. It doesn't promise the next one. Work on improving the ratio.", "count-your-nos"],
    ["You drive an hour a day. What's a good use of it?", "Fill some of it with something worth learning", "Answer messages", "Rush to make it shorter", "Dead time can hold something worth learning. Keep your eyes and hands free for the road.", "double-time"],
    ["Things have gone badly wrong. What do you write down?", "The hard facts and why you'll still come through", "Only the good news", "Only the bad news", "You need both halves. One without the other is blind optimism or giving up.", "the-stockdale-check"],
  ],
  [
    ["Which is more likely to change your results this year?", "Five small edges added together", "One big break", "A new title", "Small edges compound. List five you could add this month.", "stack-your-1s"],
    ["It's the day of the big presentation and you have a new idea. What do you do?", "Run what you practiced", "Add it, because it's fresh", "Start over", "Under pressure, you do what you've rehearsed. Save the new idea for next time.", "nothing-new-on-race-day"],
    ["More effort used to help. Now it's making things worse. What do you try?", "Less", "Even more", "Something completely different", "More helps until it peaks. After that, more hurts. Look for the right dose.", "the-dose-check"],
  ],
];
const names = ["Outwork", "Outlearn", "Outlast"];
const order = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0], [2, 0, 1], [0, 1, 2], [1, 0, 2]];
export default {
  days: days.map((day, d) => day.map(([q, a, b, c, why, tool], i) => {
    const from = [a, b, c], at = order[(d * 3 + i * 2) % order.length];
    return { o: names[i], q, answers: at.map((n) => from[n]), right: at.indexOf(0), why, tool };
  })),
  // One of these ends the game each day.
  nudges: [
    ["Chill Out", "Do nothing for ten minutes. No phone."],
    ["Zone Out", "Take a walk and let your mind wander."],
    ["Check Out", "Name one thing you could stop doing."],
  ],
};
