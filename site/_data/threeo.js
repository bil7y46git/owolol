// Three-O: one question a day for each O. The date picks the set, and the sets repeat every 42 days.
// Every chapter has at least one question. The build stops if one is missing.
// Question: [the question, right answer, other answer, other answer, why, tool slug, chapter]
// The chapter is there only when the question comes from a different chapter than its tool.
// The right answer is written first here. The build moves it to a different place for each question.
const days = [
  [
    ["You have ten tasks and time for three. What do you do first?", "Pick the three that produce the most", "Start with the quickest three to build speed", "Do a little of all ten", "A small share of the work usually produces most of the results. Find that share and give it your best hours.", "find-your-20"],
    ["You want to know if you really understand something. What tells you fastest?", "Explaining it to someone else", "Reading it again", "Highlighting the main points", "Reading again feels like learning. Explaining shows you where the gaps are.", "teach-it"],
    ["When is the right time to decide what would make you quit?", "Before you start", "When it gets hard", "After you've spent the budget", "You think more clearly before you're in the middle of it. Pick a date, a budget or a number while you're calm.", "set-your-quit-point-before-you-start"],
  ],
  [
    ["The talk with a customer is going well. What do people often forget?", "To ask for the next step", "To go through every feature", "To lower the price", "Many people do all the work and never ask. Say what the next step is and when it happens.", "ask-for-the-next-step"],
    ["You're about to meet someone new. What's a good goal?", "Learn something about them", "Tell them your most impressive story", "Make them laugh", "People open up to someone who wants to know. Go in curious and let them do the talking.", "go-in-curious"],
    ["You keep waking up tired. What do you look at first?", "What you do before bed", "Which mattress to buy", "How much coffee you need", "Good sleep comes from a routine more than from luck. If a good routine doesn't help, talk to a doctor.", "run-a-sleep-audit"],
  ],
  [
    ["You're about to start something big. What's the first minute for?", "Asking whether it's the right thing to do", "Getting an early win", "Telling people, so you have to follow through", "One minute of thought can save weeks of effort. Think first, then do it hard.", "the-think-pause"],
    ["You made a good decision and it went badly. What do you do next time?", "Make the same kind of decision", "Do the opposite", "Stop trusting your judgment", "A good decision can lose and a bad one can win. Judge the decision apart from the result.", "run-a-luck-or-skill-review"],
    ["You've worked hard at something and it isn't getting better. What do you ask?", "Would more effort make this better?", "How much have I already put in?", "What will people think if I stop?", "If more effort helps, it's a dip, so push. If no amount of effort changes it, it's a dead end, so put the effort somewhere else.", "dip-or-dead-end"],
  ],
  [
    ["Your team has to take a pay or budget cut. Where do you start?", "With your own share", "With the newest person", "With whoever complains the least", "People follow leaders who take care of them first. When there's a cut, start with your own.", "eat-last"],
    ["An AI tool gives you a confident answer. What do you do with it?", "Check it before you use it", "Use it, because it sounds sure", "Ask the tool if it's sure", "AI can be wrong and sound sure. The understanding has to stay with you.", "give-it-your-rules-and-verify-everything"],
    ["You're tense and your heart is racing. Which breath helps you settle?", "One with a long, slow exhale", "A quick, deep gasp", "Holding it as long as you can", "A long, slow exhale helps your body settle. Make the exhale about three times longer than the breath in.", "learn-to-breathe"],
  ],
  [
    ["You keep skipping a new habit. What's the better fix?", "Shrink it until it's too small to skip", "Wait until you feel motivated", "Double it to make up for lost days", "A habit too small to skip gets done. You can grow it later.", "five-minutes-every-day"],
    ["You've fallen in love with a plan. What do you look for?", "The strongest argument against it", "More people who agree", "A faster way to start", "We notice what agrees with us and miss what doesn't. Go looking for the other side before you commit.", "hunt-for-the-case-against"],
    ["Which pace gets you further over a year?", "A steady amount with a floor and a ceiling", "All out on good days, with breaks when you need them", "Whatever each day allows", "A floor keeps you moving on a bad day. A ceiling keeps a good day from wearing you out.", "set-your-20-mile-march"],
  ],
  [
    ["You run a small business. When do you look at sales, expenses and cash?", "Every week, on the same day", "When something feels off", "At tax time", "A few numbers, checked often, warn you early.", "keep-a-numbers-notebook"],
    ["A customer walks in. What comes first?", "Finding out what they need", "Showing them what sells the most", "Telling them about the discount", "You can't match a solution to a need you haven't heard. Ask before you show.", "research-before-you-show"],
    ["What makes a hard stretch easier to carry?", "A reason you can say in one sentence", "A more detailed list of everything left to do", "Trying not to think about why", "A clear reason makes hard days easier to carry. Put it where you'll see it.", "write-your-why-in-one-sentence"],
  ],
  [
    ["A two-hour job always seems to take all day. What do you change?", "Give it a two-hour deadline", "Start it earlier", "Plan it in more detail", "Work swells to fill the time you give it. A tight deadline makes you choose what matters.", "good-or-great"],
    ["You practice a skill every week but you've stopped improving. What's missing?", "Work on the part you're bad at, with feedback", "More hours of the same practice", "Better equipment, so nothing is holding you back", "Practice works when it's aimed at the edge of what you can do and someone or something tells you how it went.", "design-the-practice"],
    ["Which part of stress makes you stronger?", "The recovery after it", "Having no breaks", "Avoiding it altogether", "Stress plus recovery builds you up. Stress alone wears you down.", "take-stress-in-doses"],
  ],
  [
    ["Your job isn't the one you want. What helps you get to a better one?", "Doing this one like a professional", "Saving your effort for the next one", "Telling people it's beneath you", "Doing today's work well is how better work finds you.", "shorten-the-distance"],
    ["Someone on your team brings you bad news. What do you do first?", "Thank them", "Ask whose fault it is", "Ask why they didn't tell you sooner", "Punish bad news once and you'll stop hearing it.", "thank-the-messenger"],
    ["In long-term saving, what does most of the work?", "The years you leave the money alone", "Picking the perfect moment to start", "Checking on it every day", "Compounding needs years. Starting small and early gives it more of them.", "start-the-clock"],
  ],
  [
    ["You have seven priorities. How many do you really have?", "None", "Seven", "The most urgent one", "When seven things come first, nothing does. Cut until there are three, then put them on your calendar.", "three-priorities"],
    ["You're about to try something big for the first time. Who do you ask?", "Someone who's already done it", "Someone who'll be excited for you", "Nobody, so you can find your own way", "Someone has already made the mistake you're about to make. Ask what they'd do differently.", "borrow-a-mistake"],
    ["You had a terrible day in a good year. What do you look at?", "Where things have been heading for months", "How bad today was", "What everyone else is doing", "One bad day tells you little. The direction over months tells you a lot.", "read-the-trend-line-not-the-day"],
  ],
  [
    ["You walk past trash that isn't yours. What do you do?", "Pick it up", "Work out who dropped it", "Leave it for the person whose job it is", "If everyone leaves a place a little better, it stays good for everyone.", "police-the-campground"],
    ["A friend hasn't answered your message and you're annoyed. What do you do first?", "Think of two other reasons it could have happened", "Send a second message that says how you feel about it", "Decide what it says about the friendship", "You're reacting to your story about why they did it, and the story may be wrong.", "check-the-story"],
    ["You have good advice and your teenager doesn't want it. What now?", "Stay close and be there when they ask", "Repeat it until it sinks in", "Have someone they listen to say it for you", "Advice only works when someone is ready for it.", "wait-for-the-window"],
  ],
  [
    ["You need to go to the gym but don't feel like it. What helps most?", "Pair it with something you want", "Promise yourself you'll go tomorrow", "Read about the benefits", "Pairing a should with a want makes the should easier to start. The good audiobook only plays at the gym.", "bundle-it"],
    ["Someone shows you an impressive number. What do you ask first?", "Compared with what?", "Can we share it?", "Is it higher than it was at this time last year?", "Numbers can mislead without lying. Ask what it's compared with, who was counted and what else could explain it.", "ask-three-questions-of-any-number"],
    ["Your gear has had a small crack for months, and nothing has broken. When do you fix it?", "Now, while things are calm", "When the crack gets bigger", "Right before the next big job", "A small crack is where things break under a heavy load. Fix it while things are calm.", "check-the-tube"],
  ],
  [
    ["Someone helped you. What makes the thank-you land?", "Saying what their help made possible", "Saying it more than once", "Sending it where the whole group can see it", "Naming what the help made possible shows them it mattered.", "the-specific-thank-you"],
    ["How do you find out whether you understand your own business?", "Try to draw it on one page", "Check that everyone is busy", "Read last year's report again", "If you can't draw it, you don't understand it yet. Show where the money comes in, where it goes and what the customer gets.", "draw-your-system"],
    ["You can see a rough stretch coming. What do you do?", "Protect the basics and put off big decisions", "Fight it head-on", "Make your biggest decisions before it hits", "You can't stop every wave. Hold off on big decisions, lean on your people and ride it out.", "brace"],
  ],
  [
    ["How do you add a new habit without having to remember it?", "Do it right after a habit you already have", "Set five alarms", "Do it at a different time each day", "A habit you already have is a ready-made reminder.", "bundle-it"],
    ["What do you do with a belief you feel sure about?", "Test it and go with the result", "Defend it", "Ask a few people who already agree with it", "A belief is a guess until you test it.", "test-it-like-a-scientist"],
    ["You're torn between trying and not trying. What do people tend to regret more over time?", "Not trying", "Trying and failing", "Both the same", "Failures sting more now. The things you never tried tend to bother you longer.", "do-the-regret-math"],
  ],
  [
    ["When do you work out what you'll do if there's no deal?", "Before you sit down", "When they make their last offer", "After you've turned it down", "You can only say no if you know what happens when you do. Write it down before you start.", "know-your-walk-away"],
    ["Something brand new shows up and everyone's talking about it. What do you ask?", "What did the last big change look like early on?", "How fast can I get in, before everyone else does?", "How long can I ignore it?", "New technology tends to follow old patterns. Look at what people got wrong last time, and who won.", "run-the-rhyme-check"],
    ["Someone makes the same mistake for the second time. What's fair?", "Talk with them about it", "Let it go again", "Take the job away from them", "Let one mistake go. Talk about the second. Treat the third as a pattern, and check the system before you act on it.", "once-a-mistake-twice-a-talk-three-times-a-pattern"],
  ],
  [
    ["You feel rushed all day. What do you check?", "Whether you planned the day or only reacted to it", "Whether you can go faster", "Whether everyone around you is just as rushed", "Quick is a decision. Hurried is what happens when the day decides for you.", "the-think-pause"],
    ["You just finished a big project and it went well. What now?", "Ask what you'd change next time", "Move straight to the next one", "Assume the same plan will work again", "A result you learn from is worth more than one you only celebrate. Pick one thing to change.", "run-a-luck-or-skill-review"],
    ["What tends to win a whole season?", "Showing up", "One great day", "Raw talent", "Talent wins races. Showing up wins seasons.", "keep-a-numbers-notebook"],
  ],
  [
    ["Which workout is most likely to happen?", "The one on your calendar", "The one you'll do when you feel like it", "The hardest one you can think of", "A workout on the calendar happens more often than one in your head.", "come-out-and-play"],
    ["How do you know you understood someone?", "You say it back and they say yes", "You could finish their sentence", "You didn't need to ask anything", "Say back what you heard and ask if it's right. Don't move on until you hear yes.", "say-it-back-and-get-a-yes"],
    ["You've tried something new twice and don't love it yet. What now?", "Give it real hours before you decide", "Drop it, because passion is instant", "Buy better gear", "Passion often comes after the hours, not before. If the hours keep telling you no, listen.", "grow-it-before-you-judge-it"],
  ],
  [
    ["You want more lucky breaks. What do you count?", "How many times you try", "How many times you win", "How many times other people win", "More tries give luck more chances to find you.", "get-more-at-bats"],
    ["How often should you check the beliefs your work depends on?", "Once a year, on purpose", "Only when something fails", "Never, if they've always worked", "Some of what you know has expired. List the big ones and ask when you last checked each.", "run-an-unlearning-audit"],
    ["A fear is stopping you from starting. What do you do with it?", "Write down the worst case and your answer to it", "Ignore it", "Wait until you feel ready, then start with confidence", "A fear you've written down is smaller than one you haven't.", "run-the-worst-case-drill"],
  ],
  [
    ["You led the team and it missed the goal. Which word starts your sentence?", "\"I\"", "\"They\"", "\"Unfortunately\"", "Look out the window to give credit. Look in the mirror to take blame.", "the-window-and-the-mirror"],
    ["Someone else is leading today. How closely do you listen?", "As if you'll have to lead later", "Enough to follow along", "Closely, once your part comes up", "The person who was listening is the one who can lead when the plan breaks.", "say-it-back-and-get-a-yes"],
    ["You love helping people, but lately you resent it. What does that tell you?", "You're giving more than you can spare", "You need to give more", "The people you help don't deserve your time", "You can't help anyone once you've run out. Give from your surplus, not from your rent or your health.", "mask-first"],
  ],
  [
    ["What do most of your jobs need to be?", "Good and done", "Perfect", "Fast, whatever the quality", "Most jobs need to be good and done. A few need to be great. Decide which one this is before you start.", "good-or-great"],
    ["You want something you learned to stick. What do you do?", "See it, hear it, then use it", "Read it twice and highlight the main points", "Save it for later", "Seeing it, hearing it and then doing it helps it stay.", "teach-it"],
    ["Something surprising happens and your gut says disaster. What do you say?", "\"Maybe\"", "\"Why me?\"", "\"It's fine\"", "You usually can't know yet whether an event is good or bad. Saying maybe gives you time to find out.", "run-the-maybe-test"],
  ],
  [
    ["What makes saving more likely to happen?", "Moving the money on payday, before you spend", "Saving what's left at the end of the month", "Waiting until you earn more", "Money you never see is money you don't spend.", "pay-yourself-first"],
    ["You're in charge and you don't know the answer. What do you say?", "\"I don't know. What do you think?\"", "Something that sounds right until you can check", "\"Let's take that offline.\"", "When the leader admits it, everyone else can. Go first, and ask for advice.", "say-i-dont-know"],
    ["What's a good use of the last few minutes of your day?", "Writing down what went right", "Going over what went wrong", "One more look at the news", "What you notice at the end of the day shapes how you remember it.", "water-your-own-grass"],
  ],
  [
    ["You want to break an old habit. What do you change first?", "The thing that triggers it", "How hard you try to resist it", "Your friends", "Habits are tied to where and when they happen. Change the trigger and you weaken the habit.", "nudges"],
    ["You keep telling yourself what to do while you practice, and it's making you worse. What helps?", "Notice one thing and let your body work out the rest", "Give yourself more instructions", "Practice only when you feel confident enough to relax", "Your body can work out a lot when your head stops giving orders.", "quiet-the-teller"],
    ["Something you love became a job and now you dread it. What's a good move?", "Turn it back into a hobby", "Push harder until the love comes back", "Never do it again", "Not everything you're good at has to pay.", "keep-the-hobby-a-hobby"],
  ],
  [
    ["You have a big plan. What do you check before you start?", "Whether the right people are on it", "Whether the plan has enough detail", "Whether it has a good name", "The right people can fix a poor plan. The reverse is rare.", "who-before-what"],
    ["In a negotiation they say, \"That's my price.\" What do you want to know?", "Why that number matters to them", "Whether they're bluffing", "How long you can hold out before you give in", "A position is what they say they want. The interest is the reason behind it.", "ask-why"],
    ["Someone cuts you off in traffic. What do you ask yourself before you react?", "Would reacting do anyone any good?", "How do I let them know they were wrong?", "Did anyone else see that?", "Some reactions cost you and help nobody. If there's no upside, let it go.", "check-the-story"],
  ],
  [
    ["You set a goal in January. What keeps it from becoming a wish?", "Checking the number every week", "Telling everyone about it", "Setting it higher so it pushes you", "A goal you never check is a wish.", "keep-a-numbers-notebook"],
    ["You've been comfortable at the same level for a year. What do you add?", "Something hard enough that you're a beginner again", "More of what you're good at", "Nothing, because a steady level is hard enough to hold", "Contentedness needs growth, or it turns into standing still.", "learn-one-new-thing-every-month"],
    ["Something you tried failed. What do you work out first?", "Why it failed: not knowing, bad luck or too little practice", "Who to blame", "How to start again as soon as you can", "Not knowing, bad luck and lack of practice each need a different fix.", "diagnose-the-fall"],
  ],
  [
    ["You've been putting off a hard conversation. How do you begin it?", "With the facts and what you really want", "With a list of what they've done wrong", "With a hint, and hope they get it", "The talk you put off rarely gets easier. Start with the facts.", "have-the-conversation"],
    ["What helps shrink a fear?", "Small steps, from easy to scary", "Avoiding it until it fades", "Reading everything you can about it", "Small, repeated doses of a fear shrink it. Go at a pace you can recover from.", "the-fear-stairway"],
    ["A child forgets their homework. What teaches more?", "Letting them sort it out with the teacher", "Driving it over, then talking about it after", "A long talk about responsibility", "Small falls now are cheap lessons. Step in when the fall can't be undone, like safety or health.", "let-them-fall"],
  ],
  [
    ["You've heard no nine times and yes once. What do you know now?", "Roughly how many tries one yes takes", "That you should stop", "That the next one will be a yes", "Your ratio of tries to wins tells you what a yes costs. It doesn't promise the next one. Work on improving the ratio.", "get-more-at-bats"],
    ["You drive an hour a day. What's a good use of it?", "Learn something during part of it", "Answer messages", "Find a faster route and get the minutes back", "Dead time can hold something worth learning. Keep your eyes and hands free for the road.", "pick-a-daily-number"],
    ["Things have gone badly wrong. What do you write down?", "The hard facts and why you'll still come through", "Only the good news, so people don't lose heart over it", "Only the bad news", "You need both halves. One without the other is blind optimism or giving up.", "the-stockdale-check"],
  ],
  [
    ["Which idea deserves your big push?", "The one a small test shows is working", "The one you've already spent the most money on", "The newest one", "Small tests are cheap. Save the big push for what's already working.", "pour-gasoline-on-it"],
    ["Something goes wrong at work. What do you look at first?", "What made the mistake easy to make", "Who did it, and whether they've done it before", "How to keep it quiet", "Most mistakes were easy to make because of how the work was set up. Look at the system first.", "blame-the-system-first"],
    ["Which of these does more for a happy, healthy life?", "Good relationships", "A bigger house with more room", "A better title", "Good relationships do more than almost anything else you can work on. Put time with your people on the calendar.", "invest-in-your-crew"],
  ],
  [
    ["Which is more likely to change your results this year?", "Five small edges added together", "One big break that changes everything", "A new title", "Small edges compound. List five you could add this month.", "stack-your-1s"],
    ["It's the day of the big presentation and you have a new idea. What do you do?", "Give the version you practiced", "Add it, because it's fresh", "Start over", "Under pressure, you do what you've rehearsed. Save the new idea for next time.", "have-i-done-the-work"],
    ["More effort used to help. Now it's making things worse. What do you try?", "Less", "Even more", "Something completely different", "More helps until it peaks. After that, more hurts. Look for the right dose.", "set-your-20-mile-march"],
  ],
  [
    ["You want to help a cause but money is tight. What can you give?", "A skill they need", "Nothing until you have more", "Your opinion on how they run it", "A skill is often worth more than a check. List what you're good at and find a cause that needs it.", "give-your-skill"],
    ["You're thinking of paying for a certificate. What do you ask?", "Is it required, or will it open a door?", "Will it make me feel more ready?", "Are the other people in my field all getting one?", "A credential can be a requirement, a catalyst or a security blanket. Only the first two are worth paying for.", "run-the-merit-badge-test"],
    ["The decision went against you. What now?", "Support it fully", "Keep arguing in the hallway", "Help just enough to look helpful", "Argue hard before the decision and back it after. The exception is a call that crosses an ethical line.", "disagree-then-commit"],
  ],
  [
    ["Which of these deserves the most time before you act?", "A furious reply to everyone at work", "A free trial you can cancel", "A new dish on the menu", "It feels small, but you can't take it back. Ask if you can undo it, not just how big it feels.", "the-think-pause", 22],
    ["You're about to add a new rule at work. What do you picture first?", "How someone would get around it", "How you'll announce it", "How much better things will be after it", "People respond to the rule you wrote, not the one you meant. Look for the side effects before you add it.", "ask-and-then-what"],
    ["An argument is getting loud. What gives you the most control?", "Lowering your voice first", "Matching their volume", "Repeating your main point", "It's hard to keep shouting at someone who's speaking quietly. Somebody has to turn it down first.", "name-it-to-tame-it"],
  ],
  [
    ["You're starting your first long run. How fast do you go out?", "Slow, with something left at the end", "As fast as you can while your legs are fresh", "At the pace of the person in front", "The distance sets the pace. On a first long effort, finish with a little left.", "master-your-gas-tank"],
    ["You're good at three things and great at none. What's a strong way to stand out?", "Combine them, and go deep on one", "Drop two of them and hope the third takes off", "Add two or three more", "Few people are good at the same mix. Going deep on one keeps it from looking like dabbling.", "build-your-stack-then-master-it"],
    ["The park is full of trash, more than you could ever pick up. What now?", "Get other people to help", "Do it all yourself", "Leave it, since one person can't fix it", "Taking ownership doesn't mean doing it alone. Start it, call whoever is responsible, or bring a group.", "police-the-campground"],
  ],
  [
    ["The team missed a deadline. Which opening gets people working on it?", "Our deadline slipped. What do we need?", "You missed the deadline. What happened?", "I needed this by Friday.", "Blame makes people defend themselves. \"Our\" makes it a shared problem to solve.", "swap-the-pronouns"],
    ["Your heart races before a job interview. Why is it hard to think your way calm?", "Alarm crowds out clear thinking", "You didn't prepare enough for the questions", "Nerves mean you're not ready", "Your body reacts as if it's in danger. Calm the body first with a slow breath, and clear thinking comes back.", "redirect-the-autopilot"],
    ["Your work has started to feel pointless. What's worth trying first?", "Meet someone it helps", "Ask for a new job title", "Take on a bigger project with more at stake", "It's hard to care about a result you never see. Seeing one person it helps can bring the meaning back.", "shorten-the-distance"],
  ],
  [
    ["You run the meeting and want to hear the truth. What do you ask?", "What am I missing?", "Any questions?", "Does everyone agree?", "Some questions make it easy to stay quiet. This one assumes you missed something, so it's safe to say so.", "the-hallway-check"],
    ["You want honest advice about moving to a new city. How do you ask?", "I'm thinking about moving. What should I consider?", "I'm so excited to move. What do you think?", "Don't you think I should move?", "Once people know what you want to hear, many will say it. Leave out which way you're leaning.", "go-in-curious", 22],
    ["A friend just lost someone. What do you do first?", "Stay close and let them be sad", "Help them see the good that came out of it", "Give them tasks to keep them busy", "Loss needs grief before it needs a lesson. Being there helps more than finding a bright side.", "grieve-first"],
  ],
  [
    ["Business is good and four new opportunities show up. What's the biggest danger?", "Saying yes to all of them", "Picking the wrong one", "Moving too slowly", "Each one can look good alone. Together they can starve the work that pays for everything.", "three-priorities", 16],
    ["What's an easy everyday clue that you need more water?", "Dark yellow urine", "Cold hands", "A growling stomach", "Pale yellow usually means you're fine. Food, vitamins and medicines can change the color, so treat it as a clue.", "be-your-own-advocate"],
    ["One fund charges 1 percent a year and a similar one charges 0.1 percent. How much does it matter over 30 years?", "A lot, since fees add up every year", "Very little, since both numbers are small", "Not at all if the market goes up", "A fee also costs you the growth on the money it took. Check the fee before you buy. This is not financial advice.", "check-the-fee"],
  ],
  [
    ["Your team wins. What do you say when people praise you?", "Name who made it happen", "Say it was nothing", "Explain what you did differently", "Shared credit builds trust. Waving the praise away leaves the team out too.", "the-window-and-the-mirror"],
    ["A new technology arrives. Where do the biggest surprises usually show up?", "In places it wasn't built for", "In the job it was designed to do", "In how much it costs", "The first effect is easy to see. Ask what changes because of that, then ask again.", "ask-and-then-what", 17],
    ["Your child asks you to play and you're busy. What's worth remembering?", "One of these times will be the last", "They'll probably ask you again tomorrow", "Playing alone is good for them", "You can't say yes every time. But these moments end without any warning, so say yes when you can.", "protect-the-play"],
  ],
  [
    ["You don't love your job, but it pays the bills. What's a good plan?", "Do it well and build what's next", "Coast until something better shows up", "Leave now so you're forced to find your passion", "A job can pay for what you care about and teach you along the way. Doing it well opens more doors.", "find-your-daily-ikigai"],
    ["You gave a contractor a 20-page checklist. How do you find out fast if they read it?", "Check one odd detail you asked for", "Ask them whether they read all of it", "Read through the whole list with them", "One small detail that's easy to check tells you whether to check the rest. Most people will say they read it.", "find-your-brown-m-m"],
    ["You wrote a new will. What else decides who gets your retirement account?", "The account's beneficiary form", "What you told your family in person", "Which bank holds it", "That form usually beats the will. Check the names once a year. Rules vary, so ask a lawyer about yours.", "cover-the-people-who-count-on-you"],
  ],
  [
    ["Your project is hard, but each month you get a little better. What's the smart move?", "Keep going", "Quit while you're ahead", "Start over with a new idea", "Hard with progress is usually worth pushing through. Hard with no progress is when to think about stopping.", "dip-or-dead-end"],
    ["A customer says, \"I'm not sure.\" What do you do with that?", "Ask what's holding them back", "Take it as a no and move on", "Go over the features again", "Doubt is information. It tells you what they still need to know before they can decide.", "prepare-for-objections"],
    ["You and your partner agree on almost everything except a few small habits. What do you do about those?", "Let the small stuff stay small", "Settle each one so it's done", "Keep a list for a calm day", "Small things don't all need a winner. Save your energy for what keeps you together.", "run-the-90-10-check"],
  ],
  [
    ["You got the raise you wanted. A few months later it feels normal. What helps you enjoy it again?", "Write down what it gives you", "Set your sights on the next raise", "Buy something to mark it", "We get used to almost everything. Gratitude helps you see it again, and you can still want more.", "water-your-own-grass"],
    ["Someone you might hire is charming to you and rude to the waiter. What do you learn?", "How they treat people they don't need", "That they're probably under pressure today", "Very little, since it isn't work", "People show their character when there's nothing to gain. One bad moment isn't proof, but watch for more.", "the-waiter-test"],
    ["You did something wrong and nobody knows. What tends to weigh on you most?", "Thinking about it over and over", "Hiding it from the people around you", "The chance of getting caught", "Research on secrets found that the thinking does more harm than the hiding. Telling the truth puts it behind you.", "the-window-and-the-mirror", 3],
  ],
  [
    ["A customer says another shop is cheaper. What's your first move?", "Explain what your price includes", "Point out what's wrong with the other shop", "Match the price right away", "Price is only part of what they get. Running down a competitor makes you look worse, not them.", "know-your-value"],
    ["An AI tool gives you a vague answer. What's the likely fix?", "Say who it's for and what you need", "Ask the same question a few more times", "Ask for a longer answer with more detail", "A vague request tends to get a vague answer. Explain it like you would to a new coworker, then check the facts.", "give-it-your-rules-and-verify-everything"],
    ["You're sure a setback will make you unhappy for years. What does research say usually happens?", "People adapt better than they expect", "Most people feel worse than they predict", "Most people predict it about right", "When we guess how bad something will feel, we forget how well we adjust. This doesn't mean it won't hurt.", "run-the-maybe-test"],
  ],
  [
    ["You want your business to run without you. Where do you start?", "Write down how each job is done", "Hire someone who works just like you do", "Work longer until it's stable", "If the steps are only in your head, the business stops when you do. Write them so a new person could follow them.", "build-a-business-in-a-box"],
    ["You came in second and feel awful. The person in third looks thrilled. What explains it?", "What you each compare it to", "How hard each of you worked to get there", "How much the prize was worth", "Second place looks up at first. Third place looks back at no medal. Choosing a fairer comparison can change how a result feels.", "check-your-comparison"],
    ["What matters most when couples disagree?", "How they do it", "How often they do it", "Who turns out to be right", "Every couple disagrees. Keep it about the issue, wait until you're both calm, and say so when you're wrong.", "take-the-eisenhower-test-at-home"],
  ],
  [
    ["You're asking your boss for more time. How many reasons do you give?", "The single strongest one", "Every one you can think of", "None, unless they ask", "Weak reasons pull down the strong one and give people something to argue with. Lead with the best one and leave it there.", "one-reason-then-stop"],
    ["When is it worth being first with something new?", "When it gets you something others can't copy", "When the idea is exciting and you believe in it", "When a rival might beat you to it", "Going first is expensive. If nothing stays yours, you can learn from whoever goes ahead of you.", "flyer-or-cover", 17],
    ["You want people to stay with a hard project. What holds up longest?", "A reason they care about", "A clear set of orders", "A bonus at the halfway point", "Orders get people to comply. A reason keeps them going after the easy wins are gone.", "write-your-why-in-one-sentence"],
  ],
  [
    ["You have some extra money and a credit card charging 22 percent. Your job has no savings match. What usually comes first?", "Paying off the card", "Investing the money", "Paying the minimum and saving the rest", "Few things pay you back as reliably as not owing 22 percent. This is a rule of thumb, not financial advice.", "kill-the-expensive-debt-first"],
    ["You want to get better at decisions. What do you write down when you make one?", "What you think will happen, and why", "How it turned out for you in the end", "What other people said", "Later you'll forget what you were thinking. Compare it with what happened, and you'll see where your judgment is strong or weak.", "run-a-luck-or-skill-review", 22],
    ["Which thank-you means the most?", "Thanks for fixing the report last night", "Thanks for everything you always do around here", "Thanks, you're a star", "Naming what someone did shows you noticed. General praise is easy to forget.", "the-specific-thank-you", 6],
  ],
  [
    ["Two shops get the same lucky break. One does far better with it. What most likely made the difference?", "How ready each was", "Which one was luckier overall", "Which one was older", "Everyone gets breaks. The ones who prepared can spot a break early and act on it.", "get-more-at-bats"],
    ["A shop's returns doubled in a month. What do you ask before you worry?", "How many is that, really?", "Who is to blame for it?", "Did returns double at other shops too?", "A big change in a tiny number is still tiny. Ask for the real count and the total behind it.", "ask-three-questions-of-any-number"],
    ["What makes the same stress more likely to build you up than wear you down?", "It ends and you recover", "It keeps you busy all day long", "You don't talk about it", "A hard effort and then rest makes you stronger. Stress that never lets up does the opposite.", "take-stress-in-doses", 13],
  ],
];
const names = ["Outwork", "Outlearn", "Outlast"];
const order = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0], [2, 0, 1], [0, 1, 2], [1, 0, 2]];
export default {
  days: days.map((day, d) => day.map(([q, a, b, c, why, tool, ch], i) => {
    const from = [a, b, c], at = order[(d * 3 + i * 2) % order.length];
    return { o: names[i], q, answers: at.map((n) => from[n]), right: at.indexOf(0), why, tool, ch };
  })),
  // One of these ends the game each day.
  nudges: [
    ["Chill Out", "Do nothing for ten minutes. No phone."],
    ["Zone Out", "Take a walk and let your mind wander."],
    ["Check Out", "Name one thing you could stop doing."],
  ],
};
