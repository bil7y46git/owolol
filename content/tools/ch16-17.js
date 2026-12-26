import { ask, check, calc, loop } from "./kit.js";

export default {
  // Chapter 16
  "draw-your-system": {
    gain: "Your whole business on one page", time: "30 minutes",
    steps: [["Take one sheet of paper.", "Only one. That's the rule."], ["Draw where the money comes in.", "Who pays, for what and how often?"], ["Draw where it goes out.", "Biggest first."], ["Draw who does the work.", "And what happens when one of them is away."], ["Draw what the customer gets.", "Start to finish, the way they see it."], ["Circle the part you couldn't draw.", "That's what you don't understand yet."]],
    eg: ["You run a small print shop. You draw the money in, and it's easy. You draw the work, and one box has seven arrows going into it. That box is you.", "Now you know why it feels messy. It isn't the customers. Every job waits for the same person."],
    law: "system", read: "The Personal MBA",
  },
  "back-a-builder": {
    gain: "One local business you'll help this month", time: "10 minutes to plan",
    steps: [["Pick one.", "Local, small and run by someone you could talk to."], ["Buy from them.", "At full price."], ["Send a friend.", "By name. \"Tell Rosa I sent you.\""], ["Tell them the truth.", "What's great, and the one thing that nearly kept you from coming back."]],
    eg: ["There's a new noodle shop on your corner, and it's always empty at seven. You go. The food's great. You nearly didn't go in, because it looked closed.", "You tell the owner, \"I couldn't tell you were open.\" The next week there's a light in the window and a sign. You bring four friends."],
    law: "system",
  },
  "check-the-gauges-every-week": {
    gain: "Four numbers, the same day every week", time: "20 minutes a week",
    steps: [["Pick the day.", "The same one each week. Friday at nine works."], ["Write down four numbers.", "Sales, expenses, cash in the bank and what it costs to win a customer."], ["Compare with last week and last month.", "You're looking for a turn, not a perfect score."], ["Ask about the one that moved.", "Why?"], ["Do one thing about it.", "Before the next Friday."]],
    eg: ["Sales look great all summer. In week three of checking the gauges, you see that cash in the bank has dropped three weeks in a row.", "Your biggest customer has stopped paying on time. You call them in July. Without the gauges, you'd have found out in September, on payday."],
    dose: ["You find out when the card gets declined.", "Four numbers, once a week, one action.", "Forty numbers a day, and you stop talking to customers."],
    law: "system", read: "The Personal MBA",
  },
  "face-one-brutal-fact": {
    gain: "The thing you've been avoiding, and what you'll do", time: "15 minutes a month",
    steps: [["Ask what you'd hate for someone to bring up.", "That's probably it."], ["Write it in one plain sentence.", "With a number, if there is one."], ["Write what happens if you do nothing for a year.", "Honestly."], ["Decide.", "Fix it, stop it or plan for it."], ["Tell one person.", "Now it's real."]],
    eg: ["\"Our second product has lost money for three years.\" You've known it for two of them.", "You say it out loud at the Monday meeting. The room goes quiet, and then someone says, \"Thank you.\" You give it one more quarter, with a number to hit. It doesn't hit it. You let it go, and the whole team can breathe."],
    dose: ["Everyone knows, and nobody says it.", "One a month, said plainly, with a decision.", "Nothing but bad news, until people stop believing you'll make it."],
    law: "indigestion", read: "Good to Great",
  },
  "who-before-what": {
    gain: "Whether you have the people before you make the plan", time: "20 minutes",
    steps: [["List the people the plan needs.", "By role first, then by name."], ["Ask if each one is right for the bus.", "Do you trust them, and do they care about this?"], ["Ask if they're in the right seat.", "A good person in the wrong job looks like a bad hire."], ["Fill the gaps first.", "Then finish the plan. They'll make it better."]],
    eg: ["You want to open in a second city. You've got a 30-page plan and nobody to run it.", "You put the plan down and spend two months finding the right manager. She reads the 30 pages, throws out ten of them and picks a different street. She's right about the street."],
    dose: ["A great plan, handed to whoever's free.", "The right people first, then the plan, together.", "You pick your friends over the right people."],
    law: "who", read: "Good to Great",
  },
  "keep-it-to-two-pizzas": {
    gain: "A smaller team, and how much talking it saves", time: "10 minutes",
    steps: [["Count the people in the meeting.", "Could two pizzas feed them?"], ["If not, look for the split.", "Where does the work divide on its own?"], ["Give each team one clear job.", "Something it can finish without asking the other."], ["Pick one person on each side to stay in touch.", "Two people talking is better than twelve listening."]],
    eg: ["Your Monday meeting has 14 people, and it lasts 90 minutes. Four of them talk.", "You split it. One team for the store and one for the website, seven each. Both meetings take 25 minutes, and people who never said a word have started to."],
    turn: calc("links"),
    law: "pizza", read: "The Personal MBA",
  },
  "draw-your-flywheel": {
    gain: "A picture of the loop that drives your business", time: "20 minutes",
    steps: [["Start with something you do well.", "Write it in the first box."], ["Ask, \"What does that lead to?\"", "Write it in the next one."], ["Keep going for three to six parts.", "Each one should cause the next."], ["Close the loop.", "Does the last part lead back to the first? If it doesn't, keep working on it."], ["Find the slow part.", "Push there."]],
    eg: ["A coffee shop. Good coffee brings regulars. Regulars bring friends. More customers mean the beans are always fresh. Fresh beans make good coffee.", "The loop closes. The owner sees that \"regulars bring friends\" is the slow part, so on Fridays regulars can bring someone for a free cup."],
    dose: ["Every sale starts from zero.", "One loop, pushed in the same direction for years.", "A new loop every quarter, and none of them get up to speed."],
    turn: loop("My flywheel", ["We make good coffee", "Regulars come back", "Regulars bring friends", "Beans are always fresh"], { intro: "This one is a sample. Type over it with yours." }),
    law: "flywheel", read: "Turning the Flywheel",
  },
  "purpose-then-model": {
    gain: "One sentence for why, and one for how it pays", time: "20 minutes",
    steps: [["Write the purpose.", "One sentence. Who's better off because you exist?"], ["Write the model.", "Who pays, how much, how often and what's left over?"], ["Check that one feeds the other.", "Does doing more of the purpose bring in more of the money?"], ["Fix the weak half.", "A purpose with no money ends. Money with no purpose gets old."]],
    eg: ["You started a tutoring center for kids who can't afford tutors. The purpose is clear. The model is \"we'll find donations,\" and you're tired of asking.", "You add paid lessons for families who can afford them. Two paid hours cover one free one. Now every paying family helps you do the thing you started for."],
    law: "system", read: "Built to Last",
  },
  "own-your-list": {
    gain: "A way for people to ask to hear from you", time: "30 minutes to set up",
    steps: [["Ask permission.", "Only people who say yes go on the list."], ["Give them a reason.", "A useful tip, first look at new things or a small discount."], ["Keep it somewhere you control.", "And back it up. Keep people's details private."], ["Write to them.", "Once a month is a fine start. Be useful."], ["Make it easy to leave.", "One click, no hard feelings."]],
    eg: ["You have 9,000 followers. One morning the app changes its rules, and your posts reach 200 people.", "Your neighbor has 600 names in a notebook. She writes to them on the first of the month, and 80 of them come in that week."],
    dose: ["All your customers live on somebody else's platform.", "People who asked, hearing from you now and then.", "Daily emails to people who never signed up."],
    law: "permission", read: "The Personal MBA",
  },
  "find-your-brown-m-m": {
    gain: "One small check that tells you about the rest", time: "15 minutes",
    steps: [["Pick a process you can't watch.", "The closing routine, the install or the weekly report."], ["Find a small detail in the instructions.", "Easy to do, easy to see and easy to skip."], ["Check it first.", "If it's right, someone read the instructions."], ["If it's wrong, check everything.", "That's what it's for. It isn't for catching people out."]],
    eg: ["In the 1980s Van Halen's contract asked for a bowl of M&M's with no brown ones. If the band found a brown one, they knew nobody had read the contract, and they checked the whole stage.", "You run three cafes. Step 14 of closing is \"turn the sugar jar so the label faces out.\" You walk in at 7 a.m. and look at the jar."],
    law: "system", read: "The Personal MBA",
  },
  "build-a-business-in-a-box": {
    gain: "A list of what goes in the box, and what's missing", time: "30 minutes to start",
    steps: [["Picture handing someone a box.", "They open it, and they can run the business."], ["List what would have to be in it.", "Every process, tool, password and phone number."], ["Tick what's already written.", "Be strict. \"It's in my head\" is a no."], ["Pack one item a week.", "Start with the one that would hurt most if you were gone."], ["Test it.", "Take a week off and don't answer the phone."]],
    eg: ["You own a small cleaning company. You get the flu, and for four days nobody knows which key opens which house.", "The next week you pack the first item. A page with every house, key, alarm code and dog, kept locked up. By summer you take ten days off and get two calls."],
    turn: check("Is it in the box?", [["How we get customers", "Write one page on where your customers come from and what you say to them first."], ["How we do the work, step by step", "Do the job once and write down each step as you go."], ["How we price and bill", "Write down how you set a price and when the bill goes out."], ["Who we buy from, and their numbers", "List everyone you buy from, with a name, a number and what you order."], ["Where every key, tool and account is (stored safely)", "Make one list of every key, tool and account, and keep it locked up."], ["What to do when something goes wrong", "Write down the last three things that went wrong and what fixed them."], ["The numbers to check each week", "Pick three or four numbers to check each week, and write down where to find them."], ["One small check that shows the box is being followed", "Pick one small detail that shows the steps are being followed, and check it every week."]], "It's all in there. Now take a week off and find out."),
    law: "system", read: "The Personal MBA",
  },
  "design-for-the-newest-person": {
    gain: "One process a new person could follow on day one", time: "30 minutes",
    steps: [["Pick the process people keep getting wrong.", "It isn't them. Probably."], ["Watch a new person do it.", "Don't help. Write down where they stop."], ["Take out steps.", "Then take out words."], ["Add a picture.", "Of what \"done\" looks like."], ["Try it on another new person.", "Then hire great people anyway."]],
    eg: ["New staff keep mixing up two cleaning sprays. You've told them five times. You watch one of them. The bottles are the same shape and color.", "You put red tape on one and hang a photo above the sink. Nobody has mixed them up since."],
    law: "system", read: "The Personal MBA",
  },
  "blame-the-system-first": {
    gain: "What in the setup let it happen", time: "15 minutes",
    steps: [["Fix the damage.", "First things first."], ["Ask what in the system allowed it.", "Not who. What."], ["Ask why a few more times.", "Each answer is closer to the real cause."], ["Change the setup.", "So the same mistake is harder to make."], ["Then look at the person.", "If the same one keeps breaking it, that's a different talk."]],
    eg: ["The wrong order goes out. You could yell at Sam. You ask what allowed it.", "Two orders printed on the same page. Why? The printer saves paper. You change one setting. Sam wasn't careless. Sam was next."],
    dose: ["Someone gets yelled at, and it happens again next month.", "System first, person second.", "Nobody's ever responsible for anything."],
    law: "system",
  },
  "lead-the-change-and-keep-a-debt-ledger": {
    gain: "The why for the change, and a list of what you owe", time: "20 minutes",
    steps: [["Explain why before what.", "People can carry a lot if they know the reason."], ["Start small.", "One team, one month."], ["Write down every shortcut.", "The quick fix, and the hard talk you put off."], ["Pay a little down every month.", "Pick the one costing you the most."], ["Say no to the thing that would bury you.", "Even a good opportunity can be too much."]],
    eg: ["You move the company to new software and skip the training to save a week. That's a loan.", "You write it in the ledger. In month two people are still keeping their own spreadsheets, and that's the interest. You stop, spend two days on training and cross it off."],
    law: "debt", read: "Good to Great",
  },

  // Chapter 17
  "run-the-rhyme-check": {
    gain: "A pattern from last time to use this time", time: "20 minutes",
    steps: [["Name the new thing.", "And what everybody's saying about it."], ["Pick an old one that felt the same.", "The car, electricity, the internet or the smartphone."], ["Ask what people got wrong at this same stage.", "They usually expected too much soon and too little later."], ["Ask who won.", "Was it the inventor, the early users or whoever came later and did it better?"], ["Write what that means for you.", "One line."]],
    eg: ["Everyone at work is arguing about AI. You go back to when the web was new. Plenty of people said it was a toy. Plenty of others put everything they had into companies with no customers.", "The ones who did well used it early for something dull and useful. So you pick something dull and useful."],
    law: "rhymes", read: "How We Got to Now",
  },
  "take-the-kodak-test": {
    gain: "The thing you're protecting, and who might eat your lunch", time: "20 minutes",
    steps: [["Name your film.", "The product, skill or habit that pays for everything."], ["Ask who could make it matter less.", "They may not look like a competitor yet."], ["Ask what you'd build if you were them.", "Be a little scared."], ["Build a small version yourself.", "Before they do."]],
    eg: ["You run a driving school, and lessons in the car pay for everything. That's your film.", "Someone could teach the whole written part on a phone for ten dollars. You'd hate that. So you make it yourself this summer, and it sends you more students for the car."],
    dose: ["You protect the old thing until it's gone.", "You compete with yourself, on purpose, while it still pays.", "You throw out what works because something new showed up."],
    law: "oldjob", read: "The Innovator's Dilemma",
  },
  "judge-the-new-tool-at-its-best": {
    gain: "A fair look at a tool you wrote off", time: "15 minutes",
    steps: [["Write down what disappointed you.", "It was probably an old job, done a bit worse."], ["Find someone who's good with it.", "Watch them for ten minutes."], ["Ask what it can do that nothing else could.", "That's where it'll matter."], ["Set a date to look again.", "New tools move fast. Six months is a long time."]],
    eg: ["The first phones with cameras took terrible pictures. If you judged them against a real camera, they lost.", "But a real camera was never in your pocket when you needed to show the plumber what was leaking. That was the new job, and nobody had planned for it."],
    law: "oldjob", read: "The Innovator's Dilemma",
  },
  "find-the-reason": {
    gain: "A better guess at why nobody's done the obvious thing", time: "30 minutes",
    steps: [["Write the easy fix.", "The one you can't believe nobody's done."], ["Assume someone thought of it.", "Smart people have been here before you."], ["Ask three people why not.", "Include the one who's been there the longest."], ["Decide if the reason still holds.", "Some reasons expired years ago."], ["Then build, or don't.", "Now you know which."]],
    eg: ["You can't believe the shop has no online booking. You're ready to spend $2,000 on it. You ask why first.", "\"We had it. Half the people never showed up.\" So you build it with a $20 deposit. You'd have paid $2,000 to learn that the hard way."],
    dose: ["You build it and find out why nobody else did.", "You ask, you learn the reason, you decide.", "\"But why?\" becomes the reason nothing ever gets built."],
    law: "second", read: "The Personal MBA",
  },
  "give-it-your-rules-and-verify-everything": {
    gain: "Rules to give it, and a checklist for what comes back", time: "20 minutes",
    steps: [["Give it your material.", "Your notes, your numbers and examples of your own work. Keep private things out."], ["Give it your rules.", "How it should sound, what to leave out and when to say it doesn't know."], ["Check what comes back.", "Every name, number, quote and source."], ["When it makes a mistake twice, write a rule.", "Your list will grow."], ["Keep the understanding.", "If you couldn't explain it yourself, you're not done."]],
    eg: ["You ask for a summary of a contract, and it reads beautifully. It says you can cancel any time. You check the page. It's any time after the first year.", "It didn't sound unsure. You add a rule. \"Quote the exact line for every claim.\" And you still read the contract."],
    turn: [ask("My rules for it", [["Rules", "How it should sound, what it must never do, what to do when it isn't sure."]]), check("Before I use it", [["I checked every number", "Check each number against the place it came from."], ["I checked every name, quote and source", "Look up every name, quote and source yourself. If you can't find one, take it out."], ["I looked for what it left out", "List what you'd expect to see, then look for what's missing."], ["I took out anything private", "Take out names, account numbers and anything you wouldn't post in public."], ["I could explain it without looking", "Explain it out loud without looking. Where you get stuck, go read that part."]], "You can put your name on it.")],
    law: "nextword",
  },
};
