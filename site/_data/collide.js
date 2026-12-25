// When Good Advice Collides (D-034). Two pieces of good advice, one situation. Then one fact changes.
// One scenario per chapter. The date picks three, and the sets repeat every 7 days.
// The pairs come from the book's boxes of the same name. The situations and reasons are new, so the book's own words stay in the book.
// [chapter, advice A, advice B, the situation, which fits (0 A, 1 B), why, the one thing that changes, which fits now, why, the question to keep, tool slug]
// Sometimes the change shouldn't change the answer. Those are marked "stays".
import { readFileSync } from "node:fs";
const list = [
  // Day 1
  [14, "Speak your mind.", "Pick your battles.", "A coworker loads the break room dishwasher in a way that drives you crazy.", 1, "It's a habit, and it costs you nothing but a little irritation. Save your voice for something bigger.",
    "It isn't the dishwasher anymore. The same coworker has talked over you in four meetings, and you've started to stay quiet.", 0, "Now it's costing you, and it keeps happening. Tell them privately, and give them one clear example.", "Does this bother me, or does it cost me?", "have-the-conversation"],
  [8, "Done is better than perfect.", "Good is the enemy of great.", "Your team is waiting for notes from today's meeting. You've spent an hour on the wording.", 0, "They need to know what was decided and who does what. Send them.",
    "Your boss is one of the people who will read them.", 0, "The reader changed. The job didn't. Clear notes today still beat perfect ones on Friday.", "Will another hour change what happens next?", "good-or-great"], // stays
  [7, "Master one thing.", "Keep your options open.", "You're 19. You've had one summer job, in an office, and it was fine. An adviser says it's time to pick a specialty.", 1, "One job isn't enough to choose from. Try a few different kinds of work first.",
    "You're 24. You've tried four kinds of work, and one of them makes you lose track of time.", 0, "You did the looking. Now give the one that pulls you a few serious years.", "Have I tried enough to know?", "build-your-stack-then-master-it"],
  // Day 2
  [10, "Do whatever it takes.", "Mind how you get there.", "Your team is just short of its number for the quarter. You could hit it by getting customers to order early and return things later.", 1, "That isn't a result. It's next quarter's problem, and the customers know it.",
    "Everyone on the team gets a bonus if you hit the number.", 1, "A bigger prize makes it more tempting. It doesn't make it right.", "Would I be fine if the customer saw how I did it?", "score-the-how"], // stays
  [2, "You make your own luck.", "Sometimes it's just the dice.", "You applied for three jobs this month and heard nothing. You're starting to think you're unlucky.", 0, "Three is a small number of tries. Send more, and make each one a little better.",
    "You've sent 60, had 12 interviews and made two final rounds. The last job went to the owner's cousin.", 1, "You did the work and you took the shots. That one wasn't about you. Keep going.", "Have I taken enough shots to blame the dice?", "run-a-luck-or-skill-review"],
  [20, "Accept people as they are.", "Expect more of them.", "Your partner is quiet at parties and likes to leave early. You wish they were more outgoing.", 0, "That's who they are, and it isn't hurting anyone. Go together, and agree on a time to leave.",
    "The quiet one is your 12-year-old, who has stopped doing homework and hopes you won't ask.", 1, "This isn't a personality. It's something they're still learning. Ask, help them make a plan and expect them to keep it.", "Is this who they are, or something they're still learning?", "expect-more"],
  // Day 3
  [16, "Follow your passion.", "Follow the money.", "You love fixing old bikes and want to quit your job to do it full time. You haven't sold one yet.", 1, "You don't know yet if anyone will pay enough. Sell a few on weekends before you give up the paycheck.",
    "You've sold 14 on weekends, made money on every one and have a waiting list.", 0, "People want what you love to make, and the numbers work. Now it's worth planning the jump.", "Is anyone paying for it yet?", "purpose-then-model"],
  [4, "Look for the good in it.", "Let yourself grieve.", "Your flight is canceled, and you're stuck in a strange city for the night.", 0, "It's a hassle, and by next month it's a story. Find a good dinner.",
    "You were flying to say goodbye to your grandfather, and you won't make it in time.", 1, "This is a real loss. Don't hunt for a bright side. Call someone who loved him too.", "Is this a hassle or a loss?", "grieve-first"],
  [5, "Believe in yourself.", "Confront the brutal facts.", "You're opening a cafe in the spring. You've worked in one for two years, saved the money and checked every cost. A friend says it won't work.", 0, "You've already looked hard at the facts. One opinion doesn't undo that work.",
    "The same friend says it again, twice, and still hasn't looked at your numbers.", 0, "It's the same doubt, said louder. If they point to a number you missed, then listen.", "Do I have a new fact, or only a new doubt?", "the-stockdale-check"], // stays
  // Day 4
  [18, "Lead from the front.", "Get out of the way.", "Your team is about to open its tenth store. They know the plan by heart, and you want to be there for all of it.", 1, "They've got this. Tell them so, and stay close to your phone.",
    "The power is out, the doors open in an hour and two people are close to tears.", 0, "Now they need you in it with them. Show up, take a job and stay calm.", "Do they need my hands, or my trust?", "make-a-rasci-card-then-walk-around"],
  [17, "The early bird gets the worm.", "The second mouse gets the cheese.", "A new kind of payment machine just came out for shops like yours. It costs twice what yours did, and nobody you know has used one.", 1, "Going first gets you the price and the problems. You can buy one next year.",
    "A shop down the street buys one and tells everybody about it.", 1, "Their head start is something you can buy later. Watch how it goes for them.", "What does going first get me that I can't get later?", "judge-the-new-tool-at-its-best"], // stays
  [13, "No pain, no gain.", "Listen to your body.", "You're 20 minutes into a run. Your legs are heavy and you want to stop. You felt like this last week, and it passed.", 0, "That's ordinary fatigue. Slow down a little and keep going.",
    "There's a sharp pain in one shin, and it gets worse with every step.", 1, "Sharp, in one spot and getting worse is a reason to stop. Walk home, and get it checked if it doesn't settle.", "Am I tired, or is something wrong?", "respect-the-pain-wall"],
  // Day 5
  [12, "Never give up.", "Know when to quit.", "You're eight months into a small online shop. It's hard, and each month you sell a little more than the month before.", 0, "It's slow, and it's working. Keep going.",
    "Sales have been flat for a year. You've changed the price, the product and the ads, and you've passed the limit you set on day one.", 1, "You gave it a fair try and you set that limit with a clear head. Close it, and take what you learned with you.", "Is more effort still making it better?", "set-your-quit-point-before-you-start"],
  [21, "Give quietly.", "Let people see you give.", "You paid a coworker's electric bill after a hard month. A friend says you should post about it to inspire people.", 0, "Posting it would tell everyone about your coworker's hard month. Let it stay between you.",
    "It's a neighborhood food drive. It has six volunteers and needs 30 by Saturday.", 1, "Nobody can help with something they don't know about. Post it, and ask for hands.", "Who gains if people know?", "take-the-scorekeeping-test"],
  [19, "Don't put all your eggs in one basket.", "Bet big on what you know.", "You run a small design business. One client is most of your income, and they want all of your time.", 0, "If they leave, you're left with nothing. Keep room for other clients, even small ones.",
    "They offer to pay you a little more.", 0, "Better pay doesn't change what happens to you if they leave.", "What happens to me if this goes to zero?", "flub-or-knievel"], // stays
  // Day 6
  [6, "Go easy on yourself.", "Hold yourself accountable.", "A storm grounded your flight, and you missed your daughter's recital. You feel terrible.", 0, "You planned to be there, and you don't run the weather. Ask her to play it for you at home.",
    "There was no storm. You stayed for a late meeting you could have moved.", 1, "That one was your choice. Say so to her, without excuses, and block the next date on your calendar now.", "Could I have changed it?", "get-an-outside-view"],
  [11, "Trust your experience.", "Question what you know.", "You've run the same restaurant kitchen for 12 years. A new cook wants to change your Friday night setup and has never worked a Friday.", 0, "Same menu, same room, same crowd. Your setup has earned its place. Ask them to work one first, then talk.",
    "Half your Friday orders now come from an app for pickup, and they're going out late.", 1, "It's the same kitchen with a different job to do. The person without your habits may see it first.", "Is this still the same game?", "run-an-unlearning-audit"],
  [3, "Give more than you take.", "Put your own mask on first.", "Your neighbor just had surgery and needs a hand on Saturday. You're free and well rested.", 0, "You have it to give, and it will matter to them. Go.",
    "It's the fifth Saturday in a row. You're behind at work, and you snapped at your kids this morning.", 1, "You're running on empty, and it's landing on the people at home. Help find someone else for this one.", "Do I have it to give today?", "make-one-deposit-a-day"],
  // Day 7
  [1, "Be content with what you have.", "Keep reaching for more.", "You got the job you wanted for years. You like the work, and your evenings are your own. A recruiter calls about a bigger title with a lot of travel.", 0, "You'd be giving up things you like for something that's only bigger. Enjoy what you built.",
    "It's three years later. You could do the job in your sleep, and you haven't learned anything new in a year.", 1, "Nothing is wrong, and nothing is growing. Go find something you're not good at yet.", "Am I enjoying this, or hiding in it?", "keep-growing"],
  [9, "Give it everything you've got.", "Leave something in the tank.", "You're in week two of a six-month class project. You feel great, and you want to work until 3 a.m.", 1, "There are 24 weeks to go. Stop while you still want to come back tomorrow.",
    "It's due at noon tomorrow, and you have three good hours of work left.", 0, "There's nothing left to save it for. Finish it, then sleep.", "Do I have to do this again tomorrow?", "set-your-20-mile-march"],
  [15, "Never be pushy.", "Always ask for the sale.", "A couple has tried two mattresses. They say they need to go home and measure the room.", 0, "They told you what they need. Write down both names and prices, and let them go.",
    "They measured, came back and picked one. Now they're standing there with nothing left to ask.", 1, "They're ready, and saying nothing doesn't help them. Ask if they'd like it delivered this week.", "Do they need more time, or just the question?", "ask-for-the-next-step"],
];
// The last step: one line on how to use both pieces of advice at once (David, Dec 25, 2026). By chapter.
const both = {
  1: "Enjoy what you have today, and pick one thing to get better at.",
  2: "Take more shots than feels comfortable. Then judge yourself on the shots, not the bounces.",
  3: "Take care of yourself every week, so you still have something to give in the tenth week.",
  4: "Grieve first. Look for the good when you're ready, and not on anyone else's schedule.",
  5: "Believe you'll get there, and check the facts every week on the way.",
  6: "Own the part that was yours and fix it. Let go of the rest.",
  7: "Try several things for a short time each. Then pick one and go deep.",
  8: "Send the rough version today. Save the polish for the few things people will use for years.",
  9: "Set a floor and a ceiling for most days. Save the all-out day for the one that needs it.",
  10: "Chase the number as hard as you can, inside lines you drew before you started.",
  11: "Start from your experience, and ask the newest person what they see.",
  12: "Decide ahead of time what would make you quit. Until then, give it all you have.",
  13: "Push through tired and stop for pain. Ask which one it is before you decide.",
  14: "Let the small things go, so people listen when you bring up a big one.",
  15: "Ask once, clearly and kindly. Then give them the time they need.",
  16: "Let the work that pays now cover the cost of testing the work you love.",
  17: "Let someone else go first, and watch closely so you're ready to go second.",
  18: "Go first so they can see how it's done. Step back as they learn it, and stay close enough to help.",
  19: "Put most of your effort where you're strong. Keep enough elsewhere that losing one piece doesn't sink you.",
  20: "Accept who they are, and expect more of what they do.",
  21: "Tell people about the cause. Keep quiet about the person you helped.",
};
const EACH = 3, tools = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url), "utf8"));
const stop = (m) => { throw new Error(`When Good Advice Collides: ${m}`); };
if (list.length % EACH) stop("needs three scenarios for every day");
for (let n = 1; n <= 21; n++) if (!list.some((x) => x[0] === n)) stop(`has nothing from Chapter ${n}`);
export default list.map((x) => {
  if (x.length !== 11 || ![0, 1].includes(x[4]) || ![0, 1].includes(x[7])) stop(`Chapter ${x[0]} is missing a part`);
  if (!both[x[0]]) stop(`Chapter ${x[0]} has no line that uses both`);
  const tool = tools.find((t) => t.slug === x[10]) || stop(`no tool called ${x[10]}`);
  return { ch: x[0], advice: [x[1], x[2]], q: x[3], fit: x[4], why: x[5], turn: x[6], fit2: x[7], why2: x[8], keep: x[9], both: both[x[0]], tool };
});
