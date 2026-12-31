/* Marmaroph · I'm Enough (Purpose) · content
   Chapters are suggested from her age, and she can always choose another one.
   Lessons: t title · b body · i line to keep · q question for My Portrait · k portrait section
            m [topic, old belief, new truth] · me {chapter: a line only for her chapter} */
var IE_CH={
  '1':{n:'Becoming',age:'often in your 20s',h:"I'll be happy when someone chooses me and my life starts.",q:'Who am I before anyone chooses me?',
       m:'Your life has already started. This is it, and it is yours.',f:'Seven days of noticing where you have been waiting to be chosen.'},
  '2':{n:'The Timeline',age:'often in your 30s',h:"I'll be happy when I have the ring, the baby, the title.",q:'Whose timeline am I living?',
       m:'You are not late. You are living a life that never needed a deadline.',f:'Seven days of looking at the timeline, and asking who wrote it.'},
  '3':{n:'Holding Everyone',age:'often in your 40s',h:"I'll be happy when everyone else is okay.",q:'Where did I go?',
       m:'You did not disappear. You have been busy holding everyone else.',f:'Seven days of finding the parts of you that went quiet.'},
  '4':{n:'The New Morning',age:'often from your 50s',h:"I'll be happy when I retire, or when someone needs me again.",q:'Who am I when nobody needs me?',
       m:'Nobody needing you is not the end of your purpose. It is the first morning that is only yours.',f:'Seven days of meeting the woman who was always underneath the roles.'}
};

/* what is holding up her life today */
var IE_PIL={
  love:{n:'Love',l:'a partner, or finding one',d:'Love is a beautiful pillar. It was never meant to hold up the whole house.'},
  family:{n:'Family',l:'your family and the people you care for',d:'You can love them fully and still keep a room in the house that is yours.'},
  work:{n:'Work',l:'your work and what you achieve',d:'Your work can matter deeply. It cannot be the only thing that tells you who you are.'},
  plan:{n:'The plan',l:'the life you pictured by now',d:'You have been measuring a real life against an imagined one. The real one never gets to win.'},
  moved:{n:'What moved',l:'something that has just changed',d:'When the pillar that held everything moves, everything shakes. You are not broken. You are rebuilding.'}
};

/* where her worth learned to live */
var IE_WORTH={
  looks:{n:'Being pretty',t:'You were praised for how you looked, so part of you learned that being seen means being beautiful, and that time is an enemy.'},
  good:{n:'Being good',t:'You were praised for helping and not complaining, so part of you learned that you are loved when you are useful.'},
  best:{n:'Achieving',t:'You were praised for results, so part of you learned that you have to earn your place, again and again.'},
  strong:{n:'Being strong',t:'You were praised for coping alone, so part of you learned that needing something is a weakness.'},
  quiet:{n:'Not being noticed',t:'Praise did not come often, so part of you learned to wait for someone to finally see you.'}
};

var IE_BELIEFS={
  '1':[
    {ic:'💍',o:'My life starts when he chooses me.',w:'It started long ago. Want the partner if you want one. Build the life anyway, so he joins it instead of becoming it.'},
    {ic:'🪞',o:'My looks are my best card.',w:'Beauty is one thing about you, and the least yours to control. Your humor, courage and curiosity do not have an expiry date.'},
    {ic:'💎',o:'A rich man would solve it.',w:'That puts your freedom in his account, and turns him into a wallet. You both deserve to be loved as people.'},
    {ic:'🧭',o:'Everyone knows what they want except me.',w:'Most people are guessing. Purpose shows up in small things you do long before it has a name.'}],
  '2':[
    {ic:'⏰',o:'I am running out of time.',w:'For some things, time is real, and it is fair to feel it. But a clock can help you decide. It cannot tell you what you are worth.'},
    {ic:'📋',o:'By this age I should have it all.',w:'That picture was drawn by a girl who had not lived yet. She did her best. You are allowed to redraw it.'},
    {ic:'👀',o:'They are all ahead of me.',w:'Ahead on which road? You are comparing your whole inside with their best photo.'},
    {ic:'✨',o:'If I stop pushing, I am nobody.',w:'You existed before the title, and you will exist after it. Rest shows you who that is.'}],
  '3':[
    {ic:'🕯',o:'My needs can wait.',w:'They have waited for years. Ten minutes for you takes nothing from the people you love.'},
    {ic:'🌙',o:'I am invisible now.',w:'You may be looked at less. That is not the same as mattering less. It can also be the first time you get to look.'},
    {ic:'🧺',o:'A good woman gives everything.',w:'A woman with nothing left gives from debt. Keep a part, and what you give is a choice again.'},
    {ic:'🚪',o:'It is too late to change.',w:'You will be that age anyway. The only question is whether you arrive there knowing yourself.'}],
  '4':[
    {ic:'🌅',o:'My purpose ended with my job.',w:'The job ended. The way you care, build, teach or make people laugh came with you when you left.'},
    {ic:'🕊',o:'Nobody needs me anymore.',w:'Being needed felt like purpose, and it was love too. Now you get to be wanted, curious and free.'},
    {ic:'🌿',o:'I am too old to start.',w:'You are not starting from zero. You are starting from everything you know.'},
    {ic:'🪞',o:'My best years are behind me.',w:'Some lovely years are behind you. Tonight there is a sunset you have never seen.'}]
};

var IE_LESSONS=[
/* ── WEEK 1 · STOP WAITING ── */
{t:'The Waiting Room',k:'waiting',
 b:"Many of us live in a waiting room. We are waiting for the partner, the baby, the promotion, the body, the house. We tell ourselves that real life begins on the other side of that door. Meanwhile, mornings happen. People laugh in the kitchen. The light changes on the wall. This ritual will not ask you to stop wanting things. It asks you to stop postponing yourself until they arrive.",
 i:'You can want more and still be here.',q:"Finish this sentence as many times as you need: I'll be happy when…",
 m:['Time','My real life starts when I get there.','My real life is happening on this ordinary day.'],
 me:{'1':'Maybe you are waiting to be picked. By a partner, a career, a city.','2':'Maybe you are waiting for the date you gave yourself, and it is getting close, or it has already passed.','3':'Maybe you are waiting for a quiet moment, once everybody else is fine.','4':'Maybe you waited for this freedom for years, and now that it is here it feels strangely empty.'}},
{t:'The High That Fades',k:'waiting',
 b:"Think of something you once wanted badly and then got. How long did the joy last? The psychologist Tal Ben-Shahar named this the arrival fallacy: the belief that reaching the goal will bring lasting happiness. We get used to good things faster than we expect. Some researchers think the brain chemical dopamine has more to do with wanting than with enjoying, and it is still debated. It does not mean goals are bad. It means no goal can do the job of a whole life.",
 i:'The finish line was never where happiness lives.',q:'What did you get that you once dreamed of? How long did the feeling last?',
 m:['Goals','When I reach it, I will finally feel complete.','I can enjoy the climb, and the view on the way.'],
 me:{'1':'The first yes from someone you wanted can feel like the sun. Notice how soon you started to worry about losing it.','2':'You may have already reached two or three things that were supposed to fix the feeling.','3':'You may have built exactly the life you asked for, and feel guilty that it is not enough.','4':'Maybe retirement was the prize. Nobody told you what to do on the Tuesday after.'}},
{t:'The Girl Who Drew the Picture',k:'waiting',
 b:"At some point you pictured yourself at a certain age. Where you would live, who would be next to you, how you would look. The distance between that woman and you can hurt. Psychologists call it the gap between your real self and your ideal self. But look at who drew the picture. She was young. She used films, her mother's life and what everyone around her said was success. She did not know what you know now.",
 i:'You did not fail her. You outgrew her drawing.',q:'Who did you think you would be by now? What was she like?',
 m:['The picture','I am behind the woman I should have been.','I know things she could not imagine when she drew me.'],
 me:{'1':'You may still be drawing her. Use pencil.','2':'This may be the year when the picture and the calendar collide. It is allowed to hurt.','3':'You may have every piece of the picture, and still feel that you are not in it.','4':'You have now lived past the age in the picture. She never drew this part. You can.'}},
{t:'Whose Clock Is It?',k:'belief',
 b:"In the 1960s, the sociologist Bernice Neugarten studied how people carry a social clock: an invisible schedule that says when to marry, have children and succeed. The hours on that clock change between countries and between generations, which tells us something. People wrote it. Some of your wishes are truly yours. Others were handed to you with so much love that you never checked the label.",
 i:'Ask who wound the clock before you run for it.',q:'Which "by this age" rule are you still obeying? Who gave it to you?',
 m:['Age','There is a right age for everything.','There is my life, at the speed it is really going.'],
 me:{'1':'Listen for whose voice asks if you have someone yet.','2':'Listen for the question you dread at family dinners.','3':'Listen for the voice that says it is too late to want something else.','4':'Listen for the voice that says at your age. You can disagree with it.'}},
{t:'One Pillar, One Whole House',k:'waiting',
 b:"Imagine your life as a house. If one pillar holds the whole roof, you will live afraid of losing it. You check it, you grip it, you forgive things you should not. In a 1987 study, Patricia Linville found that people who saw themselves in many different ways coped better when stress hit one part of their life. Having more pillars does not mean loving any of them less. It means that love is no longer carrying the ceiling.",
 i:'Love them fully. Just do not ask one of them to hold up everything.',q:'If your main pillar moved tomorrow, what would still be standing?',
 m:['Love','If I lose this, I lose everything.','It would hurt deeply, and I would still be here.'],
 me:{'1':'Look at what you cancel when someone you like writes to you.','2':'Look at what happens to your mood when work, or love, has a bad week.','3':'Look at what is on your calendar that belongs only to you.','4':'Look at which pillar went, and at the ones that quietly stayed.'}},
{t:'Purpose Without Pressure',k:'belief',
 b:"Somewhere we were told to find our purpose, one big one, preferably before thirty. In one American survey, nearly everyone who looked for their purpose had felt stress, fear or sadness about it. So here is a softer idea. Purpose does not have to be a mission. It can be how you make people feel at your table, how you notice the sky, how you do a small thing with care. You do not have to find it. You practice it.",
 i:"Purpose is not where you are going. It is how you live today.",q:'If purpose did not have to impress anyone, what might yours look like on a normal day?',
 m:['Purpose','I have to find my one big purpose.','I can live on purpose today, in something small.'],
 me:{'1':'You do not need the answer at your age. You need experiences.','2':'It does not have to be your job, and it does not have to be your children.','3':'It may be in something you stopped doing because nobody else needed it.','4':'It does not need to be useful to count.'}},
{t:'The Life I Am In',k:'joy',
 b:"You have spent a week looking at what you wait for. Today, look at what is already here. Not to be grateful on command, and not to pretend that everything is fine. Just to look. If today were the life you had once waited for, what in it would the younger you be amazed by?",
 i:'Some of this used to be a wish.',q:'Name three things in your life today that a younger you once wished for.',
 m:['Enough','I will be enough when something changes.','Something can change, and I am enough while it does.'],
 me:{'1':'Your own key, your own choices, a friend who answers.','2':'The money you earned, the city you chose, the woman you no longer pretend to be.','3':'The people who run to you. The things you no longer explain.','4':'The hours. You used to dream of hours.'}},
/* ── WEEK 2 · NOTICE ── */
{t:'What Ikigai Really Means',k:'joy',
 b:"You may have seen ikigai drawn as four circles with your perfect job in the middle. That diagram is not Japanese. It began as a Spanish author's purpose chart, and a blogger later put the word ikigai on it. In Japan, ikigai is closer to what makes life feel worth living, and it can be tiny. The neuroscientist Ken Mogi writes about the joy of little things: morning air, the first cup of something warm.",
 i:'It does not have to pay you to be your reason to get up.',q:'What small thing makes you glad to be awake?',
 m:['Meaning','If it does not lead anywhere, it is a waste of time.','If it makes me feel alive, it has already arrived.']},
{t:'The Science of a Sunset',k:'joy',
 b:"In 2022, researchers led by Jinhyung Kim published seven studies on what makes life feel meaningful. Besides having a purpose, they found something quieter: people who valued their everyday experiences also felt more meaning in life. So stopping for a sunset is not a break from a meaningful life. It is part of how one is made. Today, watch the light change for two minutes, and leave your phone in your pocket.",
 i:'You are not wasting time. You are living it.',q:'When did something beautiful last stop you? What was it?',
 m:['Beauty','I will enjoy things once everything is done.','Everything is never done. The sky is happening now.']},
{t:'Awe on an Ordinary Street',k:'joy',
 b:"Awe is what you feel in front of something bigger than you: a storm, a choir, an old tree. In one study, older adults took a 15-minute walk each week. The group asked to look for awe felt more joy and gratitude, and in their selfies they slowly took up less of the frame, leaving more room for the world. Walk somewhere you know well today, as if you had landed there this morning.",
 i:'Look up. It is still the first time you see today.',q:'What did you see today that you had stopped seeing?',
 m:['Attention','I need a trip to feel alive.','I need to look, and this street is enough to start.']},
{t:'Pleasure, Joy and Performance',k:'joy',
 b:"Some things feel good while they happen. Some feel good because of who sees them. Both are human. Here is a quiet test: if no one would ever know, no photo, no story, no telling a friend, would you still do it? What stays on that list is a map of you. What falls off is not wrong. It just belongs to the audience.",
 i:'What you would do unseen is yours.',q:'What would you still do if nobody could ever know about it?',
 m:['Being seen','If nobody saw it, it hardly counts.','What I love in private tells me who I am.']},
{t:'Savoring',k:'joy',
 b:"Fred Bryant, who studies joy, calls it savoring: noticing that something is good while it is still happening. We are quick to relive the bad and quick to skip past the good. Try it once today. When something is nice, stay ten seconds longer. Name what you see, hear and feel on your skin. Then tell your Ritual Sister, because good things grow a little when they are shared.",
 i:'Stay ten seconds longer.',q:'Describe one good moment from this week as if I had never tasted, seen or heard it.',
 m:['Joy','If I enjoy it too much, it will be taken away.','It will pass anyway. I would like to have been there.']},
{t:'The Things You Used to Love',k:'alive',
 b:"Before you were useful, attractive or successful, you were a child who loved something for no reason. Drawing horses. Singing badly. Taking radios apart. Psychologists find that people do better when their goals match their real interests and values, instead of someone else's approval. Those early loves are not a plan. They are clues, and nobody was paying you for them.",
 i:'She already knew something about you.',q:'What did you love doing at nine years old? What part of it do you miss?',
 m:['Play','I am too old for that.','That girl still lives here, and she would like to come out.']},
{t:'What Two Weeks Can Tell You',k:'alive',
 b:"You have been answering one question every night: where did you feel alive today? Open My Portrait and read your answers together. Look for what repeats. A person, a place, a verb. Making, listening, moving, learning, helping, being outside. You are not inventing a purpose. You are reading one that was already being written, a little each day.",
 i:'Look for the verbs.',q:'Read your answers. Which verb comes back the most?',
 m:['Knowing','I do not know who I am.','I leave clues every day. I am learning to read them.']},
/* ── WEEK 3 · REMEMBER ── */
{t:'Who Are You Without the Label?',k:'roles',
 b:"Someone's girlfriend. Someone's mother. A lawyer. Single. Divorced. We answer the question who are you with who we belong to and what we do. These roles are real, and many are full of love. But every one of them can change. Under them there is someone who has been there the whole time, the one who is reading this now.",
 i:'Roles are clothes. Some are beautiful. You are who wears them.',q:'Describe yourself without your job, your family or your relationship status.',
 m:['Roles','I am what I am to other people.','I was someone before every one of them met me.']},
{t:'More Than a Mirror',k:'worth',
 b:"In 1997, Barbara Fredrickson and Tomi-Ann Roberts described what happens when girls learn to see themselves from the outside. Part of the mind is always watching: how do I look right now? That attention has to come from somewhere, and it comes from living. Beauty can be a pleasure. As a measure of worth it is cruel, because it gives women a deadline. A wrinkle is a record of having been here.",
 i:'You were never meant to be looked at more than you live.',q:'If your looks could never be judged again, what would you do differently this week?',
 m:['Looks','I am worth more when I look younger.','My face is where I keep my life, not my value.']},
{t:'He Is More Than a Wallet Too',k:'worth',
 b:"The old deal said: she brings beauty and youth, he brings money. It makes both of them small. She fears aging, he fears failing, and neither feels loved. Researchers comparing countries have found that where women and men are more equal, their wishes for a partner tend to become more alike. So this is not simply how people are. Try asking different questions. Is he kind when he is tired? Can I be bored with him? Do I like who I am next to him?",
 i:'Choose a person. Be chosen as one.',q:'Without looks, money or status, what do you truly value in a partner, a friend, and yourself?',
 m:['Partners','He should provide, I should be beautiful.','We can both be whole people, and choose each other.']},
{t:'Where Your Worth Learned to Live',k:'worth',
 b:"The psychologist Jennifer Crocker studied where people place their self-worth: looks, approval, winning, being needed. Whatever you place it on begins to run your days. Praise lifts you, silence sinks you. You did not choose this. You learned it, usually from people who loved you and were praised the same way. You can thank the lesson and still stop living by it.",
 i:'Worth is not something you win. It is where you start.',q:'What do you do to feel worthy? What happens on the days you cannot do it?',
 m:['Worth','I am as good as my last result.','I have value on the days when I produce nothing.']},
{t:'Your Compass: Five Values',k:'values',tool:'values',
 b:"A goal is somewhere you arrive. A value is a direction, and you can walk in it on any day of your life. You will never finish being kind, or free, or curious. That is why values survive a divorce, a move, a retirement. Today, choose the five that feel most like you. Then be honest about each one: is it mine, or did I learn it to please someone?",
 i:'A goal can be taken. A direction cannot.',q:'Choose your five values in the compass. Which one did you ignore the most this year?',
 m:['Values','I want what I am supposed to want.','I can tell the difference between my wish and my training.']},
{t:'What Do You Actually Believe?',k:'belief',
 b:"We inherit opinions the way we inherit furniture. About love, money, God, men, women, success, old age. Some pieces you would choose again. Others have been in the room so long that you walk around them. Choose one belief today and look at it in the light. Did you decide this, or did you simply grow up near it? You can keep it. But now you will be the one who chose it.",
 i:'Keep what you would choose again.',q:'Name one thing you were taught that you no longer believe, and one you believe with your whole heart.',
 m:['Beliefs','That is just how I am.','Some of it is me. Some of it was furniture.']},
{t:'What You Survived',k:'roles',
 b:"The psychologist Dan McAdams has spent decades listening to people tell the story of their life. He found that the way we tell it matters. The same loss can be the chapter where everything ended, or the chapter where you met yourself. Nobody has to be grateful for pain. But you are allowed to notice what you did with it. You are still here, and you did that.",
 i:'You are also the one who carried yourself here.',q:'What is something hard you came through? What did it show you about yourself?',
 m:['Your story','My life went wrong.','My life went differently, and I am the one telling it.']},
/* ── WEEK 4 · LIVE IT ── */
{t:'One Joy, One Seed',k:'future',
 b:"Living in the present does not mean having no future. A gardener does both: she smells what is open today, and she plants for a season she cannot see yet. You need the joy, or you will spend your life getting ready. You need the seed, or the days begin to blur. Every day, one of each. If one side of your garden is empty, you will know what to water.",
 i:'Smell the flowers. Plant one too.',q:'What would you like to plant that is only yours, even if nobody applauds?',
 m:['Balance','I either enjoy life or I build something.','I can do a little of both before dinner.']},
{t:'Ten Minutes Is a Life',k:'future',
 b:"We wait for the free year, the free summer, the free weekend. But a life is made of what you do again and again in small pieces. Ten minutes a day is about sixty hours in a year. It is enough to learn songs, know the birds on your street, or write something true. The seed counts because you did it today, not because of what it turns into.",
 i:'If you painted for ten minutes, you painted.',q:'What could you do for ten minutes a day that would make you feel like yourself?',
 m:['Time','I do not have time for me.','I have ten minutes, and I can start with them.']},
{t:'Wanting Without Waiting',k:'future',
 b:"You may still want the partner, the child, the career. Good. Wanting is part of being alive. The difference is in where you stand while you want. You can want from a waiting room, or you can want from a house with the lights on, music playing and friends at the table. And if a wish turns out not to be possible, research suggests that people do better when they can, in their own time, find something else that matters to them.",
 i:'Want the ring. Build the life anyway.',q:'What do you truly want? What can you already live today, before it comes?',
 m:['Wanting','I cannot be happy until I have it.','I can want it with my whole heart from inside a full life.']},
{t:'What You Owe Nobody',k:'done',
 b:"Knowing who you are also means knowing what you are finished with. Apologizing for your age. Laughing at jokes that hurt. Being the easy one. Explaining why you are single, or why you left, or why you have no children. You do not need to announce it. You can simply stop, one small thing at a time, and see who is still sitting next to you.",
 i:'No is also a way of saying who you are.',q:'What are you finished with?',
 m:['Pleasing','If I disappoint them, they will leave.','Those who love me can meet the real me.']},
{t:'Speaking to Her Kindly',k:'worth',
 b:"Kristin Neff, who studies self-compassion, asks a simple question: how would you speak to a friend in this exact situation? Most of us would never say to her what we say to ourselves in the mirror. Being kind to yourself does not make you lazy. It makes it safer to be honest, and honesty is what this whole ritual is built on.",
 i:'Be someone you would like to come home to.',q:'What do you say to yourself that you would never say to a friend? What would you say to her instead?',
 m:['Inner voice','I have to be hard on myself to improve.','I grow better where I feel safe, like everything alive.']},
{t:'Who Is at Your Table?',k:'people',
 b:"The Harvard Study of Adult Development has followed people for more than eighty years. Its clearest finding is about warm relationships: they help keep us happy and healthy. Not only romantic ones. A sister, a neighbor, a friend you can call when it is not going well. No single person has to be your everything. You can have a whole table.",
 i:'Let many people hold a little of you.',q:'Who makes you feel more like yourself? When will you see her, or him, next?',
 m:['Love','I need one person who is everything to me.','I need a few people, and I need me among them.']},
{t:'The Sunset You Will Remember',k:'joy',
 b:"Imagine yourself very old, being given one ordinary day of your life to live again. Not the wedding or the prize. A normal one. You would want the smell of the kitchen, the voice from the other room, your own strong legs on the stairs. This day, today, could be the one she would ask for.",
 i:'She would give a lot to be where you are standing.',q:'Which ordinary day of your life would you live again? Why that one?',
 m:['Today','It is just another day.','It is one of the days.']},
{t:'A Letter to the Next Woman',k:'letter',tool:'letter',
 b:"Somewhere there is a woman in the chapter before yours. She is lying awake, sure that she is late, or invisible, or not enough. You know something that she does not know yet. You do not need to be wise or finished to write to her. Tell her what you were afraid of, what turned out not to matter, and what did.",
 i:'You are already the older woman someone needed.',q:'Write your letter. What do you wish someone had told you?',
 m:['Wisdom','I have nothing to teach.','I have been somewhere she is going.']},
{t:'I Am Enough',k:'sentence',tool:'sentence',
 b:"Thirty days ago you wrote down what you were waiting for. Read it now, and then read your portrait. The values, the verbs, the small joys, the things you are finished with. This is not a result. It is a likeness, drawn by your own hand. Now put it into one sentence with verbs and no achievements: I listen. I make things grow. I notice the light. It is a sentence you can live tomorrow, whatever happens.",
 i:'You did not find your purpose. You noticed that you were living it.',q:'Write your sentence: I am here to…',
 m:['Enough','I will be enough one day.','I am enough. I am also still becoming.']}
];
var IE_WEEKS=[
  {n:'Stop waiting',s:'What am I postponing?',e:'S4 · STOP WAITING'},
  {n:'Notice',s:'What is already beautiful?',e:'S4 · NOTICE'},
  {n:'Remember',s:'Who am I beneath the roles?',e:'S4 · REMEMBER'},
  {n:'Live it',s:'How do I live today?',e:'S4 · LIVE IT'}
];

var IE_PORT={
  sentence:'My sentence',values:'What I value',alive:'What makes me feel alive',joy:'My small joys',belief:'What I believe',
  roles:'Who I am beneath the roles',worth:'Where my worth lives',people:'My people',future:'What I am growing',waiting:'What I stopped waiting for',done:'What I am finished with',letter:'My letter'
};
var IE_VALUES=['Freedom','Kindness','Honesty','Curiosity','Courage','Peace','Creativity','Family','Friendship','Learning','Beauty','Humor','Faith','Justice','Adventure','Generosity','Loyalty','Independence','Nature','Health','Play','Tenderness','Excellence','Belonging','Simplicity','Service','Passion','Respect'];

/* what she says as she lights her little sun: one a day */
var IE_LIGHT=['One true thing about me that nobody gave me','Something I did today that was completely me','A part of me I had forgotten','Something my younger self would be proud of','A quality of mine that has no age','Something I no longer need to prove','What I bring into a room, apart from how I look'];
var IE_AFF=['My life is not on hold. I am in it.','I notice what is beautiful, and I am part of it.','I was someone before every role I hold.','I live on purpose today, in something small.'];

/* guided meditations, one a week, written for each chapter: shared arrival and return, her own middle. [text, seconds] */
var IE_MEDS=[
 {a:[['Sit where the light can reach you.',9],['Close your eyes, or let them rest on your little sun.',11],['Breathe in slowly.',7],['And breathe out, a little longer than you breathed in.',11],['Again. In.',7],['And out.',10]],
  z:[['Now look behind you. There is another door. It was never locked.',15],['Stand up. Feel your feet on the floor.',12],['Open it.',11],['On the other side is an ordinary morning. Your own.',14],['Nothing here is missing. It is only unfinished, like everything alive.',16],['Say quietly: my life is not on hold. I am in it.',16],['Stay here for a few breaths.',24],['When you are ready, open your eyes to the life you are in.',13]],
  c:{'1':{t:'Before Anyone Chooses',s:'for the part of you that waits to be picked',l:[['Imagine a waiting room full of chairs.',11],['You are dressed beautifully. You have been ready for a long time.',15],['Every time a door opens, you sit up a little straighter.',15],['Notice what that does to your shoulders. To your stomach.',15],['Someone comes out and calls another name.',12],['Feel the old thought arrive: what is wrong with me?',16],['Nothing is wrong with you. You are in a room where your life cannot happen.',18],['Think of something you love that no one has ever chosen for you.',18],['A song. A street. The way you laugh with your oldest friend.',16],['Nobody had to pick you for that. You were simply there.',16]]},
     '2':{t:'The Clock on the Wall',s:'for the part of you that feels late',l:[['Imagine a waiting room. There is a large clock on the wall.',13],['It has ages on it instead of hours.',12],['Next to some of them someone has written a word. Married. Mother. Successful.',17],['Hear how loudly it ticks.',12],['Now go closer. Look at the handwriting.',14],['Whose is it? Your mother’s, a friend’s, a girl of sixteen?',17],['You do not have to be angry with whoever wrote it.',14],['And if a real wish of yours is written there too, you may keep it. Hold it in your hand.',19],['Then take the clock down from the wall, and lay it on a chair.',15],['Listen. It is quiet. The day outside has its own time.',16]]},
     '3':{t:'The Coat You Never Took Off',s:'for the part of you that is always on call',l:[['Imagine a waiting room. You came in to sit down for a moment.',13],['You are still wearing your coat, and your arms are full.',13],['Bags, lists, someone’s jacket, someone’s worry.',14],['You tell yourself: when they are all okay, I will rest.',15],['Look at how long you have been standing there.',15],['Put one thing down. Only one. See that nobody falls.',17],['Put down another.',12],['Feel your hands open. How strange, and how light.',16],['You will pick up what is truly yours to carry. Not yet.',16],['First, sit. Somebody has kept this chair for you. It was you.',17]]},
     '4':{t:'The Quiet House',s:'for the part of you that misses being needed',l:[['Imagine a waiting room. It used to be so full.',13],['Children, colleagues, phones ringing, someone calling your name.',15],['Now it is quiet.',13],['Let the quiet be exactly as big as it is.',16],['If you miss them, miss them. That is love with nowhere to go today.',18],['Notice that part of you is still listening for your name.',16],['So say it yourself. Your first name. Softly.',17],['When did you last say it without wanting something from her?',17],['She has waited very patiently behind everyone else.',15],['It is her turn, and there is still plenty of light.',15]]}}},
 {a:[['Get comfortable. There is nothing to achieve here.',11],['Breathe in.',7],['And let it go slowly.',10],['Notice three sounds. Near, or far away.',17],['Notice where your body touches what holds you.',14]],
  z:[['Imagine that this moment is a small light. Hold it in both hands.',15],['Look up. There is a dark sky above you, wide and calm.',14],['Place your light in it.',12],['Look. There are others already there.',13],['All the small moments you thought did not count. They were your life. They are your life.',19],['Rest under them for a while.',24],['Take one deep breath, and bring one light back with you into today.',15]],
  c:{'1':{t:'Nobody Is Watching',s:'for learning to live it, not post it',l:[['Think of a good moment from this week. One you did not share with anyone.',16],['Go back into it slowly.',11],['There is no camera here. Nobody will see this.',14],['Notice if part of you wonders how you look in it.',15],['Smile at her. She learned to do that. She can rest now.',16],['What was the light like? What could you smell?',16],['What did your face do when nobody needed it to do anything?',17],['Feel the moment from the inside. Not how it looked. How it was.',18],['Stay ten seconds longer than you did that day.',17]]},
     '2':{t:'Between Two Tasks',s:'for days that go by too fast',l:[['Think of a moment this week between two things you had to do.',15],['The lift. The red light. Water running over your hands.',15],['You were probably already in the next hour.',13],['Go back, and this time, stay.',14],['Let nothing come next.',14],['What was there while you were planning?',15],['A color. A warm cup. Somebody’s laugh through the wall.',16],['This did not bring you closer to anything. It was already somewhere.',17],['Stay ten seconds longer than you did that day.',17]]},
     '3':{t:'Something Only for You',s:'for the woman who notices everyone else',l:[['You notice everything. Who is tired, who has not eaten, who went quiet.',16],['For a few minutes, turn that beautiful attention around.',15],['How are you? Really. Wait for the answer.',19],['Now think of one small thing this week that was good, and only for you.',18],['If nothing comes, choose one from long ago.',15],['Go back into it. What could you hear?',15],['Where in your body did you feel it?',16],['You did not have to share it, save it or earn it.',15],['Stay ten seconds longer than you did that day.',17]]},
     '4':{t:'The Long Evening Light',s:'for days that now belong to you',l:[['There is more time now than there used to be.',13],['Some days it feels like a gift. Some days it feels like an echo.',16],['Think of one small beautiful thing from this week.',15],['A bird. Bread. The sound of rain on leaves.',14],['You have seen thousands of these. See this one.',15],['You know how to look now. You could not have done it at twenty.',17],['Go close. What are its colors? What does it do in the light?',17],['Nobody is hurrying you home.',14],['Stay ten seconds longer than you did that day.',17]]}}},
 {a:[['Sit tall, and soften your face.',11],['Nobody is looking at you.',12],['Breathe in.',7],['And breathe out.',10],['Imagine you are wearing many coats, one over the other.',15]],
  z:[['And now, who is here?',18],['She does not need a word.',13],['She was here when you were six. She was here on your worst night.',17],['She is the one who has been watching every sunset.',15],['Put a hand on your heart, and greet her.',15],['Say: I am enough, before I do anything.',16],['Breathe with her.',24],['You can wear your coats again, the ones you choose. She comes with you.',16],['Open your eyes.',9]],
  c:{'1':{t:'More Than Pretty',s:'for the woman beneath the looks',l:[['The first coat is made of how you look.',12],['Feel how much of the day you spend adjusting it.',14],['It got you smiles. It also made you afraid of mirrors, and of time.',17],['Take it off, gently. Hang it up.',14],['The next one says who wants you, and who does not.',14],['Read the names on it. None of them is yours.',16],['Hang it up.',11],['The last coat is the one that says: be easy, be fun, do not need too much.',18],['Hang it up, and stand there for a moment, cool and light.',17]]},
     '2':{t:'Beyond the Titles',s:'for the woman beneath the achievements',l:[['The first coat is your job title. Well made. A little tight.',14],['Hang it up. It will be there tomorrow.',13],['The next one says single, or engaged, or married, or trying.',15],['It has started so many conversations about you, and so few with you.',17],['Hang it up.',11],['The next one is heavy. It is made of everything you thought you would have by now.',18],['You sewed it yourself, when you were young, with so much hope.',16],['Thank the girl who made it. Take your time.',18],['Hang it up, and feel the air on your arms.',15]]},
     '3':{t:'Before You Were Everyone’s',s:'for the woman beneath the caring',l:[['The first coat says mother, or daughter, or the one who takes care of things.',16],['It smells of all of them. You love this coat.',15],['You can love it and still take it off for a few minutes.',15],['Hang it up, where you can see it.',13],['The next one says: strong. I am fine. Do not worry about me.',16],['Look at how worn it is at the shoulders.',15],['Hang it up.',11],['The last one is a kind of invisibility. You put it on slowly, without noticing.',17],['Take it off now. Let yourself be seen, first by you.',18]]},
     '4':{t:'After the Roles',s:'for the woman who stays when a role ends',l:[['Some of these coats were taken from you before you were ready.',15],['The work. The house full of people. Perhaps someone you loved.',17],['Touch the place where each one used to be.',17],['You are allowed to feel cold there.',15],['There is one more coat, and others put it on you. It says old.',16],['Read what they wrote on it. Slow. Finished. Too late.',16],['It was never your size. Take it off.',15],['Under it are all the ages you have ever been.',16],['The girl, the young woman, the one who carried everything. All of them are warm.',18]]}}},
 {a:[['Settle in. This is the last of the four weeks.',11],['Breathe in, all the way down.',8],['And out, all the way empty.',11]],
  z:[['Now you are back in this day. You were given it.',14],['Feel your legs. Feel your breath, coming in without being asked.',17],['Think of one small thing you will enjoy on purpose.',17],['And one small seed you will plant, with nobody watching.',17],['Say your sentence, if you have one. Or simply: I am here.',17],['Rest in that.',24],['Then get up slowly, as someone who has been given a day.',14],['Open your eyes. It is still today.',11]],
  c:{'1':{t:'A Letter From Her',s:'from the woman you are becoming',l:[['Imagine a woman of eighty, sitting in the evening sun. She is you.',15],['Look at her hands. Look at how she sits, taking up all of her chair.',17],['She remembers this year of your life.',13],['She does not remember who texted back.',14],['She remembers the friends on the floor, eating from the same bowl.',16],['The first time you did something alone, and liked it.',16],['She leans forward. She has been waiting to tell you something.',15],['Listen. What does she say?',22],['She is so glad that you did not wait to begin.',15]]},
     '2':{t:'The Life in the Middle',s:'for living while you build',l:[['Imagine a woman of eighty, sitting in the evening sun. She is you.',15],['Someone asks which years she would like to live again.',14],['You expect her to name the big days.',13],['She says: the middle. When everything was still open and I thought I was late.',18],['She misses your tired evenings. Your messy kitchen.',15],['She misses how much you wanted things.',14],['Some of them came. Some did not. Other things came that you cannot see from here.',19],['She is not disappointed in you. Look at her face.',17],['She would give a lot for this ordinary evening.',15]]},
     '3':{t:'What They Will Remember',s:'for giving from a full place',l:[['Imagine a woman of eighty, sitting in the evening sun. She is you.',15],['The people you love are around her, older now.',14],['They are telling stories about these years.',13],['Nobody mentions the clean floor.',13],['They talk about when you laughed so hard you had to sit down.',16],['When you sang. When you closed the door and painted.',15],['They learned something from watching you do that.',15],['They learned that they are allowed to.',15],['What would you like them to have seen?',20]]},
     '4':{t:'The First Morning',s:'for beginning again, knowing what you know',l:[['Imagine tomorrow, very early. The house is still.',14],['The light comes in, and it asks nothing of you.',14],['Everything you have lived is in the room. None of it is lost.',17],['You have been a beginner so many times. You know how it feels.',16],['What would you like to be a beginner at now?',20],['Something small. Something useless and lovely.',16],['See yourself doing it badly, and enjoying it.',16],['There will be a last time for everything, and this is not it.',17],['This is a first time.',15]]}}}
];
/* offered in any week to a woman who answered that something has just changed */
var IE_MED_MOVED={t:'When Something Has Moved',s:'for grief, endings and big changes',l:[['You do not have to feel better at the end of this.',12],['Just sit. Let something hold you. A chair, the floor, a wall behind your back.',17],['If you can, breathe out slowly. The next breath will come by itself.',16],['Again. Out, slowly.',13],['Something that held your life has moved.',14],['Your body knows it. Where does it know it most?',19],['Put your hand there, if you like. Do not try to change anything.',18],['You can say: this is hard. Because it is.',17],['Look for one thing that is still here. It can be very small.',18],['This floor. This light. Your own hand.',17],['It does not replace what you lost. It only stands beside it.',18],['You do not have to know who you are now.',15],['You do not have to rebuild anything today.',15],['Breathe out, slowly.',13],['Think of one person you could tell how today really was.',18],['Maybe you will write to them. Maybe tomorrow.',16],['Stay as long as you need.',26],['When you open your eyes, go gently. Drink some water. You came, and that was enough for today.',18]]};

var IE_SISTER=['What are you no longer willing to wait for?','What made you feel alive today? Send a photo without you in it.','What did you love at nine years old?','What do people never ask you about?','Tell her one thing you admire in her that has nothing to do with how she looks.','What is one thing you were taught that you no longer believe?','What would you do this week if nobody could judge you?'];

/* research: every title below is a real publication */
var IE_REFS=[
 {cat:'Ikigai and everyday meaning',items:[
  {a:'Mieko Kamiya',t:'Ikigai ni tsuite (On What Makes Life Worth Living)',y:1966,note:'The Japanese psychiatrist whose book opened the study of ikigai. Her view is about feeling that life is worth living, not about finding a perfect job.'},
  {a:'Ken Mogi',t:'The Little Book of Ikigai',y:2017,note:'A neuroscientist on starting small, the joy of little things and being in the here and now. The base of our week 2.'},
  {a:'Toshimasa Sone et al.',t:'Sense of Life Worth Living (Ikigai) and Mortality in Japan: Ohsaki Study',y:2008,note:'Psychosomatic Medicine. In a large group of Japanese adults, those without a sense of ikigai had a higher risk of dying during the study. It shows a link, not a cause.'},
  {a:'Jinhyung Kim et al.',t:'Experiential Appreciation as a Pathway to Meaning in Life',y:2022,note:'Nature Human Behaviour. Seven studies: valuing everyday experiences was linked to meaning in life, separately from having a purpose.'},
  {a:'Virginia Sturm et al.',t:'Big Smile, Small Self: Awe Walks Promote Prosocial Positive Emotions in Older Adults',y:2022,note:'Emotion. Short weekly walks spent looking for awe, compared with ordinary walks.'},
  {a:'Fred Bryant & Joseph Veroff',t:'Savoring: A New Model of Positive Experience',y:2007,note:'How noticing and staying with good moments shapes well-being.'}]},
 {cat:'Goals, waiting and the high that fades',items:[
  {a:'Tal Ben-Shahar',t:'Happier',y:2007,note:'Where the term arrival fallacy comes from.'},
  {a:'Philip Brickman, Dan Coates & Ronnie Janoff-Bulman',t:'Lottery Winners and Accident Victims: Is Happiness Relative?',y:1978,note:'Journal of Personality and Social Psychology. A small, classic and much-debated study on how we adapt to big changes.'},
  {a:'Kent Berridge & Terry Robinson',t:'Liking, Wanting, and the Incentive-Sensitization Theory of Addiction',y:2016,note:'American Psychologist. The argument that dopamine drives wanting more than enjoying. Researchers still debate it.'},
  {a:'Carsten Wrosch et al.',t:'Adaptive Self-Regulation of Unattainable Goals',y:2003,note:'Personality and Social Psychology Bulletin. On finding new meaningful goals when an old one is no longer possible.'},
  {a:'Kennon Sheldon & Andrew Elliot',t:'Goal Striving, Need Satisfaction, and Longitudinal Well-Being: The Self-Concordance Model',y:1999,note:'Goals that fit your own interests and values tend to be more satisfying to reach.'}]},
 {cat:'Purpose, and the pressure to find it',items:[
  {a:'Viktor Frankl',t:"Man's Search for Meaning",y:1946,note:'Meaning through what we give, what we experience and how we face what we cannot change.'},
  {a:'Larissa Rainey',t:'The Search for Purpose in Life: An Exploration of Purpose, the Search Process, and Purpose Anxiety',y:2014,note:"University of Pennsylvania master's capstone. In this survey, 91% had felt negative emotions around their purpose."},
  {a:'Patrick Hill & Nicholas Turiano',t:'Purpose in Life as a Predictor of Mortality Across Adulthood',y:2014,note:'Psychological Science. A sense of purpose was linked with longer life in younger, middle-aged and older adults.'}]},
 {cat:'Worth, looks and roles',items:[
  {a:'Barbara Fredrickson & Tomi-Ann Roberts',t:'Objectification Theory',y:1997,note:'Psychology of Women Quarterly. What happens when girls and women learn to see themselves from the outside.'},
  {a:'Jennifer Crocker & Connie Wolfe',t:'Contingencies of Self-Worth',y:2001,note:'Psychological Review. How the place where we put our worth shapes our days.'},
  {a:'Alice Eagly & Wendy Wood',t:'The Origins of Sex Differences in Human Behavior: Evolved Dispositions Versus Social Roles',y:1999,note:'American Psychologist. Links partner preferences to how equal a society is. Other researchers give more weight to evolution.'},
  {a:'Marcel Zentner & Klaudia Mitura',t:"Stepping Out of the Caveman's Shadow: Nations' Gender Gap Predicts Degree of Sex Differentiation in Mate Preferences",y:2012,note:'Psychological Science. In more equal countries, women and men wanted more similar things in a partner.'},
  {a:'Patricia Linville',t:'Self-Complexity as a Cognitive Buffer Against Stress-Related Illness and Depression',y:1987,note:'Journal of Personality and Social Psychology. The idea behind many pillars. Later studies have given mixed results.'},
  {a:'Kristin Neff',t:'Self-Compassion: An Alternative Conceptualization of a Healthy Attitude Toward Oneself',y:2003,note:'Self and Identity. Speaking to yourself as you would to a friend.'}]},
 {cat:'Age, story and the people around us',items:[
  {a:'Bernice Neugarten, Joan Moore & John Lowe',t:'Age Norms, Age Constraints, and Adult Socialization',y:1965,note:'American Journal of Sociology. Early research on the social clock.'},
  {a:'E. Tory Higgins',t:'Self-Discrepancy: A Theory Relating Self and Affect',y:1987,note:'Psychological Review. The gap between who we are and who we thought we would be.'},
  {a:'Becca Levy et al.',t:'Longevity Increased by Positive Self-Perceptions of Aging',y:2002,note:'Journal of Personality and Social Psychology. How we see our own aging is linked to how long we live.'},
  {a:'Dan McAdams',t:'The Stories We Live By',y:1993,note:'How the way we tell our life shapes who we are.'},
  {a:'Robert Waldinger & Marc Schulz',t:'The Good Life',y:2023,note:'Lessons from the Harvard Study of Adult Development.'}]},
 {cat:'Values, writing and breath',items:[
  {a:'Shalom Schwartz',t:'Universals in the Content and Structure of Values',y:1992,note:'Research on basic human values across many countries.'},
  {a:'James Pennebaker',t:'Writing About Emotional Experiences as a Therapeutic Process',y:1997,note:'Psychological Science. Why we ask you to write a few honest lines.'},
  {a:'Andrea Zaccaro et al.',t:'How Breath-Control Can Change Your Life: A Systematic Review on Psycho-Physiological Correlates of Slow Breathing',y:2018,note:'Frontiers in Human Neuroscience. What slow breathing does in the body and mind.'}]}
];
