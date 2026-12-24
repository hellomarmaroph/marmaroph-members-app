/* Sacred Connection · The Pillow Game question cards.
   Open questions: each partner writes an answer on paper, then scans it.
   Love-language decks after Dr. Gary Chapman, The 5 Love Languages.
   "Freedom Keys" deck inspired by The Ten Keys to Total Freedom
   (Gary M. Douglas & Dr. Dain Heer). All wording written by Marmaroph. */
var QDECKS = {
  words: { n: 'Words of Affirmation', short: 'Words', ic: '💬', c: '#e89ab8', q: [
    "What is something I said to you that you still remember, good or hard? Why did it stay with you?",
    "Finish this: \"I feel most appreciated by you when you say...\"",
    "Which words from me would you like to hear more often?",
    "Write three things you admire about me that you rarely say out loud.",
    "What did you need to hear from me this month that you didn't?",
    "When I sound sharp or critical, what happens inside you?",
    "What kind words did you grow up hearing, or missing?",
    "If I left you a note tomorrow morning, what would you hope it said?",
    "Write the sentence you'd most like me to say to you on a hard day.",
    "What compliment from me would mean the most right now, and why?"
  ]},
  time: { n: 'Quality Time', short: 'Time', ic: '⏳', c: '#e6b98f', q: [
    "Describe a moment when you felt I was completely present with you.",
    "What steals our time together most? What could we protect?",
    "What would a perfect ordinary evening with me look like?",
    "When do you feel I'm with you, but not really there?",
    "What's something you'd love us to do together that we've never done?",
    "Which conversation do we keep postponing that you'd like to have?",
    "Which 15 minutes of your day would you most like to share with me?",
    "Write about a day with me you'd love to live again. What made it special?",
    "What did time together look like in your family growing up?",
    "What's one small ritual you'd like us to keep every week?"
  ]},
  gifts: { n: 'Receiving Gifts', short: 'Gifts', ic: '🎁', c: '#f3d9a4', q: [
    "What's the most meaningful thing I've ever given you, and why?",
    "What small thing could I bring home that would show I was thinking of you?",
    "Which dates or moments matter to you that you'd like me to remember?",
    "Describe a gift from your childhood you never forgot.",
    "What makes a gift feel thoughtful to you, rather than just nice?",
    "Is there a gift of mine you never told me how you really felt about?",
    "What's something you'd love to receive that isn't a thing at all?",
    "Which object in our home holds a memory of us? Tell its story.",
    "How do you feel when a special day passes without a gesture?",
    "If I surprised you this week with something under $10, what would land best?"
  ]},
  service: { n: 'Acts of Service', short: 'Service', ic: '🤲', c: '#f0a17f', q: [
    "Which task, if I took it off your plate, would feel like love?",
    "When did my help make you feel truly cared for?",
    "Is there something I do that creates extra work for you?",
    "Which promise would you like me to keep more consistently?",
    "What's stressing you this week that I could help with?",
    "What kind of help do you find hard to ask for?",
    "Is there something I do for you that you'd like me to do differently?",
    "Who did the caring jobs at home when you grew up? How did that shape you?",
    "Describe a perfect \"I've got this\" day from me.",
    "How do you feel when I help with something you didn't ask for?"
  ]},
  touch: { n: 'Physical Touch', short: 'Touch', ic: '🤍', c: '#ff9fb0', q: [
    "What kind of touch from me makes you feel safe?",
    "When do you most need a hug but don't ask for one?",
    "Is there touch you'd like more of, or less of?",
    "What's one small physical gesture I could give you every day?",
    "How was affection shown in your family?",
    "Describe a moment of touch between us that you remember well.",
    "How do you feel after a few days without us touching?",
    "When you're stressed, where do you like to be held: hands, shoulders, head?",
    "What does holding hands in public mean to you?",
    "When you pull away from touch, what's usually going on for you?"
  ]},
  closer: { n: 'Closer', short: 'Closer', ic: '🫶', c: '#c89be0', q: [
    "What's something about you that you wish I understood better?",
    "What's a fear about our future that you haven't said out loud?",
    "When did you feel closest to me this year?",
    "What dream of yours could I support more?",
    "What do you think I need from you that you're not sure how to give?",
    "Which part of our story are you most proud of?",
    "Is there something you forgave me for that I might not know about?",
    "What do you want our home to feel like in five years?",
    "Who are you when you're with me that you love being?",
    "What question have you always wanted to ask me?",
    "What's one thing you'd like us to stop doing, and one thing to start?",
    "Write me a thank-you for something small that mattered more than I know."
  ]},
  keys: { n: 'Freedom Keys', short: 'Keys', ic: '🗝️', c: '#9fd3c7', q: [
    "Don't look for answers tonight. Write three questions about us that open doors, like \"What else is possible for us?\"",
    "Write one judgment you hold about me. Rewrite it as \"Interesting point of view, I have this point of view...\" What shifts?",
    "Think of an argument we keep having. Write only what happened, without the story you tell about it.",
    "Where do we compete instead of cheer? Name one place you'll cheer for me this week.",
    "Write five things you're grateful for about me today. No \"but\" allowed.",
    "If you chose our relationship again for the next ten seconds, what would you choose?",
    "Is there a part of you or your life you keep out of our relationship? What would it be like to let it in?",
    "What do we make so heavy and serious that it could be lighter?",
    "What do you judge in yourself that you hide from me?",
    "Write about one moment this week where you could ask: \"How does it get any better than this?\""
  ]}
};
var QKEYS = ['words', 'time', 'gifts', 'service', 'touch', 'closer', 'keys'];

/* Weekly check-in: one paper, three parts. Comes up every 7th night. */
var CHECKINS = [
  ["This week I felt loved by you when...", "Something you did that bothered or hurt me (\"I felt ... when ...\")", "One thing you could do better for us next week"],
  ["The best moment of our week", "Something I didn't say this week that I need to say", "What I need from you this coming week"],
  ["Where we worked well as a team", "Is there something I did that you didn't like?", "Is there something you think I could do better for the relationship?"],
  ["One thing I appreciated about you this week", "Something still unresolved between us", "One small promise I'll keep next week"]
];
var CHECKIN_RULES = [
  "Write \"I felt ... when ...\", not \"You always ...\".",
  "Read slowly. The listener only says \"Thank you for telling me\" and repeats what they heard.",
  "No defending tonight. If something needs a longer talk, book it for tomorrow."
];
