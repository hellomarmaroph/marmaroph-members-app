/* marmaroph.com · Sacred Connection ritual page.
   Keeps the exact structure of every ritual page (cover, universe, method wheel, "Sound familiar?", five
   numbered steps, collections, founder + price, questions, previous/next). The Wix page element draws it;
   this file dresses it for Sacred Connection: magenta cover with the koi, the real ritual's words, and
   something to try inside the frames of steps 2 to 5. */
(function () {
  'use strict';
  var PATH = 'sacred-connection-wellness-theme';
  if (location.pathname.indexOf(PATH) === -1) return;
  var IMG = 'https://app.marmaroph.com/img/';
  var STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Real questions from the Pillow Game (sc-game-cards.js) */
  var DECK = [
    ['Their language', ['Which words from me would you like to hear more often?', 'Which 15 minutes of your day would you most like to share with me?', 'Which task, if I took it off your plate, would feel like love?', 'What small thing could I bring home that would show I was thinking of you?']],
    ['Your language', ['When do you most need a hug but don’t ask for one?', 'What kind words did you grow up hearing, or missing?', 'What’s one small ritual you’d like us to keep every week?', 'What kind of help do you find hard to ask for?']],
    ['The two of you', ['What’s something about you that you wish I understood better?', 'When did you feel closest to me this year?', 'What dream of yours could I support more?', 'Which part of our story are you most proud of?']]
  ];

  /* Spanish page (/es/...): the element already speaks Spanish, so words go in by place. */
  var ES = /^\/es(\/|$)/.test(location.pathname);
  if (ES) DECK = [
    ['Su lenguaje', ['¿Qué palabras mías te gustaría oír más seguido?', '¿Qué 15 minutos de tu día te gustaría más compartir conmigo?', '¿Qué tarea, si te la quitara de encima, se sentiría como amor?', '¿Qué cosita podría traerte a casa que te mostrara que pensé en ti?']],
    ['Tu lenguaje', ['¿Cuándo necesitas más un abrazo y no lo pides?', '¿Qué palabras amables oíste al crecer, o cuáles te faltaron?', '¿Qué pequeño ritual te gustaría que tuviéramos cada semana?', '¿Qué tipo de ayuda te cuesta pedir?']],
    ['Los dos', ['¿Qué hay de ti que te gustaría que yo entendiera mejor?', '¿Cuándo te sentiste más cerca de mí este año?', '¿Qué sueño tuyo podría apoyar más?', '¿Qué parte de nuestra historia te da más orgullo?']]
  ];
  var U = ES ? { you: 'Tú', love: 'Tu amor', yn: 'Tu nombre', pn: 'El nombre de tu pareja', br: 'Respira', tap: 'Toca para empezar', good: 'Bien', again: 'Toca para otra ronda', inn: 'Inhala', hold: 'Sostén', out: 'Exhala', turn: '. Voltea la carta', deal: 'Otras cartas', note: 'Me encantó cómo te reíste hoy en la cena.', write: 'Escribe una nota para tu pareja', hide: 'Escóndela en su almohada', more: 'Escribir otra', hid: 'Escondida. La encontrará en la mañana.' }
    : { you: 'You', love: 'Your love', yn: 'Your name', pn: 'Your partner’s name', br: 'Breathe', tap: 'Tap to begin', good: 'Good', again: 'Tap for another round', inn: 'Breathe in', hold: 'Hold', out: 'Breathe out', turn: '. Turn the card', deal: 'Deal again', note: 'I loved how you laughed at dinner tonight.', write: 'Write a note for your partner', hide: 'Hide it in their pillow', more: 'Write another', hid: 'Hidden. They’ll find it in the morning.' };
  var ES_WORDS = [
    ['.hero blockquote', '“Comparten la cama, el calendario y la clave del wifi. Aquí vuelven a compartirse ustedes.”'],
    ['.method .mst:nth-child(3) p', 'Respirar juntos, tomados de la mano, llega a la mente inconsciente, donde viven los viejos patrones, y los calma a los dos.'],
    ['.method .mst:nth-child(5) p', 'Después de 30 días, conocen a otras parejas que practicaron el mismo ritual, con tu pareja a tu lado.'],
    ['.duo .card li:nth-child(2)', 'Casi todo lo que se dicen es logística.'],
    ['.duo .card li:nth-child(3)', 'Se extrañan en el mismo sofá.'],
    ['.duo .card.dark p', 'De diez a quince minutos cada noche para los dos: dos almohadas, unas respiraciones tomados de la mano, un juego de cartas que los pone a hablar de nuevo y una nota escondida en la almohada antes de dormir. Tu pareja entra gratis.'],
    ['.h-sec p', 'Cinco pasos, en orden: primero su espacio, después sus cuerpos, sus mentes y una nota para despertar. Pruébalos aquí.'],
    ['1 h3', 'Su rincón de conexión'], ['1 .text>p', 'Un rincón donde se sientan frente a frente: luz suave, sin pantallas, nada que arreglar. Sube una foto y el Sanctuary Analyzer te muestra qué mover, agregar o quitar.'],
    ['1 li:nth-child(2)', 'Dónde poner sus dos almohadas'], ['1 li:nth-child(3)', 'Los dos celulares en silencio, sin pantallas'],
    ['2 h3', 'Dos almohadas, una promesa'], ['2 .text>p', 'Dos, a propósito: dos personas completas, cada una con su vida, que eligen sentarse cerca. Se sientan en ellas para jugar, y en la noche guardan sus notas.'],
    ['2 li:nth-child(1)', 'Sirven dos almohadas que ya tengan en casa'], ['2 li:nth-child(2)', 'Par opcional con sus nombres'], ['2 li:nth-child(3)', 'Una idea nueva para la nota cada noche'],
    ['.coll .addonp', 'Las almohadas con nombre son opcionales: $42 las dos, se agregan al pagar y solo se envían dentro de Estados Unidos. El ritual funciona con dos almohadas que ya tengan.'],
    ['3 h3', 'Respiren tomados de la mano'], ['3 .text>p', 'Frente a frente, tomados de la mano: inhalen en 4, sostengan en 7, exhalen en 8. Un cuerpo estresado oye crítica en una frase neutra; uno en calma puede escuchar. En un estudio cerebral de 2006, las mujeres que tomaban la mano de su esposo reaccionaban menos ante una amenaza.'],
    ['3 li:nth-child(1)', 'Respiración 4 · 7 · 8, tres rondas'], ['3 li:nth-child(2)', 'Sonidos que guían cada respiración'], ['3 li:nth-child(3)', 'Primero la calma, después hablar'],
    ['4 h3', 'El Pillow Game'], ['4 .text>p', 'Primero cada uno descubre su lenguaje del amor y su eneatipo. Después, tres cartas por noche: una en su lenguaje, una en el tuyo y una sobre los dos. Escriben sus respuestas en papel y se las leen.'],
    ['4 li:nth-child(1)', 'Cartas de miedos, sueños, dinero, divertidas y picantes'], ['4 li:nth-child(2)', 'Las mismas cartas en los dos celulares, a la vez'], ['4 li:nth-child(3)', 'Vean en qué coinciden y qué trabajar'],
    ['5 h3', 'La nota en la almohada'], ['5 .text>p', 'Antes de dormir, cada uno escribe algo que ama y lo esconde en la almohada del otro. Lo encuentran al despertar. Después de 30 noches hay una cena con otras parejas que hicieron el ritual con ustedes; solo pagan su propia comida.'],
    ['5 .text>ul li:nth-child(1)', 'Una nota escrita a mano cada noche'], ['5 .text>ul li:nth-child(2)', 'Relean todas sus notas el día 30'], ['5 .text>ul li:nth-child(3)', 'Cena con otras parejas'],
    ['5 .buddy strong', 'Tu pareja entra gratis'], ['5 .buddy p', 'Recibes un enlace privado. Tu pareja lo abre, crea una cuenta gratis y se le abre Sacred Connection. Desde ahí juegan a la vez, y cada uno ve lo que respondió el otro.'],
    ['.price ul li:nth-child(3)', 'El Pillow Game, a la vez en los dos celulares'], ['.price ul li:nth-child(4)', 'Acceso gratis para tu pareja + la cena de parejas'], ['.price ul li:nth-child(5)', 'Almohadas con nombre como extra opcional']
  ];

  /* [section, old words, new words]. Words only; the markup stays the template's. */
  var WORDS = [
    ['.hero', '“Love is in the little rituals. Let your home remind you of who you are together.”', '“You share a bed, a calendar and a Wi‑Fi password. This is where you share yourselves again.”'],
    ['.method', 'Meditations and breathing reach the unconscious mind, where old patterns live, and change them from within.', 'Breathing together, hand in hand, reaches the unconscious mind, where old patterns live, and calms you both.'],
    ['.method', 'After 30 days, meet women who practiced the same ritual at a curated gathering, with your Ritual Sister by your side.', 'After 30 days, meet other couples who practiced the same ritual, with your partner by your side.'],
    ['.duo', 'You share a bed but spend the evening on separate screens.', 'You share a bed but spend the evening on separate screens.'],
    ['.duo', 'Most conversations are about logistics.', 'Most of what you say is logistics.'],
    ['.duo', 'You miss each other while sitting on the same couch.', 'You miss each other on the same couch.'],
    ['.duo', 'Sacred Connection is a short nightly ritual for couples: a space designed for closeness, a few minutes of breathing together, and a game that gets you talking about more than the schedule.', 'Ten to fifteen minutes, every evening, for the two of you: two pillows, a few breaths holding hands, a card game that gets you talking again, and a note hidden in the pillow before you sleep. Your partner joins free.'],
    ['.h-sec', 'Five steps, in order: your space first, then your body, your mind, and the women walking the same path.', 'Five steps, in order: your space first, then your bodies, your minds, and a note to wake up to. Try them here.'],

    ['.step:1', 'Design Your Connection Sanctuary', 'Your Connection Nook'],
    ['.step:1', "Your bedroom should invite closeness, not work. The Sanctuary Analyzer shows how to layer light, texture and colour so the room tells your nervous systems: slow down, you're together now.", 'One corner where you sit face to face: soft light, no screens, nothing to fix. Upload a photo and the Sanctuary Analyzer shows you what to move, add or take away.'],
    ['.step:1', 'Lighting, texture and scent guide', 'Where to place your two pillows'],
    ['.step:1', 'Devices out, presence in', 'Both phones on silent, screens out'],

    ['.step:2', 'A pair of velvet pillows with both your names or a shared symbol. The hidden heart zipper holds love notes for each other to find.', 'Two, on purpose: two whole people, each with a life of their own, who choose to sit close. You sit on them to play, and at night they keep your notes.'],
    ['.step:2', 'Optional personalised velvet pillows', 'Any two pillows at home work'],
    ['.step:2', 'Hidden love-note pocket', 'Optional set with both your names'],
    ['.step:2', 'Love-notes ideas guide', 'A new note idea every night'],
    ['.coll', 'Your anchor object is sold separately. The digital ritual works on its own; the object makes it visible in your home.', 'The name pillows are optional: $42 for the two, added at checkout, shipped within the USA only. The ritual works with any two pillows you already have.'],

    ['.step:3', 'meditation & breathing', 'breathing together'],
    ['.step:3', 'Breathe Together', 'Breathe, Holding Hands'],
    ['.step:3', 'A 3-minute guided audio to breathe in sync and leave the day at the door. Two calm nervous systems connect more easily than two stressed ones. This stage works on your unconscious mind: meditations and breathing reach the patterns that live below thought and change them from within.', 'Face to face, hands together: in for 4, hold for 7, out for 8. A stressed body hears criticism in a neutral sentence; a calm one can listen. In a 2006 brain study, women who held their husband’s hand reacted less to a threat.'],
    ['.step:3', '3-min reconnection audio', '4 · 7 · 8 breathing, three rounds'],
    ['.step:3', 'Curated intimacy playlist', 'Sounds that guide each breath'],
    ['.step:3', 'Regulate together, then talk', 'Calm first, then talk'],

    ['.step:4', 'Rediscover Each Other', 'The Pillow Game'],
    ['.step:4', 'The HeartSync game gives you one question at a time to spark curiosity, laughter and real conversation. This stage works on your rational mind: scientific research, studies and the knowledge of experts on the topic shift your mindset, so you understand why it works.', 'First you each discover your love language and your Enneagram type. Then three cards an evening: one in their language, one in yours, one about the two of you. You write your answers on paper and read them to each other.'],
    ['.step:4', 'HeartSync question game', 'Fears, dreams, money, funny and spicy cards'],
    ['.step:4', 'Step-by-step nightly guide', 'The same cards on both phones, in sync'],
    ['.step:4', 'Small, repeatable, no pressure', 'See where you match and what to work on'],

    ['.step:5', 'Bring It Into the World', 'The Pillow Note'],
    ['.step:5', "After 30 days, join a curated couples' evening with others who chose the same ritual: proof that connection is something you practice.", 'Before you sleep, you each write one thing you love and slip it inside the other’s pillow. They find it when they wake up. After 30 evenings, there’s a dinner with other couples who did the ritual with you; you only pay for your own meal.'],
    ['.step:5', '30-day reconnect challenge', 'A handwritten note, every night'],
    ['.step:5', "Couples' gathering", 'Read all your notes again on day 30'],
    ['.step:5', 'Ritual badges you earn together', 'Dinner with other couples'],
    ['.step:5', 'Your Ritual Sister', 'Your partner joins free'],
    ['.step:5', 'Matched by interests and location, near you or worldwide. Practice together, meet on a free video call or in person (ID-verified), and earn ritual badges side by side. Prefer to go solo? Badges are yours either way.', 'You get a private invite link. Your partner opens it, creates a free account, and Sacred Connection unlocks for them. From then on you play in sync, and you each see what the other answered.'],

    ['.price', 'Guided practices, lessons & 30-day challenge', 'The Pillow Game, in sync on both phones'],
    ['.price', 'Ritual Sister + monthly gathering', 'Free access for your partner + the couples’ dinner'],
    ['.price', 'Personalised anchor object as an optional add-on', 'Name pillows as an optional add-on']
  ];
  /* questions: by position in the template */
  var FAQ = [
    null,
    ['What if my partner isn’t into this kind of thing?', 'Start with the cards. There’s no meditation, and nobody has to share a feeling on cue. It’s two pillows, three questions and a few minutes.'],
    ['Does my partner have to pay?', 'No. You invite them with your own link and their account is free. It opens this ritual only, and the link works once, for one partner.'],
    ['Do we need to buy the pillows?', 'No. Use two pillows you already have. The set with your names is optional: $42 for the two, shipped within the USA only.'],
    null, null,
    ['What about nights when we’re apart?', 'Choose “Apart tonight” in the game. It’s made for travel, late shifts and long distance.'],
    ['Is this couples therapy?', 'No. It’s a connection practice for couples who want to feel close again. Love languages and the Enneagram are here to start conversations, not to label anyone. If there is fear, control or harm in your relationship, please reach out to a professional or a local helpline.']
  ];
  if (ES) FAQ = [
    null,
    ['¿Y si a mi pareja no le gustan estas cosas?', 'Empiecen por las cartas. No hay meditación y nadie tiene que hablar de sentimientos por obligación. Son dos almohadas, tres preguntas y unos minutos.'],
    ['¿Mi pareja tiene que pagar?', 'No. Le mandas tu propio enlace y su cuenta es gratis. Solo abre este ritual, y el enlace funciona una vez, para una pareja.'],
    ['¿Tenemos que comprar las almohadas?', 'No. Usen dos que ya tengan. El par con sus nombres es opcional: $42 las dos, con envío solo dentro de Estados Unidos.'],
    null, null,
    ['¿Y las noches en que estamos lejos?', 'Elijan la opción para las noches separados en el juego. Está hecha para viajes, turnos y relaciones a distancia.'],
    ['¿Esto es terapia de pareja?', 'No. Es una práctica de conexión para parejas que quieren sentirse cerca de nuevo. Los lenguajes del amor y el Eneagrama están para abrir conversaciones, no para etiquetar a nadie. Si en tu relación hay miedo, control o daño, busca a un profesional o una línea de ayuda local.']
  ];

  var CSS = `
  /* cover: magenta sky, koi circling the title, fading to the white page */
  .bleed .cover{height:var(--xh,1060px)!important;background:radial-gradient(60% 46% at 50% 42%,#8a1a58 0%,rgba(138,26,88,0) 75%),linear-gradient(180deg,#22061a 0%,#4a0d33 45%,#6f1545 72%)!important;-webkit-mask-image:linear-gradient(#000 0,#000 80%,rgba(0,0,0,.55) 90%,transparent)!important;mask-image:linear-gradient(#000 0,#000 80%,rgba(0,0,0,.55) 90%,transparent)!important;opacity:1!important;overflow:hidden}
  .cover:before,.cover:after{display:none!important}
  .x-stars{position:absolute;inset:0;width:100%;height:100%}
  .x-pond{position:absolute;left:50%;top:var(--xt,120px);width:min(820px,118vw);aspect-ratio:1;transform:translateX(-50%)}
  .x-pond img{position:absolute;max-width:none}
  .x-pond .m{inset:9%;width:82%;height:82%;object-fit:contain;opacity:.42;animation:xSpin 170s linear infinite}
  .x-pond div{position:absolute;inset:0;animation:xSpin 46s linear infinite}
  .x-pond .k{width:43%;top:28%}.x-pond .k1{left:-3%}.x-pond .k2{right:-3%;transform:rotate(180deg)}
  .x-pond i{position:absolute;inset:6%;border-radius:50%;border:1px solid rgba(233,199,154,.35);opacity:0;animation:xRip 8s ease-out infinite}
  .x-pond i+i{animation-delay:4s}
  @keyframes xSpin{to{transform:rotate(360deg)}}
  @keyframes xRip{0%{transform:scale(.4);opacity:0}25%{opacity:.8}100%{transform:scale(1.12);opacity:0}}
  .hero{margin-bottom:200px!important}
  @media (max-width:760px){.hero{margin-bottom:140px!important}}
  .hero .eye,.hero .rit{color:#f3d9b4!important}
  .hero .title{color:#fff!important}
  .hero h1{background:linear-gradient(100deg,#fbe9d2,#e9c79a 45%,#f5b3c7)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
  .hero blockquote{color:#fff!important;text-shadow:0 2px 18px rgba(34,6,26,.75)}
  .hero .btn.gold{color:#3a0d24!important;background:linear-gradient(120deg,#d9a873,#f3d9b4 40%,#e4b07f 70%,#cf8f79)!important}
  .btn.skyb{color:#5a0f2e!important;background:linear-gradient(135deg,#fff,#fde6ee 45%,#f3bfd1)!important;box-shadow:0 14px 28px -14px rgba(90,15,46,.5)!important}

  /* the ritual's colours on the template's own pieces */
  .card.dark{background:radial-gradient(120% 100% at 30% 0%,#8a1a58,#5a0f38 45%,#2a0820)!important}
  .node{background:radial-gradient(circle at 35% 30%,#a3195b,#3a0d24)!important}
  .step .badge{background:linear-gradient(135deg,#8a174f,#3a0d24)!important}
  .step h3,.founder .quote{color:#4a0d2c!important}
  .step ul li{background:linear-gradient(90deg,#fdeaf1,rgba(253,234,241,0))!important}
  .price{background:linear-gradient(150deg,#3a0d24 0%,#7d1650 48%,#c0527f 85%,#eab3c3 100%)!important}
  .price:before,.price:after{background:none!important}
  .price .amt b{font-variant-numeric:lining-nums}
  /* previous / next: give the "coming soon" side the same card as the link beside it */
  .pn{display:grid!important;grid-template-columns:1fr 1fr!important;gap:16px;align-items:stretch}
  .pn>.soon{display:flex!important;align-items:center;justify-content:flex-end;gap:14px;text-align:right;padding:18px;border-radius:22px;border:1px solid #f0d3df;background:linear-gradient(135deg,#fff,#fdf0f5);min-width:0;min-height:112px;box-sizing:border-box}
  .pn>a{min-width:0;min-height:112px;box-sizing:border-box}
  .pn>.soon>span:first-child{display:flex;flex-direction:column;align-items:flex-end;gap:6px;min-width:0}
  .pn>.soon b{white-space:normal!important;overflow:visible!important;width:auto!important;border:0!important;animation:none!important}
  .pn>.soon .pi{flex:none;width:72px!important;height:72px!important;border-radius:50%;overflow:hidden;border:1px solid #d9b57b}
  .pn>.soon .pi img{width:100%!important;height:100%!important;object-fit:cover!important}
  @media (max-width:760px){.pn{grid-template-columns:1fr!important}}
  .buddy{background:linear-gradient(135deg,#7d1650,#2a0820)!important}
  .step .frame.x-f{aspect-ratio:1;height:auto;overflow:hidden;color:#fff;background:radial-gradient(80% 60% at 50% 20%,#8a1a58,rgba(138,26,88,0)),linear-gradient(180deg,#4a0d33,#22061a)!important}
  .x-f *{box-sizing:border-box}
  .x-f button,.x-f input,.x-f textarea{font-family:Montserrat,system-ui,sans-serif;margin:0}
  .x-f :focus-visible{outline:3px solid #f3d9b4;outline-offset:2px}

  .step .frame.x-p{background:#efeceb!important;display:flex;flex-direction:column}
  .x-p .pr{flex:1;display:grid;grid-template-columns:1fr 1fr;min-height:0}
  .x-p .pr>div{position:relative;overflow:hidden;container-type:inline-size}
  .x-p .pr img{position:absolute;left:50%;top:50%;width:112%!important;height:auto!important;max-width:none;transform:translate(-50%,-50%)}
  .x-p .pr>div:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#e9e7e5 0,#efedeb 60%,#e3e0de 100%)}
  .x-p .pr b{position:absolute;left:12%;right:12%;top:53.5%;text-align:center;font:500 9.5cqw/1.1 Montserrat,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#4b4246;white-space:nowrap;overflow:hidden}
  .x-p .nm{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px 18px 52px;background:#fff}
  .x-p label{font:500 13px/1.4 Montserrat,sans-serif;color:#5b4350}
  .x-p input{display:block;width:100%;height:46px;margin-top:4px!important;padding:0 14px;border-radius:14px;border:1px solid #e3cbd6;background:#fff;font-size:16px;color:#3a0d24}

  .x-b{display:grid;place-items:center;width:100%;height:100%;border:0;padding:0;background:none;color:#fff;cursor:pointer;position:relative;text-align:center}
  .x-b img{position:absolute!important;inset:4%;width:92%!important;height:92%!important;object-fit:contain!important;opacity:.55;animation:xSpin 170s linear infinite}
  .x-b i{position:absolute;width:42%;aspect-ratio:1;border-radius:50%;transform:scale(.82);transition:transform 1s ease-in-out;background:radial-gradient(circle at 35% 30%,rgba(255,214,190,.85),rgba(214,72,128,.62) 55%,rgba(90,15,46,.3));box-shadow:0 0 70px rgba(232,122,160,.55);left:19%}
  .x-b i+i{left:auto;right:19%;mix-blend-mode:screen;background:radial-gradient(circle at 60% 30%,rgba(243,217,180,.8),rgba(184,115,79,.5) 60%,transparent)}
  .x-b span{position:relative;z-index:2;text-shadow:0 2px 14px rgba(34,6,26,.75);font-size:15px}
  .x-b b{display:block;font:italic 500 40px/1.1 "Cormorant Garamond",serif}

  .x-g{height:100%;display:flex;flex-direction:column;justify-content:center;gap:18px;padding:18px 16px 40px}
  .x-g .cs{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;perspective:1200px}
  .x-g .cd{position:relative;height:min(270px,64cqw);min-height:226px;border:0;background:none;padding:0;cursor:pointer;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
  .x-g .cd.on{transform:rotateY(180deg)}
  .x-g .cd>span{position:absolute;inset:0;border-radius:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10px 7px}
  .x-g .bk{border:1px solid rgba(233,199,154,.55);background:linear-gradient(160deg,#8a174f,#4a0d33)}
  .x-g .bk img{position:static!important;width:92%!important;height:auto!important}
  .x-g em{font:italic 500 18px/1.15 "Cormorant Garamond",serif;color:#e9c79a}
  .x-g .fr{transform:rotateY(180deg);background:linear-gradient(170deg,#fffaf5,#fbe9ee);color:#3a0d24}
  .x-g small{font:600 11.5px/1.3 Montserrat,sans-serif;color:#a3195b;margin-bottom:8px}
  .x-g q{quotes:none;font:italic 500 17.5px/1.2 "Cormorant Garamond",serif}
  .x-g .dl{align-self:center;min-height:44px;padding:0 24px;border-radius:99px;border:1px solid rgba(233,199,154,.6);background:rgba(255,255,255,.06);color:#e9c79a;font-size:13px;font-weight:600;cursor:pointer}

  .x-n{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 20px 40px}
  .x-n .pp{position:relative;z-index:1;width:100%;max-width:310px;transition:transform 1.1s cubic-bezier(.5,0,.2,1),opacity .5s .75s}
  .x-n textarea{display:block;width:100%;height:92px;resize:none;border:0;border-radius:4px;padding:13px 16px;font:italic 500 20px/1.3 "Cormorant Garamond",serif!important;color:#3a0d24;background:linear-gradient(180deg,#fffdf8,#fdf0e4);box-shadow:0 16px 30px -14px rgba(0,0,0,.6)}
  .x-n.in .pp{transform:translateY(130px) scale(.4) rotate(-5deg);opacity:0}
  .x-n .pw{position:relative;z-index:2;width:44%;margin-top:14px;aspect-ratio:1;border-radius:24px;overflow:hidden;box-shadow:0 26px 50px -20px rgba(0,0,0,.75)}
  .x-n .pw img{position:absolute!important;inset:0;width:100%!important;height:100%!important;object-fit:cover!important;transform:scale(1.22)}
  .x-n button{margin-top:16px!important;min-height:46px;padding:0 24px;border:0;border-radius:99px;cursor:pointer;font-size:13px;font-weight:700;color:#3a0d24;background:linear-gradient(120deg,#d9a873,#f3d9b4 40%,#e4b07f 70%,#cf8f79)}
  .x-n p{margin:8px 0 0!important;min-height:22px;font:400 13.5px/1.6 Montserrat,sans-serif!important;color:#fbe3ec!important;text-align:center}
  .step .media .frame.x-f{container-type:inline-size}
  .buddy img{object-fit:cover!important}
  @media (max-width:760px){
    .hero blockquote{font-size:24px}
    .step .frame.x-f{aspect-ratio:auto!important;height:auto!important}
    .x-b{aspect-ratio:1;height:auto}.x-b b{font-size:32px}.x-b span{font-size:14px}
    .x-p .pr{flex:none;height:128px}.x-p .pr b{font-size:13px}
    .x-p .nm{grid-template-columns:1fr;gap:10px;padding:14px 16px 46px}
    .x-g{height:auto;padding:16px 12px 48px;gap:14px}.x-g .cs{grid-template-columns:1fr;gap:10px}
    .x-g .cd{height:122px;min-height:0}.x-g .cd>span{padding:8px 12px}.x-g .cd.on{transform:rotateX(180deg)}.x-g .fr{transform:rotateX(180deg)}
    .x-g .bk{flex-direction:row!important;gap:4px}.x-g .bk img{width:76px!important}.x-g em{font-size:20px}.x-g q{font-size:17px;line-height:1.16}.x-g small{margin-bottom:4px}
    .x-n{height:auto;padding:18px 14px 46px}.x-n textarea{height:112px;font-size:19px!important;padding:12px 14px}.x-n .pw{width:58%}.x-n button{padding:0 16px;font-size:12.5px}
    .buddy{display:block!important}.buddy>*+*{margin-top:12px}
  }
  @media (prefers-reduced-motion:reduce){.x-pond *,.x-b *,.x-g *,.x-n *{animation:none!important;transition:none!important}}
  `;

  function norm(t) { return t.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim(); }
  function swap(root, a, b) {
    var w = document.createTreeWalker(root, 4), n, na = norm(a);
    while ((n = w.nextNode())) { var v = norm(n.data); if (v && v.indexOf(na) > -1) { n.data = n.data.replace(/\S[\s\S]*\S|\S/, function () { return v.replace(na, b); }); return true; } }
    return false;
  }
  /* replace an item's words, keeping its icon */
  function put(e, t) {
    var w = document.createTreeWalker(e, 4), n, best = null;
    while ((n = w.nextNode())) if (n.data.trim() && (!best || n.data.trim().length > best.data.trim().length)) best = n;
    if (!best) return false; best.data = t; return true;
  }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function frame(step, cls, h) { var f = step.querySelector('.media .frame'); f.className = 'frame x-f ' + cls; f.innerHTML = h; return f; }

  function here() { return location.pathname.indexOf(PATH) > -1; }
  function dress(sr) {
    if (!here()) { var old = sr.querySelector('#x-css'); if (old) old.remove(); return false; }
    var root = sr.querySelector('.bleed'); if (!root || root.dataset.sc || !root.querySelector('.steps') || !root.querySelector('.price')) return false;
    root.dataset.sc = '1';
    if (!sr.querySelector('#x-css')) { var st = document.createElement('style'); st.id = 'x-css'; st.textContent = CSS; sr.appendChild(st); }
    var steps = root.querySelectorAll('.step'), missed = [];
    if (ES) ES_WORDS.forEach(function (w) {
      var m = w[0].match(/^(\d) (.*)$/), e = m ? steps[+m[1] - 1].querySelector(m[2]) : root.querySelector(w[0]);
      if (!e || !put(e, w[1])) missed.push(w[0]);
    }), swap(steps[2], 'meditación y respiración', 'respirar juntos');
    else WORDS.forEach(function (w) {
      var s = w[0].split(':'), hosts = s[1] ? [steps[+s[1] - 1]] : [].slice.call(root.querySelectorAll(s[0]));
      if (!hosts.some(function (h) { return h && swap(h, w[1], w[2]); })) missed.push(w[1].slice(0, 40));
    });
    window.__scMissed = missed;

    /* cover */
    var cover = root.querySelector('.cover'), hero = root.querySelector('.hero');
    cover.innerHTML = '<canvas class="x-stars"></canvas><div class="x-pond" aria-hidden="true"><i></i><i></i><img class="m" src="' + IMG + 'deco-sacred-gold.png" alt=""><div><img class="k k1" src="' + IMG + 'deco-koi-gold.png" alt=""><img class="k k2" src="' + IMG + 'deco-koi-gold.png" alt=""></div></div>';
    function fit() {
      var top = root.getBoundingClientRect().top, h = hero.getBoundingClientRect(), t = root.querySelector('h1').getBoundingClientRect(), pond = cover.querySelector('.x-pond');
      if (!h.height) return;
      cover.style.setProperty('--xh', Math.round(h.bottom - top + (window.innerWidth > 760 ? 190 : 130)) + 'px');
      cover.style.setProperty('--xt', Math.round((t.top + t.bottom) / 2 - top - pond.offsetHeight / 2) + 'px');
    }
    fit(); setTimeout(fit, 600); setTimeout(fit, 2500); window.addEventListener('resize', fit);
    stars(cover.querySelector('canvas'));

    pillows(steps[1]); breath(steps[2]); game(steps[3]); note(steps[4]);
    [].forEach.call(steps[4].querySelectorAll('.buddy img'), function (i, k) { i.removeAttribute('srcset'); i.src = IMG + (k ? 'pillow-hearts-green.jpg' : 'pillow-hearts-pink.jpg'); i.alt = ''; });

    /* two real pillow designs in the collections, as on the checkout */
    var grid = root.querySelector('.coll .grid'), fig = grid && grid.querySelector('figure');
    if (fig) [['Pink', 'Hearts', 'pink'], ['Green', 'Hearts', 'green']].forEach(function (c, k) {
      var f = k ? fig.cloneNode(true) : fig, im = f.querySelector('img');
      im.removeAttribute('srcset'); im.src = IMG + 'pillow-hearts-' + c[2] + '.jpg'; im.alt = c[0] + ' Hearts pillow'; f.setAttribute('aria-label', c[0] + ' Hearts Collection');
      if (ES) swap(f, k ? 'Corazones rosas' : 'Corazones de colores', k ? 'Corazones verdes' : 'Corazones rosas'); else swap(f, k ? 'Pink Hearts' : 'Colorful Hearts', c[0] + ' ' + c[1]); if (k) grid.appendChild(f);
    });

    /* questions */
    var faq = root.querySelector('.faq'), ds = [].slice.call(faq.querySelectorAll('details'));
    FAQ.forEach(function (q, i) {
      if (!q) return; var d = ds[i]; if (!d) { d = ds[1].cloneNode(true); d.open = false; ds[ds.length - 1].after(d); ds.push(d); }
      var s = d.querySelector('summary'), old = s.textContent.trim(); swap(s, old, q[0]); d.querySelector('p').textContent = q[1];
    });
    return true;
  }

  function stars(cv) {
    var x = cv.getContext('2d'), st = [], on = false, W = 0, H = 0;
    function size() { W = cv.offsetWidth; H = cv.offsetHeight; if (!W) return; var d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); st = []; for (var i = 0; i < W * H / 6500; i++) st.push([Math.random() * W, Math.random() * H, Math.random() * 1.3 + .3, Math.random() * 6.3, Math.random() < .3]); draw(0); }
    function draw(t) { x.clearRect(0, 0, W, H); st.forEach(function (s) { x.globalAlpha = .3 + .5 * Math.abs(Math.sin(t / 1900 + s[3])); x.fillStyle = s[4] ? '#e9c79a' : '#ffe9f1'; x.beginPath(); x.arc(s[0], s[1], s[2], 0, 6.3); x.fill(); }); }
    function loop(t) { if (!on || !cv.isConnected) return; draw(t); requestAnimationFrame(loop); }
    size(); if (window.ResizeObserver) new ResizeObserver(size).observe(cv);
    if (!STILL) new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } on = v; }).observe(cv);
  }

  function pillows(step) {
    var f = frame(step, 'x-p', '<div class="pr"><div><img src="' + IMG + 'pillow-hearts-pink.jpg" alt="White pillow with a row of pink hearts"><b>' + U.you + '</b></div><div><img src="' + IMG + 'pillow-hearts-green.jpg" alt="White pillow with a row of green hearts"><b>' + U.love + '</b></div></div><div class="nm"><label>' + U.yn + '<input maxlength="10" autocomplete="off"></label><label>' + U.pn + '<input maxlength="10" autocomplete="off"></label></div>');
    var b = f.querySelectorAll('.pr b'), def = [b[0].textContent, b[1].textContent];
    [].forEach.call(f.querySelectorAll('input'), function (i, k) { i.addEventListener('input', function () { b[k].textContent = i.value.trim() || def[k]; }); });
  }

  /* one 4-7-8 round per tap */
  function breath(step) {
    var f = frame(step, '', '<button type="button" class="x-b"><img src="' + IMG + 'deco-sacred-gold.png" alt=""><i></i><i></i><span aria-live="polite"><b>' + U.br + '</b><u style="text-decoration:none">' + U.tap + '</u></span></button>');
    var o = f.querySelectorAll('i'), a = f.querySelector('b'), c = f.querySelector('u'), tm = null;
    function orb(d, s) { [].forEach.call(o, function (e) { e.style.transitionDuration = d + 's'; e.style.transform = s ? 'scale(' + s + ')' : ''; }); }
    function phase(l) {
      if (!l.length) { a.textContent = U.good; c.textContent = U.again; tm = null; return; }
      var n = l[0][1]; a.textContent = l[0][0]; if (l[0][2]) orb(n, l[0][2]);
      (function tick() { c.textContent = n; var last = n-- <= 1; tm = setTimeout(last ? function () { phase(l.slice(1)); } : tick, 1000); })();
    }
    f.querySelector('button').addEventListener('click', function () {
      if (tm) { clearTimeout(tm); tm = null; orb(1); a.textContent = U.br; c.textContent = U.tap; return; }
      phase([[U.inn, 4, 1.32], [U.hold, 7, 0], [U.out, 8, .82]]);
    });
  }

  function game(step) {
    var f = frame(step, '', '<div class="x-g"><div class="cs"></div><button type="button" class="dl">' + U.deal + '</button></div>'), box = f.querySelector('.cs'), round = 0;
    function deal() {
      box.innerHTML = ''; DECK.forEach(function (d) {
        var q = d[1][round % d[1].length], c = el('<button type="button" class="cd"><span class="bk"><img src="' + IMG + 'deco-koi-gold.png" alt=""><em>' + d[0] + '</em></span><span class="fr"><small>' + d[0] + '</small><q>' + q + '</q></span></button>');
        c.setAttribute('aria-label', d[0] + U.turn);
        c.addEventListener('click', function () { var on = c.classList.toggle('on'); c.setAttribute('aria-label', on ? d[0] + ': ' + q : d[0] + U.turn); });
        box.appendChild(c);
      });
      if (!STILL) setTimeout(function () { if (box.firstChild) box.firstChild.click(); }, 900);
    }
    deal(); f.querySelector('.dl').addEventListener('click', function () { round++; deal(); });
  }

  function note(step) {
    var f = frame(step, '', '<div class="x-n"><div class="pp"><textarea maxlength="90" aria-label="' + U.write + '">' + U.note + '</textarea></div><div class="pw"><img src="' + IMG + 'pillow-hearts-pink.jpg" alt=""></div><button type="button">' + U.hide + '</button><p aria-live="polite"></p></div>');
    var n = f.querySelector('.x-n'), b = f.querySelector('button'), t = f.querySelector('textarea'), p = f.querySelector('p');
    b.addEventListener('click', function () { var i = n.classList.toggle('in'); t.disabled = i; b.textContent = i ? U.more : U.hide; p.textContent = i ? U.hid : ''; });
  }

  /* start() is called on load, and again by the Wix loader when she comes back through the site's menu */
  var wait = null, watched = [];
  function look() {
    if (!here()) { clearInterval(wait); wait = null; return false; }
    var h = document.querySelector('#PAGES_CONTAINER wix-default-custom-element,#PAGES_CONTAINER ritual-sequence'), sr = h && h.shadowRoot;
    if (!sr || (!dress(sr) && !sr.querySelector('.bleed[data-sc]'))) return false;
    if (watched.indexOf(sr) < 0) {
      watched.push(sr);
      /* the element may draw itself again (for example when Wix sets an attribute) */
      new MutationObserver(function () { dress(sr); }).observe(sr, { childList: true, subtree: true });
    }
    return true;
  }
  function start() {
    var fast = 0; clearInterval(wait);
    /* quick at first, then a slow watch: Wix can replace the whole element after loading (it does on /es) */
    wait = setInterval(function () {
      if (look() && ++fast > 50 && wait) { clearInterval(wait); wait = setInterval(look, 400); }
    }, 40);
  }
  window.MMSacred = { start: start };
  start();
})();
