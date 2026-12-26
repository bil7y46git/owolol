import { ask, pick, calc } from "./kit.js";

export default {
  // Chapter 20
  "play-the-hand-youre-dealt": {
    gain: "What's yours to play, and what to put down", time: "10 minutes",
    steps: [["List the cards.", "What your kid came with. Temperament, talents and struggles."], ["List your plays.", "What you can do. Time, limits, love and an example."], ["Put down the blame.", "And the credit. Neither one is all yours."], ["Play your hand well today.", "One thing."], ["Give other parents the same grace.", "You can't see their cards."]],
    eg: ["Your daughter is shy, and at every party you wonder what you did wrong. Your neighbor's boy talks to everyone, and his mother thinks she did it.", "Neither of you dealt those cards. What you can do is get there early, before it's loud, and stay for the first ten minutes. So you do."],
    dose: ["\"That's how they are,\" and you stop trying.", "You play your cards well and let go of the rest.", "Every bad grade is your fault, and every good one is your trophy."],
    law: "poker", read: "The Good Life",
  },
  "let-them-fall": {
    gain: "Whether to step in or let it happen", time: "One minute",
    steps: [["Stop before you fix it.", "Hands in your pockets."], ["Ask what the fall would cost.", "A cold walk, a bad grade or a missed bus?"], ["If it can be undone, let it happen.", "Small falls now are cheap lessons."], ["Be there after.", "\"That stinks. What will you do next time?\""], ["If it's safety or health, step in.", "Every time."]],
    eg: ["Your son forgot his lunch again. You've driven it to school four times this month. Today you don't.", "He's hungry by three, and annoyed. On Tuesday the lunch is by the door before you're up. It cost him one sandwich."],
    dose: ["You leave them on their own with something too big.", "Small falls, with you nearby.", "You catch everything, and they never learn to land."],
    turn: pick("Step in, or let it happen?", {
      a: ["Could someone get seriously hurt?", ["Yes", "step"], ["No", "b"]],
      b: ["Could it be undone, or get better with time?", ["Yes", "c"], ["No", "step"]],
      c: ["Have they had a fair chance to handle it?", ["Yes", "fall"], ["Not yet, they don't know how", "teach"]],
      step: { t: "Step in.", p: "This isn't a cheap lesson. Keep them safe now, and talk about it later." },
      teach: { t: "Show them once.", p: "Teach them how, then step back. Next time it's theirs." },
      fall: { t: "Let it happen.", p: "Stay close and stay quiet. Afterward, ask what they'd do differently, and don't say \"I told you.\"" },
    }),
    law: "parentdose",
  },
  "take-the-eisenhower-test-at-home": {
    gain: "One order you could turn into a want", time: "10 minutes",
    steps: [["List the orders you give in a day.", "Shoes. Teeth. Homework. Bed."], ["Pick one.", "Would they do it if you weren't there?"], ["Find a reason they'd care about.", "Theirs, not yours."], ["Let them have a say in it.", "When, how or in what order."], ["Keep some orders.", "\"Don't run into the street\" isn't up for a vote."]],
    eg: ["\"Clean your room!\" You say it every day, and it works for an hour.", "You ask, \"What would make it easy to have friends over on Saturday?\" She thinks about it. \"If you could see the floor.\" On Friday night you hear the vacuum."],
    law: "timing",
  },
  "wait-for-the-window": {
    gain: "What you'll save for later, and how you'll stay close", time: "10 minutes",
    steps: [["Write the advice down.", "Get it out of your mouth and onto paper."], ["Ask if they've asked.", "If they haven't, it'll bounce off."], ["Back what they're into.", "Go to the show, learn the game or listen to the band."], ["Be around.", "Windows open in cars, in kitchens and late at night."], ["When they ask, keep it short.", "One thing."]],
    eg: ["Your son is about to buy a terrible car. You've said so twice. You stop. You ask him to show you how the engine works.", "Two weeks later, in the driveway, he says, \"Do you think I should get it checked first?\" There's your window. \"Yeah. I know a guy.\""],
    dose: ["You never say it, even when they ask.", "You stay close, wait, then say one thing.", "You say it every day until they stop hearing you."],
    law: "timing",
  },
  "change-yourself-first": {
    gain: "One thing you'll change, with nothing asked back", time: "15 minutes",
    steps: [["Write what you wish they'd change.", "Get it all out."], ["Look in the mirror.", "What's your part in it?"], ["Accept them as they are for a week.", "No hints and no sighs."], ["Change one thing of your own.", "Don't announce it."], ["See what's different.", "In you first."]],
    eg: ["You wish your partner would talk more at dinner. You've said so, often. You notice that you ask with your phone in your hand.", "For a week the phone stays in the hall, and you don't mention it. On Thursday you're still at the table at nine."],
    law: "ninety", read: "The Good Life",
  },
  "run-the-90-10-check": {
    gain: "What you share, next to what you fight about", time: "15 minutes, alone or together",
    steps: [["List what you agree on.", "Kids, money, humor, how to load the car. Keep going."], ["List what you don't.", "It's usually shorter than it feels."], ["Look at the two lists.", "If it's 90 to 10, stop letting the 10 run the show."], ["Check for a deal-breaker.", "If safety or respect is in the 10, it isn't a 10."], ["Put your attention on the 90.", "Do one thing from that list this week."]],
    eg: ["You've had the same fight about the thermostat for eight years. You make the lists. On one side you both want kids, a garden, early nights, a small house and your mothers at Christmas.", "On the other side is 68 or 71. You buy a blanket."],
    law: "ninety", read: "The Good Life",
  },
  "protect-the-play": {
    gain: "Time this week that nobody gets to take", time: "10 minutes",
    steps: [["Pick what you'll protect.", "Dinner, the game or Saturday morning."], ["Put the phone in another room.", "Yours first."], ["Go.", "Even when it's cold and they might not play."], ["Name one good thing from the day.", "Everyone gets a turn."]],
    eg: ["You carry her to bed most nights. One day you'll put her down and never pick her up again, and you won't know it was the last time.", "You can't stop that. You can close the laptop at 6:30."],
    turn: [calc("weekends"), ask("What I'm protecting", ["-The time I'll protect this week", "-Where will the phone be?", "-What might try to take it, and what will I say?"])],
    law: "relate", read: "The Good Life",
  },

  // Chapter 21
  "police-the-campground": {
    gain: "One small mess, gone", time: "Two minutes",
    steps: [["Look around.", "Wherever you are right now."], ["Pick one thing.", "A cup, a crooked sign or someone struggling with a door."], ["Fix it.", "Don't look for who did it."], ["Walk on.", "No photo needed."]],
    eg: ["There's a wrapper on the sidewalk. The person ahead of you stepped over it. So did the one before them.", "You pick it up. It took four seconds. A kid across the street saw you do it."],
    dose: ["You walk past, because someone else will get it.", "A little better than you found it.", "You're so busy tidying the world that you forget your own house."],
    law: "community",
  },
  "take-the-scorekeeping-test": {
    gain: "Whether it's a gift or a trade", time: "30 seconds",
    steps: [["Ask what you expect back.", "Money, a favor, thanks or a good story?"], ["If you expect something, call it a trade.", "There's nothing wrong with a trade. Say it out loud."], ["If you'd do it anyway, it's a gift.", "Give it and forget it."], ["Check again in a month.", "If you're annoyed they never thanked you, you were counting."]],
    eg: ["You help a friend move, and you're thinking about your own move in June. That's a trade. So you say, \"I'll help you now if you'll help me in June.\" Everyone's happy.", "You shovel your neighbor's walk, and she never mentions it. You do it again the next time it snows. That one's a gift."],
    turn: pick("Gift or trade?", {
      a: ["If they never thanked you and never paid you back, would you be annoyed?", ["Yes", "b"], ["No", "gift"]],
      b: ["Do they know you're expecting something?", ["Yes", "trade"], ["No", "say"]],
      gift: { t: "It's a gift.", p: "Go ahead, then forget about it." },
      trade: { t: "It's a trade.", p: "That's fine. You both know the terms." },
      say: { t: "It's a trade they don't know about.", p: "Tell them what you'd like in return, or give it freely. A secret ledger turns into a grudge." },
    }),
    law: "otherish", read: "Give and Take",
  },
  "couple-it": {
    gain: "Giving that fits into the life you already have", time: "15 minutes",
    steps: [["List what you need more of.", "Exercise, friends, practice or customers."], ["List who could use some help.", "In your town, this month."], ["Find a match.", "A park cleanup is a workout with company."], ["Make sure the gift is real.", "Would it still help them if you got nothing?"], ["Then let it open doors.", "You'll do it again, because it's good for you too."]],
    eg: ["You want to meet people in a new town, and you're a decent baker. The senior center has a Thursday lunch with no dessert.", "You bring a cake. By October you know 30 people, one of them has found you a dentist, and there's dessert on Thursdays."],
    dose: ["You give only when it hurts, so you rarely do.", "A real gift that's good for you too.", "It's a pitch with a ribbon on it."],
    law: "giving", read: "Give and Take",
  },
  "mask-first": {
    gain: "A giving budget you can keep up", time: "15 minutes",
    steps: [["Look at your surplus.", "Money, time and skill. Not your rent, and not your sleep."], ["Set a number for each.", "Per month."], ["Give freely inside it.", "No guilt and no second-guessing."], ["When it's spent, say so.", "\"I can't this month. Ask me in May.\""], ["Watch for resentment.", "If it shows up, you've gone past the right dose."]],
    eg: ["You said yes to three committees, a bake sale and your cousin's move. By Sunday you're short with your kids, and you resent people you love.", "You set a budget. Four hours a month and $50. In April you give all of it, happily, and when the fifth request comes, you say, \"Not this month.\""],
    dose: ["You keep it all, because you might need it.", "From your surplus, every month, with a clear edge.", "You give the rent, and now you're the one who needs help."],
    law: "givedose", read: "Give and Take",
  },
  "give-your-skill": {
    gain: "A match between what you're good at and who needs it", time: "20 minutes",
    steps: [["List what you're good at.", "Work skills and the odd ones. Spreadsheets, haircuts, fixing bikes."], ["Pick a cause you care about.", "Close to home is easiest."], ["Ask them what they need.", "Don't guess. It may not be what you'd expect."], ["Offer one clear thing.", "\"I can redo your books in two Saturdays.\""], ["Finish it.", "Half a website is worse than none."]],
    eg: ["You're an accountant, and you've been giving the animal shelter $20 a year. You ask what they need. \"Honestly? We're three years behind on our books, and we can't apply for grants.\"", "Three Saturdays later they apply for a $15,000 grant. It's the largest gift you ever gave, and it cost you coffee."],
    law: "otherish", read: "The Billionaire Who Wasn't",
  },
  "ask-now": {
    gain: "One question, and a time to ask it", time: "10 minutes to prepare",
    steps: [["Pick the person.", "You thought of someone already."], ["Write the question you'd regret never asking.", "How did you two meet? What were you afraid of at my age?"], ["Call this week.", "Not at the holidays."], ["Say \"tell me more.\"", "Then don't talk."], ["Keep it.", "Ask if you can record it, or write it down that night."]],
    eg: ["You've heard your grandfather's jokes a hundred times. You've never asked him what his mother was like.", "You call on Sunday. \"What was your mom like?\" There's a long pause. Then he talks for an hour, and you write down everything you can remember."],
    law: "relate", read: "From Strength to Strength",
  },
  "give-while-you-live": {
    gain: "One good thing you'll stop saving for later", time: "10 minutes",
    steps: [["Name what you're saving.", "The thank-you, the good dishes, the trip or the money you've set aside for them."], ["Ask what you're waiting for.", "Is it a real reason?"], ["Give some of it now.", "While they can enjoy it, and you can watch."], ["Use a few of today's 86,400 seconds.", "It only takes about 600 to write a letter."]],
    eg: ["You wrote a beautiful toast about your friend. It's for his 60th birthday, four years from now.", "You call him tonight and read it to him. He doesn't say anything for a while. You can write another one."],
    law: "spend", read: "The Billionaire Who Wasn't",
  },
  "trojan-horse-marketing": {
    gain: "Something free and real to lead with", time: "20 minutes",
    steps: [["Ask what you could give that really helps.", "A class, a guide, a demo or a cleanup."], ["Make it good enough to charge for.", "Then don't."], ["Never lead with the price.", "If they ask, tell them. Otherwise, help."], ["Let people find you.", "They'll ask what else you do."], ["Do it even if nobody buys.", "That's how you know the gift is real."]],
    eg: ["You fix bikes, and nobody knows your shop. One Saturday a month you set up in the park and teach people to change a flat, for free.", "You don't hand out a flyer. By the third month, the people who learned are bringing you the jobs they can't do themselves, and there are fewer people walking their bikes home."],
    dose: ["You shout your prices at people who've never met you.", "A real gift first, and no strings.", "The free thing is a trap, and people can tell."],
    law: "giving", read: "The Go-Giver Leader",
  },
};
