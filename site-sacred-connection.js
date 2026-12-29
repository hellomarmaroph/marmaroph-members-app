/* marmaroph.com · Sacred Connection ritual page.
   Loaded by the Wix site on /homewellnessthemes/sacred-connection-wellness-theme and drawn inside the
   Marmaroph page element, under the site's own header and above its footer.
   White background like every website ritual page; magenta, burgundy and gold come from the ritual itself.
   Everything here describes what the ritual in marmaroph-ritual-sacred-connection.html really does. */
(function () {
  'use strict';
  var PATH = 'sacred-connection-wellness-theme';
  var me = document.currentScript && document.currentScript.src || '';
  var BASE = (me && me.indexOf('site-sacred-connection.js') > -1) ? me.split('site-sacred-connection.js')[0] : 'https://app.marmaroph.com/';
  var BUY = 'https://app.marmaroph.com/checkout.html?ritual=sacred-connection';
  var ROOM = 'https://static.wixstatic.com/media/00228e_072ce5217ec64a71aa9958e2cb10680d~mv2.jpg/v1/fill/w_1000,h_1000,q_85/room.jpg';
  var STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Real questions from the Pillow Game (sc-game-cards.js) */
  var DECK = [
    ['Their language', [
      'Which words from me would you like to hear more often?',
      'Which 15 minutes of your day would you most like to share with me?',
      'Which task, if I took it off your plate, would feel like love?',
      'What small thing could I bring home that would show I was thinking of you?'
    ]],
    ['Your language', [
      'When do you most need a hug but don’t ask for one?',
      'What kind words did you grow up hearing, or missing?',
      'What’s one small ritual you’d like us to keep every week?',
      'What kind of help do you find hard to ask for?'
    ]],
    ['The two of you', [
      'What’s something about you that you wish I understood better?',
      'When did you feel closest to me this year?',
      'What dream of yours could I support more?',
      'Which part of our story are you most proud of?'
    ]]
  ];
  var TERMS = { '1m': [19, 'Monthly', 'per month', ''], '3m': [52, '3 months', 'every 3 months', 'Save $5'], '6m': [98, '6 months', 'every 6 months', 'Save $16'], '12m': [182, '1 year', 'per year', 'Save $46'] };

  var CSS = `
  .sc{--ink:#3a0d24;--body:#5b4350;--mag:#a3195b;--burg:#5a0f2e;--deep:#22061a;--gold:#b8894f;--gold2:#e9c79a;--blush:#fdf3f6;
    position:relative;background:#fff;color:var(--body);font:400 16px/1.75 Montserrat,system-ui,sans-serif;overflow:hidden;text-align:left;-webkit-font-smoothing:antialiased}
  .sc *,.sc *:before,.sc *:after{box-sizing:border-box}
  .sc p{margin:0}.sc img{display:block;max-width:100%}
  .sc button,.sc input,.sc textarea{font:inherit;color:inherit}
  .sc :focus-visible{outline:3px solid var(--mag);outline-offset:3px}
  .sc .w{max-width:1120px;margin:0 auto;padding:0 28px}
  .sc h1,.sc h2,.sc h3,.sc .it{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;margin:0;text-wrap:balance}
  .sc h2{font-size:clamp(36px,4.6vw,54px);line-height:1.08;color:var(--ink)}
  .sc h3{font-size:clamp(30px,3.4vw,42px);line-height:1.12;color:var(--ink)}
  .sc .lead{margin:18px auto 0;max-width:600px}
  .sc .c{text-align:center}
  .sc .btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 32px;border:0;border-radius:999px;cursor:pointer;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;transition:transform .3s,box-shadow .3s,background-position .6s}
  .sc .btn:hover{transform:translateY(-2px)}
  .sc .gold{color:#3a0d24;background:linear-gradient(120deg,#d9a873,#f3d9b4 40%,#e4b07f 70%,#cf8f79);background-size:180% 100%;box-shadow:0 16px 34px -14px rgba(34,6,26,.65)}
  .sc .gold:hover{background-position:100% 0}
  .sc .ghost{color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.42);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
  .sc .wine{color:#fff;background:linear-gradient(120deg,#5a0f2e,#a3195b);box-shadow:0 14px 28px -14px rgba(90,15,46,.8)}

  /* hero */
  .sc .hero{position:relative;color:#fff;background:radial-gradient(90% 70% at 78% 40%,#7d1650 0%,rgba(125,22,80,0) 70%),linear-gradient(180deg,#22061a 0%,#4a0d33 52%,#6a1340 78%);padding:calc(var(--top,0px) + 76px) 0 190px}
  .sc .hero:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:170px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.55) 55%,#fff)}
  .sc .sky{position:absolute;inset:0;width:100%;height:100%}
  .sc .hg{position:relative;z-index:2;display:grid;grid-template-columns:1.05fr .95fr;gap:32px;align-items:center}
  .sc h1{font-size:clamp(54px,7.4vw,96px);line-height:.98;padding:.04em 0 .12em;background:linear-gradient(100deg,#fbe9d2,#e9c79a 45%,#f0a9bf);-webkit-background-clip:text;background-clip:text;color:transparent}
  .sc .hero .say{font-size:18px;line-height:1.7;color:rgba(255,240,245,.9);max-width:480px;margin-top:14px}
  .sc .cta{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}
  .sc .fine{margin-top:18px;font-size:13.5px;color:rgba(255,235,242,.8)}
  .sc .pond{position:relative;width:min(100%,500px);aspect-ratio:1;margin:0 auto}
  .sc .pond img{position:absolute}
  .sc .pond .md{inset:0;width:100%;height:100%;object-fit:contain;animation:scSpin 160s linear infinite}
  .sc .pond .ko{inset:0;animation:scSpin 36s linear infinite}
  .sc .pond .k1{width:54%;left:0;top:23%}
  .sc .pond .k2{width:54%;right:0;top:23%;transform:rotate(180deg)}
  .sc .ko{position:absolute}
  .sc .rip{position:absolute;inset:14%;border:1px solid rgba(233,199,154,.4);border-radius:50%;opacity:0;animation:scRip 7s ease-out infinite}
  .sc .rip+.rip{animation-delay:3.5s}
  @keyframes scSpin{to{transform:rotate(360deg)}}
  @keyframes scRip{0%{transform:scale(.35);opacity:0}25%{opacity:.8}100%{transform:scale(1.25);opacity:0}}

  /* familiar */
  .sc .fam{position:relative;padding:36px 0 110px}
  .sc .fl{position:absolute;pointer-events:none;animation:scSway 9s ease-in-out infinite alternate;transform-origin:50% 100%}
  @keyframes scSway{from{transform:rotate(-2.5deg)}to{transform:rotate(3deg)}}
  .sc .fam ul{list-style:none;margin:0 auto;padding:0;max-width:760px;text-align:center}
  .sc .fam li{font:italic 500 clamp(25px,3vw,34px)/1.35 "Cormorant Garamond",Georgia,serif;color:var(--burg);padding:9px 0}
  .sc .fam p{max-width:600px;margin:26px auto 0;text-align:center}

  /* evening */
  .sc .eve{padding:0 0 60px;position:relative}
  .sc .step{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center;padding:62px 0;position:relative}
  .sc .step:nth-child(even) .vis{order:2}
  .sc .num{display:flex;align-items:center;gap:12px;font-size:13.5px;font-weight:600;color:var(--mag);margin-bottom:12px}
  .sc .num b{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:italic 500 21px/1 "Cormorant Garamond",serif;color:var(--gold2);background:linear-gradient(150deg,#8a174f,#3a0d24)}
  .sc .step p.t{margin-top:16px;max-width:460px}
  .sc .do{margin-top:14px;font-size:14px;color:#8a6b7a;max-width:460px}
  .sc .vis{position:relative;min-width:0}
  .sc .frame{position:relative;border-radius:28px;overflow:hidden;box-shadow:0 34px 70px -34px rgba(90,15,46,.55)}
  .sc .night{color:#fff;background:radial-gradient(80% 60% at 50% 20%,#7d1650,rgba(125,22,80,0)),linear-gradient(180deg,#4a0d33,#22061a)}

  .sc .ba{aspect-ratio:1;background:#d9d2cf;touch-action:pan-y;cursor:ew-resize;user-select:none;-webkit-user-select:none}
  .sc .ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .sc .ba .bf{filter:grayscale(.85) brightness(.62) contrast(.95);clip-path:inset(0 calc(100% - var(--x,50%)) 0 0)}
  .sc .ba .glow{position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 55%,rgba(255,196,150,.34),rgba(163,25,91,.12));mix-blend-mode:soft-light;clip-path:inset(0 0 0 var(--x,50%))}
  .sc .ba .hd{position:absolute;top:0;bottom:0;left:var(--x,50%);width:2px;margin-left:-1px;background:var(--gold2)}
  .sc .ba .hd:after{content:"⟷";position:absolute;top:50%;left:50%;width:48px;height:48px;margin:-24px;border-radius:50%;display:grid;place-items:center;color:var(--gold2);font-size:19px;background:linear-gradient(150deg,#8a174f,#3a0d24);border:3px solid #fff}
  .sc .ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}
  .sc .ba input:focus-visible~.hd:after{outline:3px solid #fff;outline-offset:3px}
  .sc .ba span{position:absolute;top:16px;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:600;color:#fff;background:rgba(34,6,26,.62)}
  .sc .ba .s1{left:16px}.sc .ba .s2{right:16px;color:var(--burg);background:rgba(255,255,255,.9)}

  .sc .pil{display:grid;grid-template-columns:1fr 1fr;background:#e9e6e4}
  .sc .pil div{position:relative;aspect-ratio:.94;overflow:hidden}
  .sc .pil img{width:100%;height:100%;object-fit:cover;transform:scale(1.12)}
  .sc .pil b{position:absolute;left:18%;right:18%;top:55%;text-align:center;font-weight:500;font-size:clamp(14px,2vw,23px);line-height:1.1;letter-spacing:.06em;text-transform:uppercase;color:#4b4246;overflow:hidden;white-space:nowrap}
  .sc .nm{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}
  .sc .nm label{font-size:13px;font-weight:500}
  .sc .nm input{display:block;width:100%;height:48px;margin-top:5px;padding:0 16px;border-radius:14px;border:1px solid #e3cbd6;background:#fff;font-size:16px;color:var(--ink)}

  .sc .br{aspect-ratio:1;display:grid;place-items:center;text-align:center;border:0;width:100%;cursor:pointer;padding:0;color:#fff}
  .sc .br .md{position:absolute;inset:4%;width:92%;height:92%;object-fit:contain;opacity:.55;animation:scSpin 160s linear infinite}
  .sc .br .o{position:absolute;width:42%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,214,190,.85),rgba(214,72,128,.62) 55%,rgba(90,15,46,.3));box-shadow:0 0 70px rgba(232,122,160,.55);transform:scale(.82);transition:transform 1s ease-in-out}
  .sc .br .o.b{mix-blend-mode:screen;background:radial-gradient(circle at 60% 30%,rgba(243,217,180,.8),rgba(184,115,79,.5) 60%,transparent)}
  .sc .br .o.a{margin-right:20%}.sc .br .o.b{margin-left:20%}
  .sc .br .tx{position:relative;z-index:2;text-shadow:0 2px 14px rgba(34,6,26,.7)}
  .sc .br .tx b{display:block;font:italic 500 40px/1.1 "Cormorant Garamond",serif}
  .sc .br .tx i{display:block;font-style:normal;font-size:14px;margin-top:6px;color:rgba(255,240,245,.92)}

  .sc .game{padding:30px 24px 26px}
  .sc .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;perspective:1200px}
  .sc .cd{position:relative;height:250px;border:0;background:none;padding:0;cursor:pointer;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
  .sc .cd.on{transform:rotateY(180deg)}
  .sc .cd>span{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px 12px}
  .sc .cd .bk{border:1px solid rgba(233,199,154,.55);background:linear-gradient(160deg,#8a174f,#4a0d33)}
  .sc .cd .bk img{width:92%;opacity:.95}
  .sc .cd .bk em{font:italic 500 19px/1.15 "Cormorant Garamond",serif;color:var(--gold2);margin-top:6px}
  .sc .cd .fr{transform:rotateY(180deg);background:linear-gradient(170deg,#fffaf5,#fbe9ee);color:var(--ink)}
  .sc .cd .fr small{font-size:12px;font-weight:600;color:var(--mag);margin-bottom:10px}
  .sc .cd .fr q{quotes:none;font:italic 500 19px/1.25 "Cormorant Garamond",serif}
  .sc .game .r{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-top:20px;font-size:13.5px;color:rgba(255,235,242,.88)}
  .sc .game .r button{flex:none;min-height:44px;padding:0 20px;border-radius:99px;border:1px solid rgba(233,199,154,.6);background:rgba(255,255,255,.06);color:var(--gold2);font-size:13px;font-weight:600;cursor:pointer}

  .sc .note{padding:28px 26px 30px;min-height:430px;display:flex;flex-direction:column;align-items:center}
  .sc .paper{width:100%;max-width:330px;transition:transform 1.1s cubic-bezier(.5,0,.2,1),opacity .5s .75s;position:relative;z-index:1}
  .sc .paper textarea{display:block;width:100%;height:122px;resize:none;border:0;border-radius:4px;padding:16px 18px;font:italic 500 21px/1.35 "Cormorant Garamond",serif;color:var(--ink);background:linear-gradient(180deg,#fffdf8,#fdf0e4);box-shadow:0 16px 30px -14px rgba(0,0,0,.6)}
  .sc .note.in .paper{transform:translateY(150px) scale(.42) rotate(-5deg);opacity:0}
  .sc .pw{position:relative;z-index:2;width:62%;max-width:240px;margin-top:20px;border-radius:26px;overflow:hidden;box-shadow:0 26px 50px -20px rgba(0,0,0,.75)}
  .sc .pw img{transform:scale(1.22)}
  .sc .note .btn{margin-top:20px;padding:0 26px;min-height:48px}
  .sc .note .st{margin-top:14px;font-size:14px;min-height:24px;color:rgba(255,235,242,.9);text-align:center}

  /* two phones */
  .sc .two{position:relative;padding:112px 0;background:linear-gradient(180deg,#fff,var(--blush) 22%,var(--blush) 78%,#fff)}
  .sc .two .g{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
  .sc .ph2{display:flex;justify-content:center;gap:20px}
  .sc .ph{width:min(46%,222px);aspect-ratio:.49;border-radius:34px;border:7px solid #2a1420;overflow:hidden;position:relative;color:#fff;text-align:center;padding:26px 13px;display:flex;flex-direction:column;align-items:center;box-shadow:0 34px 60px -30px rgba(90,15,46,.7)}
  .sc .ph:first-child{transform:translateY(-16px) rotate(-3deg)}.sc .ph:last-child{transform:translateY(16px) rotate(3deg)}
  .sc .ph .hi{font:italic 500 23px/1.1 "Cormorant Garamond",serif;color:var(--gold2)}
  .sc .ph .q{flex:1;width:100%;margin:16px 0 12px;border-radius:16px;background:linear-gradient(170deg,#fffaf5,#fbe9ee);color:var(--ink);display:grid;place-items:center;padding:12px;font:italic 500 18px/1.22 "Cormorant Garamond",serif;transition:transform .55s,opacity .4s}
  .sc .ph .q.sw{transform:rotateY(90deg);opacity:.3}
  .sc .ph .d{font-size:12px;color:rgba(255,235,242,.88)}
  .sc .how{list-style:none;padding:0;margin:26px 0 0;counter-reset:h}
  .sc .how li{counter-increment:h;position:relative;padding:0 0 20px 54px}
  .sc .how li:before{content:counter(h);position:absolute;left:0;top:-3px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font:italic 500 20px/1 "Cormorant Garamond",serif;color:#fff;background:linear-gradient(150deg,#c43a78,#5a0f2e)}
  .sc .how li:not(:last-child):after{content:"";position:absolute;left:17.5px;top:38px;bottom:6px;width:1px;background:#e3b9cb}
  .sc .how b{color:var(--ink);font-weight:600}

  /* research */
  .sc .sci{padding:96px 0 100px}
  .sc .sci dl{margin:44px 0 0;display:grid;grid-template-columns:repeat(3,1fr);gap:40px}
  .sc .sci dt{font:italic 500 27px/1.18 "Cormorant Garamond",serif;color:var(--burg)}
  .sc .sci dd{margin:12px 0 0;font-size:15px}
  .sc .sci cite{display:block;margin-top:10px;font-style:normal;font-size:13px;color:#8a6b7a}
  .sc .sci .nb{margin:40px auto 0;max-width:680px;font-size:14px;text-align:center;color:#7a5d6b}

  /* price */
  .sc .buy{position:relative;color:#fff;padding:92px 0;background:radial-gradient(70% 60% at 20% 20%,#7d1650,rgba(125,22,80,0)),linear-gradient(160deg,#4a0d33,#22061a)}
  .sc .buy .g{position:relative;z-index:2;display:grid;grid-template-columns:1.05fr .95fr;gap:64px;align-items:center}
  .sc .buy h2{color:#fbe9d2}
  .sc .buy .inc{list-style:none;margin:26px 0 0;padding:0}
  .sc .buy .inc li{padding:9px 0 9px 32px;position:relative;color:rgba(255,240,245,.92)}
  .sc .buy .inc li:before{content:"♥";position:absolute;left:2px;color:#f0a9bf}
  .sc .pc{border-radius:30px;padding:34px 30px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);text-align:center}
  .sc .pc .amt{font:italic 500 78px/1 "Cormorant Garamond",serif;color:var(--gold2);font-variant-numeric:lining-nums}
  .sc .pc .per{font-size:15px}
  .sc .tm{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:24px 0 18px}
  .sc .tm button{min-height:62px;border-radius:16px;border:1px solid rgba(255,255,255,.24);background:transparent;color:#fff;cursor:pointer;font-size:14px;font-weight:600;line-height:1.35}
  .sc .tm small{display:block;font-weight:400;font-size:12.5px;color:rgba(255,235,242,.82)}
  .sc .tm button[aria-checked=true]{background:rgba(233,199,154,.2);border-color:var(--gold2)}
  .sc .pc .btn{width:100%}
  .sc .pc .sm{font-size:13px;line-height:1.6;color:rgba(255,235,242,.84);margin-top:16px}

  /* questions */
  .sc .faq{padding:100px 0 84px}
  .sc .faq .l{max-width:760px;margin:36px auto 0}
  .sc details{border-bottom:1px solid #efd9e2}
  .sc summary{list-style:none;cursor:pointer;padding:20px 44px 20px 0;position:relative;font-weight:600;color:var(--ink)}
  .sc summary::-webkit-details-marker{display:none}
  .sc summary:after{content:"+";position:absolute;right:6px;top:13px;font:400 27px/1.4 "Cormorant Garamond",serif;color:var(--mag);transition:transform .3s}
  .sc details[open] summary:after{transform:rotate(45deg)}
  .sc details p{padding:0 40px 22px 0}
  .sc .end{padding:0 0 110px;text-align:center}
  .sc .end p{margin:0 0 26px;font:italic 500 clamp(27px,3.4vw,40px)/1.25 "Cormorant Garamond",serif;color:var(--burg)}
  .sc .end a.more{display:inline-block;margin-top:22px;padding:10px;color:var(--mag);font-size:14px;text-underline-offset:4px}

  .sc .rv{opacity:0;transform:translateY(26px);transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1)}
  .sc .rv.on{opacity:1;transform:none}

  @media (max-width:860px){
    .sc .w{padding:0 20px}
    .sc .hero{padding:calc(var(--top,0px) + 34px) 0 150px;text-align:center}
    .sc .hg,.sc .step,.sc .two .g,.sc .buy .g{grid-template-columns:1fr;gap:34px}
    .sc .pond{width:min(80%,330px);order:-1;margin-bottom:-16px}
    .sc .hero .say{margin-left:auto;margin-right:auto;font-size:16px}
    .sc .cta{justify-content:center}.sc .cta .btn{width:100%;max-width:340px}
    .sc .step{padding:38px 0}.sc .step:nth-child(even) .vis{order:0}
    .sc .step p.t,.sc .do{max-width:none}
    .sc .fam{padding:58px 0 92px}
    .sc .fl{width:104px!important}.sc .fl:first-child{top:-46px!important;left:-34px!important}.sc .fl+.fl{bottom:14px!important;right:-30px!important}
    .sc .game{padding:22px 14px 20px}.sc .cards{gap:8px}
    .sc .cd{height:236px}.sc .cd>span{padding:10px 7px}.sc .cd .fr q{font-size:16.5px;line-height:1.18}.sc .cd .fr small{font-size:11.5px;margin-bottom:6px}.sc .cd .bk em{font-size:17px}
    .sc .two{padding:80px 0}.sc .sci{padding:66px 0 76px}.sc .sci dl{grid-template-columns:1fr;gap:30px}
    .sc .buy{padding:70px 0}.sc .faq{padding:74px 0 60px}
    .sc .note{padding:22px 18px 26px}
  }
  @media (prefers-reduced-motion:reduce){.sc *,.sc *:before,.sc *:after{animation:none!important;transition:none!important}.sc .rv{opacity:1;transform:none}}
  `;

  function html() {
    var b = BASE + 'img/';
    return `
  <section class="hero">
    <canvas class="sky" aria-hidden="true"></canvas>
    <div class="w hg">
      <div>
        <h1>Sacred Connection</h1>
        <p class="say">A 10 to 15 minute evening ritual for couples. Two pillows, a few breaths holding hands, and a card game that gets you talking about each other again.</p>
        <div class="cta"><a class="btn gold" data-buy href="${BUY}">Start this ritual</a><a class="btn ghost" data-go="eve" href="#evening">See an evening</a></div>
        <p class="fine">$19 a month for the first 100 women. Your partner joins free.</p>
      </div>
      <div class="pond" aria-hidden="true"><i class="rip"></i><i class="rip"></i><img class="md" src="${b}deco-sacred-gold.png" alt=""><div class="ko"><img class="k1" src="${b}deco-koi-gold.png" alt=""><img class="k2" src="${b}deco-koi-gold.png" alt=""></div></div>
    </div>
  </section>

  <section class="fam"><img class="fl" style="width:210px;left:-46px;top:30px" src="${b}hydrangea.png" alt=""><img class="fl" style="width:200px;right:-40px;bottom:0;animation-delay:-4s" src="${b}boug.png" alt="">
    <div class="w rv"><ul><li>You share a bed, a calendar and a Wi‑Fi password.</li><li>Most of what you say is logistics.</li><li>You miss each other on the same sofa.</li></ul>
    <p>You don’t need a weekend away to find each other again. You need a small place and a few minutes, every evening, that belong to the two of you.</p></div>
  </section>

  <section class="eve" data-sec="eve"><div class="w">
    <div class="c rv"><h2>One evening, from the first breath to the last note</h2><p class="lead">Five steps, always in the same order. Try them here.</p></div>
    <div>
      <article class="step rv"><div class="vis"><div class="frame ba"><img src="${ROOM}" alt="A calm bedroom with two name pillows on the bed"><div class="glow"></div><img class="bf" src="${ROOM}" alt=""><input type="range" min="4" max="96" value="50" aria-label="Compare the room before and after"><div class="hd"></div><span class="s1">Before</span><span class="s2">After</span></div></div>
        <div><div class="num"><b>1</b>Space</div><h3>Your connection nook</h3><p class="t">One corner where you sit face to face: soft light, no screens, nothing to fix. Upload a photo and the Sanctuary Analyzer shows you what to move, add or take away.</p><p class="do">Drag across the photo.</p></div></article>

      <article class="step rv"><div class="vis"><div class="frame pil"><div><img src="${b}pillow-hearts-pink.jpg" alt="White pillow with a row of pink hearts"><b data-n="a">You</b></div><div><img src="${b}pillow-hearts-green.jpg" alt="White pillow with a row of green hearts"><b data-n="b">Your love</b></div></div>
          <div class="nm"><label>Your name<input data-in="a" maxlength="10" autocomplete="off"></label><label>Your partner’s name<input data-in="b" maxlength="10" autocomplete="off"></label></div></div>
        <div><div class="num"><b>2</b>Symbolism</div><h3>Two pillows, one promise</h3><p class="t">Two, on purpose: two whole people, each with a life of their own, who choose to sit close. You sit on them to play, and at night they keep your notes.</p><p class="do">Any two pillows at home work. The set with your names is an optional extra at checkout (US shipping only).</p></div></article>

      <article class="step rv"><div class="vis"><button type="button" class="frame night br"><img class="md" src="${b}deco-sacred-gold.png" alt=""><i class="o a"></i><i class="o b"></i><span class="tx" aria-live="polite"><b>Breathe</b><i>Tap to begin</i></span></button></div>
        <div><div class="num"><b>3</b>Grounding</div><h3>Breathe, holding hands</h3><p class="t">Face to face, hands together: in for 4, hold for 7, out for 8. Three rounds. A stressed body hears criticism in a neutral sentence. A calm one can listen.</p><p class="do">Tap the circle and try one round with them now.</p></div></article>

      <article class="step rv"><div class="vis"><div class="frame night game"><div class="cards"></div><div class="r"><span>Turn over tonight’s three cards</span><button type="button" data-deal>Deal again</button></div></div></div>
        <div><div class="num"><b>4</b>Sense</div><h3>The Pillow Game</h3><p class="t">On the first night you each discover your love language and your Enneagram type. After that, three cards an evening: one in their language, one in yours, one about the two of you. You write your answers on paper and read them to each other.</p><p class="do">Fears, dreams, childhood, money, the funny ones and the spicy ones.</p></div></article>

      <article class="step rv"><div class="vis"><div class="frame night note"><div class="paper"><textarea maxlength="110" aria-label="Write a note for your partner">I loved how you laughed at dinner tonight.</textarea></div><div class="pw"><img src="${b}pillow-hearts-pink.jpg" alt=""></div><button type="button" class="btn gold" data-hide>Hide it in their pillow</button><p class="st" aria-live="polite"></p></div></div>
        <div><div class="num"><b>5</b>Share</div><h3>The pillow note</h3><p class="t">Before you sleep, you each write one thing you love, fold it, and slip it inside the other’s pillow. They find it when they wake up.</p><p class="t">After 30 evenings there’s a dinner with other couples who did the ritual the same month. You only pay for your own meal.</p></div></article>
    </div></div>
  </section>

  <section class="two"><div class="w g">
    <div class="rv"><h2>One membership. Two phones. Your partner joins free.</h2>
      <ol class="how"><li><b>You start the ritual</b> and get a private invite link.</li><li><b>Your partner opens it</b> and creates a free account. Only Sacred Connection unlocks for them.</li><li><b>You play in sync.</b> The same cards appear on both phones, and you each see what the other answered.</li></ol></div>
    <div class="ph2 rv" aria-hidden="true"><div class="ph night"><div class="hi">Hi, beautiful</div><div class="q"></div><div class="d">Night 1 of 30</div></div><div class="ph night"><div class="hi">Hi, handsome</div><div class="q"></div><div class="d">Night 1 of 30</div></div></div>
  </div></section>

  <section class="sci"><div class="w rv"><h2 class="c">Why small evenings work</h2>
    <dl><div><dt>Holding hands calms the brain</dt><dd>When women held their husband’s hand, their brains reacted less to a threat. The happier the marriage, the stronger the effect.</dd><cite>Coan, Schaefer &amp; Davidson, 2006</cite></div>
    <div><dt>Closeness is made of small moments</dt><dd>How partners answer each other’s little bids for attention during the day is linked to how much warmth they keep in a disagreement.</dd><cite>Driver &amp; Gottman, 2004</cite></div>
    <div><dt>Love lands when it’s understood</dt><dd>The game draws on two books couples already love, so you have words for what each of you needs.</dd><cite>The 5 Love Languages, Gary Chapman. The Road Back to You, Ian Morgan Cron &amp; Suzanne Stabile</cite></div></dl>
    <p class="nb">Love languages and the Enneagram are here to start conversations, not to label anyone. Sacred Connection is a connection practice, not couples therapy. If there is fear, control or harm in your relationship, please reach out to a professional or a local helpline.</p></div>
  </section>

  <section class="buy"><canvas class="sky" aria-hidden="true"></canvas><div class="w g">
    <div class="rv"><h2>Give the two of you thirty evenings</h2><ul class="inc"><li>The full Sacred Connection ritual, all five steps</li><li>The Pillow Game, played in sync on both phones</li><li>Your couple profile: love languages, Enneagram and where you match</li><li>The Sanctuary Analyzer for your connection nook</li><li>Free access for your partner</li></ul></div>
    <div class="pc rv"><div class="amt"></div><div class="per"></div><div class="tm" role="radiogroup" aria-label="Membership length"></div><a class="btn gold" data-buy href="${BUY}">Start this ritual</a><p class="sm"></p></div>
  </div></section>

  <section class="faq" data-sec="faq"><div class="w"><h2 class="c rv">Before you begin</h2><div class="l rv">
    <details><summary>Does my partner have to pay?</summary><p>No. You invite them with your own link and their account is free. It opens this ritual only. The link works once, for one partner.</p></details>
    <details><summary>What if my partner isn’t into this kind of thing?</summary><p>Start with the cards. There’s no meditation and nobody has to share a feeling on cue. It’s two pillows, three questions, and about ten minutes.</p></details>
    <details><summary>What about nights when we’re apart?</summary><p>Choose “Apart tonight” in the game. It’s made for travel, late shifts and long distance.</p></details>
    <details><summary>Do we need to buy the pillows?</summary><p>No. Use two pillows you already have. The set with your names is optional: $42 for the two, added at checkout, shipped within the USA only.</p></details>
    <details><summary>Is this couples therapy?</summary><p>No. It’s a daily practice for couples who want to feel close again. If you’re going through something heavier, a couples therapist is the right person, and the ritual can sit beside that work.</p></details>
    <details><summary>Can I cancel?</summary><p>Yes, anytime. Longer plans are billed upfront and renew automatically until you cancel.</p></details>
  </div></div></section>

  <section class="end"><div class="w rv"><p>Tonight, put two pillows on the floor.</p><a class="btn wine" data-buy href="${BUY}">Start this ritual</a><br><a class="more" href="https://www.marmaroph.com/homewellnessrituals">See all rituals</a></div></section>`;
  }

  function wire(r) {
    var $ = function (q) { return r.querySelector(q); }, $$ = function (q) { return [].slice.call(r.querySelectorAll(q)); };

    /* reveal on scroll */
    var rv = $$('.rv');
    if (!('IntersectionObserver' in window) || STILL) rv.forEach(function (e) { e.classList.add('on'); });
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); rv.forEach(function (e) { io.observe(e); }); }

    $$('[data-go]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); $('[data-sec=' + a.dataset.go + ']').scrollIntoView({ behavior: STILL ? 'auto' : 'smooth' }); }); });

    /* night sky: slow twinkling gold and rose stars, only drawn while visible */
    $$('.sky').forEach(function (cv) {
      var x = cv.getContext('2d'), st = [], on = false, W = 0, H = 0;
      function size() { W = cv.offsetWidth; H = cv.offsetHeight; if (!W) return; var d = Math.min(2, window.devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); st = []; for (var i = 0; i < W * H / 6500; i++) st.push([Math.random() * W, Math.random() * H, Math.random() * 1.3 + .3, Math.random() * 6.3, Math.random() < .3]); draw(0); }
      function draw(t) { x.clearRect(0, 0, W, H); st.forEach(function (s) { x.globalAlpha = .3 + .5 * Math.abs(Math.sin(t / 1900 + s[3])); x.fillStyle = s[4] ? '#e9c79a' : '#ffe9f1'; x.beginPath(); x.arc(s[0], s[1], s[2], 0, 6.3); x.fill(); }); }
      function loop(t) { if (!on || !cv.isConnected) return; draw(t); requestAnimationFrame(loop); }
      size(); window.addEventListener('resize', size);
      if (!STILL && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !W) size(); if (v && !on) { on = true; requestAnimationFrame(loop); } on = v; }).observe(cv);
    });

    /* before / after */
    var ba = $('.ba'); ba.querySelector('input').addEventListener('input', function () { ba.style.setProperty('--x', this.value + '%'); });

    /* names on the pillows */
    $$('[data-in]').forEach(function (i) { var out = $('[data-n=' + i.dataset.in + ']'), def = out.textContent; i.addEventListener('input', function () { out.textContent = i.value.trim() || def; }); });

    /* 4-7-8 breathing, one round per tap */
    var br = $('.br'), orbs = $$('.br .o'), t1 = br.querySelector('.tx b'), t2 = br.querySelector('.tx i'), tm = null;
    function phase(list) {
      if (!list.length) { t1.textContent = 'Good'; t2.textContent = 'Tap for another round'; tm = null; return; }
      var p = list[0], n = p[1]; t1.textContent = p[0];
      orbs.forEach(function (o) { if (p[2]) { o.style.transitionDuration = p[1] + 's'; o.style.transform = 'scale(' + p[2] + ')'; } });
      (function tick() { t2.textContent = n; if (n-- <= 1) tm = setTimeout(function () { phase(list.slice(1)); }, 1000); else tm = setTimeout(tick, 1000); })();
    }
    br.addEventListener('click', function () {
      if (tm) { clearTimeout(tm); tm = null; orbs.forEach(function (o) { o.style.transitionDuration = '1s'; o.style.transform = ''; }); t1.textContent = 'Breathe'; t2.textContent = 'Tap to begin'; return; }
      phase([['Breathe in', 4, 1.32], ['Hold', 7, 0], ['Breathe out', 8, .82]]);
    });

    /* tonight's cards */
    var box = $('.cards'), round = 0;
    function deal() {
      box.innerHTML = ''; DECK.forEach(function (d) {
        var c = document.createElement('button'), q = d[1][round % d[1].length]; c.type = 'button'; c.className = 'cd'; c.setAttribute('aria-label', d[0] + '. Turn the card');
        c.innerHTML = '<span class="bk"><img src="' + BASE + 'img/deco-koi-gold.png" alt=""><em>' + d[0] + '</em></span><span class="fr"><small>' + d[0] + '</small><q>' + q + '</q></span>';
        c.addEventListener('click', function () { var on = c.classList.toggle('on'); c.setAttribute('aria-label', on ? d[0] + ': ' + q : d[0] + '. Turn the card'); });
        box.appendChild(c);
      });
    }
    deal(); $('[data-deal]').addEventListener('click', function () { round++; deal(); });

    /* the pillow note */
    var note = $('.note'), hb = $('[data-hide]'), st = $('.note .st'), ta = note.querySelector('textarea');
    hb.addEventListener('click', function () { var i = note.classList.toggle('in'); ta.disabled = i; hb.textContent = i ? 'Write another' : 'Hide it in their pillow'; st.textContent = i ? 'Hidden. They’ll find it in the morning.' : ''; });

    /* both phones turn the same card */
    var qs = $$('.ph .q'), k = 0, all = DECK[2][1];
    function put() { qs.forEach(function (q) { q.textContent = all[k % all.length]; }); } put();
    if (!STILL) var iv = setInterval(function () { if (!r.isConnected) return clearInterval(iv); qs.forEach(function (q) { q.classList.add('sw'); }); setTimeout(function () { k++; put(); qs.forEach(function (q) { q.classList.remove('sw'); }); }, 520); }, 4600);

    /* membership length */
    var term = '1m', tb = $('.tm');
    Object.keys(TERMS).forEach(function (key) { var x = TERMS[key], b = document.createElement('button'); b.type = 'button'; b.dataset.k = key; b.setAttribute('role', 'radio'); b.innerHTML = x[1] + '<small>$' + x[0] + (x[3] ? ' · ' + x[3] : '') + '</small>'; b.addEventListener('click', function () { term = key; price(); }); tb.appendChild(b); });
    tb.addEventListener('keydown', function (e) { var ks = Object.keys(TERMS), d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); term = ks[(ks.indexOf(term) + d + ks.length) % ks.length]; price(); tb.querySelector('[data-k="' + term + '"]').focus(); });
    function price() {
      var x = TERMS[term]; $('.amt').textContent = '$' + x[0]; $('.per').textContent = x[2];
      $$('.tm button').forEach(function (b) { var s = b.dataset.k === term; b.setAttribute('aria-checked', s); b.tabIndex = s ? 0 : -1; });
      $('.pc .sm').textContent = (term === '1m' ? 'Billed monthly.' : 'Billed upfront, renews automatically.') + ' Cancel anytime. Founding price for the first 100 women, yours to keep for as long as you stay. If you don’t feel a shift after your first consistent practice, we’ll work with you until you do, or refund your first month.';
      var ref = ''; try { ref = localStorage.getItem('mm_ref') || ''; } catch (e) {}
      $$('[data-buy]').forEach(function (a) { a.href = BUY + '&term=' + term + (ref ? '&ref=' + encodeURIComponent(ref) : ''); });
    }
    price();
  }

  function mount(host, top) {
    if (host.querySelector('.sc')) return;
    var s = document.createElement('style'); s.textContent = CSS;
    var r = document.createElement('div'); r.className = 'sc'; r.style.setProperty('--top', (top || 0) + 'px'); r.innerHTML = html();
    host.appendChild(s); host.appendChild(r); wire(r); return r;
  }
  window.MMSacredConnection = { mount: mount };

  /* On marmaroph.com: take the place of the old Sacred Connection content inside the page element */
  if (location.pathname.indexOf(PATH) === -1) return;
  var tries = 0, wait = setInterval(function () {
    if (++tries > 200) return clearInterval(wait);
    var el = document.querySelector('#PAGES_CONTAINER wix-default-custom-element,#PAGES_CONTAINER ritual-sequence'), sr = el && el.shadowRoot, old = sr && sr.querySelector('.bleed');
    if (!old) return; clearInterval(wait);
    function put() {
      var o = sr.querySelector('.bleed:not([data-sc])'); if (o) o.style.display = 'none';
      if (sr.querySelector('[data-sc]')) return;
      /* own shadow root: the page element's styles and ours never mix */
      var b = document.createElement('div'); b.className = 'bleed'; b.dataset.sc = '1'; sr.appendChild(b);
      mount(b.attachShadow({ mode: 'open' }), window.innerWidth > 760 ? 124 : 20);
    }
    put(); new MutationObserver(put).observe(sr, { childList: true });
  }, 100);
})();
