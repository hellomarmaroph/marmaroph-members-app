/* Marmaroph · Talk to a sister (step 1: stories)
   Two leopardesses side by side, like two sisters, under a sphere of golden light. Each heart is a feeling: ivory relief until a woman writes there, then it takes the glossy colour of the hearts in My System.
   Adds itself to Home ("Need to talk?") and to Ritual Sisters (the Talk tab). Backend: wix-velo/backend/talkFunctions.txt */
(function () {
  var TK_API = 'https://www.marmaroph.com/_functions';
  var ES = window.MM_LANG === 'es';
  function L(en, es) { return ES ? es : en; }
  function H(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  var TOPICS = [['alone', L('Feeling alone', 'Me siento sola')], ['lost', L('Feeling lost', 'Me siento perdida')], ['love', L('Love', 'Amor')], ['family', L('Family', 'Familia')], ['money', L('Money', 'Dinero')], ['work', L('Work', 'Trabajo')], ['body', L('My body', 'Mi cuerpo')], ['unsure', L("I don't know", 'No sé')], ['mine', L('My stories', 'Mis historias')]];
  var NAME = {}; TOPICS.forEach(function (t) { NAME[t[0]] = t[1]; });
  var NEEDS = [['listen', L('Just listen', 'Solo escúchame')], ['advice', L('Give me advice', 'Dame un consejo')], ['company', L('Keep me company', 'Acompáñame')]];
  var WANT = { listen: L('She wants to be heard', 'Quiere que la escuchen'), advice: L('She would love advice', 'Le gustaría un consejo'), company: L('She would love company', 'Le gustaría compañía') };
  var AGES = ['20s', '30s', '40s', '50s', '60s'];
  function age(a) { return a ? L('In her ' + a, 'De ' + parseInt(a, 10) + ' y tantos') : L('A sister', 'Una hermana'); }
  var CARE = /suicid|kill(ing)? myself|end(ing)? my life|want to die|wanna die|better off dead|don.?t want to (live|be here|be alive|wake up)|hurt(ing)? myself|self.?harm|cut(ting)? myself|overdose|he (hits|hit|beats|beat|chokes|choked) me|afraid (of him|he will)|quitarme la vida|matarme|quiero morir|no quiero (vivir|despertar|seguir viviendo)|hacerme da[nñ]o|cortarme|me (pega|golpea|peg[oó]|golpe[oó])|le tengo miedo/i;
  var CONTACT = /https?:\/\/|www\.|[^\s@]+@[^\s@]+\.[a-z]{2,}|(?:\+?\d[\s().-]*){8,}|(^|\s)@[a-z0-9_.]{3,}/i;
  var SEEN = 'mm_talk_seen';
  var S = { view: '', topic: '', list: [], i: 0, draft: { text: '', topic: '', need: 'listen', age: '' }, house: null, back: 'house' }, root = null, seq = 0;

  function mid() { return (typeof memberData !== 'undefined' && memberData && memberData.memberId) || ''; }
  function isPartner() { try { return (JSON.parse(localStorage.getItem('sc_couple') || '{}') || {}).role === 'b'; } catch (e) { return false; } }
  function read(r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) { var e = new Error(d.error || 'server'); e.code = d.error || 'server'; throw e; } if (d.access === false) { var x = new Error('locked'); x.code = 'locked'; throw x; } return d; }); }
  function get(url) { return fetch(url, { cache: 'no-store' }).then(read); }
  function post(url, b) { b.memberId = mid(); return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b) }).then(read); }
  function q() { return '?memberId=' + encodeURIComponent(mid()); }
  function why(e) {
    if (e && e.code === 'contact') return L('Please leave out phone numbers, links and usernames. It keeps everyone safe.', 'No incluyas teléfonos, enlaces ni usuarios. Así nos cuidamos todas.');
    if (e && e.code === 'many') return L("You've written a lot today. Come back tomorrow, or write to a sister who answered you.", 'Hoy has escrito mucho. Vuelve mañana, o escríbele a una hermana que te respondió.');
    if (e && e.code === 'gone') return L('This story is no longer here.', 'Esta historia ya no está aquí.');
    return L("It wasn't sent. Your words are still here, please try again.", 'No se envió. Tus palabras siguen aquí, inténtalo de nuevo.');
  }

  var css = '\
.tk{--e:linear-gradient(120deg,#044147,#0a6b72);--g:linear-gradient(120deg,#f3d48e,#c9965f);position:fixed;inset:0;z-index:9200;background:#f1eae2;color:#0c3338;font-family:var(--fb,Montserrat,sans-serif);opacity:0;visibility:hidden;transition:opacity .6s,visibility .6s;overflow:hidden}\
.tk.on{opacity:1;visibility:visible}\
.tk *{box-sizing:border-box}\
.tk button,.tk a{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}\
.tk :focus-visible{outline:2px solid #0a6b72;outline-offset:3px}\
.tk-in{position:relative;width:100%;max-width:520px;height:100%;margin:0 auto;overflow:hidden}\
.tk-bg{position:absolute;inset:0;overflow:hidden}\
.tk-bg img{position:absolute;left:0;bottom:-82px;width:100%;height:auto;transform:translateY(var(--dy,0));transition:transform 1.4s cubic-bezier(.5,.05,.2,1);-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 22%);mask-image:linear-gradient(180deg,transparent 0,#000 22%)}\
.tk-bg:before{content:"";position:absolute;inset:0;background:radial-gradient(70% 34% at 15% 12%,rgba(190,222,238,.5),transparent),radial-gradient(70% 34% at 92% 28%,rgba(248,212,205,.5),transparent)}\
.tk-bg canvas{position:absolute;left:0;top:0;width:100%;height:100%;transition:opacity .8s}\
.tk-s{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .7s,visibility .7s}\
.tk-s.on{opacity:1;visibility:visible}\
.tk h2,.tk-say,.tk textarea{font-family:var(--fh,"Cormorant Garamond",serif);font-style:italic;font-weight:500}\
.tk h2{margin:0;font-size:clamp(35px,10.4vw,44px);line-height:1.02;letter-spacing:.01em;color:#0c3338;text-wrap:balance}\
.tk h2:after{content:"";display:block;width:46px;height:1px;margin:12px auto 0;background:linear-gradient(90deg,transparent,#b4935f,transparent)}\
.tk-x{position:absolute;z-index:5;top:calc(env(safe-area-inset-top,0px) + 12px);left:12px;width:46px;height:46px;border-radius:50%;border:1px solid #fff;background:linear-gradient(145deg,#fdf9f4,#ece3d8);box-shadow:4px 6px 14px rgba(120,96,64,.2),-3px -3px 8px rgba(255,255,255,.9);color:#0a4a50;display:flex;align-items:center;justify-content:center;padding:0}\
.tk-x.r{left:auto;right:12px}\
.tk-gold{position:relative;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:60px;border:0;border-radius:30px;padding:8px 20px;background:var(--e);color:#fffaf0;font-size:16px;font-weight:600;text-decoration:none;box-shadow:0 18px 34px -14px rgba(4,65,71,.75),inset 0 1px 0 rgba(255,255,255,.22);transition:transform .2s}\
.tk-gold svg{color:#f3d48e}\
.tk-gold:after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(243,212,142,.4),transparent);animation:tkShine 5.5s ease-in-out infinite}\
@keyframes tkShine{0%,55%{left:-60%}100%{left:130%}}\
.tk-gold:active{transform:scale(.98)}.tk-gold[disabled]{opacity:.45}\
.tk-line{min-height:56px;border-radius:28px;border:1px solid #fff;background:linear-gradient(145deg,rgba(255,252,247,.94),rgba(240,231,220,.94));box-shadow:0 14px 28px -16px rgba(120,96,64,.7);color:#0c3338;font-size:15px;font-weight:600;padding:8px 16px;display:flex;align-items:center;justify-content:center;gap:9px;transition:background .4s,color .4s}\
.tk-quiet{min-height:44px;border:0;background:none;color:#0a4a50;font-size:14px;font-weight:600;padding:0 10px}\
.tk-head{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 76px) 24px 0;text-align:center}\
.tk-head p{margin:12px 0 0;font-size:15px;line-height:1.45;color:#3d5558}\
.tk-mine{position:absolute;z-index:5;top:calc(env(safe-area-inset-top,0px) + 12px);right:12px;height:46px;border-radius:24px;border:1px solid #fff;background:linear-gradient(145deg,#fdf9f4,#ece3d8);box-shadow:4px 6px 14px rgba(120,96,64,.2),-3px -3px 8px rgba(255,255,255,.9);color:#0c3338;font-size:14px;font-weight:600;padding:0 18px;display:flex;align-items:center;gap:8px}\
.tk-mine u{min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:var(--g);color:#03292d;font-size:13px;line-height:22px;text-decoration:none}\
.tk-sky{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 186px);height:min(372px,calc(100% - 470px))}\
.tk-h{position:absolute;width:112px;height:100px;margin:-36px 0 0 -56px;border:0;background:none;padding:0;color:#0c3338;font-size:14px;font-weight:600;line-height:1.2;text-shadow:0 0 8px #f5efe8,0 0 3px #f5efe8;animation:tkFloat 7s ease-in-out infinite;transition:transform .9s cubic-bezier(.6,.02,.2,1),opacity .5s}\
.tk-h .hp{display:block;width:68px;height:64px;margin:0 auto 5px;overflow:visible;filter:drop-shadow(3px 5px 6px rgba(120,96,64,.34)) drop-shadow(-2px -2px 3px #fff)}\
.tk-h.lit .hp{animation:tkBeat 4.2s ease-in-out infinite}\
.tk-h.new .hp{animation:tkBloom 3s ease-out both}\
.tk-h:nth-child(3n){animation-delay:-2.4s}.tk-h:nth-child(3n+1){animation-delay:-4.6s}\
@keyframes tkFloat{0%,100%{margin-top:-36px}50%{margin-top:-42px}}\
@keyframes tkBeat{0%,100%{filter:drop-shadow(0 5px 9px var(--d))}50%{filter:drop-shadow(0 7px 20px var(--d))}}\
@keyframes tkBloom{0%{transform:scale(.4);filter:brightness(1.6) drop-shadow(0 0 0 var(--d))}45%{transform:scale(1.6);filter:brightness(1.12) drop-shadow(0 6px 44px var(--d))}100%{transform:scale(1);filter:drop-shadow(0 6px 14px var(--d))}}\
.tk-toast{position:absolute;z-index:30;left:50%;top:calc(env(safe-area-inset-top,0px) + 136px);transform:translate(-50%,-14px);width:max-content;max-width:86%;padding:15px 24px;border-radius:28px;background:#fffdf9;color:#0c3338;font-size:15px;line-height:1.4;font-weight:600;text-align:center;box-shadow:0 20px 44px -14px rgba(90,66,34,.65);opacity:0;pointer-events:none;transition:opacity .5s,transform .5s}\
.tk-toast.on{opacity:1;transform:translate(-50%,0)}\
.tk-head,.tk-foot{transition:opacity .4s}.tk-s.go .tk-head,.tk-s.go .tk-foot{opacity:0}\
.tk-s.go .tk-h{opacity:0;animation-play-state:paused}\
.tk-s.go .tk-h.me{opacity:1;transform:translate(var(--tx),var(--ty)) scale(1.5);color:transparent;text-shadow:none}\
.tk-foot{position:absolute;left:0;right:0;bottom:0;padding:54px 20px calc(env(safe-area-inset-bottom,0px) + 8px);background:linear-gradient(180deg,rgba(243,236,228,0),rgba(243,236,228,.86) 56%,#f3ece4);text-align:center}\
.tk-mid{position:absolute;left:18px;right:18px;top:calc(env(safe-area-inset-top,0px) + 116px);bottom:322px;display:flex;align-items:center}\
.tk-glass{position:relative;width:100%;max-height:100%;padding:56px 22px 44px;border-radius:34px;border:1px solid #fff;background:radial-gradient(110% 80% at 50% 0,var(--cs),transparent 68%),linear-gradient(160deg,rgba(255,254,251,.93),rgba(250,244,236,.88));box-shadow:0 34px 60px -30px rgba(100,74,40,.6),0 2px 8px rgba(120,96,64,.12);text-align:center;animation:tkRise .9s cubic-bezier(.2,.7,.2,1) both}\
@keyframes tkRise{from{opacity:0;transform:translateY(18px) scale(.98)}}\
.tk-glass .top{position:absolute;left:50%;top:-46px;width:98px;height:93px;margin-left:-49px;animation:tkBeat 4.2s ease-in-out infinite}\
.tk-glass .in{max-height:calc(100vh - 544px);max-height:calc(100dvh - 544px);min-height:90px;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column}\
.tk-glass .in>div{margin:auto 0}\
.tk-say{margin:0;color:#0c3338;line-height:1.24;text-wrap:balance;overflow-wrap:anywhere}\
.tk-who{margin:14px 0 0;font-size:14px;line-height:1.5;color:#7a5427;font-weight:600}\
.tk-top{position:absolute;left:62px;right:62px;top:calc(env(safe-area-inset-top,0px) + 20px);text-align:center;font-family:var(--fh);font-style:italic;font-weight:500;font-size:26px;line-height:30px;color:#0c3338}\
.tk-acts{position:absolute;left:0;right:0;bottom:0;padding:16px 18px calc(env(safe-area-inset-bottom,0px) + 18px);background:linear-gradient(180deg,rgba(243,236,228,0) 20%,rgba(243,236,228,.7) 60%,#f3ece4);display:flex;flex-direction:column;gap:10px}\
.tk-nav{position:absolute;left:50%;bottom:-27px;transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:3px;border-radius:30px;border:1px solid #fff;background:linear-gradient(145deg,#fffdfa,#efe6da);box-shadow:0 14px 28px -12px rgba(90,66,34,.75);font-size:14px;font-weight:600;color:#0c3338;white-space:nowrap}\
.tk-nav span{min-width:52px}\
.tk-nav button{width:48px;height:48px;border-radius:50%;border:0;background:none;color:#0a4a50;display:flex;align-items:center;justify-content:center;padding:0}\
.tk-nav button[disabled]{opacity:.3}\
.tk-line.on{background:linear-gradient(120deg,#fbd9e2,#f0a9bf);border-color:#fff;color:#4a1024}\
.tk-up{position:absolute;bottom:96px;pointer-events:none;animation:tkUp 2.6s cubic-bezier(.2,.6,.3,1) both}\
.tk-up svg{width:100%;height:auto;display:block}\
@keyframes tkUp{0%{opacity:0;transform:scale(.3)}20%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-62vh) scale(1.1) rotate(var(--ro))}}\
.tk-sheet{position:absolute;inset:0;z-index:20;display:flex;align-items:flex-end;background:rgba(74,58,38,.34);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);opacity:0;visibility:hidden;transition:opacity .4s,visibility .4s}\
.tk-sheet.on{opacity:1;visibility:visible}\
.tk-paper{position:relative;width:100%;max-height:92%;overflow-y:auto;padding:30px 20px calc(env(safe-area-inset-bottom,0px) + 20px);border-radius:34px 34px 0 0;color:#0c3338;background:radial-gradient(80% 230px at 8% 0,rgba(190,222,238,.55),transparent),radial-gradient(80% 230px at 96% 0,rgba(248,212,205,.6),transparent),#fbf7f1;box-shadow:0 -20px 50px -20px rgba(90,66,34,.5);transform:translateY(60px);transition:transform .6s cubic-bezier(.2,.8,.2,1)}\
.tk-sheet.on .tk-paper{transform:none}\
.tk-paper.full{height:92%;display:flex;flex-direction:column}\
.tk-paper h2{color:#0c3338;font-size:34px;text-align:center;padding:0 42px}\
.tk-paper h2:after{background:linear-gradient(90deg,transparent,#b4935f,transparent)}\
.tk-paper p{font-size:15px;line-height:1.55;margin:10px 0 0}\
.tk-paper .tk-x{position:absolute;top:18px;right:14px;left:auto}\
.tk textarea{display:block;flex-shrink:0;width:100%;margin:18px 0 0;border:1px solid rgba(176,122,69,.4);border-radius:24px;outline:0;resize:none;padding:18px 20px;color:#0c3338;font-size:24px;line-height:1.4;background:rgba(255,255,255,.86);box-shadow:0 18px 40px -28px rgba(138,100,45,.7)}\
.tk textarea:focus{border-color:#b07a45;box-shadow:0 0 0 4px rgba(243,212,142,.35)}\
.tk textarea::placeholder{color:#66777a;opacity:1}\
.tk .tk-q{margin:20px 0 10px;font-size:15px;font-weight:600;color:#0c3338}\
.tk-pick{display:flex;flex-wrap:wrap;gap:8px}\
.tk-pick button{min-height:46px;padding:8px 16px;border-radius:24px;border:1px solid rgba(4,65,71,.2);background:rgba(255,255,255,.8);color:#0c3338;font-size:14px;font-weight:500;display:flex;align-items:center;gap:8px}\
.tk-pick svg{width:20px;height:19px}\
.tk-pick button[aria-pressed=true]{background:linear-gradient(120deg,#044147,#0a6b72);border-color:#044147;color:#fff}\
.tk-paper .tk-quiet{color:#0a6b72;font-weight:600}\
.tk-paper .tk-line{width:100%}\
.tk .tk-note{font-size:14px;color:#4b6366;text-align:center}\
.tk .tk-err{color:#a3301f;font-weight:600;font-size:14px;line-height:1.5;margin:12px 0 0}\
.tk .tk-err:empty{display:none}\
.tk-rep{padding:16px 18px 6px;margin-bottom:10px;border-radius:24px;border:1px solid rgba(4,65,71,.1);background:rgba(255,255,255,.85);box-shadow:0 14px 34px -28px rgba(4,65,71,.7)}\
.tk-rep .t{font-family:var(--fh,"Cormorant Garamond",serif);font-weight:500;font-size:21px;line-height:1.35;color:#0c3338;overflow-wrap:anywhere}\
.tk-rep .w{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:#80592b;font-weight:500}\
.tk-help{border-radius:24px;border:1px solid rgba(4,65,71,.12);padding:18px;margin-top:12px;background:rgba(255,255,255,.88)}\
.tk-help b{font-size:16px;color:#0c3338}.tk-help .tk-gold,.tk-help .tk-line{margin-top:10px;text-decoration:none}\
.tk-pill{position:relative;display:inline-flex;align-items:center;gap:12px;margin-top:22px;min-height:58px;padding:6px 26px 6px 14px;border:1px solid #fff;border-radius:32px;background:linear-gradient(120deg,rgba(255,255,255,.92),rgba(255,250,238,.74));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#044147;font-family:var(--fb,Montserrat,sans-serif);font-size:16px;font-weight:600;text-shadow:none;box-shadow:0 14px 34px -10px rgba(138,100,45,.5);cursor:pointer}\
.tk-pill svg{width:36px;height:34px;--c:#f3b7c6;animation:tkBeat 4.2s ease-in-out infinite}\
.sis .buddy-card.tk-card{cursor:pointer;padding:26px 20px 20px;border-color:#fff !important;background:#f1eae2 url(img/talk-sisters.jpg) 50% 100%/100% auto no-repeat !important;box-shadow:0 26px 50px -24px #000 !important}\
.tk-card .hs{position:relative;height:86px;margin:0 auto 10px;max-width:270px}\
.tk-card .hs svg{position:absolute;animation:tkFloat2 6s ease-in-out infinite}\
@keyframes tkFloat2{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}\
.sis .buddy-card.tk-card h4{font-size:35px;line-height:1.05;margin:0;color:#0c3338 !important}\
.sis .buddy-card.tk-card p{margin:8px auto 250px;max-width:260px;font-size:14px;line-height:1.55;font-weight:500;color:#3d5558 !important}\
.tk-card .tk-gold{--e:linear-gradient(120deg,#044147,#0a6b72);font-family:var(--fb);cursor:pointer}\
.sis .cm-tabs.tk4 .cm-glide{width:calc((100% - 8px)/4)}\
.sis .cm-tabs.tk4{max-width:400px}.sis .cm-tabs.tk4 .cm-tab-btn{font-size:11.5px;letter-spacing:0}\
.cm-tabs.tk4[data-on=talk] .cm-glide{transform:translateX(100%)}.cm-tabs.tk4[data-on=circles] .cm-glide{transform:translateX(200%)}.cm-tabs.tk4[data-on=celebrations] .cm-glide{transform:translateX(300%)}\
@media (max-height:740px){.tk-bg img{bottom:-120px}.tk-h{font-size:13px}.tk-head{padding-top:calc(env(safe-area-inset-top,0px) + 58px)}.tk-head h2{font-size:33px}.tk-sky{top:calc(env(safe-area-inset-top,0px) + 176px);height:calc(100% - 390px)}.tk-h .hp{width:54px;height:51px}.tk-foot{padding-top:24px}.tk-mid{top:calc(env(safe-area-inset-top,0px) + 100px);bottom:214px}.tk-glass{padding-top:48px}.tk-glass .in{max-height:calc(100vh - 420px)}}\
@media (prefers-reduced-motion:reduce){.tk *,.tk *:after,.tk-pill *,.tk-card *{animation:none !important;transition:none !important}}';

  // the same glossy heart as the ritual planets: white, soft, deep; ivory paper relief when nobody has written yet
  var COL = { alone: ['#4f9fb0', '#c6ebee'], lost: ['#7b5bc4', '#c9adf2'], love: ['#c4577a', '#f6bccd'], family: ['#c9684c', '#f9cfb4'], money: ['#b07a45', '#f3d48e'], work: ['#2f86a8', '#a8dcef'], body: ['#2a8f62', '#a6e8c2'], unsure: ['#8fa3a8', '#eef3f2'], mine: ['#b07a45', '#f3d48e'] };
  var HP = 'M50 88C24 68 7 51 7 31 7 17 17 8 29 8c9 0 17 5 21 13 4-8 12-13 21-13 12 0 22 9 22 23 0 20-17 37-43 57Z', uid = 0;
  function heart(t, on, extra) {
    var c = COL[t], id = 'tkg' + (++uid);
    return '<svg class="hp" viewBox="0 0 100 94" aria-hidden="true"' + (extra || '') + '>' + (on === false
      ? '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf9"/><stop offset="1" stop-color="#e6dacb"/></linearGradient></defs><path d="' + HP + '" fill="url(#' + id + ')" stroke="#fffaf2" stroke-width="2"/><path d="M50 76C32 60 19 47 19 33 19 25 24 20 31 20" fill="none" stroke="#cdb996" stroke-opacity=".55" stroke-width="1.600" stroke-linecap="round"/>'
      : '<defs><radialGradient id="' + id + '" cx=".32" cy=".26" r=".86"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[0] + '"/></radialGradient></defs><path d="' + HP + '" fill="url(#' + id + ')"/><path d="M16 33c0-9 6-16 14-17" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>') + '</svg>';
  }

  var ICO = { x: '<path d="M6 6l12 12M18 6L6 18"/>', b: '<path d="M15 5l-7 7 7 7"/>', n: '<path d="M9 5l7 7-7 7"/>', m: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>', p: '<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500 4 20Z"/>' };
  function ico(k) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + '</svg>'; }
  function $(s) { return root.querySelector(s); }
  function btn(cls, act, label, extra) { return '<button type="button" class="' + cls + '" data-a="' + act + '"' + (extra || '') + '>' + label + '</button>'; }

  function build() {
    root = document.createElement('div'); root.className = 'tk'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', L('Talk to a sister', 'Habla con una hermana'));
    var P = [[18, 7], [50, 0], [82, 7], [34, 35], [66, 35], [83, 64], [50, 69], [17, 64]];
    var hs = TOPICS.slice(0, 8).map(function (t, i) { return '<button type="button" class="tk-h" data-a="room" data-t="' + t[0] + '" style="left:' + P[i][0] + '%;top:' + (P[i][1] + 9) + '%;--c:' + COL[t[0]][1] + ';--d:' + COL[t[0]][0] + '99"></button>'; }).join('');
    root.innerHTML = '<div class="tk-in"><div class="tk-bg"><img src="img/talk-sisters.jpg" alt=""><canvas aria-hidden="true"></canvas></div>'
      + '<section class="tk-s" data-v="house"><div class="tk-head"><h2>' + L('Talk to a sister', 'Habla con una hermana') + '</h2><p>' + L('Real women, any hour.<br>What is it about today?', 'Mujeres reales, a cualquier hora.<br>¿De qué se trata hoy?') + '</p></div>'
      + '<div class="tk-sky">' + hs + '</div>'
      + btn('tk-x', 'close', ico('x'), ' aria-label="' + L('Close', 'Cerrar') + '"') + '<button type="button" class="tk-mine" data-a="room" data-t="mine"></button>'
      + '<div class="tk-foot">' + btn('tk-gold', 'write', ico('p') + L('Write how I feel', 'Escribir cómo me siento')) + btn('tk-quiet', 'help', L('Urgent help or therapy', 'Ayuda urgente o terapia')) + '</div></section>'
      + '<section class="tk-s" data-v="room">' + btn('tk-x', 'house', ico('b'), ' aria-label="' + L('Back', 'Volver') + '"') + '<div class="tk-top"></div><div class="tk-more"></div><div class="tk-mid" aria-live="polite"></div><div class="tk-acts"></div></section>'
      + '<div class="tk-sheet"><div class="tk-paper"></div></div></div>';
    document.body.appendChild(root);
    root.addEventListener('click', click);
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if ($('.tk-sheet').classList.contains('on')) sheet(null); else if (S.view === 'room') show('house'); else close(); } });
    window.addEventListener('popstate', function () { if (!root.classList.contains('on')) return; if ($('.tk-sheet').classList.contains('on')) { keep(); sheet(null); mark(); } else if (S.view === 'room') { show('house'); mark(); } else close(true); });
  }
  // a slow sphere of golden light behind the hearts
  function sky() {
    var c = $('.tk-bg canvas'), x = c.getContext('2d'), still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, P = [], N = 230, big = [], a = 0, last = 0;
    for (var i = 0; i < N; i++) { var y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), t = i * 2.39996; P.push([r * Math.cos(t), y, r * Math.sin(t), i % 11 === 0 ? 2.1 : .5 + (i * 7 % 5) * .17]); if (i % 11 === 0) big.push(i); }
    function draw(now) {
      if (root.classList.contains('on')) { requestAnimationFrame(draw); } else { sky.run = false; return; }
      if (now - last < 32 || document.hidden) return; last = now; if (!still) a += .0024;
      var b = c.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), W = b.width, h = b.height; if (!W) return;
      if (c.width !== Math.round(W * d) || c.height !== Math.round(h * d)) { c.width = Math.round(W * d); c.height = Math.round(h * d); }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, h);
      var R = Math.min(W * .47, 215), cx = W / 2, cy = h * .425, dim = S.view === 'house' ? 1 : .5, q = P.map(function (p) { var X = p[0] * Math.cos(a) + p[2] * Math.sin(a), Z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [cx + X * R, cy + (p[1] * .96 - Z * .2) * R, Z]; });
      var g = x.createRadialGradient(cx, cy, 10, cx, cy, R * 1.25); g.addColorStop(0, 'rgba(255,253,247,.95)'); g.addColorStop(.7, 'rgba(255,246,224,.6)'); g.addColorStop(1, 'rgba(255,246,224,0)'); x.fillStyle = g; x.fillRect(0, 0, W, h);
      x.lineWidth = .8; big.forEach(function (i, k) { for (var m = k + 1; m < big.length; m++) { var u = q[i], v = q[big[m]], l = Math.hypot(P[i][0] - P[big[m]][0], P[i][1] - P[big[m]][1], P[i][2] - P[big[m]][2]); if (l < .82) { x.strokeStyle = 'rgba(190,140,70,' + dim * (.1 + .17 * (u[2] + v[2] + 2) / 4) + ')'; x.beginPath(); x.moveTo(u[0], u[1]); x.lineTo(v[0], v[1]); x.stroke(); } } });
      q.forEach(function (p, i) { var f = (p[2] + 1) / 2, s = P[i][3] * (.6 + f * .8), tw = .75 + .25 * Math.sin(now / 700 + i); x.globalAlpha = dim * (.22 + .7 * f) * tw; if (s > 1.5) { var gl = x.createRadialGradient(p[0], p[1], 0, p[0], p[1], s * 5.5); gl.addColorStop(0, '#fffbe9'); gl.addColorStop(.2, 'rgba(243,205,125,.95)'); gl.addColorStop(1, 'rgba(243,205,125,0)'); x.fillStyle = gl; x.beginPath(); x.arc(p[0], p[1], s * 5.5, 0, 6.283); x.fill(); } x.fillStyle = '#c08a45'; x.beginPath(); x.arc(p[0], p[1], s * .8, 0, 6.283); x.fill(); }); x.globalAlpha = 1;
    }
    if (!sky.run) { sky.run = true; requestAnimationFrame(draw); }
  }
  function show(v) { S.view = v; root.querySelectorAll('.tk-s').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-v') === v); }); $('.tk-bg img').style.setProperty('--dy', '0'); if (v === 'house') { $('.tk-s[data-v=house]').classList.remove('go'); loadHouse(); } }
  function sheet(html, full) { var s = $('.tk-sheet'), p = $('.tk-paper'); if (html == null) { s.classList.remove('on'); return; } p.className = 'tk-paper' + (full ? ' full' : ''); p.innerHTML = html; p.scrollTop = 0; s.classList.add('on'); }
  var X_ = function () { return btn('tk-x', 'shut', ico('x'), ' aria-label="' + L('Close', 'Cerrar') + '"'); };

  function open(where) {
    if (!root) build();
    root.classList.add('on'); document.body.style.overflow = 'hidden'; sky(); show('house'); mark();
    if (where === 'write') write();
    setTimeout(function () { var x = $('.tk-s.on .tk-x'); if (x) x.focus({ preventScroll: true }); }, 60);
  }
  function mark() { try { history.pushState({ tk: 1 }, ''); } catch (e) {} }
  function close(fromBack) { keep(); sheet(null); root.classList.remove('on'); document.body.style.overflow = ''; if (!fromBack && history.state && history.state.tk) history.back(); }

  function paintHouse(fresh) {
    var d = S.house || { lit: {} }, unseen = Math.max(0, (d.answers || 0) - seen());
    root.querySelectorAll('.tk-h').forEach(function (w) {
      var t = w.getAttribute('data-t'), on = (d.lit[t] || 0) > 0, key = on + (fresh === t ? '!' : '');
      if (w.getAttribute('data-on') !== key) { w.innerHTML = heart(t, on) + H(NAME[t]); w.setAttribute('data-on', key); }
      w.className = 'tk-h' + (on ? ' lit' : '') + (fresh === t ? ' new' : '');
      w.setAttribute('aria-label', NAME[t] + '. ' + (on ? L('There are stories here', 'Hay historias aquí') : L('No one has written here yet', 'Todavía nadie ha escrito aquí')));
    });
    $('.tk-mine').innerHTML = NAME.mine + (unseen ? '<u aria-label="' + L('New answers', 'Respuestas nuevas') + '">' + unseen + '</u>' : '');
  }
  function seen() { try { return +localStorage.getItem(SEEN + mid()) || 0; } catch (e) { return 0; } }
  function loadHouse(fresh) {
    paintHouse(fresh);
    return get(TK_API + '/talkHouse' + q()).then(function (d) { S.house = d; paintHouse(fresh); pill(); }).catch(function (e) { if (e.code === 'locked') locked(); else oops(function () { loadHouse(fresh); }); });
  }
  function locked() { sheet(X_() + '<h2>' + L('This space is for sisters', 'Este espacio es para las hermanas') + '</h2><p style="text-align:center">' + L('Talk to a sister is a private space for women in the Sanctuary Club, so everyone here is safe.', 'Habla con una hermana es un espacio privado para las mujeres del Sanctuary Club, para que todas estén seguras.') + '</p><div style="height:18px"></div>' + btn('tk-gold', 'club', L('See the Club', 'Ver el Club'))); }
  var again = null;
  function oops(fn) { again = fn; sheet(X_() + '<h2>' + L('We lost the connection', 'Se perdió la conexión') + '</h2><p style="text-align:center">' + L('Nothing was lost. Please try once more.', 'No se perdió nada. Inténtalo una vez más.') + '</p><div style="height:18px"></div>' + btn('tk-gold', 'again', L('Try again', 'Intentar de nuevo'))); }

  function enter(t, el) {
    S.topic = t; S.i = 0; S.list = [];
    var fly = el && el.classList.contains('tk-h');
    if (fly) { var a = el.getBoundingClientRect(), o = $('.tk-in').getBoundingClientRect(); root.querySelectorAll('.tk-h.me').forEach(function (x) { x.classList.remove('me'); }); el.classList.add('me'); el.style.setProperty('--tx', (o.left + o.width / 2 - a.left - a.width / 2) + 'px'); el.style.setProperty('--ty', (o.top + o.height * .2 - a.top - a.height / 2) + 'px'); $('.tk-s[data-v=house]').classList.add('go'); $('.tk-bg img').style.setProperty('--dy', '0'); }
    $('.tk-top').textContent = NAME[t]; $('.tk-mid').innerHTML = ''; $('.tk-more').innerHTML = ''; $('.tk-acts').innerHTML = '';
    var n = ++seq;
    setTimeout(function () { if (n === seq && root.classList.contains('on')) show('room'); }, fly ? 760 : 0);
    if (t === 'mine') { try { localStorage.setItem(SEEN + mid(), (S.house && S.house.answers) || 0); } catch (e) {} pill(); }
    return get(TK_API + '/talkStories' + q() + '&topic=' + t).then(function (d) { if (n !== seq) return; S.list = d.stories; paintStory(); }).catch(function (e) { if (n !== seq) return; if (e.code === 'locked') locked(); else oops(function () { enter(t); }); });
  }
  function paintStory() {
    var s = S.list[S.i], box = $('.tk-mid'), acts = $('.tk-acts'), mine = S.topic === 'mine';
    $('.tk-more').innerHTML = s ? btn('tk-x r', 'more', ico('m'), ' aria-label="' + (s.mine ? L('Delete', 'Borrar') : L('Report', 'Reportar')) + '"') : '';
    if (!s) {
      var none = !S.list.length;
      box.innerHTML = glass(S.topic, !none) + '<p class="tk-say" style="font-size:33px">' + (none ? (mine ? L("You haven't written yet.", 'Todavía no has escrito.') : L('This heart is waiting for its first story.', 'Este corazón espera su primera historia.')) : L("That's everyone for now.", 'Eso es todo por ahora.')) + '</p><p class="tk-who">' + (none ? L('Your line could be the one that helps the next woman write hers.', 'Tu frase puede ayudar a la próxima mujer a escribir la suya.') : L('Would you like to share yours too?', '¿Quieres compartir la tuya también?')) + '</p></div></div></div>';
      acts.innerHTML = btn('tk-gold', 'write', ico('p') + L('Write how I feel', 'Escribir cómo me siento')) + (none ? '' : btn('tk-quiet', 'first', L('Read them again', 'Leerlas otra vez')));
      return;
    }
    var len = s.text.length, z = len < 60 ? 35 : len < 120 ? 30 : len < 220 ? 25 : len < 380 ? 22 : 20;
    var who = s.mine ? L('You wrote this', 'Tú escribiste esto') + ' · ' + NAME[s.topic] : age(s.age) + '<br>' + (WANT[s.need] || '');
    box.innerHTML = glass(s.topic, true) + '<p class="tk-say" style="font-size:' + z + 'px">' + H(s.text) + '</p><p class="tk-who">' + who + '</p></div></div></div>';
    var reads = s.replies ? (s.replies === 1 ? L('Read 1 answer', 'Leer 1 respuesta') : L('Read ' + s.replies + ' answers', 'Leer ' + s.replies + ' respuestas')) : '';
    if (S.list.length) box.querySelector('.tk-glass').insertAdjacentHTML('beforeend', '<div class="tk-nav"><button type="button" data-a="prev" aria-label="' + L('Previous', 'Anterior') + '"' + (S.i ? '' : ' disabled') + '>' + ico('b') + '</button><span>' + (S.i + 1) + ' ' + L('of', 'de') + ' ' + S.list.length + '</span><button type="button" data-a="next" aria-label="' + L('Next', 'Siguiente') + '">' + ico('n') + '</button></div>');
    acts.innerHTML = ''
      + (s.mine ? btn('tk-gold', 'answers', reads || L('No answers yet', 'Aún no hay respuestas'))
        : btn('tk-gold', 'answers', ico('p') + L('Write to her', 'Escríbele')) + btn('tk-line' + (s.been ? ' on' : ''), 'been', L("I've been there", 'Yo también pasé por eso'), ' aria-pressed="' + !!s.been + '"') + (reads ? btn('tk-quiet', 'answers', reads) : ''));
  }
  function glass(t, on) { return '<div class="tk-glass" style="--c:' + COL[t][1] + ';--d:' + COL[t][0] + '99;--cs:' + COL[t][1] + 'b3">' + heart(t, on).replace('class="hp"', 'class="top"') + '<div class="in"><div>'; }
  function been() {
    var s = S.list[S.i], on = !s.been; s.been = on; paintStoryActs(s);
    if (on) for (var k = 0; k < 7; k++) { var w = document.createElement('div'); w.className = 'tk-up'; w.style.cssText = 'left:' + (18 + k * 10) + '%;width:' + (18 + (k * 7) % 20) + 'px;animation-delay:' + (k * 5 % 7) * .09 + 's;--dx:' + ((k % 3) - 1) * 34 + 'px;--ro:' + ((k % 2) ? 14 : -14) + 'deg'; w.innerHTML = heart(['love', 'money', 'lost', 'work', 'love', 'body', 'money'][k], true); $('.tk-s[data-v=room]').appendChild(w); setTimeout(function (x) { x.remove(); }, 3300, w); }
    post(TK_API + '/talkMark', { id: s.id, kind: 'been', on: on }).catch(function () { s.been = !on; paintStoryActs(s); toast(L("It didn't save. Please try again.", 'No se guardó. Inténtalo de nuevo.')); });
  }
  function paintStoryActs(s) { var b = $('.tk-acts [data-a=been]'); if (b && S.list[S.i] === s) { b.classList.toggle('on', s.been); b.setAttribute('aria-pressed', s.been); } }
  function toast(t) { var e = $('.tk-toast'); if (!e) { e = document.createElement('div'); e.className = 'tk-toast'; e.setAttribute('role', 'status'); $('.tk-in').appendChild(e); } e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('on'); }, 4200); }

  function answers() {
    var s = S.list[S.i];
    sheet(X_() + '<h2>' + (s.mine ? L('Your answers', 'Tus respuestas') : L('Write to her', 'Escríbele')) + '</h2><p class="tk-note">' + L('Opening...', 'Abriendo...') + '</p>', true);
    get(TK_API + '/talkStory' + q() + '&id=' + encodeURIComponent(s.id)).then(function (d) {
      if (!d.story) { toast(why({ code: 'gone' })); sheet(null); return; }
      var r = d.replies, st = d.story;
      s.replies = r.length;
      var bc = st.beenCount ? '<p class="tk-note">' + (st.beenCount === 1 ? L("1 sister has been there too.", '1 hermana también pasó por eso.') : L(st.beenCount + ' sisters have been there too.', st.beenCount + ' hermanas también pasaron por eso.')) + '</p>' : '';
      sheet(X_() + '<h2>' + (s.mine ? L('Your answers', 'Tus respuestas') : L('Write to her', 'Escríbele')) + '</h2>' + bc
        + '<div style="flex:1;overflow-y:auto;margin-top:10px">' + (r.length ? r.map(function (x) { return '<div class="tk-rep"><div class="t">' + H(x.text) + '</div><div class="w"><span>' + (x.mine ? L('You', 'Tú') : x.author ? L('She wrote back', 'Ella respondió') : age(x.age)) + '</span>' + btn('tk-quiet', x.mine ? 'del' : 'rep', x.mine ? L('Delete', 'Borrar') : L('Report', 'Reportar'), ' data-id="' + H(x.id) + '"') + '</div></div>'; }).join('')
          : '<p class="tk-note" style="padding:22px 10px">' + (s.mine ? L("No one has answered yet. We'll show it on Home when a sister does.", 'Nadie ha respondido todavía. Te avisaremos en el inicio cuando una hermana lo haga.') : L("Be the first. You don't need the perfect words, just yours.", 'Sé la primera. No necesitas las palabras perfectas, solo las tuyas.')) + '</p>') + '</div>'
        + (s.mine && !r.length ? '' : '<textarea rows="3" maxlength="600" aria-label="' + L('Your message', 'Tu mensaje') + '" placeholder="' + (s.mine ? L('Write back...', 'Responde...') : s.need === 'listen' ? L("I hear you. I've been there when...", 'Te escucho. Yo lo viví cuando...') : L('What helped me was...', 'Lo que a mí me ayudó fue...')) + '"></textarea><p class="tk-err" role="alert"></p><div style="height:14px"></div>' + btn('tk-gold', 'reply', L('Send', 'Enviar'))), true);
    }).catch(function (e) { if (e.code === 'locked') locked(); else oops(answers); });
  }
  function reply(b) {
    var s = S.list[S.i], ta = $('.tk-paper textarea'), t = ta.value.trim(), er = $('.tk-err'); er.textContent = '';
    if (t.length < 2) { ta.focus(); return; } if (CONTACT.test(t)) { er.textContent = why({ code: 'contact' }); return; }
    b.disabled = true;
    post(TK_API + '/talkShare', { storyId: s.id, text: t, age: S.draft.age }).then(function () { if (CARE.test(t)) help(true); else answers(); }).catch(function (e) { b.disabled = false; if (e.code === 'locked') locked(); else er.textContent = why(e); });
  }

  function keep() { var ta = root && $('.tk-paper textarea[data-d]'); if (ta) S.draft.text = ta.value; }
  function write() {
    if (S.view === 'room' && S.topic !== 'mine') S.draft.topic = S.topic;
    var st = [L('I feel alone even though...', 'Me siento sola aunque...'), L("I don't know what to do about...", 'No sé qué hacer con...'), L('Today was hard because...', 'Hoy fue difícil porque...')];
    sheet(X_() + '<h2>' + L('How do you feel?', '¿Cómo te sientes?') + '</h2><p class="tk-note">' + L('One line is enough. It never shows your name or photo.', 'Una frase basta. Nunca muestra tu nombre ni tu foto.') + '</p>'
      + '<textarea data-d rows="6" maxlength="600" style="flex:1;min-height:152px" aria-label="' + L('How do you feel?', '¿Cómo te sientes?') + '" placeholder="' + L('Right now...', 'Ahora mismo...') + '">' + H(S.draft.text) + '</textarea>'
      + '<p class="tk-q">' + L('Need a beginning?', '¿Te ayudo a empezar?') + '</p><div class="tk-pick">' + st.map(function (x) { return btn('', 'start', x); }).join('') + '</div><p class="tk-err" role="alert"></p><div style="height:16px"></div>' + btn('tk-gold', 'next2', L('Continue', 'Continuar')), true);
  }
  function step2(force) {
    keep(); S.draft.text = S.draft.text.trim(); var er = $('.tk-err');
    if (S.draft.text.length < 2) { $('.tk-paper textarea').focus(); return; }
    if (CONTACT.test(S.draft.text)) { er.textContent = why({ code: 'contact' }); return; }
    if (!force && CARE.test(S.draft.text)) { help(true, true); return; }
    var pick = function (k, arr) { return '<div class="tk-pick">' + arr.map(function (x) { return btn('', 'pick', x[1], ' data-k="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (S.draft[k] === x[0]) + '"'); }).join('') + '</div>'; };
    sheet(X_() + '<h2>' + L('Almost there', 'Ya casi') + '</h2><p class="tk-q">' + L('Where do you feel it most?', '¿Dónde lo sientes más?') + '</p>' + pick('topic', TOPICS.slice(0, 8).map(function (t) { return [t[0], heart(t[0], true) + t[1]]; }))
      + '<p class="tk-q">' + L('What would help you?', '¿Qué te ayudaría?') + '</p>' + pick('need', NEEDS)
      + '<p class="tk-q">' + L('Your age, if you like', 'Tu edad, si quieres') + '</p>' + pick('age', AGES.map(function (a) { return [a, ES ? parseInt(a, 10) + '+' : a]; }))
      + '<p class="tk-note" style="margin-top:18px">' + L('Women in the Club can read it. You can delete it anytime. Only the Marmaroph team can see who wrote it, to keep everyone safe.', 'Lo pueden leer las mujeres del Club. Puedes borrarlo cuando quieras. Solo el equipo de Marmaroph puede ver quién lo escribió, para cuidar de todas.') + '</p><p class="tk-err" role="alert"></p><div style="height:14px"></div>'
      + btn('tk-gold', 'share', L('Share with my sisters', 'Compartir con mis hermanas')) + '<div style="text-align:center">' + btn('tk-quiet', 'write2', L('Change my words', 'Cambiar mis palabras')) + '</div>');
  }
  function share(b) {
    var er = $('.tk-err'); if (!S.draft.topic) { er.textContent = L('Choose where you feel it most. "I don\'t know" is a good answer too.', 'Elige dónde lo sientes más. "No sé" también es una buena respuesta.'); return; }
    b.disabled = true; er.textContent = ''; var t = S.draft.topic;
    post(TK_API + '/talkShare', { text: S.draft.text, topic: t, need: S.draft.need, age: S.draft.age }).then(function () {
      S.draft.text = ''; S.draft.topic = ''; sheet(null); seq++;
      if (S.house) { S.house.lit[t] = (S.house.lit[t] || 0) + 1; S.house.mine = (S.house.mine || 0) + 1; }
      S.view = 'house'; root.querySelectorAll('.tk-s').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-v') === 'house'); }); $('.tk-s[data-v=house]').classList.remove('go'); $('.tk-bg img').style.setProperty('--dy', '0'); loadHouse(t);
      toast(L('Your heart is glowing. A sister will see it.', 'Tu corazón está brillando. Una hermana lo verá.'));
    }).catch(function (e) { b.disabled = false; if (e.code === 'locked') locked(); else er.textContent = why(e); });
  }

  function help(soft, mayShare) {
    var hot = function (href, t, c) { return '<a class="' + (c || 'tk-line') + '" href="' + href + '">' + t + '</a>'; };
    sheet(X_() + '<h2>' + (soft ? L('We care about you', 'Nos importas') : L('You deserve more support', 'Mereces más apoyo')) + '</h2>'
      + '<p style="text-align:center">' + (soft ? L('What you wrote sounds heavy. Your sisters can listen, but these people are trained to help right now.', 'Lo que escribiste suena muy pesado. Tus hermanas pueden escucharte, pero estas personas están preparadas para ayudarte ahora.') : L("Sisters can listen, but they aren't trained for an emergency.", 'Las hermanas pueden escuchar, pero no están preparadas para una emergencia.')) + '</p>'
      + '<div class="tk-help"><b>' + L("I'm not safe right now", 'No estoy a salvo ahora') + '</b><p>' + L("You're in danger, or thinking of hurting yourself.", 'Estás en peligro o piensas en hacerte daño.') + '</p>' + hot('tel:988', L('Call 988 (US, 24 hours)', 'Llama al 988 (EE. UU., 24 horas, marca 2)'), 'tk-gold') + hot(ES ? 'sms:988?&body=AYUDA' : 'sms:988', L('Text 988', 'Escribe AYUDA al 988')) + '<p>' + L('In immediate danger? Call 911 in the US, or your local emergency number.', '¿Peligro inmediato? Llama al 911 en EE. UU. o al número de emergencias de tu país.') + '</p></div>'
      + '<div class="tk-help"><b>' + L("I'm afraid of someone at home", 'Le tengo miedo a alguien en casa') + '</b>' + hot('tel:18007997233', L('Call 1-800-799-7233 (US)', 'Llama al 1-800-799-7233 (EE. UU.)')) + hot('sms:88788?&body=START', L('Text START to 88788', 'Escribe START al 88788')) + '</div>'
      + '<div class="tk-help"><b>' + L("I'm in another country", 'Estoy en otro país') + '</b><a class="tk-line" href="https://findahelpline.com" target="_blank" rel="noopener">' + L('Find a helpline near me', 'Buscar una línea de ayuda cerca') + '</a></div>'
      + '<div class="tk-help"><b>' + L("It's been heavy for a while", 'Lleva tiempo pesándome') + '</b><p>' + L("A therapist can help in ways a sister can't, and you can have both. Your doctor or health insurance can help you find a licensed therapist near you.", 'Una terapeuta puede ayudarte de formas que una hermana no puede, y puedes tener ambas. Tu médico o tu seguro pueden ayudarte a encontrar una terapeuta con licencia cerca de ti.') + '</p></div>'
      + (mayShare ? '<div style="height:14px"></div>' + btn('tk-line', 'force', L('I also want to share it with my sisters', 'También quiero compartirlo con mis hermanas')) : ''));
  }
  function report(id) {
    var R = [['worried', L("I'm worried about her", 'Me preocupa ella')], ['unkind', L("It's unkind", 'Es hiriente')], ['selling', L("It's selling something", 'Está vendiendo algo')], ['private', L('It shares something private', 'Comparte algo privado')], ['other', L('Something else', 'Otra cosa')]];
    sheet(X_() + '<h2>' + L("What's wrong?", '¿Qué pasa?') + '</h2><p class="tk-note">' + L("She won't know it was you. You won't see it again, and Marmaroph will check it.", 'Ella no sabrá que fuiste tú. No lo verás de nuevo y Marmaroph lo revisará.') + '</p><div style="height:14px"></div><div style="display:grid;gap:10px">' + R.map(function (x) { return btn('tk-line', 'sendrep', x[1], ' data-id="' + H(id) + '" data-v="' + x[0] + '"'); }).join('') + '</div><p class="tk-err" role="alert"></p>');
  }
  function del(id, story) { sheet(X_() + '<h2>' + L('Delete it for good?', '¿Borrarlo para siempre?') + '</h2><p style="text-align:center">' + (story ? L('Your story and its answers will be gone.', 'Tu historia y sus respuestas desaparecerán.') : L('Your message will be gone.', 'Tu mensaje desaparecerá.')) + '</p><p class="tk-err" role="alert"></p><div style="height:16px"></div><div style="display:grid;gap:10px">' + btn('tk-gold', 'delyes', L('Yes, delete it', 'Sí, borrarlo'), ' data-id="' + H(id) + '" data-s="' + (story ? 1 : '') + '"') + btn('tk-line', 'shut', L('Keep it', 'Conservarlo')) + '</div>'); }
  function drop(id) { var k = S.list.findIndex(function (x) { return x.id === id; }); if (k < 0) return false; S.list.splice(k, 1); S.i = Math.min(S.i, Math.max(0, S.list.length - 1)); sheet(null); paintStory(); return true; }

  function click(e) {
    if (e.target.classList.contains('tk-sheet')) { keep(); sheet(null); return; }
    var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a'), id = b.getAttribute('data-id'), er = $('.tk-err');
    if (a === 'close') close(); else if (a === 'shut') { keep(); sheet(null); }
    else if (a === 'house') { seq++; show('house'); } else if (a === 'room') enter(b.getAttribute('data-t'), b);
    else if (a === 'write' || a === 'write2') write(); else if (a === 'help') help();
    else if (a === 'club') { close(); if (typeof navigate === 'function') navigate('rituals'); }
    else if (a === 'again') { sheet(null); if (again) again(); }
    else if (a === 'prev') { S.i--; paintStory(); } else if (a === 'next') { S.i++; paintStory(); } else if (a === 'first') { S.i = 0; paintStory(); }
    else if (a === 'been') been(); else if (a === 'answers') answers(); else if (a === 'reply') reply(b);
    else if (a === 'start') { var ta = $('.tk-paper textarea'); ta.value = b.textContent.replace(/\.\.\.$/, ' '); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
    else if (a === 'next2') step2(); else if (a === 'force') step2(true);
    else if (a === 'pick') { var k = b.getAttribute('data-k'), v = b.getAttribute('data-v'); S.draft[k] = S.draft[k] === v && k === 'age' ? '' : v; b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-v') === S.draft[k]); }); }
    else if (a === 'share') share(b);
    else if (a === 'more') { var s = S.list[S.i]; if (s.mine) del(s.id, true); else report(s.id); }
    else if (a === 'rep') report(id); else if (a === 'del') del(id, false);
    else if (a === 'sendrep') { var worried = b.getAttribute('data-v') === 'worried'; b.disabled = true; post(TK_API + '/talkMark', { id: id, kind: 'report', reason: b.getAttribute('data-v') }).then(function () { toast(worried ? L("Thank you for caring. We'll check on her story.", 'Gracias por cuidarla. Revisaremos su historia.') : L('Thank you. We will check it.', 'Gracias. Lo revisaremos.')); if (!drop(id)) answers(); }).catch(function () { b.disabled = false; er.textContent = L("It wasn't sent. Please try again.", 'No se envió. Inténtalo de nuevo.'); }); }
    else if (a === 'delyes') { b.disabled = true; post(TK_API + '/talkDelete', { id: id }).then(function () { if (!drop(id)) answers(); }).catch(function () { b.disabled = false; er.textContent = L("It wasn't deleted. Please try again.", 'No se borró. Inténtalo de nuevo.'); }); }
  }

  function pill() {
    var p = document.getElementById('tkPill'); if (!p) return; var n = S.house ? Math.max(0, (S.house.answers || 0) - seen()) : 0;
    p.lastChild.textContent = n ? (n === 1 ? L('A sister answered you', 'Una hermana te respondió') : L(n + ' new answers for you', n + ' respuestas para ti')) : L('Need to talk?', '¿Necesitas hablar?');
  }
  function doors() {
    if (isPartner()) return; // a partner who joined for Sacred Connection doesn't see the women's space
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var g = document.getElementById('hvDate');
    if (g) { g.insertAdjacentHTML('afterend', '<div class="hv-ln" style="animation-delay:2.1s"><button type="button" class="tk-pill" id="tkPill">' + heart('love', true).replace('class="hp"', '') + '<em style="font-style:normal"></em></button></div>'); document.getElementById('tkPill').onclick = function () { open(); }; pill(); }
    var tabs = document.querySelector('.cm-tabs'), first = tabs && tabs.querySelector('[data-tab=buddy]'), pan = document.getElementById('cm-circles');
    if (first && pan) {
      tabs.classList.add('tk4'); first.insertAdjacentHTML('afterend', '<button class="cm-tab-btn" data-tab="talk">' + L('Talk', 'Hablar') + '</button>');
      first.nextSibling.onclick = function () { cmTab('talk', this); };
      pan.insertAdjacentHTML('beforebegin', '<div class="cm-panel" id="cm-talk"><div class="buddy-card tk-card"><div class="hs" aria-hidden="true">' + [['alone', 6, 34, 34], ['lost', 24, 4, 42], ['love', 41, 26, 62], ['money', 67, 2, 40], ['body', 84, 38, 32]].map(function (x, i) { return heart(x[0], true, ' style="left:' + x[1] + '%;top:' + x[2] + 'px;width:' + x[3] + 'px;height:' + x[3] + 'px;animation-delay:-' + i * 1.3 + 's"'); }).join('') + '</div><h4>' + L('Talk to a sister', 'Habla con una hermana') + '</h4><p>' + L('When you need a friend, advice, or just someone who understands.', 'Cuando necesitas una amiga, un consejo o simplemente alguien que te entienda.') + '</p><button type="button" class="tk-gold">' + L('Come in', 'Entrar') + '</button></div></div>');
      document.querySelector('.tk-card').onclick = function () { open(); };
    }
    var tries = 0, t = setInterval(function () { if (mid()) { clearInterval(t); get(TK_API + '/talkHouse' + q()).then(function (d) { S.house = d; pill(); }).catch(function () {}); } else if (++tries > 40) clearInterval(t); }, 1500);
  }
  window.mmTalk = { open: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', doors); else doors();
})();
