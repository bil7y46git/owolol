// Two judgment games: The Right Dose and Dip or Dead End. Five situations a day, picked by the date, repeating every 4 days.
// Situations are general examples, not stories from the book. Each one links to a tool.
export default {
  // [what there is more or less of, the situation, answer, why, tool slug]. Answer: 0 too little, 1 the right dose, 2 too much.
  dose: [
    ["Research", "You've read six books on starting a business and haven't talked to one customer.", 2, "Learning is good until it takes the place of doing. Put the books down and call a customer.", "test-it-like-a-scientist"],
    ["Feedback", "Someone on your team keeps making the same mistake, and nobody has told them.", 0, "Staying quiet protects you more than it protects them. Tell them privately, kindly and soon.", "the-spinach-rule"],
    ["Practice", "You practice your talk out loud every day for a week, then rest the night before.", 1, "You did the work and left time to recover.", "nothing-new-on-race-day"],
    ["Help", "Your 15-year-old forgot an assignment, so you wrote the email to the teacher for them.", 2, "If you're always the one solving the problem, it's too much. Small falls now are cheap lessons.", "let-them-fall"],
    ["Goals", "You have three priorities, and all three are on your calendar.", 1, "Three is a number you can give real hours to. Seven isn't.", "three-priorities"],

    ["Exercise", "You ran hard every day for a month. Your times are getting slower and your knee hurts.", 2, "Stress builds you up when recovery follows it. Back off, and get the knee looked at.", "take-stress-in-doses"],
    ["Risk", "You've turned down every new project for two years because one might fail.", 0, "No failures usually means nothing hard was tried. Take a risk you could survive.", "ask-what-you-failed-at-this-week"],
    ["Measuring", "Once a week you check three numbers, then change one thing.", 1, "A few numbers, checked often, are enough to steer by.", "check-the-gauges-every-week"],
    ["Choices", "You show a customer 14 options so they can find exactly the right one.", 2, "Two or three choices help people decide. Too many stop them.", "offer-good-better-best"],
    ["Rest", "You haven't taken a full day off in two months, and you're making careless mistakes.", 0, "Rest is part of the work. Take the day before the mistakes get bigger.", "run-a-balance-check"],

    ["Listening", "In an hour with a friend, you asked questions for most of it and shared a little about yourself.", 1, "People open up to someone who wants to know. You gave them room, and you still showed up.", "say-tell-me-more"],
    ["Giving", "You've given so much time to other people that your own work is late and you resent it.", 2, "Resentment is the sign that you've gone past the right dose. Give from what you can spare.", "mask-first"],
    ["Planning", "You start tearing out the kitchen on Saturday with no plan and no budget.", 0, "A little thought can save weeks of effort. This one needed more than a little.", "the-think-pause"],
    ["News", "You check the news before breakfast, at lunch, at dinner and in bed, and you feel worse each time.", 2, "What you take in sets your mood. Cut it back for a week and see how you feel.", "turn-down-the-inputs"],
    ["Praise", "You told a coworker, \"Your summary let us decide in ten minutes instead of an hour.\"", 1, "You named what the help made possible. That's what makes a thank-you land.", "the-specific-thank-you"],

    ["Rules", "One person came in late, so now the whole team signs in, signs out and explains every gap.", 2, "People respond to rules, and not always the way you meant. Talk with the one person first.", "ask-and-then-what"],
    ["Asking", "The interview went well. You left without asking what happens next.", 0, "Many people do all the work and never ask. Ask what the next step is and when it happens.", "ask-for-the-next-step"],
    ["Habit", "You want to start stretching, so you begin with five minutes a day.", 1, "A habit too small to skip gets done. You can grow it later.", "five-minutes-every-day"],
    ["Explaining", "A customer asked if the bike comes in blue. You explained the frame, the gears and the history of the company.", 2, "Match the explanation to the need, then stop.", "educate-then-stop"],
    ["Saving", "You plan to start saving when you earn more. That was four years ago.", 0, "Time does most of the work. A small start now gives it more to work with.", "start-the-clock"],
  ],
  // [the situation, answer, why, tool slug]. Answer: 0 push through, 1 adapt, 2 quit smartly.
  dip: [
    ["You're six weeks into learning guitar. It's frustrating, but each week you can play something you couldn't before.", 0, "Your effort is still making it better. That's a dip.", "dip-or-dead-end"],
    ["You've sent the same resume to 40 employers and had no interviews.", 1, "The goal is fine. The resume isn't working. Change it and count again.", "count-your-nos"],
    ["You've spent two years trying to get promoted by a boss who has told you plainly it won't happen.", 2, "No amount of effort changes this one. Put the effort somewhere it can pay off.", "name-the-trap"],
    ["You're four months into training for a long race. You're tired of it, but your times keep dropping.", 0, "The work is working. Hold a pace you can sustain and keep going.", "set-your-20-mile-march"],
    ["Your shop did well for five years. Then customers started buying online, and working longer hours hasn't helped.", 1, "The rules changed. More hours won't bring the old way back. Go where the customers went.", "take-the-new-ceo-test"],

    ["You've put $3,000 of repairs into an old car. It broke down again, and the next repair costs more than the car is worth.", 2, "What you've already spent is gone either way. Ask what the next dollar gets you.", "set-your-quit-point-before-you-start"],
    ["Your newsletter had 20 readers in its first month, 35 in its second and 60 in its third.", 0, "The numbers are small and the direction is good. Keep going.", "read-the-trend-line-not-the-day"],
    ["Flash cards got you through your first year of Spanish. Now you haven't improved in three months.", 1, "The method ran out, not the goal. Start having real conversations.", "design-the-practice"],
    ["You've argued with a stranger online for three days. Neither of you has moved.", 2, "There's no upside here for either of you. Let it go.", "run-the-no-upside-test"],
    ["You're halfway through a night course. This month is hard, and last month's hard part makes sense now.", 0, "You've been here before and it cleared up. There's a long way left to use what you learn.", "weigh-the-detour-against-the-distance"],

    ["Your team has used the same sales pitch for six years. It used to win half the time. Now it wins one time in ten.", 1, "Some of what you know has expired. The customers changed, so the pitch has to.", "run-an-unlearning-audit"],
    ["The committee has met every month for a year. It has never made a decision, and nobody can say what it's for.", 2, "Another meeting won't fix it. Say so out loud, and give everyone the hour back.", "face-one-brutal-fact"],
    ["You're new to managing people. The first hard conversation went badly. The second went a little better.", 0, "You're getting better at it. The next one will teach you more.", "have-the-conversation"],
    ["Your evening walk worked all summer. Now it's dark when you get home, and you've missed two weeks.", 1, "The season changed, not the goal. Move the walk to lunch.", "change-the-setting"],
    ["You took a job for the pay. In 18 months you've tried a new project, a new team and a new boss, and you still dread every Monday.", 2, "You gave it a fair try from every side. Look for work where passion, skill and pay overlap.", "run-the-three-circle-check"],

    ["Your first garden lost half its plants. You found out why, and this year you've lost two.", 0, "You worked out what went wrong and it's paying off. Plant again.", "diagnose-the-fall"],
    ["Your child loved your Saturday outings at age 8. At 13, every one ends in an argument.", 1, "They changed, so the plan has to. Let them pick the next one.", "wait-for-the-window"],
    ["You run a side business you used to love. It's been two years, it still loses money, and now you dread it.", 2, "Not everything you're good at has to pay. Close the business and keep the hobby.", "keep-the-hobby-a-hobby"],
    ["Since you changed your opening line, you've had 12 no's and 3 yeses. Before that, it was 15 no's and no yeses.", 0, "The change is working so far. Keep it and keep counting.", "count-your-nos"],
    ["Meetings by video worked when your team was five people. Now it's 25, and three people do all the talking.", 1, "What worked at five doesn't work at 25. Split into small groups.", "keep-it-to-two-pizzas"],
  ],
};
