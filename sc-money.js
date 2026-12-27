/* Sacred Connection · Money & us
   A short private quiz each partner answers on their own phone: how I handle money today,
   and how money was at home growing up. No numbers. Both answers meet on the money map,
   in the diagnosis and in the Pillow Game's money cards.
   Based on Dew, Britt & Huston 2012 (money disagreements and divorce; calm talk protects),
   Klontz et al. 2011 (money scripts learned in childhood) and Gottman's Eight Dates (money). */
(function () {
  function gs() { try { return JSON.parse(localStorage.getItem('scg_state') || 'null') || {}; } catch (e) { return {}; } }
  function save(g) { try { localStorage.setItem('scg_state', JSON.stringify(g)); } catch (e) {} }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n, s, c) { return window.SCV ? SCV.icon(n, s || 18, c) : ''; }
  function nm(g, w) { return (w === 'a' ? g.a : g.b) || (w === 'a' ? 'You' : 'Your partner'); }

  var PARTS = {
    1: { n: 'Your money relationship now', ic: 'heart', d: 'How money feels in your life today.' },
    2: { n: 'How you handle money', ic: 'chart', d: 'Your everyday habits, without numbers.' },
    3: { n: 'Money at home', ic: 'home', d: 'The home where you first learned about money.' }
  };
  var Q = [
    { k: 'now', part: 1, type: 'scale', q: 'How is your relationship with money right now?', lo: 'Heavy, it weighs on me', hi: 'Peaceful, I feel in control' },
    { k: 'means', part: 1, q: 'Money, to me, mostly means...', o: [['Safety', 'safety', 'key'], ['Freedom', 'freedom', 'sparkle'], ['A way to care for people I love', 'love', 'heart'], ['Success, proof I made it', 'status', 'star']] },
    { k: 'check', part: 1, q: 'When I look at my bank balance, I feel...', o: [['Calm, I know where I stand', 'calm', 'moon'], ['A little tense', 'tense', 'flame'], ['I avoid looking', 'avoid', 'key']] },
    { k: 'self', part: 1, q: 'Spending money on myself makes me feel...', o: [['Joy, I deserve it', 'joy', 'gifts'], ['A bit guilty', 'guilt', 'moon'], ['It depends on the month', 'mixed', 'calendar']] },
    { k: 'extra', part: 2, q: 'When extra money comes in, I usually...', o: [['Save most of it', 'save', 'key'], ['Enjoy some, save some', 'both', 'sprout'], ['Treat myself or us', 'spend', 'gifts']] },
    { k: 'plan', part: 2, q: 'How do you plan your money?', o: [['A clear plan every month', 'plan', 'calendar'], ['A rough idea in my head', 'rough', 'compass'], ['I go with the flow', 'flow', 'sparkle']] },
    { k: 'talk', part: 2, q: 'Talking about money with my partner feels...', o: [['Easy and normal', 'open', 'chat'], ['Fine, but I put it off', 'later', 'time'], ['Uncomfortable, I avoid it', 'avoid', 'moon']] },
    { k: 'tight', part: 2, q: 'When money gets tight, I...', o: [['Make a plan straight away', 'act', 'compass'], ['Worry quietly', 'worry', 'flame'], ['Try not to think about it', 'away', 'moon']] },
    { k: 'decide', part: 2, q: 'Big money decisions should be...', o: [['Made together', 'together', 'closer'], ['Made by whoever knows more', 'expert', 'book'], ['Each decides about their own money', 'own', 'key']] },
    { k: 'home', part: 3, q: 'Growing up, money at home was...', o: [['Talked about openly and calmly', 'open', 'chat'], ['A source of stress or fights', 'stress', 'flame'], ['Never talked about', 'silent', 'moon'], ['A way to show love', 'love', 'heart']] },
    { k: 'felt', part: 3, q: 'At home, money felt...', o: [['Like there was enough', 'enough', 'sprout'], ['Always tight', 'tight', 'key'], ['Up and down', 'updown', 'chart']] },
    { k: 'who', part: 3, q: 'Who decided about money at home?', o: [['One parent', 'one', 'home'], ['Both parents together', 'both', 'closer'], ['Each parent separately, and they kept salaries and savings private', 'separate', 'key'], ['Nobody really', 'none', 'sparkle']] }
  ];
  var MEANS = { safety: 'Safety', freedom: 'Freedom', love: 'Caring for loved ones', status: 'Success' };
  function nowWord(v) { v = +v || 0; return v <= 3 ? 'Heavy' : v <= 5 ? 'Uneasy' : v <= 7 ? 'Steady' : 'Peaceful'; }
  function nowCol(v) { v = +v || 0; return v <= 3 ? '#e8918a' : v <= 5 ? '#e6b98f' : v <= 7 ? '#cfe8bd' : '#9fd3c7'; }
  var AX = [
    { k: 'extra', l: 'Saver', r: 'Spender', v: { save: 0, both: 50, spend: 100 }, ic: 'chart' },
    { k: 'plan', l: 'Plans ahead', r: 'Goes with the flow', v: { plan: 0, rough: 50, flow: 100 }, ic: 'calendar' },
    { k: 'talk', l: 'Talks openly', r: 'Avoids the topic', v: { open: 0, later: 50, avoid: 100 }, ic: 'chat' },
    { k: 'tight', l: 'Acts on worries', r: 'Looks away', v: { act: 0, worry: 50, away: 100 }, ic: 'flame' }
  ];
  var TXT = {
    decide: { together: 'Decides together', expert: 'Whoever knows more', own: 'Each their own money' },
    home: { open: 'Money talked about calmly', stress: 'Money meant stress', silent: 'Money never mentioned', love: 'Money showed love' },
    felt: { enough: 'There was enough', tight: 'Always tight', updown: 'Up and down' },
    who: { one: 'One parent decided', both: 'Parents decided together', separate: 'Each parent separately, kept private', none: 'Nobody really decided' }
  };
  var HOMEIC = { open: 'chat', stress: 'flame', silent: 'moon', love: 'heart' };
  var STYLE = {
    save: { n: 'The Keeper', d: 'You protect the future. Money feels safest when it is put aside.' },
    both: { n: 'The Balancer', d: 'You save and you enjoy. Money is a tool for both today and tomorrow.' },
    spend: { n: 'The Enjoyer', d: 'Money is for living. You use it to create moments and joy.' }
  };
  function done(m) { return !!(m && m.at && m.extra && m.home); }
  function label(k, v) { var q = Q.filter(function (x) { return x.k === k; })[0], o = q && q.o.filter(function (x) { return x[1] === v; })[0]; return o ? o[0] : ''; }

  /* ── the money map: both of you on four lines ── */
  function css() {
    if (document.getElementById('scmCss')) return;
    var s = document.createElement('style'); s.id = 'scmCss';
    s.textContent =
      '.scm{margin-top:12px;padding:16px;border-radius:20px;border:1px solid rgba(169,209,142,.3);background:radial-gradient(circle at 85% 0%,rgba(169,209,142,.14),rgba(40,10,28,.45));position:relative;overflow:hidden}' +
      '.scm-h{display:flex;align-items:center;gap:8px;font-size:9.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#cfe8bd}' +
      '.scm-sub{font-size:11.5px;line-height:1.55;color:rgba(255,255,255,.6);margin-top:6px}' +
      '.scm-ax{margin-top:14px}.scm-ax-t{display:flex;justify-content:space-between;align-items:center;font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5)}.scm-ax-t b{display:flex;align-items:center;gap:5px;font-weight:600;color:rgba(255,255,255,.75)}' +
      '.scm-tr{position:relative;height:34px;margin-top:4px}.scm-tr:before{content:"";position:absolute;left:14px;right:14px;top:16px;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(169,209,142,.75),rgba(230,185,143,.55),rgba(232,154,184,.75))}' +
      '.scm-tick{position:absolute;top:13px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:#2a0b1c;border:1px solid rgba(255,255,255,.25)}' +
      '.scm-dot{position:absolute;top:3px;width:28px;height:28px;margin-left:-14px;border-radius:50%;transition:left 1.1s cubic-bezier(.2,.8,.2,1);box-shadow:0 0 0 2px var(--c),0 0 16px var(--c);display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--c);font-family:"Cormorant Garamond",serif;font-size:15px;color:#2a0717}' +
      '.scm-dot img,.scm-dot>*{width:100%!important;height:100%!important;border-radius:50%;object-fit:cover;margin:0!important;box-shadow:none!important}' +
      '.scm-dot.lo{top:-3px}.scm-dot.hi{top:9px}' +
      '.scm-legend{display:flex;gap:14px;justify-content:center;margin-top:12px;font-size:10.5px;color:rgba(255,255,255,.7)}.scm-legend span{display:flex;align-items:center;gap:6px}.scm-legend i{width:10px;height:10px;border-radius:50%;background:var(--c)}' +
      '.scm-roots{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.scm-root{padding:10px 10px 8px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}' +
      '.scm-root .k{font-size:8px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--c)}.scm-root .r{display:flex;gap:7px;align-items:flex-start;margin-top:7px;font-size:11px;line-height:1.35;color:rgba(255,255,255,.78)}.scm-root .r svg{flex:none;margin-top:1px}' +
      '.scm-root .wait{font-size:10.5px;color:rgba(255,255,255,.45);margin-top:8px;font-style:italic}' +
      '.scm-style{display:flex;gap:12px;align-items:center;margin-top:14px;padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,rgba(169,209,142,.14),rgba(230,185,143,.08));border:1px solid rgba(169,209,142,.3)}' +
      '.scm-coin{width:52px;height:52px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#f6e6b8,#c9a25a);box-shadow:0 0 0 3px rgba(246,230,184,.2),0 6px 18px rgba(0,0,0,.35);animation:scmSpin 6s ease-in-out infinite}' +
      '@keyframes scmSpin{0%,80%,100%{transform:rotateY(0)}90%{transform:rotateY(180deg)}}' +
      '.scm-style b{display:block;font-family:"Cormorant Garamond",serif;font-size:22px;font-weight:500;color:#fff;line-height:1.1}.scm-style p{margin:3px 0 0;font-size:11.5px;line-height:1.5;color:rgba(255,255,255,.65)}' +
      '.scm-src{display:flex;align-items:center;gap:5px;margin-top:12px;font-size:9px;letter-spacing:.06em;color:rgba(255,255,255,.45)}' +
      '.scm-priv{display:flex;align-items:center;gap:6px;margin-top:10px;font-size:10px;color:rgba(255,255,255,.5)}' +
      '.scm-btn{all:unset;cursor:pointer;display:block;width:100%;box-sizing:border-box;text-align:center;margin-top:14px;padding:13px 0;border-radius:14px;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#1d2a12;background:linear-gradient(135deg,#d9efc6,#a9d18e 55%,#e6b98f)}' +
      '.scm-btn.gh{background:none;color:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.15);padding:10px 0;margin-top:10px}' +
      '.scm-steps{display:flex;gap:8px;margin-top:12px}.scm-steps div{flex:1;padding:10px;border-radius:12px;background:rgba(255,255,255,.04);font-size:10.5px;line-height:1.4;color:rgba(255,255,255,.7)}.scm-steps b{display:block;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#cfe8bd;margin-bottom:3px}' +
      '#s-money .pf-wrap{padding:0 18px 30px}.scm-part{text-align:center;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:#cfe8bd;font-weight:700;margin-top:18px}' +
      '.scm-q{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:26px;color:#fff;text-align:center;margin-top:10px;line-height:1.2}' +
      '.scm-o{display:block;width:100%;text-align:left;margin-top:10px;padding:16px 18px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#fff;font:inherit;font-size:14px;cursor:pointer;transition:all .25s;opacity:0;animation:scmIn .5s forwards}' +
      '.scm-o.on{border-color:#a9d18e;background:rgba(169,209,142,.16);transform:scale(1.01)}@keyframes scmIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}' +
      '.scm-bar{height:3px;border-radius:3px;background:rgba(255,255,255,.1);margin-top:18px;overflow:hidden}.scm-bar i{display:block;height:100%;background:linear-gradient(90deg,#a9d18e,#e6b98f);transition:width .4s}' +
      '.scm-qa{position:relative;overflow:hidden;margin-top:16px;padding:16px;border-radius:18px;background:linear-gradient(160deg,#141c45,#0b1026 70%);border:1px solid rgba(212,179,102,.45)}' +
      '.scm-qa-glow{position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(243,223,166,.35),rgba(243,223,166,0) 70%);animation:scmGlow 4s ease-in-out infinite}@keyframes scmGlow{0%,100%{opacity:.6;transform:scale(1)}50%{opacity:1;transform:scale(1.15)}}' +
      '.scm-qa-k{position:relative;display:flex;align-items:center;gap:6px;font-size:8.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#d4b366}' +
      '.scm-qa-t{position:relative;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:23px;color:#f3dfa6;margin-top:6px;line-height:1.15}' +
      '.scm-qa p{position:relative;font-size:11.5px;line-height:1.6;color:rgba(255,255,255,.7);margin:6px 0 0}.scm-qa p b{color:#f3dfa6;font-weight:600}' +
      '.scm-qa-pts{position:relative;display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.scm-qa-pts span{display:flex;align-items:center;gap:5px;font-size:10px;color:rgba(255,255,255,.8);padding:5px 9px;border-radius:20px;background:rgba(212,179,102,.1);border:1px solid rgba(212,179,102,.25)}' +
      '.scm-qa-b{all:unset;cursor:pointer;position:relative;box-sizing:border-box;width:100%;display:flex;justify-content:center;align-items:center;gap:8px;margin-top:12px;padding:13px 0;border-radius:14px;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#0b1026;background:linear-gradient(135deg,#f3dfa6,#d4b366 60%,#b8913f)}.scm-qa-b em{font-style:normal;font-size:16px}' +
      '.scm-now{margin-top:14px;padding:12px;border-radius:16px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08)}.scm-now-k{display:flex;align-items:center;gap:6px;font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:#cfe8bd}' +
      '.scm-now-r{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.scm-g{display:flex;flex-direction:column;align-items:center;text-align:center}.scm-ring{position:relative;width:74px;height:74px}.scm-ring b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:28px;font-weight:500;color:#fff}' +
      '.scm-arc{transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)}.scm-g span{font-family:"Cormorant Garamond",serif;font-size:16px;color:#fff;margin-top:4px}.scm-g small{font-size:10px;color:rgba(255,255,255,.55);margin-top:1px}.scm-g.off b{color:rgba(255,255,255,.35)}' +
      '.scm-o{display:flex!important;align-items:center;gap:12px}.scm-oi{width:36px;height:36px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(169,209,142,.1);border:1px solid rgba(169,209,142,.25);transition:all .25s}.scm-o.on .scm-oi{background:#a9d18e;border-color:#a9d18e;transform:scale(1.1) rotate(-8deg)}' +
      '.scm-dots{display:flex;justify-content:center;gap:5px;margin-top:14px}.scm-dots i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.15);transition:all .3s}.scm-dots i.done{background:#a9d18e}.scm-dots i.cur{width:18px;border-radius:4px;background:#e6b98f}.scm-dots i.gap{margin-left:8px}' +
      '.scm-slide{animation:scmSlide .45s cubic-bezier(.2,.8,.2,1)}@keyframes scmSlide{from{opacity:0;transform:translateX(26px)}to{opacity:1;transform:none}}' +
      '.scm-int{text-align:center;padding-top:60px}.scm-int-ic{width:92px;height:92px;margin:0 auto;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(169,209,142,.3),rgba(169,209,142,0) 70%);animation:scmPulse 1.6s ease-in-out infinite}@keyframes scmPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}' +
      '.scm-int .k{font-size:9px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:#cfe8bd;margin-top:16px}.scm-int .t{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:30px;color:#fff;margin-top:6px}.scm-int p{font-size:12.5px;color:rgba(255,255,255,.6);margin-top:6px}' +
      '.scm-scale{margin-top:26px;text-align:center}.scm-orb{width:130px;height:130px;margin:0 auto;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:background .4s,box-shadow .4s}.scm-orb b{font-family:"Cormorant Garamond",serif;font-size:54px;font-weight:400;color:#2a0717;line-height:1}.scm-orb span{font-size:9px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:#2a0717;opacity:.75}' +
      '.scm-range{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:8px;margin-top:26px;background:linear-gradient(90deg,#e8918a,#e6b98f,#cfe8bd,#9fd3c7);outline:none}.scm-range::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;border-radius:50%;background:#fff;border:3px solid #e6b98f;box-shadow:0 0 14px rgba(243,217,164,.6);cursor:pointer}.scm-range::-moz-range-thumb{width:26px;height:26px;border-radius:50%;background:#fff;border:3px solid #e6b98f;cursor:pointer}' +
      '.scm-ends{display:flex;justify-content:space-between;gap:20px;margin-top:10px;font-size:10.5px;color:rgba(255,255,255,.55);text-align:left}.scm-ends span:last-child{text-align:right}' +
      '@media (prefers-reduced-motion:reduce){.scm-coin,.scm-o,.scm-qa-glow,.scm-int-ic,.scm-slide{animation:none;opacity:1}.scm-dot,.scm-arc{transition:none}}';
    document.head.appendChild(s);
  }
  function av(w, g) { var n0 = nm(g, w); return window.SCP ? SCP.avatar(w, 28, n0) : esc(n0.charAt(0).toUpperCase()); }
  function mapHTML(g, opts) {
    css(); opts = opts || {};
    var M = g.money || {}, A = M.a, B = M.b, hasA = done(A), hasB = done(B);
    var h = '<div class="scm"' + (opts.id ? ' id="' + opts.id + '"' : '') + '><div class="scm-h">' + ic('chart', 16, '#cfe8bd') + 'Our money map</div>' +
      '<div class="scm-sub">' + (hasA && hasB ? 'Where each of you stands with money today, and the homes you learned it in.' : hasA ? 'Your answers are in. ' + esc(nm(g, 'b')) + '\'s dot appears when they answer on their phone.' : 'How each of you handles money, side by side. No numbers.') + '</div>';
    AX.forEach(function (x) {
      var pa = hasA ? x.v[A[x.k]] : null, pb = hasB ? x.v[B[x.k]] : null, same = pa != null && pa === pb;
      h += '<div class="scm-ax"><div class="scm-ax-t"><b>' + ic(x.ic, 12, 'rgba(255,255,255,.65)') + x.l + '</b><b>' + x.r + '</b></div><div class="scm-tr">' +
        [0, 50, 100].map(function (p) { return '<span class="scm-tick" style="left:calc(14px + (100% - 28px) * ' + p / 100 + ')"></span>'; }).join('') +
        (pa != null ? '<span class="scm-dot' + (same ? ' lo' : '') + '" data-to="' + pa + '" style="--c:#e6b98f;left:50%">' + av('a', g) + '</span>' : '') +
        (pb != null ? '<span class="scm-dot' + (same ? ' hi' : '') + '" data-to="' + pb + '" style="--c:#e89ab8;left:50%">' + av('b', g) + '</span>' : '') +
        '</div></div>';
    });
    if (hasA || hasB) h += '<div class="scm-legend"><span style="--c:#e6b98f"><i></i>' + esc(nm(g, 'a')) + '</span><span style="--c:#e89ab8"><i></i>' + esc(nm(g, 'b')) + '</span></div>';
    var gauge = function (w, m, c) {
      if (!done(m) || !m.now) return '<div class="scm-g off"><div class="scm-ring"><svg width="74" height="74" viewBox="0 0 74 74"><circle cx="37" cy="37" r="31" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="6"/></svg><b>?</b></div><span>' + esc(nm(g, w)) + '</span><small>' + (w === 'b' ? 'waiting' : 'not yet') + '</small></div>';
      var L = 2 * Math.PI * 31, f = Math.max(.05, m.now / 10);
      return '<div class="scm-g"><div class="scm-ring"><svg width="74" height="74" viewBox="0 0 74 74"><circle cx="37" cy="37" r="31" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="6"/><circle class="scm-arc" cx="37" cy="37" r="31" fill="none" stroke="' + nowCol(m.now) + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + L.toFixed(1) + '" stroke-dashoffset="' + L.toFixed(1) + '" data-off="' + (L * (1 - f)).toFixed(1) + '" transform="rotate(-90 37 37)"/></svg><b>' + m.now + '</b></div><span>' + esc(nm(g, w)) + '</span><small style="color:' + nowCol(m.now) + '">' + nowWord(m.now) + (m.means ? ' · ' + esc(MEANS[m.means] || '') : '') + '</small></div>';
    };
    if (hasA || hasB) h += '<div class="scm-now"><div class="scm-now-k">' + ic('heart', 12, '#cfe8bd') + 'Your money relationship right now</div><div class="scm-now-r">' + gauge('a', A, '#e6b98f') + gauge('b', B, '#e89ab8') + '</div></div>';
    var root = function (w, m, c) {
      var r = '<div class="scm-root" style="--c:' + c + '"><div class="k">' + esc(nm(g, w)) + '\'s home</div>';
      if (!done(m)) return r + '<div class="wait">' + (w === 'b' ? 'Waiting for ' + esc(nm(g, w)) + '\'s answers' : 'Answer the quiz to see this') + '</div></div>';
      return r + '<div class="r">' + ic(HOMEIC[m.home] || 'home', 14, c) + '<span>' + esc(TXT.home[m.home] || '') + '</span></div>' +
        '<div class="r">' + ic('chart', 14, c) + '<span>' + esc(TXT.felt[m.felt] || '') + '</span></div>' +
        '<div class="r">' + ic('key', 14, c) + '<span>' + esc(TXT.who[m.who] || '') + '</span></div>' +
        '<div class="r">' + ic('closer', 14, c) + '<span>Today: ' + esc((TXT.decide[m.decide] || '').toLowerCase()) + '</span></div></div>';
    };
    h += '<div class="scm-roots">' + root('a', A, '#e6b98f') + root('b', B, '#e89ab8') + '</div>';
    if (hasA) h += '<div class="scm-qa"><div class="scm-qa-glow"></div><div class="scm-qa-k">' + ic('star', 13, '#f3dfa6') + 'Your next step with money</div>' +
      '<div class="scm-qa-t">Ready for the real numbers?</div>' +
      '<p>This map shows how you each feel about money. <b>Quiet Abundance</b> is where you work with the real numbers: your income, spending, debts and goals, and the beliefs behind them. Private, at your own pace.</p>' +
      '<div class="scm-qa-pts"><span>' + ic('chart', 13, '#f3dfa6') + 'Your money tracker</span><span>' + ic('sprout', 13, '#f3dfa6') + 'A goal that grows</span><span>' + ic('key', 13, '#f3dfa6') + 'Rewrite old money beliefs</span></div>' +
      '<button class="scm-qa-b" onclick="event.stopPropagation();SCM.openQA()">Start Quiet Abundance <em>→</em></button></div>';
    h += '<div class="scm-src">' + ic('book', 10, 'rgba(255,255,255,.45)') + 'Based on Dew, Britt &amp; Huston 2012 · Klontz money scripts · Gottman Eight Dates</div>';
    return h + '</div>';
  }
  function animate(root) {
    setTimeout(function () {
      (root || document).querySelectorAll('.scm-dot[data-to]').forEach(function (d) { var p = +d.getAttribute('data-to'); d.style.left = 'calc(14px + (100% - 28px) * ' + p / 100 + ')'; });
      (root || document).querySelectorAll('.scm-arc[data-off]').forEach(function (a) { a.style.strokeDashoffset = a.getAttribute('data-off'); });
    }, 120);
  }

  /* ── what the map means, for the diagnosis ── */
  var SRC_D = 'Dew, Britt & Huston 2012 · money and divorce', SRC_K = 'Klontz · money scripts', SRC_G = 'Gottman · Eight Dates: money', SRC_S = 'Gottman · soft start-up';
  function insights(g) {
    var M = g.money || {}, a = M.a, b = M.b, A = nm(g, 'a'), B = nm(g, 'b'), S = [], W = [];
    if (!done(a) || !done(b)) return { S: S, W: W, missing: true };
    if (a.extra === b.extra) S.push({ ic: 'chart', t: a.extra === 'save' ? 'You both protect the future' : a.extra === 'spend' ? 'You both enjoy what you earn' : 'You both balance saving and enjoying', why: 'You answered the same way about extra money, so everyday choices rarely surprise you.', src: SRC_G });
    else if ({ save: 1, spend: 1 }[a.extra] && { save: 1, spend: 1 }[b.extra]) W.push({ ic: 'chart', t: 'A saver and an enjoyer', why: (a.extra === 'save' ? A : B) + ' saves extra money, ' + (a.extra === 'save' ? B : A) + ' enjoys it. That difference is one of the most common sources of money arguments, and also a real balance.', tr: 'Agree on a "free money" amount for each of you every month, no questions asked.', src: SRC_D });
    if (a.talk === 'open' && b.talk === 'open') S.push({ ic: 'chat', t: 'Money talk comes easily to you', why: 'You both find it normal to talk about money. In a study of 4,500 couples, calm money talks were what protected relationships.', src: SRC_D });
    else if (a.talk !== 'open' || b.talk !== 'open') W.push({ ic: 'chat', t: 'Money talks get put off', why: (a.talk !== 'open' && b.talk !== 'open' ? 'Both of you' : (a.talk !== 'open' ? A : B)) + ' would rather not talk about money. Money arguments were the strongest predictor of divorce in a study of 4,500 couples, and calm talking was what protected them.', tr: 'A 15-minute money date once a month: one win, one worry, one dream.', src: SRC_D });
    if ((a.plan === 'plan' && b.plan === 'flow') || (a.plan === 'flow' && b.plan === 'plan')) W.push({ ic: 'calendar', t: 'One plans, one flows', why: (a.plan === 'plan' ? A : B) + ' likes a clear plan, ' + (a.plan === 'plan' ? B : A) + ' goes with the flow. Without a shared rhythm, one feels controlled and the other feels alone with it.', tr: 'Plan the big things together once a month and let the small things flow.', src: SRC_G });
    else if (a.plan === b.plan && a.plan !== 'rough') S.push({ ic: 'calendar', t: a.plan === 'plan' ? 'You both like a plan' : 'You both go with the flow', why: 'Your rhythm with money matches, which takes a lot of friction away.', src: SRC_G });
    if (a.tight !== b.tight && (a.tight === 'away' || b.tight === 'away')) W.push({ ic: 'flame', t: 'Money stress shows up differently', why: (a.tight === 'away' ? A : B) + ' tends to look away when money is tight, ' + (a.tight === 'away' ? B : A) + (({ act: ' makes a plan', worry: ' worries quietly' })[a.tight === 'away' ? b.tight : a.tight]) + '. Klontz calls looking away a money-avoidance pattern, usually learned at home.', tr: 'When money feels tight, say which you need first: a plan, or a hug.', src: SRC_K });
    if (a.decide !== b.decide) W.push({ ic: 'closer', t: 'You see money decisions differently', why: A + ' thinks big decisions should be ' + (TXT.decide[a.decide] || '').toLowerCase() + ', ' + B + ': ' + (TXT.decide[b.decide] || '').toLowerCase() + '.', tr: 'Write down together what is "ours" and what is "mine".', src: SRC_G });
    else if (a.decide === 'together') S.push({ ic: 'closer', t: 'You decide together', why: 'You both want big money decisions to be shared. That sense of fairness protects couples.', src: SRC_D });
    if (a.home !== b.home) W.unshift({ ic: 'home', t: 'You grew up with different money stories', why: A + '\'s home: ' + (TXT.home[a.home] || '').toLowerCase() + '. ' + B + '\'s: ' + (TXT.home[b.home] || '').toLowerCase() + '. The same bill can feel very different to each of you, and knowing why stops it feeling personal.', tr: 'Tell each other one sentence you heard about money as a child.', src: SRC_K });
    else if (a.home === 'open') S.push({ ic: 'home', t: 'You both grew up with calm money talk', why: 'Both of your homes spoke about money openly. You can build on that.', src: SRC_K });
    [['a', a, A], ['b', b, B]].forEach(function (z) { if (z[1].now && z[1].now <= 4) W.unshift({ ic: 'heart', t: 'Money weighs on ' + z[2] + ' right now', why: z[2] + ' rated their relationship with money ' + z[1].now + ' out of 10. Stress about money spills into how couples talk to each other.', tr: 'Ask ' + z[2] + ': "What would make money feel a little lighter this month?" Then just listen.', src: SRC_D }); });
    if (a.now >= 7 && b.now >= 7) S.push({ ic: 'heart', t: 'You both feel at peace with money', why: A + ' rated it ' + a.now + '/10 and ' + B + ' ' + b.now + '/10. A calm base makes every money talk easier.', src: SRC_D });
    if (a.means && b.means && a.means !== b.means) W.push({ ic: 'sparkle', t: 'Money means something different to each of you', why: 'For ' + A + ', money means ' + (MEANS[a.means] || '').toLowerCase() + '; for ' + B + ', ' + (MEANS[b.means] || '').toLowerCase() + '. Behind most money arguments are dreams like these, not numbers.', tr: 'Each finish the sentence: "When I have enough money, I can finally...".', src: 'Gottman · dreams within conflict' });
    else if (a.means && a.means === b.means) S.push({ ic: 'sparkle', t: 'Money means the same to you both', why: 'For both of you, money means ' + (MEANS[a.means] || '').toLowerCase() + '. You want the same thing from it.', src: SRC_K });
    [['a', a, A], ['b', b, B]].forEach(function (z) { if (z[1].check === 'avoid' && W.length < 9) W.push({ ic: 'key', t: z[2] + ' avoids looking at the numbers', why: 'Not checking the balance is one of the clearest signs of money avoidance, a script usually learned early. It is fixable, gently.', tr: 'Look at the numbers together once, with a cup of tea, no judgement.', src: SRC_K }); });
    var sepBoth = a.who === 'separate' && b.who === 'separate';
    [['a', a, A], ['b', b, B]].filter(function (z) { return z[1].who === 'separate'; }).slice(0, sepBoth ? 1 : 2).forEach(function (z) { W.push({ ic: 'key', t: sepBoth ? 'Money privacy runs in both your families' : 'Money privacy runs in ' + z[2] + '\'s family', why: (sepBoth ? 'In both of your homes, parents' : z[2] + '\'s parents') + ' each handled their own money and kept salaries and savings private. Sharing numbers can feel unfamiliar, even unsafe, and that is learned, not a lack of trust. Klontz links keeping money private to the vigilance script.', tr: 'Decide together what you\'d like to share, at your own pace. Start with one shared goal.', src: SRC_K }); });
    [['a', a, A], ['b', b, B]].forEach(function (z) { if (z[1].home === 'stress' && W.length < 6) W.push({ ic: 'heart', t: 'Money may feel charged for ' + z[2], why: 'In ' + z[2] + '\'s home, money meant stress or fights. Old money scripts can wake up in money talks today.', tr: 'Start money talks softly: "I\'d love us to look at this together", never with a bill in hand.', src: SRC_S }); });
    return { S: S, W: W };
  }

  function openQA() { var u = 'https://app.marmaroph.com/?go=ritual&ritual=quiet-abundance'; try { (window.top || window).location.href = u; } catch (e) { window.location.href = u; } }
  window.SCM = { openQA: openQA, Q: Q, mapHTML: mapHTML, animate: animate, insights: insights, done: done, label: label, STYLE: STYLE };

  /* ── quiz and home card: only on the ritual page ── */
  if (typeof show !== 'function' || !document.getElementById('quizWrap')) return;
  css();
  var sec = document.createElement('section');
  sec.className = 'screen'; sec.id = 's-money';
  sec.innerHTML = '<div class="stage-head"><span class="back-link" onclick="mnBack()">← My Ritual</span><span class="stage-count"></span></div><div class="pf-wrap" id="mnBody"></div>';
  document.body.appendChild(sec);
  var P = { i: 0, ans: {}, seen: {} };
  function body(h) { document.getElementById('mnBody').innerHTML = h; window.scrollTo(0, 0); }
  window.mnBack = function () { if (typeof pfHome === 'function') pfHome(); else if (typeof goWelcome === 'function') goWelcome(); setTimeout(function () { var c = document.getElementById('cpfHome'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 200); };
  window.mnOpen = function () {
    var g = gs(), m = (g.money || {}).a || {};
    P = { i: 0, ans: JSON.parse(JSON.stringify(m)), seen: {} };
    show('s-money');
    body('<div class="eyebrow" style="text-align:center;display:block;margin-top:12px">Money &amp; us</div>' +
      '<div class="sec-title" style="margin-top:6px">How do you handle money?</div>' +
      '<p class="cpf-s" style="text-align:center;margin:10px 8px 0">Twelve quick questions in three parts, just for you, on your own phone. No numbers, no right answers. ' + esc(nm(g, 'b')) + ' answers on their phone, and your answers meet on your money map.</p>' +
      '<div class="scm-steps"><div><b>Part 1</b>Your money relationship now</div><div><b>Part 2</b>How you handle money</div><div><b>Part 3</b>Money at home</div></div>' +
      '<div class="scm-priv">' + ic('key', 13, 'rgba(255,255,255,.5)') + 'Only the two of you see your answers.</div>' +
      '<button class="scm-btn" onclick="mnQ()">' + (done(m) ? 'Update my answers' : 'Start') + '</button>');
  };
  function dots() {
    return '<div class="scm-dots">' + Q.map(function (q, k) { return '<i class="' + (k < P.i ? 'done' : k === P.i ? 'cur' : '') + (k && Q[k - 1].part !== q.part ? ' gap' : '') + '"></i>'; }).join('') + '</div>';
  }
  window.mnQ = function (skipIntro) {
    var q = Q[P.i];
    if (!skipIntro && (P.i === 0 || Q[P.i - 1].part !== q.part) && !P.seen[q.part]) {
      P.seen[q.part] = 1; var Pt = PARTS[q.part];
      body('<div class="scm-int scm-slide"><div class="scm-int-ic">' + ic(Pt.ic, 44, '#cfe8bd') + '</div><div class="k">Part ' + q.part + ' of 3</div><div class="t">' + esc(Pt.n) + '</div><p>' + esc(Pt.d) + '</p></div>');
      setTimeout(function () { if (document.querySelector('.scm-int')) mnQ(true); }, 1500);
      return;
    }
    var head = '<div class="scm-slide">' + dots() + '<div class="scm-part">Part ' + q.part + ' · ' + esc(PARTS[q.part].n) + '</div><div class="scm-q">' + esc(q.q) + '</div>';
    if (q.type === 'scale') {
      var v = P.ans[q.k] || 5;
      body(head + '<div class="scm-scale"><div class="scm-orb" id="mnOrb"><b id="mnNum">' + v + '</b><span id="mnWord">' + nowWord(v) + '</span></div>' +
        '<input class="scm-range" id="mnRange" type="range" min="1" max="10" step="1" value="' + v + '" oninput="mnSlide(this.value)" aria-label="' + esc(q.q) + '">' +
        '<div class="scm-ends"><span>' + esc(q.lo) + '</span><span>' + esc(q.hi) + '</span></div></div>' +
        '<button class="scm-btn" onclick="mnScaleNext()">Next</button>' + (P.i ? '<button class="scm-btn gh" onclick="mnPrev()">Back</button>' : '') + '</div>');
      mnSlide(v); return;
    }
    body(head + q.o.map(function (o, i) { return '<button class="scm-o' + (P.ans[q.k] === o[1] ? ' on' : '') + '" style="animation-delay:' + (i * .07) + 's" onclick="mnPick(\'' + o[1] + '\',this)"><span class="scm-oi">' + ic(o[2] || 'sparkle', 18, '#cfe8bd') + '</span><span>' + esc(o[0]) + '</span></button>'; }).join('') +
      (P.i ? '<button class="scm-btn gh" onclick="mnPrev()">Back</button>' : '') + '</div>');
  };
  window.mnSlide = function (v) {
    v = +v; var o = document.getElementById('mnOrb'); if (!o) return;
    document.getElementById('mnNum').textContent = v; document.getElementById('mnWord').textContent = nowWord(v);
    var c = nowCol(v); o.style.background = 'radial-gradient(circle at 35% 30%,#fff7e6,' + c + ')'; o.style.boxShadow = '0 0 ' + (18 + v * 4) + 'px ' + c;
    P.ans.now = v;
  };
  window.mnScaleNext = function () { if (!P.ans.now) P.ans.now = 5; P.i++; mnQ(); };
  window.mnPrev = function () { P.i = Math.max(0, P.i - 1); mnQ(true); };
  window.mnPick = function (v, el) {
    el.classList.add('on'); P.ans[Q[P.i].k] = v;
    setTimeout(function () { P.i++; if (P.i < Q.length) mnQ(); else mnDone(); }, 260);
  };
  function mnDone() {
    var g = gs(); g.money = g.money || {}; P.ans.at = Date.now(); g.money.a = P.ans; save(g);
    try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
    var st = STYLE[P.ans.extra] || STYLE.both, hasB = done((g.money || {}).b);
    body('<div class="eyebrow" style="text-align:center;display:block;margin-top:14px">Your money style</div>' +
      '<div class="scm-style"><div class="scm-coin">' + ic('chart', 24, '#5b3d10') + '</div><div><b>' + st.n + '</b><p>' + esc(st.d) + '</p></div></div>' +
      mapHTML(g, { id: 'mnMap' }) +
      '<div class="scm-priv" style="justify-content:center">' + ic('sparkle', 13, '#cfe8bd') + (hasB ? 'Your money insights are in your diagnosis, under Results.' : 'When ' + esc(nm(g, 'b')) + ' answers, you\'ll both see where you match and what to work on.') + '</div>' +
      '<div class="scm-priv" style="justify-content:center;margin-top:4px">' + ic('pillows', 13, '#cfe8bd') + 'The deeper money questions come up as surprise cards in your Pillow Game.</div>' +
      '<button class="scm-btn" onclick="mnBack()">Done ✦</button>');
    animate(document.getElementById('mnBody'));
  }
  /* The money map on its own screen (from the profile box) */
  window.mnShowMap = function () {
    var g = gs(), hasA = done((g.money || {}).a);
    show('s-money');
    body('<div class="eyebrow" style="text-align:center;display:block;margin-top:14px">Money &amp; us</div>' + mapHTML(g, { id: 'mnMap' }) +
      '<button class="scm-btn' + (hasA ? ' gh' : '') + '" onclick="mnOpen()">' + (hasA ? 'Edit my money answers' : 'Answer my money questions') + '</button>' +
      '<button class="scm-btn gh" onclick="mnBack()">Back to my ritual</button>');
    animate(document.getElementById('mnBody'));
  };
  window.mnRefresh = function () { try { if (window.cpfRefresh) cpfRefresh(); } catch (e) {} };
  try { if (window.cpfRefresh) cpfRefresh(); } catch (e) {}
})();
