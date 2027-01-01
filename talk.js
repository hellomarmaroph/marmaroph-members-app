/* Marmaroph · Talk to a sister (step 1: stories)
   Two leopardesses side by side, like two sisters, under a sphere of golden light. Each heart is a feeling: ivory relief until a woman writes there, then it takes the glossy colour of the hearts in My System.
   Adds itself to Home ("Need to talk?") and to Ritual Sisters (the Talk tab). Backend: wix-velo/backend/talkFunctions.txt */
(function () {
  var TK_API = 'https://www.marmaroph.com/_functions';
  var ES = window.MM_LANG === 'es';
  function L(en, es) { return ES ? es : en; }
  function H(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  var TOPICS = [['alone', L('Feeling alone', 'Me siento sola')], ['lost', L('Feeling lost', 'Me siento perdida')], ['love', L('Love', 'Amor')], ['family', L('Family', 'Familia')], ['money', L('Money', 'Dinero')], ['work', L('Work', 'Trabajo')], ['body', L('My body', 'Mi cuerpo')], ['unsure', L("I don't know", 'No sé')], ['else', L('Something else', 'Otra cosa')], ['mine', L('My chats', 'Mis chats')]];
  var NAME = {}; TOPICS.forEach(function (t) { NAME[t[0]] = t[1]; });
  var NEEDS = [['listen', L('Just listen', 'Solo escúchame')], ['advice', L('Give me advice', 'Dame un consejo')], ['company', L('Keep me company', 'Acompáñame')]];
  var WANT = { listen: L('She wants to be heard', 'Quiere que la escuchen'), advice: L('She would love advice', 'Le gustaría un consejo'), company: L('She would love company', 'Le gustaría compañía') };
  var AGES = ['20s', '30s', '40s', '50s', '60s'];
  function age(a) { return a ? L('In her ' + a, 'De ' + parseInt(a, 10) + ' y tantos') : L('A sister', 'Una hermana'); }
  var CARE = /suicid|kill(ing)? myself|end(ing)? my life|want to die|wanna die|better off dead|don.?t want to (live|be here|be alive|wake up)|hurt(ing)? myself|self.?harm|cut(ting)? myself|overdose|he (hits|hit|beats|beat|chokes|choked) me|afraid (of him|he will)|quitarme la vida|matarme|quiero morir|no quiero (vivir|despertar|seguir viviendo)|hacerme da[nñ]o|cortarme|me (pega|golpea|peg[oó]|golpe[oó])|le tengo miedo/i;
  var CONTACT = /https?:\/\/|www\.|[^\s@]+@[^\s@]+\.[a-z]{2,}|(?:\+?\d[\s().-]*){8,}|(^|\s)@[a-z0-9_.]{3,}/i;
  var S = { view: '', topic: '', list: [], i: 0, draft: { text: '', title: '', topic: '', need: 'listen', age: '' }, house: null, back: 'house' }, root = null, seq = 0;

  function mid() { return (typeof memberData !== 'undefined' && memberData && memberData.memberId) || ''; }
  function isPartner() { try { return (JSON.parse(localStorage.getItem('sc_couple') || '{}') || {}).role === 'b'; } catch (e) { return false; } }
  function read(r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) { var e = new Error(d.error || 'server'); e.code = d.error || 'server'; throw e; } if (d.access === false) { var x = new Error('locked'); x.code = 'locked'; throw x; } return d; }); }
  // Her key lives on this phone only, and goes in the body of each request, never in the address
  function key(v) {
    try {
      if (v !== undefined) { if (v) localStorage.setItem('mm_talk_key', JSON.stringify({ id: mid(), k: v })); else localStorage.removeItem('mm_talk_key'); return v; }
      var o = JSON.parse(localStorage.getItem('mm_talk_key') || 'null'); return o && o.id === mid() ? o.k : '';
    } catch (e) { return S.key || ''; }
  }
  function post(url, b) { b.memberId = mid(); b.key = key() || S.key || ''; return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b) }).then(read).then(function (d) { if (d.signin) { key(''); S.key = ''; var e = new Error('signin'); e.code = 'signin'; throw e; } return d; }); }
  function once() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12); }
  // True when the problem was that she isn't let in: shows the right door
  function shut(e, then) { if (e.code === 'locked') { locked(); return true; } if (e.code === 'signin') { signIn(then); return true; } return false; }
  function why(e) {
    if (e && e.code === 'contact') return L('Please leave out phone numbers, links and usernames. It keeps everyone safe.', 'No incluyas teléfonos, enlaces ni usuarios. Así nos cuidamos todas.');
    if (e && e.code === 'many') return L("You've written a lot today. Come back tomorrow, or write to a sister who answered you.", 'Hoy has escrito mucho. Vuelve mañana, o escríbele a una hermana que te respondió.');
    if (e && e.code === 'ended') return L('This chat has ended.', 'Este chat terminó.');
    if (e && e.code === 'code') return L('That code is not right. Check the email and try again.', 'Ese código no es correcto. Revisa el correo e inténtalo de nuevo.');
    if (e && e.code === 'old') return L('That code no longer works. Ask for a new one.', 'Ese código ya no funciona. Pide uno nuevo.');
    if (e && e.code === 'codes') return L('You asked for a few codes already. Use the newest one, or wait 15 minutes.', 'Ya pediste varios códigos. Usa el más reciente o espera 15 minutos.');
    if (e && (e.code === 'mail' || e.code === 'noemail')) return L("We couldn't send the email. Please try again, or write to info@marmaroph.com.", 'No pudimos enviar el correo. Inténtalo de nuevo o escribe a info@marmaroph.com.');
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
.tk-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}\
.tk-three.two{grid-template-columns:repeat(2,minmax(0,1fr))}\
.tk-code{text-align:center;letter-spacing:10px;font-size:24px!important}\
.tk-three button{min-height:78px;padding:9px 4px;border:0;border-radius:26px;background:var(--e);color:#fffaf0;font-size:14px;font-weight:600;line-height:1.2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 18px 30px -16px rgba(4,65,71,.8),inset 0 1px 0 rgba(255,255,255,.22);transition:transform .2s}\
.tk-three button:active{transform:scale(.96)}.tk-three svg{color:#f3d48e;width:25px;height:25px}\
.tk input.tk-name{display:block;width:100%;height:54px;margin:10px 0 0;padding:0 20px;border-radius:27px;border:1px solid rgba(176,122,69,.45);background:#fff;color:#0c3338;font:500 16px var(--fb,Montserrat,sans-serif);outline:0}\
.tk input.tk-name:focus{border-color:#b07a45;box-shadow:0 0 0 4px rgba(243,212,142,.35)}\
.tk-chat{display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(247,241,234,.9),rgba(247,241,234,.72) 60%,rgba(247,241,234,.93))}\
.tk-ch{flex:none;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 12px 10px}\
.tk-ch .tk-x{position:static;flex:none}\
.tk-ch>svg{width:38px;height:36px;flex:none;filter:drop-shadow(0 4px 8px var(--d))}\
.tk-ch div{flex:1;min-width:0;font-family:var(--fh);font-style:italic;font-weight:500;font-size:24px;line-height:1.05;color:#0c3338}\
.tk-ch small{display:block;margin-top:3px;font:500 13px/1.2 var(--fb);color:#3d5558}\
.tk-log{flex:1;min-height:0;overflow-y:auto;padding:8px 16px 14px;display:flex;flex-direction:column;gap:10px}\
.tk-log:before{content:"";flex:1}\
.tk-quote{align-self:center;max-width:92%;margin:0 0 8px;padding:16px 20px;border-radius:26px;border:1px solid #fff;background:radial-gradient(110% 90% at 50% 0,var(--cs),transparent 80%),#fffdf9;text-align:center;font-family:var(--fh);font-style:italic;font-weight:500;font-size:20px;line-height:1.28;color:#0c3338;box-shadow:0 18px 34px -24px rgba(90,66,34,.8)}\
.tk-m{max-width:80%;padding:13px 17px;border-radius:24px 24px 24px 7px;background:#fffdf9;box-shadow:0 12px 24px -18px rgba(90,66,34,.9);font-size:16px;line-height:1.45;color:#0c3338;align-self:flex-start;overflow-wrap:anywhere;animation:tkRise .5s cubic-bezier(.2,.7,.2,1) both}\
.tk-m.me{align-self:flex-end;border-radius:24px 24px 7px 24px;background:var(--e);color:#fffaf0}\
.tk-v{display:flex;align-items:center;gap:12px;min-width:196px}\
.tk-v button{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--g);color:#03292d;display:flex;align-items:center;justify-content:center;padding:0}\
.tk-v .w{flex:1;height:28px;display:flex;align-items:center;gap:2px}\
.tk-v .w i{flex:1;max-width:4px;border-radius:2px;background:currentColor;opacity:.4}\
.tk-v .w i.p{opacity:1}\
.tk-v time{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}\
.tk-inv{align-self:center;width:100%;max-width:310px;padding:20px 18px 18px;border-radius:28px;border:1px solid #fff;background:radial-gradient(100% 90% at 10% 0,rgba(190,222,238,.75),transparent),radial-gradient(100% 90% at 95% 0,rgba(248,212,205,.8),transparent),#fffdf9;text-align:center;font-size:14px;line-height:1.5;color:#3d5558;box-shadow:0 20px 40px -26px rgba(90,66,34,.9);animation:tkRise .5s both}\
.tk-inv b{display:block;margin-bottom:4px;font:italic 500 25px/1.1 var(--fh);color:#0c3338}\
.tk-inv .tk-gold{margin-top:14px;min-height:54px}\
.tk-typing{align-self:flex-start;display:flex;gap:5px;padding:16px 18px;border-radius:24px 24px 24px 7px;background:#fffdf9}\
.tk-typing i{width:8px;height:8px;border-radius:50%;background:#b98a4c;animation:tkTy 1.2s ease-in-out infinite}.tk-typing i:nth-child(2){animation-delay:.18s}.tk-typing i:nth-child(3){animation-delay:.36s}\
@keyframes tkTy{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-6px);opacity:1}}\
.tk-bar{flex:none;padding:8px 12px calc(env(safe-area-inset-bottom,0px) + 14px)}\
.tk-bar .r{display:flex;align-items:flex-end;gap:8px}\
.tk-bar textarea{flex:1;min-width:0;width:auto;margin:0;height:54px;max-height:130px;padding:15px 20px;border-radius:27px;font:500 16px/1.45 var(--fb,Montserrat,sans-serif);background:#fffdf9}\
.tk-rb{flex:none;width:54px;height:54px;border:0;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;background:var(--e);color:#f3d48e;box-shadow:0 12px 22px -12px rgba(4,65,71,.9)}\
.tk-rb.l{background:linear-gradient(145deg,#fdf9f4,#ece3d8);color:#0a4a50;border:1px solid #fff}\
.tk-rec{flex:1;display:flex;align-items:center;gap:12px;height:54px;padding:0 18px;border-radius:27px;background:#fffdf9;font-size:15px;font-weight:600;color:#0c3338;font-variant-numeric:tabular-nums;overflow:hidden}\
.tk-rec u{width:11px;height:11px;border-radius:50%;background:#c4405a;animation:tkTy 1.3s infinite;text-decoration:none;flex:none}\
.tk-rec .w{flex:1;height:30px;display:flex;align-items:center;gap:3px;color:#b07a45}.tk-rec .w i{flex:1;max-width:4px;border-radius:2px;background:currentColor;height:4px;transition:height .12s}\
.tk-call{position:absolute;inset:0;z-index:25;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;padding:calc(env(safe-area-inset-top,0px) + 54px) 24px calc(env(safe-area-inset-bottom,0px) + 30px);background:radial-gradient(80% 44% at 12% 10%,rgba(190,222,238,.95),transparent),radial-gradient(80% 44% at 95% 34%,rgba(248,206,205,.95),transparent),radial-gradient(90% 40% at 50% 100%,rgba(243,212,142,.7),transparent),#f6eee5;animation:tkIn .6s both}\
@keyframes tkIn{from{opacity:0}}\
.tk-call p{margin:10px 0 0;font-size:15px;line-height:1.5;color:#3d5558}\
.tk-call .big{position:relative;width:220px;height:206px;animation:tkBeat 4.2s ease-in-out infinite}.tk-call .big svg{width:100%;height:100%}\
.tk-call .you{position:absolute;right:20px;top:calc(env(safe-area-inset-top,0px) + 200px);width:92px;height:124px;border-radius:24px;border:2px solid #fff;background:linear-gradient(160deg,#0a6b72,#044147);color:#fffaf0;font-size:13px;font-weight:600;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 34px -16px rgba(4,65,71,.9);padding:8px}\
.tk-call .c{display:flex;gap:14px}.tk-call .c button{width:84px;min-height:84px;border:1px solid #fff;border-radius:28px;background:rgba(255,253,249,.92);color:#0c3338;font-size:13px;font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 14px 28px -18px rgba(90,66,34,.9)}\
.tk-call .c button[aria-pressed=true]{background:var(--e);color:#fffaf0}.tk-call .c .end{background:#a83248;color:#fff;border-color:#a83248}\
.tk-th{display:flex;align-items:center;gap:13px;width:100%;padding:14px 16px;margin-top:10px;border:1px solid #fff;border-radius:26px;background:#fffdf9;box-shadow:0 14px 30px -24px rgba(90,66,34,.9);text-align:left;color:#0c3338}\
.tk-th svg{width:42px;height:40px;flex:none}.tk-th span{flex:1;min-width:0}.tk-th b{display:block;font-size:15px}.tk-th small{display:block;margin-top:3px;font-size:14px;color:#4b6366;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.tk-th u{min-width:24px;height:24px;padding:0 7px;border-radius:12px;background:var(--g);color:#03292d;font-size:13px;font-weight:600;line-height:24px;text-align:center;text-decoration:none}\
.tk,.tk-in{overflow:hidden;overflow:clip}.tk-s:not(.tk-chat){overflow-x:clip}\
@media (max-height:740px){.tk-three button{min-height:64px}.tk-bg img{bottom:-120px}.tk-h{font-size:13px}.tk-head{padding-top:calc(env(safe-area-inset-top,0px) + 58px)}.tk-head h2{font-size:33px}.tk-sky{top:calc(env(safe-area-inset-top,0px) + 176px);height:calc(100% - 390px)}.tk-h .hp{width:54px;height:51px}.tk-foot{padding-top:24px}.tk-mid{top:calc(env(safe-area-inset-top,0px) + 100px);bottom:214px}.tk-glass{padding-top:48px}.tk-glass .in{max-height:calc(100vh - 420px)}}\
@media (prefers-reduced-motion:reduce){.tk *,.tk *:after,.tk-pill *,.tk-card *{animation:none !important;transition:none !important}}';

  // the same glossy heart as the ritual planets: white, soft, deep; ivory paper relief when nobody has written yet
  var COL = { alone: ['#4f9fb0', '#c6ebee'], lost: ['#7b5bc4', '#c9adf2'], love: ['#c4577a', '#f6bccd'], family: ['#c9684c', '#f9cfb4'], money: ['#b07a45', '#f3d48e'], work: ['#2f86a8', '#a8dcef'], body: ['#2a8f62', '#a6e8c2'], unsure: ['#8fa3a8', '#eef3f2'], 'else': ['#6fa9d2', '#f8cfdf'], mine: ['#b07a45', '#f3d48e'] };
  var HP = 'M50 88C24 68 7 51 7 31 7 17 17 8 29 8c9 0 17 5 21 13 4-8 12-13 21-13 12 0 22 9 22 23 0 20-17 37-43 57Z', uid = 0;
  function heart(t, on, extra) {
    var c = COL[t], id = 'tkg' + (++uid);
    return '<svg class="hp" viewBox="0 0 100 94" aria-hidden="true"' + (extra || '') + '>' + (on === false
      ? '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf9"/><stop offset="1" stop-color="#e6dacb"/></linearGradient></defs><path d="' + HP + '" fill="url(#' + id + ')" stroke="#fffaf2" stroke-width="2"/><path d="M50 76C32 60 19 47 19 33 19 25 24 20 31 20" fill="none" stroke="#cdb996" stroke-opacity=".55" stroke-width="1.600" stroke-linecap="round"/>'
      : '<defs><radialGradient id="' + id + '" cx=".32" cy=".26" r=".86"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[0] + '"/></radialGradient></defs><path d="' + HP + '" fill="url(#' + id + ')"/><path d="M16 33c0-9 6-16 14-17" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>') + '</svg>';
  }

  var ICO = { t: '<path d="M4 5.500h16v11H10l-4.500 3.500v-3.500H4Z"/>', v: '<rect x="9" y="2.500" width="6" height="11.500" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3.500"/>', c: '<rect x="2.500" y="6" width="13" height="12" rx="3"/><path d="M15.500 10.500l6-3v9l-6-3Z"/>', s: '<path d="M12 19V5M6 11l6-6 6 6"/>', d: '<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13"/>', play: '<path d="M8 5.500v13l11-6.500Z" fill="currentColor"/>', stop: '<path d="M8 6v12M16 6v12" stroke-width="3"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', b: '<path d="M15 5l-7 7 7 7"/>', n: '<path d="M9 5l7 7-7 7"/>', m: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>', p: '<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500 4 20Z"/>' };
  function ico(k) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + '</svg>'; }
  function $(s) { return root.querySelector(s); }
  function btn(cls, act, label, extra) { return '<button type="button" class="' + cls + '" data-a="' + act + '"' + (extra || '') + '>' + label + '</button>'; }

  function build() {
    root = document.createElement('div'); root.className = 'tk'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', L('Talk to a sister', 'Habla con una hermana'));
    var P = [[18, 7], [50, 0], [82, 7], [18, 38], [50, 32], [82, 38], [18, 69], [50, 64], [82, 69]];
    var hs = TOPICS.slice(0, 9).map(function (t, i) { return '<button type="button" class="tk-h" data-a="room" data-t="' + t[0] + '" style="left:' + P[i][0] + '%;top:' + (P[i][1] + 9) + '%;--c:' + COL[t[0]][1] + ';--d:' + COL[t[0]][0] + '99"></button>'; }).join('');
    root.innerHTML = '<div class="tk-in"><div class="tk-bg"><img src="img/talk-sisters.jpg" alt=""><canvas aria-hidden="true"></canvas></div>'
      + '<section class="tk-s" data-v="house"><div class="tk-head"><h2>' + L('Talk to a sister', 'Habla con una hermana') + '</h2><p>' + L('Real women, any hour.<br>Talk about anything.', 'Mujeres reales, a cualquier hora.<br>Habla de lo que quieras.') + '</p></div>'
      + '<div class="tk-sky">' + hs + '</div>'
      + btn('tk-x', 'close', ico('x'), ' aria-label="' + L('Close', 'Cerrar') + '"') + '<button type="button" class="tk-mine" data-a="chats"></button>'
      + '<div class="tk-foot">' + btn('tk-gold', 'write', ico('p') + L("Say what's on my mind", 'Decir lo que pienso')) + btn('tk-quiet', 'help', L('Urgent help or therapy', 'Ayuda urgente o terapia')) + '</div></section>'
      + '<section class="tk-s" data-v="room">' + btn('tk-x', 'house', ico('b'), ' aria-label="' + L('Back', 'Volver') + '"') + '<div class="tk-top"></div><div class="tk-more"></div><div class="tk-mid" aria-live="polite"></div><div class="tk-acts"></div></section>'
      + '<section class="tk-s tk-chat" data-v="chat"></section>'
      + '<div class="tk-sheet"><div class="tk-paper"></div></div></div>';
    document.body.appendChild(root);
    root.addEventListener('click', click);
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if ($('.tk-sheet').classList.contains('on')) sheet(null); else if (S.view === 'chat') leaveChat(); else if (S.view === 'room') show('house'); else close(); } });
    window.addEventListener('popstate', function () { if (!root.classList.contains('on')) return; if ($('.tk-sheet').classList.contains('on')) { keep(); sheet(null); mark(); } else if ($('.tk-call')) { endCall(); mark(); } else if (S.view === 'chat') { leaveChat(); mark(); } else if (S.view === 'room') { show('house'); mark(); } else close(true); });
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
  function close(fromBack) { keep(); stopRec(true); stopPlay(); endCall(); clearInterval(C.poll); sheet(null); root.classList.remove('on'); document.body.style.overflow = ''; if (!fromBack && history.state && history.state.tk) history.back(); }

  function paintHouse(fresh) {
    var d = S.house || { lit: {} }, unseen = (d.unread || 0);
    root.querySelectorAll('.tk-h').forEach(function (w) {
      var t = w.getAttribute('data-t'), on = (d.lit[t] || 0) > 0, key = on + (fresh === t ? '!' : '');
      if (w.getAttribute('data-on') !== key) { w.innerHTML = heart(t, on) + H(NAME[t]); w.setAttribute('data-on', key); }
      w.className = 'tk-h' + (on ? ' lit' : '') + (fresh === t ? ' new' : '');
      w.setAttribute('aria-label', NAME[t] + '. ' + (on ? L('There are stories here', 'Hay historias aquí') : L('No one has written here yet', 'Todavía nadie ha escrito aquí')));
    });
    $('.tk-mine').innerHTML = NAME.mine + (unseen ? '<u aria-label="' + L('New messages', 'Mensajes nuevos') + '">' + unseen + '</u>' : '');
  }
  function loadHouse(fresh) {
    paintHouse(fresh);
    return post(TK_API + '/talkHouse', {}).then(function (d) { S.house = d; paintHouse(fresh); pill(); }).catch(function (e) { if (!shut(e, function () { loadHouse(fresh); })) oops(function () { loadHouse(fresh); }); });
  }
  function locked() { sheet(X_() + '<h2>' + L('This space is for sisters', 'Este espacio es para las hermanas') + '</h2><p style="text-align:center">' + L('Talk to a sister is a private space for women in the Sanctuary Club, so everyone here is safe.', 'Habla con una hermana es un espacio privado para las mujeres del Sanctuary Club, para que todas estén seguras.') + '</p><div style="height:18px"></div>' + btn('tk-gold', 'club', L('See the Club', 'Ver el Club'))); }
  var again = null;
  // Once per phone: a code to the email of her account
  function signIn(then) {
    if (then) S.then = then;
    sheet(X_() + '<h2>' + L('Your private space', 'Tu espacio privado') + '</h2><p style="text-align:center">' + L("To keep your chats yours alone, we'll email you a code. You only do this once on this phone.", 'Para que tus chats sean solo tuyos, te enviaremos un código por correo. Solo lo haces una vez en este teléfono.') + '</p><p class="tk-err" role="alert"></p><div style="height:14px"></div>' + btn('tk-gold', 'code', L('Email me the code', 'Enviarme el código')) + '<p class="tk-note" style="margin-top:14px">' + L("Your chats are between the two of you. Marmaroph looks at one only when someone reports it or may be in danger.", 'Tus chats son entre ustedes dos. Marmaroph solo mira uno cuando alguien lo reporta o puede estar en peligro.') + '</p>');
  }
  function askCode(b) {
    var er = $('.tk-paper .tk-err'); er.textContent = ''; b.disabled = true;
    fetch(TK_API + '/talkCode', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ memberId: mid(), lang: L('en', 'es') }) }).then(read).then(function (d) {
      sheet(X_() + '<h2>' + L('Check your email', 'Revisa tu correo') + '</h2><p style="text-align:center">' + L('Type the 6 numbers we sent to', 'Escribe los 6 números que enviamos a') + ' <b>' + H(d.to) + '</b></p><input class="tk-name tk-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="' + L('Your code', 'Tu código') + '" placeholder="000000"><p class="tk-err" role="alert"></p><div style="height:12px"></div>' + btn('tk-gold', 'codeok', L('Open my space', 'Abrir mi espacio')) + '<div style="text-align:center">' + btn('tk-quiet', 'code', L('Send a new code', 'Enviar otro código')) + '</div><p class="tk-note">' + L("Can't find it? Look in your spam folder.", '¿No lo encuentras? Mira en spam.') + '</p>');
      var i = $('.tk-code'); i.focus(); i.oninput = function () { i.value = i.value.replace(/\D/g, ''); if (i.value.length === 6) sendCode(); };
    }).catch(function (e) { b.disabled = false; if (e.code === 'locked') locked(); else er.textContent = why(e.code === 'server' || !e.code ? { code: 'mail' } : e); });
  }
  function sendCode() {
    var i = $('.tk-code'), b = $('[data-a=codeok]'), er = $('.tk-paper .tk-err'); if (!i || b.disabled) return; er.textContent = '';
    if (i.value.length !== 6) { er.textContent = L('The code has 6 numbers.', 'El código tiene 6 números.'); return; }
    b.disabled = true;
    fetch(TK_API + '/talkEnter', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ memberId: mid(), code: i.value }) }).then(read).then(function (d) { S.key = d.key; key(d.key); sheet(null); var f = S.then; S.then = null; if (f) f(); else if (S.view === 'house') loadHouse(); })
      .catch(function (e) { b.disabled = false; i.value = ''; i.focus(); if (e.code === 'locked') locked(); else er.textContent = e.code === 'code' || e.code === 'old' ? why(e) : L("We couldn't check it. Please try again.", 'No pudimos comprobarlo. Inténtalo de nuevo.'); });
  }
  function oops(fn) { again = fn; sheet(X_() + '<h2>' + L('We lost the connection', 'Se perdió la conexión') + '</h2><p style="text-align:center">' + L('Nothing was lost. Please try once more.', 'No se perdió nada. Inténtalo una vez más.') + '</p><div style="height:18px"></div>' + btn('tk-gold', 'again', L('Try again', 'Intentar de nuevo'))); }

  function enter(t, el) {
    S.topic = t; S.i = 0; S.list = [];
    var fly = el && el.classList.contains('tk-h');
    if (fly) { var a = el.getBoundingClientRect(), o = $('.tk-in').getBoundingClientRect(); root.querySelectorAll('.tk-h.me').forEach(function (x) { x.classList.remove('me'); }); el.classList.add('me'); el.style.setProperty('--tx', (o.left + o.width / 2 - a.left - a.width / 2) + 'px'); el.style.setProperty('--ty', (o.top + o.height * .2 - a.top - a.height / 2) + 'px'); $('.tk-s[data-v=house]').classList.add('go'); $('.tk-bg img').style.setProperty('--dy', '0'); }
    $('.tk-top').textContent = NAME[t]; $('.tk-mid').innerHTML = ''; $('.tk-more').innerHTML = ''; $('.tk-acts').innerHTML = '';
    var n = ++seq;
    setTimeout(function () { if (n === seq && root.classList.contains('on')) show('room'); }, fly ? 760 : 0);
    return post(TK_API + '/talkStories', { topic: t }).then(function (d) { if (n !== seq) return; S.list = d.stories; paintStory(); }).catch(function (e) { if (n !== seq) return; if (!shut(e, function () { enter(t); })) oops(function () { enter(t); }); });
  }
  function paintStory() {
    var s = S.list[S.i], box = $('.tk-mid'), acts = $('.tk-acts'), mine = S.topic === 'mine';
    $('.tk-more').innerHTML = s ? btn('tk-x r', 'more', ico('m'), ' aria-label="' + (s.mine ? L('Delete', 'Borrar') : L('Report', 'Reportar')) + '"') : '';
    if (!s) {
      var none = !S.list.length;
      box.innerHTML = glass(S.topic, !none) + '<p class="tk-say" style="font-size:33px">' + (none ? (mine ? L("You haven't written yet.", 'Todavía no has escrito.') : L('This heart is waiting for its first story.', 'Este corazón espera su primera historia.')) : L("That's everyone for now.", 'Eso es todo por ahora.')) + '</p><p class="tk-who">' + (none ? L('Your line could be the one that helps the next woman write hers.', 'Tu frase puede ayudar a la próxima mujer a escribir la suya.') : L('Would you like to share yours too?', '¿Quieres compartir la tuya también?')) + '</p></div></div></div>';
      acts.innerHTML = btn('tk-gold', 'write', ico('p') + L("Say what's on my mind", 'Decir lo que pienso')) + (none ? '' : btn('tk-quiet', 'first', L('Read them again', 'Leerlas otra vez')));
      return;
    }
    var len = s.text.length, z = len < 60 ? 35 : len < 120 ? 30 : len < 220 ? 25 : len < 380 ? 22 : 20;
    var who = s.mine ? L('You wrote this', 'Tú escribiste esto') + ' · ' + NAME[s.topic] : (s.title ? H(s.title) + '<br>' : '') + age(s.age) + ' · ' + (WANT[s.need] || '');
    box.innerHTML = glass(s.topic, true) + '<p class="tk-say" style="font-size:' + z + 'px">' + H(s.text) + '</p><p class="tk-who">' + who + '</p></div></div></div>';
    if (S.list.length) box.querySelector('.tk-glass').insertAdjacentHTML('beforeend', '<div class="tk-nav"><button type="button" data-a="prev" aria-label="' + L('Previous', 'Anterior') + '"' + (S.i ? '' : ' disabled') + '>' + ico('b') + '</button><span>' + (S.i + 1) + ' ' + L('of', 'de') + ' ' + S.list.length + '</span><button type="button" data-a="next" aria-label="' + L('Next', 'Siguiente') + '">' + ico('n') + '</button></div>');
    acts.innerHTML = ''
      + (s.mine ? btn('tk-gold', 'chats', L('Open my chats', 'Abrir mis chats'))
        : '<div class="tk-three' + (S.house && S.house.video ? '' : ' two') + '">' + btn('', 'text', ico('t') + L('Text', 'Texto')) + btn('', 'voice', ico('v') + L('Voice note', 'Nota de voz')) + (S.house && S.house.video ? btn('', 'video', ico('c') + L('Video call', 'Videollamada')) : '') + '</div>' + btn('tk-line' + (s.been ? ' on' : ''), 'been', L("I've been there", 'Yo también pasé por eso'), ' aria-pressed="' + !!s.been + '"'));
  }
  function glass(t, on) { return '<div class="tk-glass" style="--c:' + COL[t][1] + ';--d:' + COL[t][0] + '99;--cs:' + COL[t][1] + 'b3">' + heart(t, on).replace('class="hp"', 'class="top"') + '<div class="in"><div>'; }
  function been() {
    var s = S.list[S.i], on = !s.been; s.been = on; paintStoryActs(s);
    if (on) for (var k = 0; k < 7; k++) { var w = document.createElement('div'); w.className = 'tk-up'; w.style.cssText = 'left:' + (18 + k * 10) + '%;width:' + (18 + (k * 7) % 20) + 'px;animation-delay:' + (k * 5 % 7) * .09 + 's;--dx:' + ((k % 3) - 1) * 34 + 'px;--ro:' + ((k % 2) ? 14 : -14) + 'deg'; w.innerHTML = heart(['love', 'money', 'lost', 'work', 'love', 'body', 'money'][k], true); $('.tk-s[data-v=room]').appendChild(w); setTimeout(function (x) { x.remove(); }, 3300, w); }
    post(TK_API + '/talkMark', { id: s.id, kind: 'been', on: on }).catch(function () { s.been = !on; paintStoryActs(s); toast(L("It didn't save. Please try again.", 'No se guardó. Inténtalo de nuevo.')); });
  }
  function paintStoryActs(s) { var b = $('.tk-acts [data-a=been]'); if (b && S.list[S.i] === s) { b.classList.toggle('on', s.been); b.setAttribute('aria-pressed', s.been); } }
  function toast(t) { var e = $('.tk-toast'); if (!e) { e = document.createElement('div'); e.className = 'tk-toast'; e.setAttribute('role', 'status'); $('.tk-in').appendChild(e); } e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('on'); }, 4200); }

  // ── one to one: text, voice notes, video ──
  var C = { id: '', with: null, rec: null, au: null, poll: 0, from: 'house' }, MAX = 120;
  function clock(n) { n = Math.max(0, Math.round(n)); return Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }
  function chats() {
    sheet(X_() + '<h2>' + NAME.mine + '</h2><p class="tk-note">' + L('Opening...', 'Abriendo...') + '</p>', true);
    post(TK_API + '/talkMine', {}).then(function (d) {
      if (S.house) { S.house.unread = 0; d.chats.forEach(function (c) { S.house.unread += c.unread; }); paintHouse(); pill(); }
      sheet(X_() + '<h2>' + NAME.mine + '</h2>' + (d.chats.length ? d.chats.map(function (c) { return btn('tk-th', 'chat', heart(c.topic, true) + '<span><b>' + age(c.age) + '</b><small>' + H(c.kind === 'voice' ? L('Voice note', 'Nota de voz') : c.kind === 'video' ? L('Video call', 'Videollamada') : c.last) + '</small></span>' + (c.unread ? '<u>' + c.unread + '</u>' : ''), ' data-id="' + H(c.id) + '"'); }).join('') : '<p class="tk-note" style="padding:20px 10px">' + L('Your conversations will be here.', 'Aquí estarán tus conversaciones.') + '</p>')
        + (d.stories.length ? '<p class="tk-q">' + L('What I shared', 'Lo que compartí') + '</p>' + d.stories.map(function (s) { return '<div class="tk-rep"><div class="t">' + H(s.text) + '</div><div class="w"><span>' + H(s.title || NAME[s.topic]) + (s.beenCount ? ' · ' + (s.beenCount === 1 ? L('1 has been there', '1 también lo vivió') : L(s.beenCount + ' have been there', s.beenCount + ' también lo vivieron')) : '') + '</span>' + btn('tk-quiet', 'del', L('Delete', 'Borrar'), ' data-id="' + H(s.id) + '"') + '</div></div>'; }).join('') : ''), true);
    }).catch(function (e) { if (!shut(e, chats)) oops(chats); });
  }
  // how: '' to read, or text | voice | video when she comes from a story
  function chat(id, story, how) {
    C.from = S.view === 'room' ? 'room' : 'house'; C.id = id || ''; C.story = story ? story.id : ''; C.with = story || {}; C.n = -1; C.over = false; C.txt = null; C.snd = {};
    sheet(null); paintChat({ topic: (story || {}).topic || 'else', age: (story || {}).age, quote: (story || {}).text, messages: [] }, true); show('chat');
    pull().then(function () { if (how === 'voice') startRec(); else if (how === 'video') askVideo(); else if (how === 'text') { var t = $('.tk-bar textarea'); if (t) t.focus(); } });
    clearInterval(C.poll); C.poll = setInterval(function () { if (S.view === 'chat' && !document.hidden) pull(true); }, 5000);
  }
  function pull(quiet) {
    return post(TK_API + '/talkChat', C.id ? { id: C.id } : { story: C.story }).then(function (d) { C.id = d.id || C.id; paintChat(d); }).catch(function (e) { if (quiet) return; if (shut(e, function () { pull(); })) return; if (e.code === 'gone') { toast(why(e)); leaveChat(); } else oops(function () { pull(); }); });
  }
  function leaveChat() { stopRec(true); stopPlay(); endCall(); clearInterval(C.poll); show(C.from); }
  function bars(seed, n) { var h = ''; for (var i = 0; i < n; i++) h += '<i style="height:' + (22 + Math.abs(Math.sin(seed * 1.7 + i * 1.9)) * 74) + '%"></i>'; return h; }
  function paintChat(d, fresh) {
    var box = $('.tk-chat'); C.d = d;
    if (fresh || !$('.tk-log')) {
      box.style.setProperty('--d', COL[d.topic][0] + '99'); box.style.setProperty('--cs', COL[d.topic][1] + 'b3');
      box.innerHTML = '<div class="tk-ch">' + btn('tk-x', 'leave', ico('b'), ' aria-label="' + L('Back', 'Volver') + '"') + heart(d.topic, true) + '<div>' + age(d.age) + '<small></small></div>' + (S.house && S.house.video ? btn('tk-x', 'video', ico('c'), ' aria-label="' + L('Video call', 'Videollamada') + '"') : '') + btn('tk-x', 'chatmore', ico('m'), ' aria-label="' + L('Report or end this chat', 'Reportar o terminar este chat') + '"') + '</div><div class="tk-log" role="log"></div><div class="tk-bar"></div>'; bar();
    }
    $('.tk-ch small').textContent = d.title || NAME[d.topic];
    if (d.ended && !C.over) { C.over = true; stopRec(); $('.tk-bar').innerHTML = '<p class="tk-note" style="padding:14px">' + L('This chat has ended.', 'Este chat terminó.') + '</p>'; }
    var key = d.messages.length + '|' + !!d.typing + '|' + d.messages.map(function (m) { return m.state || ''; }).join('');
    if (key === C.n && !fresh) return; C.n = key;
    var log = $('.tk-log'), n = 0;
    log.innerHTML = (d.quote ? '<div class="tk-quote">' + H(d.quote) + '</div>' : '') + d.messages.map(function (m, i) {
      if (m.kind === 'video') return '<div class="tk-inv"><b>' + (m.state === 'yes' ? L('You both said yes', 'Las dos dijeron que sí') : m.state === 'no' ? L('Not right now', 'Ahora no') : m.mine ? L('Invitation sent', 'Invitación enviada') : L('She would love to see you', 'Le gustaría verte')) + '</b>' + (m.state === 'yes' ? L('Your camera starts off. Turn it on when you feel ready.', 'Tu cámara empieza apagada. Enciéndela cuando quieras.') + btn('tk-gold', 'join', ico('c') + L('Join the call', 'Entrar a la llamada')) : m.state === 'no' ? L('Keep talking here for as long as you like.', 'Sigan hablando aquí todo lo que quieran.') : m.mine ? L('The call opens when she says yes too.', 'La llamada se abre cuando ella también diga que sí.') : btn('tk-gold', 'videoyes', L('Yes, let’s talk', 'Sí, hablemos'), ' data-id="' + H(m.id) + '"') + btn('tk-quiet', 'videono', L('Not right now', 'Ahora no'), ' data-id="' + H(m.id) + '"')) + '</div>';
      return '<div class="tk-m' + (m.mine ? ' me' : '') + '"' + (i < d.messages.length - 1 ? ' style="animation:none"' : '') + '>' + (m.kind === 'voice' ? '<div class="tk-v">' + btn('', 'play', ico('play'), ' data-id="' + H(m.id) + '" aria-label="' + L('Play voice note', 'Escuchar nota de voz') + '"') + '<div class="w" aria-hidden="true">' + bars(++n, 24) + '</div><time>' + clock(m.secs) + '</time></div>' : H(m.text)) + '</div>';
    }).join('') + (d.typing ? '<div class="tk-typing" role="status" aria-label="' + L('She is writing', 'Está escribiendo') + '"><i></i><i></i><i></i></div>' : ''); log.scrollTop = log.scrollHeight;
  }
  function bar() {
    $('.tk-bar').innerHTML = '<p class="tk-err" role="alert" style="margin:0 8px 8px"></p><div class="r">' + btn('tk-rb l', 'rec', ico('v'), ' aria-label="' + L('Record a voice note', 'Grabar una nota de voz') + '"') + '<textarea rows="1" maxlength="600" aria-label="' + L('Your message', 'Tu mensaje') + '" placeholder="' + L('Write to her...', 'Escríbele...') + '"></textarea>' + btn('tk-rb', 'send', ico('s'), ' aria-label="' + L('Send', 'Enviar') + '"') + '</div>';
    var t = $('.tk-bar textarea'); t.oninput = function () { t.style.height = '54px'; t.style.height = Math.min(130, t.scrollHeight + 2) + 'px'; };
  }
  function sendMsg(m, b) {
    if (b) b.disabled = true; m.id = C.id; m.story = C.story; m.once = m.once || once(); m.age = S.draft.age;
    return post(TK_API + '/talkSend', m).then(function (d) { C.id = d.id || C.id; return pull(true); });
  }
  function sendText(b) {
    var t = $('.tk-bar textarea'), v = t.value.trim(), er = $('.tk-bar .tk-err'); er.textContent = ''; if (!v) { t.focus(); return; }
    if (CONTACT.test(v)) { er.textContent = why({ code: 'contact' }); return; }
    if (!C.txt || C.txt.text !== v) C.txt = { kind: 'text', text: v };
    sendMsg(C.txt, b).then(function () { C.txt = null; t.value = ''; t.style.height = '54px'; b.disabled = false; t.focus(); if (CARE.test(v)) help(true); }).catch(function (e) { b.disabled = false; if (!shut(e)) er.textContent = why(e); });
  }
  // voice notes
  function startRec() {
    stopPlay(); var er = $('.tk-bar .tk-err'); er.textContent = '';
    var no = function (e) { if (window.mmTalkDemo) return recUi(null, null); er.textContent = e && e.name === 'NotAllowedError' ? L('To record, allow the microphone for this app in your phone settings. You can also write.', 'Para grabar, permite el micrófono para esta app en los ajustes del teléfono. También puedes escribir.') : L("Voice notes don't work on this phone yet. You can write instead.", 'Las notas de voz aún no funcionan en este teléfono. Puedes escribir.'); };
    if (!navigator.mediaDevices || !window.MediaRecorder) return no();
    var token = C.want = {}; navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
      if (C.want !== token || S.view !== 'chat') { st.getTracks().forEach(function (t) { t.stop(); }); return; }
      var type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0], mr = new MediaRecorder(st, type ? { mimeType: type, audioBitsPerSecond: 24000 } : {}); recUi(st, mr);
    }).catch(no);
  }
  function recUi(st, mr) {
    var r = C.rec = { st: st, mr: mr, parts: [], t0: Date.now() }, an = null, buf = null;
    if (mr) { mr.ondataavailable = function (e) { if (e.data.size) r.parts.push(e.data); }; mr.start(400); try { r.ac = new (window.AudioContext || window.webkitAudioContext)(); an = r.ac.createAnalyser(); an.fftSize = 64; r.ac.createMediaStreamSource(st).connect(an); buf = new Uint8Array(an.frequencyBinCount); } catch (e) { an = null; } }
    $('.tk-bar').innerHTML = '<p class="tk-err" role="alert" style="margin:0 8px 8px"></p><div class="r">' + btn('tk-rb l', 'recdrop', ico('d'), ' aria-label="' + L('Delete the recording', 'Borrar la grabación') + '"') + '<div class="tk-rec"><u></u><span>0:00</span><div class="w" aria-hidden="true">' + Array(22).join('<i></i>') + '</div></div>' + btn('tk-rb', 'recsend', ico('s'), ' aria-label="' + L('Send voice note', 'Enviar nota de voz') + '"') + '</div>';
    r.tick = setInterval(function () {
      var n = (Date.now() - r.t0) / 1000, w = $('.tk-rec .w'); if (!w) return; $('.tk-rec span').textContent = clock(n);
      var lv = .2 + Math.abs(Math.sin(n * 5)) * .6; if (an) { an.getByteFrequencyData(buf); lv = Math.max.apply(null, buf) / 255; }
      var f = document.createElement('i'); f.style.height = Math.max(4, lv * 30) + 'px'; w.appendChild(f); w.firstChild.remove(); if (n >= MAX) sendRec();
    }, 110);
  }
  function stopRec(drop) { C.want = null; var r = C.rec; if (!r) return null; C.rec = null; clearInterval(r.tick); r.secs = (Date.now() - r.t0) / 1000; if (r.mr && r.mr.state !== 'inactive') r.mr.stop(); if (r.ac) r.ac.close(); if (r.st) setTimeout(function () { r.st.getTracks().forEach(function (t) { t.stop(); }); }, 60); if (drop && $('.tk-bar')) bar(); return r; }
  function sendRec() {
    if (!C.rec) return; if (Date.now() - C.rec.t0 < 900) { stopRec(true); $('.tk-bar .tk-err').textContent = L('That was very short. Tap the microphone, speak, then send.', 'Fue muy corta. Toca el micrófono, habla y luego envía.'); return; }
    var r = stopRec(), go = function (data) {
      bar(); var m = { kind: 'voice', secs: Math.round(r.secs) }, er = $('.tk-bar .tk-err');
      var tryIt = function () {
        er = $('.tk-bar .tk-err'); er.textContent = L('Sending your voice note...', 'Enviando tu nota de voz...');
        (window.mmTalkDemo ? (m.audio = data, Promise.resolve()) : upVoice(m, data)).then(function () { return sendMsg(m); }).then(function () { er.textContent = ''; }).catch(function (e) { if (shut(e, tryIt)) return; er.innerHTML = (e.code === 'ended' || e.code === 'many' ? why(e) : L("It wasn't sent.", 'No se envió.') + ' ' + btn('tk-quiet', 'retry', L('Try again', 'Intentar de nuevo'))); C.retry = tryIt; });
      }; tryIt();
    };
    if (!r.mr) return go('');
    setTimeout(function () { var f = new FileReader(); f.onload = function () { go(f.result); }; f.readAsDataURL(new Blob(r.parts, { type: r.mr.mimeType || 'audio/mp4' })); }, 220);
  }
  // A voice note travels in small pieces, so a weak connection can finish it
  function upVoice(m, data) {
    var raw = data.slice(data.indexOf(',') + 1), P = 200000, n = 0; m.parts = Math.ceil(raw.length / P); m.up = m.up || once(); m.mime = data.slice(5, data.indexOf(';base64')).replace(/\s/g, '');
    if (!raw || m.parts > 16) return Promise.reject(Object.assign(new Error('voice'), { code: 'voice' }));
    var next = function () { return n >= m.parts ? null : post(TK_API + '/talkVoiceUp', { up: m.up, n: n, data: raw.slice(n * P, ++n * P) }).then(next); };
    return Promise.resolve(next());
  }
  function loadVoice(m) {
    if (m.audio || window.mmTalkDemo) return Promise.resolve(m.audio || '');
    C.snd = C.snd || {}; if (C.snd[m.id]) return Promise.resolve(C.snd[m.id]);
    var b64 = [], n = 0, next = function () { return post(TK_API + '/talkVoice', { id: C.id, message: m.id, n: n }).then(function (d) { b64.push(d.data); if (++n < d.of) return next(); var t = atob(b64.join('')), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return (C.snd[m.id] = URL.createObjectURL(new Blob([u], { type: d.mime }))); }); };
    return next();
  }
  function stopPlay() { if (!C.au) return; C.au.a && C.au.a.pause(); clearInterval(C.au.t); if (C.au.b) C.au.b.innerHTML = ico('play'); C.au.w && C.au.w.forEach(function (i) { i.classList.remove('p'); }); C.au = null; }
  function play(b, id) {
    var same = C.au && C.au.id === id; stopPlay(); if (same) return;
    var m = C.d.messages.filter(function (x) { return x.id === id; })[0]; if (!m) return;
    var real = m.audio || !window.mmTalkDemo, a = real ? new Audio() : null, w = [].slice.call(b.parentNode.querySelectorAll('.w i')), t0 = Date.now(), au = C.au = { id: id, b: b, w: w, a: a }; b.innerHTML = ico('stop');
    if (a) {
      // Phones only allow sound that starts with her tap, so the player starts silent and gets the voice as soon as it arrives
      a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; var p = a.play(); if (p) p.catch(function () {});
      loadVoice(m).then(function (u) { if (C.au !== au) return; au.on = true; a.src = u; return a.play(); }).catch(function (e) { if (C.au !== au) return; stopPlay(); if (!e || !shut(e)) toast(L("This voice note didn't play. Please try again.", 'La nota de voz no se reprodujo. Inténtalo de nuevo.')); });
    }
    au.t = setInterval(function () { if (a && !au.on) return; var f = a ? (a.currentTime / (m.secs || 1)) : (Date.now() - t0) / 1000 / (m.secs || 1); w.forEach(function (i, k) { i.classList.toggle('p', k / w.length <= f); }); if (a ? a.ended : f >= 1) stopPlay(); }, 90);
  }
  // video: only when both say yes
  function askVideo() { sheet(X_() + '<h2>' + L('Invite her to a video call', 'Invítala a una videollamada') + '</h2><p style="text-align:center">' + L('It opens only if she says yes too. You both start with the camera off, and no phone numbers are shared.', 'Se abre solo si ella también dice que sí. Las dos empiezan con la cámara apagada y no se comparten teléfonos.') + '</p><p class="tk-err" role="alert"></p><div style="height:18px"></div>' + btn('tk-gold', 'invite', ico('c') + L('Send the invitation', 'Enviar la invitación')) + '<div style="text-align:center">' + btn('tk-quiet', 'shut', L('Not now', 'Ahora no')) + '</div>'); }
  function answerVideo(id, yes, b) { b.disabled = true; post(TK_API + '/talkVideo', { id: C.id, message: id, yes: yes }).then(function () { return pull(true); }).catch(function (e) { b.disabled = false; toast(why(e)); }); }
  function join() {
    stopPlay(); if (!window.mmTalkDemo) return;
    var c = document.createElement('div'); c.className = 'tk-call'; c.style.setProperty('--d', COL[C.d.topic][0] + '99');
    c.innerHTML = '<div><h2>' + age(C.d.age) + '</h2><p>' + L('Preview of the call. No camera or microphone is on.', 'Vista previa de la llamada. No hay cámara ni micrófono encendidos.') + '</p></div><div class="big">' + heart(C.d.topic, true) + '</div><div class="you">' + L('Your camera is off', 'Tu cámara está apagada') + '</div><div class="c">' + btn('', 'tog', ico('v') + L('Mute', 'Silencio'), ' aria-pressed="false"') + btn('', 'tog', ico('c') + L('Camera', 'Cámara'), ' aria-pressed="false" data-cam="1"') + btn('end', 'endcall', ico('x') + L('Leave', 'Salir')) + '</div>';
    $('.tk-in').appendChild(c);
  }
  function endCall() { var c = root && $('.tk-call'); if (c) c.remove(); }
  function chatMore() { sheet(X_() + '<h2>' + L('This conversation', 'Esta conversación') + '</h2><div style="height:16px"></div><div style="display:grid;gap:10px">' + btn('tk-line', 'rep', L('Report', 'Reportar'), ' data-id="' + H(C.id || C.story) + '"') + btn('tk-line', 'endchat', L('End this chat', 'Terminar este chat')) + btn('tk-line', 'help', L('Urgent help or therapy', 'Ayuda urgente o terapia')) + '</div><p class="tk-note" style="margin-top:14px">' + L("If you end it, neither of you can write anymore. She won't get a notice.", 'Si lo terminas, ninguna podrá escribir más. Ella no recibirá un aviso.') + '</p>'); }

  function keep() { var ta = root && $('.tk-paper textarea[data-d]'); if (ta) S.draft.text = ta.value; }
  function write() {
    if (S.view === 'room' && S.topic !== 'mine') S.draft.topic = S.topic;
    var st = [L('I feel alone even though...', 'Me siento sola aunque...'), L("I don't know what to do about...", 'No sé qué hacer con...'), L('I have good news and no one to tell...', 'Tengo buenas noticias y a nadie a quien contarle...')];
    sheet(X_() + '<h2>' + L("What's on your mind?", '¿Qué tienes en mente?') + '</h2><p class="tk-note">' + L('Big, small, good or bad. It never shows your name or photo.', 'Grande, pequeño, bueno o malo. Nunca muestra tu nombre ni tu foto.') + '</p>'
      + '<textarea data-d rows="6" maxlength="600" style="flex:1;min-height:152px" aria-label="' + L("What's on your mind?", '¿Qué tienes en mente?') + '" placeholder="' + L('Anything at all...', 'Lo que quieras...') + '">' + H(S.draft.text) + '</textarea>'
      + '<p class="tk-q">' + L('Need a beginning?', '¿Te ayudo a empezar?') + '</p><div class="tk-pick">' + st.map(function (x) { return btn('', 'start', x); }).join('') + '</div><p class="tk-err" role="alert"></p><div style="height:16px"></div>' + btn('tk-gold', 'next2', L('Continue', 'Continuar')), true);
  }
  function step2(force) {
    keep(); S.draft.text = S.draft.text.trim(); var er = $('.tk-err');
    if (S.draft.text.length < 2) { $('.tk-paper textarea').focus(); return; }
    if (CONTACT.test(S.draft.text)) { er.textContent = why({ code: 'contact' }); return; }
    if (!force && CARE.test(S.draft.text)) { help(true, true); return; }
    var pick = function (k, arr) { return '<div class="tk-pick">' + arr.map(function (x) { return btn('', 'pick', x[1], ' data-k="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (S.draft[k] === x[0]) + '"'); }).join('') + '</div>'; };
    sheet(X_() + '<h2>' + L('Almost there', 'Ya casi') + '</h2><p class="tk-q">' + L('What is it about?', '¿De qué se trata?') + '</p>' + pick('topic', TOPICS.slice(0, 9).map(function (t) { return [t[0], heart(t[0], true) + t[1]]; })) + '<input class="tk-name" maxlength="40" ' + (S.draft.topic === 'else' ? '' : 'hidden ') + 'aria-label="' + L('Name your topic', 'Ponle nombre a tu tema') + '" placeholder="' + L('Name it, if you like', 'Ponle nombre, si quieres') + '" value="' + H(S.draft.title) + '">'
      + '<p class="tk-q">' + L('What would help you?', '¿Qué te ayudaría?') + '</p>' + pick('need', NEEDS)
      + '<p class="tk-q">' + L('Your age, if you like', 'Tu edad, si quieres') + '</p>' + pick('age', AGES.map(function (a) { return [a, ES ? parseInt(a, 10) + '+' : a]; }))
      + '<p class="tk-note" style="margin-top:18px">' + L('Women in the Club can read it. You can delete it anytime. Only the Marmaroph team can see who wrote it, to keep everyone safe.', 'Lo pueden leer las mujeres del Club. Puedes borrarlo cuando quieras. Solo el equipo de Marmaroph puede ver quién lo escribió, para cuidar de todas.') + '</p><p class="tk-err" role="alert"></p><div style="height:14px"></div>'
      + btn('tk-gold', 'share', L('Share with my sisters', 'Compartir con mis hermanas')) + '<div style="text-align:center">' + btn('tk-quiet', 'write2', L('Change my words', 'Cambiar mis palabras')) + '</div>');
  }
  function share(b) {
    var er = $('.tk-err'); var nm = $('.tk-name'); S.draft.title = nm ? nm.value.trim() : ''; if (CONTACT.test(S.draft.title)) { er.textContent = why({ code: 'contact' }); return; } if (!S.draft.topic) S.draft.topic = 'else';
    b.disabled = true; er.textContent = ''; var t = S.draft.topic;
    post(TK_API + '/talkShare', { text: S.draft.text, title: t === 'else' ? S.draft.title : '', topic: t, need: S.draft.need, age: S.draft.age }).then(function () {
      S.draft.text = ''; S.draft.title = ''; S.draft.topic = ''; sheet(null); seq++;
      if (S.house) { S.house.lit[t] = (S.house.lit[t] || 0) + 1; S.house.mine = (S.house.mine || 0) + 1; }
      S.view = 'house'; root.querySelectorAll('.tk-s').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-v') === 'house'); }); $('.tk-s[data-v=house]').classList.remove('go'); $('.tk-bg img').style.setProperty('--dy', '0'); loadHouse(t);
      toast(L('Your heart is glowing. A sister will see it.', 'Tu corazón está brillando. Una hermana lo verá.'));
    }).catch(function (e) { b.disabled = false; if (!shut(e)) er.textContent = why(e); });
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
  function del(id, story) { sheet(X_() + '<h2>' + L('Delete it for good?', '¿Borrarlo para siempre?') + '</h2><p style="text-align:center">' + (story ? L('Your story will be gone. Your chats stay until you end them.', 'Tu historia desaparecerá. Tus chats siguen hasta que los termines.') : L('Your message will be gone.', 'Tu mensaje desaparecerá.')) + '</p><p class="tk-err" role="alert"></p><div style="height:16px"></div><div style="display:grid;gap:10px">' + btn('tk-gold', 'delyes', L('Yes, delete it', 'Sí, borrarlo'), ' data-id="' + H(id) + '" data-s="' + (story ? 1 : '') + '"') + btn('tk-line', 'shut', L('Keep it', 'Conservarlo')) + '</div>'); }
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
    else if (a === 'been') been(); 
    else if (a === 'code') askCode(b); else if (a === 'codeok') sendCode();
    else if (a === 'chats') chats(); else if (a === 'chat') chat(id); else if (a === 'text' || a === 'voice') chat('', S.list[S.i], a);
    else if (a === 'video') { if (S.view === 'chat') askVideo(); else chat('', S.list[S.i], 'video'); }
    else if (a === 'leave') leaveChat(); else if (a === 'send') sendText(b); else if (a === 'rec') startRec(); else if (a === 'recdrop') stopRec(true); else if (a === 'recsend') sendRec();
    else if (a === 'retry') { $('.tk-bar .tk-err').textContent = ''; C.retry && C.retry(); } else if (a === 'play') play(b, id);
    else if (a === 'invite') { b.disabled = true; sendMsg({ kind: 'video' }).then(function () { sheet(null); }).catch(function (e) { b.disabled = false; if (!shut(e)) er.textContent = why(e); }); }
    else if (a === 'videoyes' || a === 'videono') answerVideo(id, a === 'videoyes', b); else if (a === 'join') join(); else if (a === 'endcall') endCall();
    else if (a === 'tog') { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); if (b.getAttribute('data-cam')) $('.tk-call .you').textContent = on ? L('You would be here', 'Aquí estarías tú') : L('Your camera is off', 'Tu cámara está apagada'); }
    else if (a === 'chatmore') chatMore(); else if (a === 'endchat' && !C.id) { sheet(null); leaveChat(); } else if (a === 'endchat') { b.disabled = true; post(TK_API + '/talkEnd', { id: C.id }).then(function () { sheet(null); leaveChat(); toast(L('The chat has ended.', 'El chat terminó.')); }).catch(function () { b.disabled = false; toast(L("It didn't work. Please try again.", 'No funcionó. Inténtalo de nuevo.')); }); }
    else if (a === 'start') { var ta = $('.tk-paper textarea'); ta.value = b.textContent.replace(/\.\.\.$/, ' '); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
    else if (a === 'next2') step2(); else if (a === 'force') step2(true);
    else if (a === 'pick') { var k = b.getAttribute('data-k'), v = b.getAttribute('data-v'); S.draft[k] = S.draft[k] === v && k === 'age' ? '' : v; b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-v') === S.draft[k]); }); if (k === 'topic') { var n = $('.tk-name'); n.hidden = v !== 'else'; if (v === 'else') n.focus(); } }
    else if (a === 'share') share(b);
    else if (a === 'more') { var s = S.list[S.i]; if (s.mine) del(s.id, true); else report(s.id); }
    else if (a === 'rep') report(id); else if (a === 'del') del(id, true);
    else if (a === 'sendrep') { var worried = b.getAttribute('data-v') === 'worried'; b.disabled = true; post(TK_API + '/talkMark', { id: id, kind: 'report', reason: b.getAttribute('data-v') }).then(function () { toast(worried ? L("Thank you for caring. We'll check on her story.", 'Gracias por cuidarla. Revisaremos su historia.') : L('Thank you. We will check it.', 'Gracias. Lo revisaremos.')); if (S.view === 'chat') { sheet(null); leaveChat(); } else drop(id); }).catch(function () { b.disabled = false; er.textContent = L("It wasn't sent. Please try again.", 'No se envió. Inténtalo de nuevo.'); }); }
    else if (a === 'delyes') { b.disabled = true; post(TK_API + '/talkDelete', { id: id }).then(function () { if (!drop(id)) chats(); }).catch(function () { b.disabled = false; er.textContent = L("It wasn't deleted. Please try again.", 'No se borró. Inténtalo de nuevo.'); }); }
  }

  function pill() {
    var p = document.getElementById('tkPill'); if (!p) return; var n = S.house ? S.house.unread || 0 : 0;
    p.lastChild.textContent = n ? (n === 1 ? L('A sister wrote to you', 'Una hermana te escribió') : L(n + ' new messages', n + ' mensajes nuevos')) : L('Need to talk?', '¿Necesitas hablar?');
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
    var tries = 0, t = setInterval(function () { if (mid()) { clearInterval(t); if (!key() && !window.mmTalkDemo) return; post(TK_API + '/talkHouse', {}).then(function (d) { S.house = d; pill(); }).catch(function () {}); } else if (++tries > 40) clearInterval(t); }, 1500);
  }
  window.mmTalk = { open: open, leave: function () { var k = key(); if (!k) return; fetch(TK_API + '/talkLeave', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ memberId: mid(), key: k }) }).catch(function () {}); key(''); } };
  // Until it opens to everyone, only a phone that opened app.marmaroph.com/?talk=test sees it (?talk=off hides it again)
  var TK_OPEN = false;
  try { var tt = new URLSearchParams(location.search).get('talk'); if (tt === 'test') localStorage.setItem('mm_talk_test', '1'); else if (tt === 'off') localStorage.removeItem('mm_talk_test'); if (localStorage.getItem('mm_talk_test')) TK_OPEN = true; } catch (e) {}
  if (!TK_OPEN && !window.mmTalkDemo) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', doors); else doors();
})();
