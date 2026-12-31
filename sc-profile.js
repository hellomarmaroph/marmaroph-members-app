/* Sacred Connection · "Our couple profile" on the ritual's main screen.
   The relationship-stage quiz lives here, answered together once. Every game in the ritual
   reads it (scg_state.stage). When it's filled, the card shows the answers, not the questions. */
(function () {
  if (typeof show !== 'function' || !window.STAGE_QUIZ) return;
  var ICO = { 1: 'sparkle', 2: 'sprout', 3: 'home', 4: 'tree' };
  function gs() { try { return JSON.parse(localStorage.getItem('scg_state') || 'null') || {}; } catch (e) { return {}; } }
  function save(g) { try { localStorage.setItem('scg_state', JSON.stringify(g)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n, s, c) { return window.SCV ? SCV.icon(n, s || 20, c) : ''; }
  function ansText(st) {
    var a = st.ans || {}, out = [];
    STAGE_QUIZ.forEach(function (q) { var o = q.o[a[q.k]]; if (o) out.push(o[0]); });
    return out;
  }

  var css = document.createElement('style');
  css.textContent =
    '.cpf{margin:14px 18px 0;padding:18px;border-radius:20px;border:1px solid rgba(230,185,143,.3);background:radial-gradient(circle at 15% 0%,rgba(243,217,164,.14),rgba(60,12,40,.4));position:relative;overflow:hidden}' +
    '.cpf-h{display:flex;align-items:center;gap:8px;font-size:9.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}' +
    '.cpf-t{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:24px;color:#fff;margin-top:6px;line-height:1.15}' +
    '.cpf-s{font-size:12px;color:rgba(255,255,255,.62);line-height:1.6;margin-top:6px}' +
    '.cpf-stage{display:flex;align-items:center;gap:14px;margin-top:12px}' +
    '.cpf-badge{width:58px;height:58px;border-radius:18px;flex:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 25%,rgba(243,217,164,.3),rgba(232,154,184,.08));border:1px solid rgba(230,185,143,.4);box-shadow:0 0 24px rgba(243,217,164,.18)}' +
    '.cpf-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.cpf-chips span{font-size:10.5px;color:#fff;padding:6px 10px;border-radius:20px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}' +
    '.cpf-path{display:flex;gap:4px;margin-top:14px}.cpf-path div{flex:1;height:4px;border-radius:4px;background:rgba(255,255,255,.1)}.cpf-path div.on{background:linear-gradient(90deg,#f3d9a4,#c9867a)}' +
    '.cpf-pl{display:flex;justify-content:space-between;margin-top:6px;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.4)}.cpf-pl b{color:var(--gold);font-weight:600}' +
    '.cpf-edit{all:unset;cursor:pointer;position:absolute;top:16px;right:16px;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.55);display:flex;align-items:center;gap:5px}' +
    '#s-profile .pf-wrap{padding:0 18px 30px}.pf-q{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:26px;color:#fff;text-align:center;margin-top:18px;line-height:1.2}' +
    '.pf-bar{height:3px;border-radius:3px;background:rgba(255,255,255,.1);margin:18px 0 0;overflow:hidden}.pf-bar i{display:block;height:100%;background:linear-gradient(90deg,#f3d9a4,#e89ab8);transition:width .4s}' +
    '.pf-o{display:block;width:100%;text-align:left;margin-top:10px;padding:16px 18px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#fff;font:inherit;font-size:14px;cursor:pointer;transition:all .25s}' +
    '.pf-o.on{border-color:var(--gold);background:rgba(230,185,143,.14)}' +
    '.cpf-prog{height:3px;border-radius:3px;background:rgba(255,255,255,.1);margin:12px 0 4px;overflow:hidden}.cpf-prog i{display:block;height:100%;background:linear-gradient(90deg,#f3d9a4,#e89ab8);transition:width .6s}' +
    '.pfr{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.07)}.pfr:first-of-type{border-top:none}' +
    '.pfr-n{width:28px;height:28px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:16px;color:var(--gold);border:1.5px solid rgba(230,185,143,.5)}.pfr.done .pfr-n{background:var(--gold);color:#2a0717;border-color:var(--gold)}' +
    '.pfr-b{flex:1;min-width:0}.pfr-t{display:flex;align-items:center;gap:6px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:rgba(255,255,255,.8)}' +
    '.pfr-s{font-size:11px;color:rgba(255,255,255,.5);margin-top:3px}.pfr-a{margin-top:4px}.pfr-a b{display:block;font-family:"Cormorant Garamond",serif;font-size:17px;font-weight:500;color:#fff;line-height:1.25}.pfr-a span{display:block;font-size:10.5px;color:rgba(255,255,255,.5);margin-top:2px}' +
    '.pfr-btn{all:unset;cursor:pointer;flex:none;font-size:10px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#2a0717;background:linear-gradient(135deg,#f3d9a4,#c9867a);padding:9px 14px;border-radius:20px}.pfr-btn.ed{background:none;color:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.15);padding:7px 11px}' +
    '.s4-sum{margin:14px 18px 0;padding:14px 16px;border-radius:18px;border:1px solid rgba(230,185,143,.25);background:linear-gradient(135deg,rgba(243,217,164,.08),rgba(232,154,184,.05))}' +
    '.s4c{display:flex;align-items:center;gap:10px;margin-top:8px}.s4c span{display:block;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45)}.s4c b{display:block;font-family:"Cormorant Garamond",serif;font-size:16px;font-weight:500;color:#fff;line-height:1.2}.s4c i{font-style:italic;color:rgba(255,255,255,.4)}' +
    '.s4n{display:flex;align-items:center}.s4g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}.s4p{padding:10px;border-radius:12px;background:rgba(255,255,255,.04)}.s4n{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-weight:700}' +
    '.s4-prof{margin:12px 18px 0;padding:10px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);display:flex;align-items:center;gap:10px;cursor:pointer}' +
    '.s4-prof b{font-family:"Cormorant Garamond",serif;font-size:17px;font-weight:500;color:#fff}.s4-prof span{font-size:10.5px;color:rgba(255,255,255,.55)}';
  document.head.appendChild(css);

  var css2 = document.createElement('style');
  css2.textContent =
    '.pf-in{opacity:0;animation:pfIn .7s cubic-bezier(.2,.8,.2,1) forwards}@keyframes pfIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}' +
    '.pf-hero{display:flex;justify-content:center;margin-top:10px}.pf-spin{animation:pfSpin 30s linear infinite}@keyframes pfSpin{to{transform:rotate(360deg)}}' +
    '.pf-pulse{animation:pfPulse 2.6s ease-in-out infinite}@keyframes pfPulse{0%,100%{opacity:.55}50%{opacity:1}}' +
    '.pf-steps{display:flex;align-items:center;margin:16px 0 0}.pf-line{flex:1;height:1px;background:rgba(230,185,143,.25);margin-bottom:18px}' +
    '.pf-step{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;width:62px}.pf-step i{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.03);transition:all .3s}' +
    '.pf-step span{font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.45);text-align:center}.pf-step.past i{border-color:rgba(230,185,143,.4)}' +
    '.pf-step.on i{border-color:var(--gold);background:rgba(230,185,143,.16);box-shadow:0 0 18px rgba(243,217,164,.35)}.pf-step.on span{color:var(--gold)}.pf-step.sel i{transform:scale(1.12)}' +
    '.pf-tip{font-size:12px;line-height:1.6;color:rgba(255,255,255,.66);text-align:center;margin:10px 6px 0;min-height:36px;transition:opacity .3s}' +
    '.pf-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}' +
    '.pf-tile{all:unset;cursor:pointer;opacity:0;animation:pfIn .6s forwards;border-radius:16px;padding:12px 8px;text-align:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);transition:border-color .25s,transform .25s}' +
    '.pf-tile.on{border-color:var(--gold);transform:translateY(-3px)}.pf-tile span{display:block;font-size:7.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45);margin-top:6px}.pf-tile b{display:block;font-family:"Cormorant Garamond",serif;font-size:15px;font-weight:500;color:#fff;line-height:1.2;margin-top:3px}' +
    '.pf-path{display:flex;gap:14px;align-items:center;margin-top:16px;padding:14px 16px;border-radius:18px;background:linear-gradient(135deg,rgba(243,217,164,.12),rgba(232,154,184,.06));border:1px solid rgba(230,185,143,.3)}' +
    '.pf-letter{width:54px;height:54px;flex:none;border-radius:16px;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:34px;color:#2a0717;background:linear-gradient(135deg,#f3d9a4,#c9867a)}' +
    '.pf-pk{font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-weight:700}.pf-pn{font-family:"Cormorant Garamond",serif;font-size:22px;color:#fff;line-height:1.1}.pf-pd{font-size:11.5px;color:rgba(255,255,255,.62);line-height:1.5;margin-top:3px}' +
    '.pf-marmi{margin-top:10px;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.035);font-size:12.5px;font-style:italic;line-height:1.65;color:rgba(255,255,255,.72)}.pf-marmi span{display:block;font-style:normal;font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--sky,#9fd3c7);margin-bottom:4px}' +
    '.pf-games{margin-top:12px;padding:14px 16px;border-radius:16px;border:1px solid rgba(255,255,255,.08)}.pf-games>div:not(.pf-pk){display:flex;gap:10px;align-items:center;font-size:12px;color:rgba(255,255,255,.72);margin-top:8px}.pf-games b{color:#fff;font-weight:600}' +
    '.pf-plan{display:grid;gap:8px;margin-top:12px}.pf-plan div{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04)}.pf-plan b{width:24px;height:24px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:14px;font-weight:500;color:var(--gold);border:1px solid rgba(230,185,143,.5)}.pf-plan span{font-family:"Cormorant Garamond",serif;font-size:17px;color:#fff}.pf-plan i{margin-left:auto;font-style:normal;font-size:9.5px;letter-spacing:.08em;color:rgba(255,255,255,.45)}' +
    '.pf-done-hint{font-size:10.5px;color:rgba(255,255,255,.45);text-align:center;margin-top:10px}' +
    '.cc{padding:16px}.cc-top{display:flex;gap:10px;align-items:center}.cc-orb{flex:none;cursor:pointer;margin:-8px -6px -8px -10px}.cc-id{flex:1;min-width:0}' +
    '.cc-names{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:22px;color:#fff;line-height:1.1;margin-top:4px}.cc-names em{color:var(--gold)}.cc-stage{font-size:10px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;margin-top:4px}' +
    '.cc-chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}.cc-chips span{font-size:9.5px;color:rgba(255,255,255,.8);padding:4px 8px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}.cc-chips .pth{border-color:rgba(230,185,143,.5);color:#f3d9a4}' +
    '.cc-prog{height:3px;border-radius:3px;background:rgba(255,255,255,.08);margin:14px 0 0;overflow:hidden}.cc-prog i{display:block;height:100%;background:linear-gradient(90deg,#f3d9a4,#e89ab8);transition:width .8s}' +
    '.cc-people{display:grid;grid-template-columns:1fr 26px 1fr;gap:4px;align-items:center;margin-top:14px}.cc-heart{display:flex;justify-content:center;animation:pfPulse 1.8s ease-in-out infinite}' +
    '.pc{perspective:800px;cursor:pointer;height:272px}.pc-in{position:relative;width:100%;height:100%;transition:transform .7s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}.pc.flip .pc-in{transform:rotateY(180deg)}' +
    '.pc-f,.pc-b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:16px;padding:12px 10px;border:1px solid rgba(230,185,143,.22);background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(60,12,40,.4))}' +
    '.pc-b{transform:rotateY(180deg);overflow:auto}.pc-b p{font-size:11px;line-height:1.5;color:rgba(255,255,255,.75);margin:8px 0 0}.pc-k{font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);font-weight:700}' +
    '.pc-avw{position:relative;width:46px;margin:0 auto}' +
    '.pc-cam{position:absolute;right:-6px;bottom:-4px;width:22px;height:22px;border-radius:50%;border:2px solid #2a0b1c;background:#e6b98f;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}' +
    '.pc-addph{display:block;margin:6px auto 0;font-family:inherit;font-size:9.5px;letter-spacing:.08em;color:var(--gold,#e6b98f);background:transparent;border:1px dashed rgba(230,185,143,.5);border-radius:99px;padding:4px 10px;cursor:pointer}' +
    '.pc-av{width:38px;height:38px;border-radius:50%;margin:0 auto;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:20px;color:#2a0717;background:linear-gradient(135deg,#f3d9a4,#e89ab8);box-shadow:0 0 16px rgba(243,217,164,.3)}' +
    '.pc-nm{text-align:center;font-family:"Cormorant Garamond",serif;font-size:17px;color:#fff;margin-top:4px}' +
    '.pc-row{display:flex;gap:8px;align-items:center;margin-top:9px}.pc-row span{display:block;font-size:7px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45)}.pc-row b{display:block;font-family:"Cormorant Garamond",serif;font-size:14.5px;font-weight:500;color:#fff;line-height:1.15}' +
    '.pc-row i{font-size:10.5px;color:rgba(255,255,255,.45)}.pc-row button{all:unset;cursor:pointer;font-size:9px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#2a0717;background:linear-gradient(135deg,#f3d9a4,#c9867a);padding:5px 9px;border-radius:12px;margin-top:2px}' +
    '.pc-hint{position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:7px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.3)}' +
    '.cc-link{all:unset;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:12px;padding:10px 0;border-radius:12px;background:rgba(230,185,143,.08);font-size:10px;letter-spacing:.1em;text-transform:uppercase;font-weight:600;color:#f3d9a4}' +
    '.pc-own{position:absolute;top:8px;left:10px;font-size:7px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--gold)}.pf-lbl{display:block;font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);font-weight:700;margin:10px 0 4px}' +
    '.pf-whos{display:flex;align-items:center;gap:8px;margin-top:12px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);font-size:11.5px;color:rgba(255,255,255,.7)}.pf-whos b{color:#fff;font-weight:600}.pf-whos button{all:unset;cursor:pointer;margin-left:auto;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:#f3d9a4}' +
    '.pf-me{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(230,185,143,.25)}.pf-me b{display:block;font-family:"Cormorant Garamond",serif;font-size:18px;font-weight:500;color:#fff}.pf-me span{font-size:10.5px;color:rgba(255,255,255,.5)}' +
    '.pf-ph{border-radius:50%;object-fit:cover;border:1.5px solid rgba(243,217,164,.6);flex:none}.pc-em{text-align:center;font-size:8.5px;color:rgba(255,255,255,.45);margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pf-whos i{font-style:normal;color:rgba(255,255,255,.45);font-size:10px}' +
    '.pc-lock{display:inline-flex;align-items:center;gap:4px;font-style:normal;font-size:10px;color:rgba(255,255,255,.45)}.pc-wait{position:absolute;bottom:8px;left:8px;right:8px;text-align:center;font-size:8.5px;letter-spacing:.08em;color:rgba(255,255,255,.45)}.pc-wait button{all:unset;cursor:pointer;font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#f3d9a4;border:1px solid rgba(230,185,143,.45);border-radius:12px;padding:5px 9px}' +
    '.cc-restart{all:unset;cursor:pointer;display:block;width:100%;text-align:center;margin-top:12px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5)}.cc-restart:hover{color:#f3d9a4}' +
    '.cc-confirm{margin-top:10px;padding:14px;border-radius:14px;background:rgba(232,154,184,.08);border:1px solid rgba(232,154,184,.25);text-align:center}.cc-confirm b{font-family:"Cormorant Garamond",serif;font-size:18px;font-weight:500;color:#fff}.cc-confirm p{font-size:11.5px;line-height:1.6;color:rgba(255,255,255,.65);margin:6px 0 10px}' +
    '.cc-cbtn{display:flex;gap:8px}.cc-cbtn button{all:unset;cursor:pointer;flex:1;text-align:center;padding:10px 0;border-radius:12px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.15)}.cc-cbtn .ok{color:#2a0717;background:linear-gradient(135deg,#f3d9a4,#c9867a);border:none}' +
    '.cc-edit{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:12px}.cc-edit span{font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.35)}.cc-edit button{all:unset;cursor:pointer;font-size:9.5px;color:rgba(255,255,255,.6);padding:5px 9px;border-radius:12px;border:1px solid rgba(255,255,255,.12)}' +
    '.cl{margin-top:14px;padding:14px;border-radius:18px;background:rgba(255,255,255,.035);border:1px solid rgba(230,185,143,.25)}' +
    '.cl-h{display:flex;justify-content:space-between;align-items:center;font-size:9px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:var(--gold)}.cl-h b{color:#fff;font-weight:600}' +
    '.cl-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}' +
    '.cl-i{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:14px;border:1px dashed rgba(230,185,143,.35);text-align:center}' +
    '.cl-i i{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;background:rgba(230,185,143,.1)}.cl-i span{font-size:9.5px;letter-spacing:.06em;color:rgba(255,255,255,.75);line-height:1.2}' +
    '.cl-i.ok{border-style:solid;border-color:rgba(159,211,199,.45)}.cl-i.ok i{background:#9fd3c7;color:#123;font-weight:700}' +
    '.cl-next{all:unset;cursor:pointer;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;margin-top:12px;padding:16px 18px;border-radius:16px;background:linear-gradient(135deg,#f3d9a4,#e6b98f 45%,#e89ab8);color:#2a0717;box-shadow:0 8px 26px rgba(232,154,184,.28);animation:clGlow 2.6s ease-in-out infinite}' +
    '.cl-next span{flex:1;font-family:"Cormorant Garamond",serif;font-size:21px;font-weight:500;line-height:1.1}.cl-next small{display:block;font-family:Montserrat,sans-serif;font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;opacity:.7;margin-bottom:2px}.cl-next em{font-style:normal;font-size:20px}' +
    '@keyframes clGlow{0%,100%{box-shadow:0 8px 26px rgba(232,154,184,.22)}50%{box-shadow:0 8px 34px rgba(243,217,164,.5)}}' +
    '.cl-note{font-size:10.5px;color:rgba(255,255,255,.5);text-align:center;margin-top:8px}.cl-done{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:10px;font-size:11px;color:rgba(255,255,255,.7)}' +
    '@media (prefers-reduced-motion:reduce){.pf-in,.pf-tile{opacity:1;animation:none}.pf-spin,.pf-pulse,.cl-next{animation:none}}';
  document.head.appendChild(css2);

  var sec = document.createElement('section');
  sec.className = 'screen'; sec.id = 's-profile';
  sec.innerHTML = '<div class="stage-head"><span class="back-link" onclick="pfBack()">← My Ritual</span><span class="stage-count"></span></div><div class="pf-wrap" id="pfBody"></div>';
  document.body.appendChild(sec);

  var CHECK = [
    { k: 'c1', q: 'Right now, the two of you feel most like...', o: [['Roommates who run a home', 'A', 'We talk about bills, plans and who\'s picking up what.'], ['Good, but on autopilot', 'B', 'There\'s love. There\'s also a lot of routine.'], ['Close, and we want more', 'C', 'We\'re solid. We want more spark and depth.']] },
    { k: 'c2', q: 'When something bothers you, you usually...', o: [['Keep it in', 'A', 'It\'s easier than starting a conversation that might go wrong.'], ['Bring it up, and it turns into a fight', 'B', 'We talk, but it gets heated fast.'], ['Talk it through', 'C', 'It\'s not always easy, but we get there.']] },
    { k: 'c3', q: 'Your last real conversation (not logistics) was...', o: [['I honestly can\'t remember', 'A', 'Life has been loud.'], ['Sometime last week', 'B', 'On a good day, when we had the energy.'], ['Today or yesterday', 'C', 'We make time, and we want to protect it.']] }
  ];
  var QS = CHECK.concat(STAGE_QUIZ);
  var PATHN = { A: 'Reconnect', B: 'Deepen', C: 'Ignite' };
  function chk() { try { return JSON.parse(localStorage.getItem('sc_check') || 'null') || {}; } catch (e) { return {}; } }
  function curPath() { try { return (window.S && window.S.path) || localStorage.getItem('sc_p') || ''; } catch (e) { return ''; } }
  var P = { i: 0, ans: {}, back: 's-home' };
  function body(h) { document.getElementById('pfBody').innerHTML = h; window.scrollTo(0, 0); }
  window.pfBack = function () { if (P.back === 's4') goStep(4); else pfHome(); };
  window.pfOpen = function (from) {
    var g0 = gs(); if ((!realName(g0.a) || !realName(g0.b)) && !status().linked) { pfHome(); setTimeout(pfNames, 200); return; }
    var a0 = (gs().stage && gs().stage.ans) ? JSON.parse(JSON.stringify(gs().stage.ans)) : {}, c = chk();
    ['c1', 'c2', 'c3'].forEach(function (k, i) { var v = c[k] || (k === 'c1' ? curPath() : ''); var idx = ['A', 'B', 'C'].indexOf(v); if (idx > -1) a0[k] = idx; });
    P = { i: 0, ans: a0, back: from || 's-home' };
    show('s-profile'); pfIntro();
  };
  function pfIntro() {
    var g = gs();
    body('<div class="eyebrow" style="text-align:center;display:block;margin-top:12px">Our couple profile</div>' +
      '<div class="sec-title" style="margin-top:6px">Where are you two now?</div>' +
      '<p class="cpf-s" style="text-align:center;margin:10px 8px 0">Six questions, answered together, once. Answer for how it feels today, not how it looked on your best holiday. Every game in this ritual is built on these answers: the cards you get, the questions you\'re asked and the reflections you read. You can update it whenever your relationship moves.</p>' +
      '<div style="display:flex;justify-content:center;gap:18px;margin:22px 0 4px">' + [1, 2, 3, 4].map(function (l) { return '<div style="text-align:center;width:64px">' + ic(ICO[l], 26, STAGES[l].c) + '<div style="font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-top:6px">' + STAGES[l].n + '</div></div>'; }).join('') + '</div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="pfQ()">' + (g.stage ? 'Update our answers' : 'Start together') + '</button>');
  }
  window.pfQ = function () {
    var q = QS[P.i];
    body('<div class="pf-bar"><i style="width:' + (P.i / QS.length * 100) + '%"></i></div>' +
      '<div class="eyebrow" style="text-align:center;display:block;margin-top:16px">' + (P.i + 1) + ' of ' + QS.length + '</div>' +
      '<div class="pf-q">' + esc(q.q) + '</div>' +
      q.o.map(function (o, i) { return '<button class="pf-o' + (P.ans[q.k] === i ? ' on' : '') + '" onclick="pfPick(' + i + ',this)">' + esc(o[0]) + (typeof o[2] === 'string' && o[2].length > 6 ? '<span style="display:block;font-size:11.5px;color:rgba(255,255,255,.5);margin-top:3px">' + esc(o[2]) + '</span>' : '') + '</button>'; }).join('') +
      (P.i ? '<button class="btn btn-ghost" style="width:100%;margin-top:12px;font-size:11px" onclick="P_back()">Back</button>' : ''));
  };
  window.P_back = function () { P.i = Math.max(0, P.i - 1); pfQ(); };
  window.pfPick = function (i, el) {
    el.classList.add('on'); P.ans[QS[P.i].k] = i;
    setTimeout(function () { P.i++; if (P.i < QS.length) pfQ(); else pfDone(); }, 220);
  };
  function pfDone() {
    var c = { c1: 'ABC'[P.ans.c1] || 'B', c2: 'ABC'[P.ans.c2] || 'B', c3: 'ABC'[P.ans.c3] || 'B', by: names().a, at: Date.now() };
    try { localStorage.setItem('sc_check', JSON.stringify(c)); } catch (e) {}
    var locked = !canRestart() && curPath(); if (locked) c.c1 = curPath();
    try { localStorage.setItem('sc_check', JSON.stringify(c)); } catch (e) {}
    if (!locked) { try { if (window.S) { window.S.path = c.c1; if (typeof sv === 'function') sv(); } else localStorage.setItem('sc_p', c.c1); } catch (e) {} }
    P.locked = locked;
    var g = gs(), old = g.stage ? g.stage.l : 0, r = stageOf({ time: P.ans.time, home: P.ans.home, bond: P.ans.bond });
    g.stage = { l: r.l, home: r.home, ans: r.ans, at: Date.now(), checkedAt: (g.nights || []).length };
    g.stageLog = g.stageLog || []; if (old !== r.l) { var d = new Date(); g.stageLog.push({ l: r.l, d: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) }); }
    save(g);
    try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
    resultView(old && old !== r.l);
  }
  /* The result: a living profile, not a list */
  var TIP = {
    time: ['How long', 'Long love needs renewal; new love needs curiosity. Your cards follow where you are.'],
    home: ['Where you live', 'Sharing a home brings chores and routines into love. Living apart brings distance. The cards fit both.'],
    bond: ['What you are', 'Dating, committed, engaged or married: each brings its own questions about the future.']
  };
  var PATHFOCUS = { A: 'Gentle reconnection first: small, safe moments and repair.', B: 'Curiosity: rediscover the person you think you already know.', C: 'Newness and play: add spark to something already strong.' };
  function orbit(l, size) {
    var Sx = STAGES[l], R = size / 2, h = '<svg class="pf-orbit" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
      '<defs><radialGradient id="pfGlow"><stop offset="0" stop-color="' + Sx.c + '" stop-opacity=".45"/><stop offset="1" stop-color="' + Sx.c + '" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="' + R + '" cy="' + R + '" r="' + (R * .62) + '" fill="url(#pfGlow)" class="pf-pulse"/>' +
      '<g class="pf-spin" style="transform-origin:' + R + 'px ' + R + 'px"><circle cx="' + R + '" cy="' + R + '" r="' + (R * .86) + '" fill="none" stroke="rgba(230,185,143,.35)" stroke-dasharray="2 6"/>';
    [1, 2, 3, 4].forEach(function (k, i) { var an = -Math.PI / 2 + i * Math.PI / 2, x = R + Math.cos(an) * R * .86, y = R + Math.sin(an) * R * .86; h += '<circle cx="' + x + '" cy="' + y + '" r="' + (k === l ? 6 : 3.5) + '" fill="' + (k <= l ? STAGES[k].c : 'rgba(255,255,255,.25)') + '"' + (k === l ? ' class="pf-pulse"' : '') + '/>'; });
    h += '</g><circle cx="' + R + '" cy="' + R + '" r="' + (R * .5) + '" fill="rgba(42,7,23,.6)" stroke="' + Sx.c + '" stroke-opacity=".6"/>' +
      '<foreignObject x="' + (R - 22) + '" y="' + (R - 22) + '" width="44" height="44">' + ic(ICO[l], 44, Sx.c) + '</foreignObject></svg>';
    return h;
  }
  function resultView(moved) {
    var g = gs(), st = g.stage, Sx = STAGES[st.l], c = chk(), p = c.c1 || curPath() || 'B', pd = (window.pD && pD[p]) || {};
    var q = STAGE_QUIZ, a = st.ans || {};
    var tiles = ['time', 'home', 'bond'].map(function (k, i) { var qq = q.filter(function (x) { return x.k === k; })[0], o = qq && qq.o[a[k]];
      return '<button class="pf-tile" style="animation-delay:' + (.5 + i * .12) + 's" onclick="pfTip(\'' + k + '\',this)">' + ic(k === 'time' ? 'time' : k === 'home' ? 'home' : 'heart', 20) + '<span>' + TIP[k][0] + '</span><b>' + esc(o ? o[0] : '') + '</b></button>'; }).join('');
    var steps = [1, 2, 3, 4].map(function (k) { return '<button class="pf-step' + (k === st.l ? ' on' : k < st.l ? ' past' : '') + '" onclick="pfStage(' + k + ',this)"><i>' + ic(ICO[k], 16, k <= st.l ? STAGES[k].c : 'rgba(255,255,255,.4)') + '</i><span>' + STAGES[k].n + '</span></button>'; }).join('<div class="pf-line"></div>');
    body('<div class="pf-res">' +
      '<div class="pf-hero pf-in">' + orbit(st.l, 190) + '</div>' +
      '<div class="eyebrow pf-in" style="text-align:center;display:block;margin-top:6px;animation-delay:.1s">' + (moved ? 'You\'ve moved to a new stage' : 'Your couple profile') + '</div>' +
      '<div class="sec-title pf-in" style="margin-top:2px;animation-delay:.15s">' + Sx.n + (st.home === 'ld' ? ' <span style="font-size:17px;opacity:.7">· long distance</span>' : '') + '</div>' +
      '<div class="pf-steps pf-in" style="animation-delay:.25s">' + steps + '</div>' +
      '<div class="pf-tip" id="pfStageTip">' + esc(Sx.about) + '</div>' +
      '<div class="pf-tiles">' + tiles + '</div><div class="pf-tip" id="pfTileTip">Tap an answer to see why it matters.</div>' +
      '<div class="pf-path pf-in" style="animation-delay:.9s"><div class="pf-letter">' + p + '</div><div><div class="pf-pk">Your path</div><div class="pf-pn">' + PATHN[p] + '</div><div class="pf-pd">' + esc(PATHFOCUS[p]) + (P.locked ? ' Your path stays the same after your first two days, so your ritual isn\'t broken.' : '') + '</div></div></div>' +
      (pd.m ? '<div class="pf-marmi pf-in" style="animation-delay:1s"><span>Marmi says</span>' + esc(pd.m) + '</div>' : '') +
      '<div class="pf-games pf-in" style="animation-delay:1.1s"><div class="pf-pk" style="margin-bottom:8px">What this changes</div>' +
      '<div>' + ic('sparkle', 16) + '<span><b>' + stageCards().length + ' cards</b> made for ' + Sx.n + ' join your deck</span></div>' +
      '<div>' + ic('compass', 16) + '<span>Your daily tips follow <b>Path ' + p + '</b></span></div>' +
      '<div>' + ic('words', 16) + '<span>Reflections on your answers speak to <b>' + Sx.n.toLowerCase() + '</b> couples</span></div></div>' +
      '<button class="btn btn-primary pf-in" style="width:100%;margin-top:18px;animation-delay:1.2s" onclick="pfBack()">Save our profile ✦</button></div>');
  }
  function stageCards() { var Sx = STAGES[(gs().stage || {}).l || 2]; return Sx.q.concat(gs().stage && gs().stage.home === 'ld' ? (window.STAGE_LD || []) : []); }
  window.pfTip = function (k, el) { document.querySelectorAll('.pf-tile').forEach(function (t) { t.classList.remove('on'); }); el.classList.add('on'); document.getElementById('pfTileTip').textContent = TIP[k][1]; };
  window.pfStage = function (k, el) { document.querySelectorAll('.pf-step').forEach(function (t) { t.classList.remove('sel'); }); el.classList.add('sel'); var cur = (gs().stage || {}).l; document.getElementById('pfStageTip').innerHTML = '<b style="color:' + STAGES[k].c + '">' + STAGES[k].n + (k === cur ? ' · you are here' : k < cur ? ' · already lived' : ' · still ahead') + '</b><br>' + esc(STAGES[k].about); };
  window.pfView = function () { show('s-profile'); P.back = 's-home'; resultView(false); };

  /* ── Our profile: the three set-up quizzes, on the main screen ── */
  var LN = { words: 'Words', time: 'Quality Time', gifts: 'Gifts', service: 'Service', touch: 'Touch' };
  function names() { var g = gs(); return { a: g.a || (typeof myName === 'function' && myName()) || 'You', b: g.b || 'Partner' }; }
  function status() {
    var g = gs(), m = g.mirror || {}, l = g.lang || {};
    var linked = false; try { linked = !!(window._cpState && window._cpState.joined); } catch (e) {}
    return {
      stage: !!(g.stage && STAGES[g.stage.l]),
      who: !!(m.a && m.a.self && m.b && m.b.self), whoA: !!(m.a && m.a.self), whoB: !!(m.b && m.b.self),
      lang: !!(l.a && l.a.p && l.b && l.b.p), langA: !!(l.a && l.a.p), langB: !!(l.b && l.b.p), linked: linked,
      moneyA: mdone((g.money || {}).a), moneyB: mdone((g.money || {}).b), money: mdone((g.money || {}).a) && mdone((g.money || {}).b)
    };
  }
  function mdone(m) { return !!(m && m.at && m.extra && m.home); }
  window.pfMoney = function () { if (window.mnOpen) mnOpen(); };
  window.pfLang = function () { if (window.llOpen) return llOpen(); openTool('game', 'Love languages'); };
  function row(n, done, title, sub, answer, btn, onclick, ico) {
    return '<div class="pfr' + (done ? ' done' : '') + '"><div class="pfr-n">' + (done ? '✓' : n) + '</div><div class="pfr-b">' +
      '<div class="pfr-t">' + ic(ico, 15, done ? '#f3d9a4' : 'rgba(255,255,255,.55)') + title + '</div>' +
      (done ? '<div class="pfr-a">' + answer + '</div>' : '<div class="pfr-s">' + sub + '</div>') + '</div>' +
      '<button class="pfr-btn' + (done ? ' ed' : '') + '" onclick="' + onclick + '">' + (done ? 'Edit' : btn) + '</button></div>';
  }
  function hideOldCheck() {
    var qw = document.getElementById('quizWrap'); if (!qw) return;
    qw.style.display = 'none';
    var p = qw.previousElementSibling, n = 0;
    while (p && !p.classList.contains('deco-art')) { p.style.display = 'none'; p = p.previousElementSibling; }
    document.querySelectorAll('#s-welcome .flow-card').forEach(function (fc) {
      var t = fc.querySelector('.flow-title'); if (t && /Connection Check/.test(t.textContent)) {
        t.textContent = 'Our profile'; var d = fc.querySelector('.flow-desc'); if (d) d.textContent = 'Three quizzes that shape every game';
        fc.onclick = function () { var c = document.getElementById('cpfWrap'); if (c) c.scrollIntoView({ behavior: 'smooth' }); };
      }
    });
  }
  var LTIP = { words: 'Say it out loud: specific praise, kind texts, "I\'m proud of you".', time: 'Undivided attention: phones away, eyes up, unhurried time.', gifts: 'Small, thoughtful things that say "I thought of you".', service: 'Take something off their plate without being asked.', touch: 'Hugs, a hand held, closeness without a reason.' };
  var LICO = { words: 'words', time: 'time', gifts: 'gifts', service: 'service', touch: 'touch' };
  function meAvatar(sz) {
    if (window.SCP) return SCP.avatar('a', sz, (memberMe() && memberMe().name) || names().a);
    var me = memberMe(), init = esc(((me && me.name) || names().a).charAt(0).toUpperCase());
    return me && me.photo ? '<img class="pf-ph" src="' + esc(me.photo) + '" alt="" style="width:' + sz + 'px;height:' + sz + 'px">' : '<div class="pc-av" style="width:' + sz + 'px;height:' + sz + 'px;margin:0">' + init + '</div>';
  }
  function personTile(w) {
    var g = gs(), st = status(), n = names(), m = (g.mirror || {})[w], l = (g.lang || {})[w], T = window.SC_TYPES || {}, nm = n[w];
    var mine = w === 'a', canHere = mine;
    var typeRow = m && m.self ? '<div class="pc-row">' + ic('compass', 16) + '<div><span>Type' + (m.wing ? ' · wing' : '') + '</span><b>' + m.self + (m.wing ? 'w' + m.wing : '') + ' · ' + (T[m.self] ? T[m.self].n.replace('The ', '') : '') + '</b></div></div>'
      : '<div class="pc-row pc-miss">' + ic('compass', 16, 'rgba(255,255,255,.35)') + '<div><span>Type</span>' + (canHere ? '<button onclick="event.stopPropagation();miOpen()">Find yours</button>' : '<i class="pc-lock">' + ic('key', 11, 'rgba(255,255,255,.4)') + ' ' + esc(nm) + ' answers</i>') + '</div></div>';
    var langRow = l && l.p ? '<div class="pc-row">' + ic(LICO[l.p], 16) + '<div><span>Love language</span><b>' + LN[l.p] + '</b></div></div>'
      : '<div class="pc-row pc-miss">' + ic('heart', 16, 'rgba(255,255,255,.35)') + '<div><span>Love language</span>' + (canHere ? '<button onclick="event.stopPropagation();pfLang()">Take the quiz</button>' : '<i class="pc-lock">' + ic('key', 11, 'rgba(255,255,255,.4)') + ' ' + esc(nm) + ' answers</i>') + '</div></div>';
    var mo = (g.money || {})[w], MS = window.SCM && SCM.STYLE;
    var moneyRow = mdone(mo) ? '<div class="pc-row">' + ic('chart', 16) + '<div><span>Money style</span><b>' + (MS && MS[mo.extra] ? MS[mo.extra].n.replace('The ', '') : '') + '</b></div></div>'
      : '<div class="pc-row pc-miss">' + ic('chart', 16, 'rgba(255,255,255,.35)') + '<div><span>Money &amp; us</span>' + (canHere ? '<button onclick="event.stopPropagation();pfMoney()">Answer</button>' : '<i class="pc-lock">' + ic('key', 11, 'rgba(255,255,255,.4)') + ' ' + esc(nm) + ' answers</i>') + '</div></div>';
    var back = '<div class="pc-k">How to love ' + esc(nm) + '</div>' +
      (l && l.p ? '<p>' + ic(LICO[l.p], 13) + ' ' + LTIP[l.p] + '</p>' : '') +
      (m && m.self && T[m.self] ? '<p>' + ic('compass', 13) + ' ' + esc(T[m.self].love) + '</p>' : '') +
      (m && m.also && m.also.length ? '<p style="opacity:.7">Also leans on: ' + m.also.map(function (k) { return k + ' ' + (T[k] ? T[k].n.replace('The ', '') : ''); }).join(', ') + '</p>' : '') +
      (mdone(mo) && MS && MS[mo.extra] ? '<p>' + ic('chart', 13) + ' ' + esc(MS[mo.extra].d) + '</p>' : '') +
      (!(l && l.p) && !(m && m.self) ? '<p style="opacity:.6">Finish the quizzes to see this.</p>' : '');
    return '<div class="pc" onclick="this.classList.toggle(\'flip\')"><div class="pc-in"><div class="pc-f"><div class="pc-own">' + (mine ? 'You' : 'Partner') + '</div>' + (window.SCP ? '<div class="pc-avw">' + SCP.avatar(w, 46, nm) + (mine ? '<button class="pc-cam" onclick="event.stopPropagation();pfPhoto()" aria-label="Change picture"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2a0717" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></button>' : '') + '</div>' + (mine && !SCP.me() ? '<button class="pc-addph" onclick="event.stopPropagation();pfPhoto()">Add your picture</button>' : '') : '<div class="pc-av">' + esc(nm.charAt(0).toUpperCase()) + '</div>') + '<div class="pc-nm">' + esc(nm) + '</div>' + (mine && memberMe() && memberMe().email ? '<div class="pc-em">' + esc(memberMe().email) + '</div>' : '') + typeRow + langRow + moneyRow + (!mine && (!(m && m.self) || !(l && l.p) || !mdone(mo)) ? '<div class="pc-wait">' + (st.linked ? 'Waiting for ' + esc(nm) + '\'s answers' : '<button onclick="event.stopPropagation();pfInvite()">Invite ' + esc(nm.split(' ')[0]) + ' to answer</button>') + '</div>' : '<div class="pc-hint">tap to flip</div>') + '</div><div class="pc-b">' + back + '</div></div></div>';
  }
  window.pfPhoto = function () { if (window.SCP) SCP.pick(function () { try { homeCard(); } catch (e) {} if (typeof showToast === 'function') showToast('Picture saved ♥'); }); };
  function canRestart() { try { return (typeof daysDone === 'function' ? daysDone() : 0) <= 1; } catch (e) { return true; } }
  window.pfInvite = function () {
    try {
      var c = typeof coupleGet === 'function' && coupleGet();
      if (c) { shareInvite(); return; }
      var nm = names().a;
      cpost('coupleCreate', { ownerName: nm, memberId: typeof getMemberId === 'function' ? getMemberId() : '' }).then(function (r) {
        coupleSet({ code: r.code, token: r.token, role: 'a', myName: nm });
        try { renderCoupleCards(); syncNow(); } catch (e) {}
        try { shareInvite(); } catch (e) { copyInvite(); }
        homeCard();
      }).catch(function () { if (typeof showToast === 'function') showToast('Could not create the invite. Check your connection.'); });
    } catch (e) {}
  };
  window.pfAskRestart = function () {
    var box = document.getElementById('pfRestart'); if (!box) return;
    var n = names(), st = status();
    if (!canRestart()) {
      box.innerHTML = '<div class="cc-confirm"><b>Restart is closed</b><p>You can restart the quizzes during your first two days. After that, your ritual is already built on your answers, and restarting would break your progress. You can still edit each quiz with the buttons above.</p><div class="cc-cbtn"><button onclick="document.getElementById(\'pfRestart\').innerHTML=\'\'">OK</button></div></div>';
      return;
    }
    box.innerHTML = '<div class="cc-confirm"><b>Start the three quizzes again?</b><p>Your ritual will be rebuilt on your new answers: your path, your cards and your tips. This clears your couple profile, ' + (st.linked ? 'your Enneagram type and guess, and your love language and guess. ' + esc(n.b) + '\'s own answers stay until ' + esc(n.b) + ' restarts too.' : 'both Enneagram types and guesses, and both love languages and guesses.') + ' Your ritual days and notes are kept. You can restart during your first two days only.</p>' +
      '<div class="cc-cbtn"><button class="ok" onclick="pfRestart()">Yes, restart</button><button onclick="document.getElementById(\'pfRestart\').innerHTML=\'\'">Cancel</button></div></div>';
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  window.pfRestart = function () {
    var g = gs(), st = status(), now = Date.now();
    g.stage = null; g.stageResetAt = now;
    g.mirror = g.mirror || {}; g.ennea = g.ennea || { a: null, b: null }; g.lang = g.lang || { a: null, b: null };
    g.mirror.a = null; g.ennea.a = null; g.lang.a = null; g.skipA = false;
    if (!st.linked) { g.mirror.b = null; g.ennea.b = null; g.lang.b = null; g.skipB = false; }
    save(g);
    try { localStorage.removeItem('sc_check'); localStorage.setItem('sc_check_reset', String(now)); } catch (e) {}
    try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
    homeCard();
    setTimeout(function () { var c = document.getElementById('cpfWrap'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  };
  function memberMe() {
    try { var m = JSON.parse(localStorage.getItem('marmaroph_member') || 'null'); if (!m) return null;
      var nm = (m.firstName || m.nickname || '').trim(); if (!nm && !m.loginEmail) return null;
      return { name: nm, email: m.loginEmail || m.email || '', photo: m.photo || '' };
    } catch (e) { return null; }
  }
  /* The person signed in to the app is always "you" on this phone. */
  function claimOwner() {
    var me = memberMe(); if (!me || !me.name) return;
    var g = gs(), lower = function (x) { return String(x || '').trim().toLowerCase(); };
    if (lower(g.a) === lower(me.name)) return;
    if (lower(g.b) === lower(me.name)) { var t = g.a; g.a = g.b; g.b = (t && t !== 'You') ? t : ''; }
    else g.a = me.name;
    save(g);
    try { var c = typeof coupleGet === 'function' && coupleGet(); if (c && c.myName !== me.name) { c.myName = me.name; coupleSet(c); } } catch (e) {}
  }
  window.SC_ME = memberMe;
  function realName(x) { return x && x !== 'You' && x !== 'Partner' && x !== 'your partner'; }
  window.pfNames = function () {
    var box = document.getElementById('pfRestart') || document.getElementById('pfNamesBox'); var g = gs();
    var h = '<div class="cc-confirm" style="text-align:left"><b>Who\'s who</b><p>' + (memberMe() && memberMe().name ? 'This profile belongs to you, the person signed in. Just add your partner\'s name.' : 'This is your profile. Write your own name first, then your partner\'s.') + '</p>' +
      (memberMe() && memberMe().name ? '<label class="pf-lbl">You · from your Marmaroph profile</label><div class="pf-me">' + meAvatar(34) + '<div><b>' + esc(memberMe().name) + '</b><span>' + esc(memberMe().email) + '</span></div></div><input type="hidden" id="pfNA" value="' + esc(memberMe().name) + '">' : '<label class="pf-lbl">You (this profile is yours)</label><input class="finp" id="pfNA" maxlength="20" value="' + esc(realName(g.a) ? g.a : (typeof myName === 'function' ? myName() : '')) + '" placeholder="Your name">') +
      '<label class="pf-lbl">Your partner</label><input class="finp" id="pfNB" maxlength="20" value="' + esc(realName(g.b) ? g.b : '') + '" placeholder="Your partner\'s name"' + (status().linked ? ' disabled' : '') + '>' +
      '<div class="cc-cbtn" style="margin-top:12px"><button class="ok" onclick="pfSaveNames()">Save</button>' + (realName(g.a) && realName(g.b) ? '<button onclick="this.closest(\'.cc-confirm\').remove()">Cancel</button>' : '') + '</div></div>';
    if (box) { box.innerHTML = h; box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  };
  window.pfSaveNames = function () {
    var a = (document.getElementById('pfNA').value || '').trim(), b = (document.getElementById('pfNB').value || '').trim();
    if (!a) { document.getElementById('pfNA').focus(); return; }
    var g = gs(); g.a = a; if (b && !status().linked) g.b = b; save(g);
    try { var c = typeof coupleGet === 'function' && coupleGet(); if (c) { c.myName = a; coupleSet(c); } } catch (e) {}
    try { if (typeof syncNow === 'function') syncNow(); } catch (e) {}
    homeCard();
  };
  /* Your three quizzes, with one big button for the next one */
  function mineChecklist(st, n) {
    var items = [['compass', 'Who you are', st.whoA, 'miOpen()'], ['heart', 'Love language', st.langA, 'pfLang()'], ['chart', 'Money &amp; us', st.moneyA, 'pfMoney()']];
    var left = items.filter(function (x) { return !x[2]; }), doneN = 3 - left.length;
    var h = '<div class="cl"><div class="cl-h"><span>Your 3 quizzes</span><b>' + doneN + ' of 3</b></div><div class="cl-row">' +
      items.map(function (x) { return '<button class="cl-i' + (x[2] ? ' ok' : '') + '" onclick="' + x[3] + '"><i>' + (x[2] ? '✓' : ic(x[0], 18, '#f3d9a4')) + '</i><span>' + x[1] + '</span></button>'; }).join('') + '</div>';
    if (left.length) h += '<button class="cl-next" onclick="' + left[0][3] + '">' + ic(left[0][0], 18, '#2a0717') + '<span><small>' + (left.length === 3 ? 'Start here' : 'Next quiz') + '</small>' + left[0][1] + '</span><em>→</em></button>' +
      '<div class="cl-note">Your ritual is built on these. ' + (left.length === 1 ? 'One to go.' : left.length + ' to go.') + '</div>';
    else h += '<div class="cl-done">' + ic('sparkle', 14, '#f3d9a4') + (st.whoB && st.langB && st.moneyB ? 'All set, both of you. Your ritual is ready.' : 'You\'re all set. Waiting for ' + esc(n.b) + '\'s quizzes.') + '</div>';
    return h + '</div>';
  }
  window.mnView = function () { if (window.mnShowMap) mnShowMap(); };
  function homeCard() {
    try { claimOwner(); } catch (e) {}
    hideOldCheck();
    var host = document.getElementById('quizWrap'); if (!host) return;
    var old = document.getElementById('cpfWrap'); if (old) old.remove();
    var g = gs(), st = status(), n = names(), cnt = (st.stage ? 1 : 0) + (st.who ? 1 : 0) + (st.lang ? 1 : 0) + (st.money ? 1 : 0), c = chk(), p = curPath();
    var h;
    if (!st.stage) {
      h = '<div class="cpf" id="cpfHome"><div class="cpf-h">' + ic('closer', 16) + 'Couple · you · your partner<span style="margin-left:auto;color:rgba(255,255,255,.5)">' + cnt + ' of 4</span></div>' +
        '<div class="cpf-t">Before your ritual starts</div><p class="cpf-s">Your couple profile together, then three quizzes each. Your path, your cards, your questions and your reflections are all built on them.</p>' +
        '<div class="pf-plan">' +
        '<div><b>1</b><span>Couple profile</span><i>together · 6 questions</i></div>' +
        '<div><b>2</b><span>Who you are</span><i>each on your own phone</i></div>' +
        '<div><b>3</b><span>Love languages</span><i>each on your own phone</i></div>' +
        '<div><b>4</b><span>Money &amp; us</span><i>each on your own phone</i></div></div>' +
        (realName(gs().a) && realName(gs().b) ? '<div class="pf-whos">' + (memberMe() ? meAvatar(26) : ic('closer', 14)) + '<span>You: <b>' + esc(n.a) + '</b>' + (memberMe() && memberMe().email ? ' <i>(' + esc(memberMe().email) + ')</i>' : '') + '<br>Partner: <b>' + esc(n.b) + '</b></span><button onclick="pfNames()">Change</button></div>' +
          '<button class="btn btn-primary" style="width:100%;margin-top:14px" onclick="pfOpen()">Start with our couple profile</button>' :
          '<button class="btn btn-primary" style="width:100%;margin-top:14px" onclick="pfNames()">First, who\'s who</button>') +
        '<div id="pfNamesBox"></div>' +
        (st.whoA || st.whoB || st.langA || st.langB ? '<div class="pf-done-hint">' + (st.whoB || st.langB ? esc(n.b) + ' has already started ✓' : '') + '</div><button class="cc-restart" onclick="pfAskRestart()">↺ Restart with the quizzes</button><div id="pfRestart"></div>' : '') + '</div>';
    } else {
      var Sx = STAGES[g.stage.l], ans = ansText(g.stage);
      h = '<div class="cpf cc" id="cpfHome">' +
        '<div class="cc-top"><div class="cc-orb" onclick="pfView()">' + orbit(g.stage.l, 112) + '</div>' +
        '<div class="cc-id"><div class="cpf-h" style="font-size:8.5px">' + ic('closer', 13) + 'Our couple profile · ' + cnt + ' of 4</div>' +
        '<div class="cc-names">' + esc(n.a) + ' <em>&amp;</em> ' + esc(n.b) + '</div>' +
        '<div class="cc-stage" style="color:' + Sx.c + '">' + Sx.n + (g.stage.home === 'ld' ? ' · long distance' : '') + '</div>' +
        '<div class="cc-chips"><span class="pth">Path ' + p + ' · ' + (PATHN[p] || '') + '</span>' + ans.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div></div>' +
        '<div class="cc-prog"><i style="width:' + (cnt / 4 * 100) + '%"></i></div>' + mineChecklist(st, n) +
        '<div class="cc-people">' + personTile('a') + '<div class="cc-heart">' + ic('heart', 18, '#e89ab8') + '</div>' + personTile('b') + '</div>' +
        (st.who ? '<button class="cc-link" onclick="miOpen()">' + ic('compass', 13) + 'Open your mirror: how you see each other</button>' : '') +
        ((g.lang && g.lang.a && g.lang.a.guess && g.lang.b && g.lang.b.guess) ? '<button class="cc-link" onclick="llOpen()">' + ic('heart', 13) + 'How you love each other: did you guess right?</button>' : '') +
        (st.moneyA || st.moneyB ? '<button class="cc-link" onclick="mnView()">' + ic('chart', 13) + 'Open our money map</button>' : '') +
        '<div class="cc-edit"><span>Edit</span><button onclick="pfNames()">Names</button><button onclick="pfOpen()">Couple profile</button><button onclick="miOpen()">Who you are</button><button onclick="pfLang()">Love languages</button><button onclick="pfMoney()">Money</button></div>' +
        '<button class="cc-restart" onclick="pfAskRestart()">↺ Restart with the quizzes</button><div id="pfRestart"></div>' +
        (c.by && c.by !== n.a ? '<div class="pf-done-hint">Couple profile filled by ' + esc(c.by) + '</div>' : '') +
        '</div>';
    }
    host.insertAdjacentHTML('afterend', '<div id="cpfWrap"><div class="sec-title" style="font-size:22px;margin-top:32px">Our profile</div><div class="sec-title-sub">the base for every game</div>' + h + '</div>');
  }
  /* Stage 4: the answers, read-only, above the card game */
  function s4Strip() {
    var s4 = document.getElementById('s-r4'); if (!s4) return;
    var old = document.getElementById('s4Prof'); if (old) old.remove();
    var gc = s4.querySelector('.game-card'); if (!gc) return;
    var g = gs(), st = status(), n = names(), m = g.mirror || {}, l = g.lang || {}, T = window.SC_TYPES || {};
    var cell = function (ico, k, v) { return '<div class="s4c">' + ic(ico, 18) + '<div><span>' + k + '</span><b>' + v + '</b></div></div>'; };
    var h = '<div class="s4-sum" id="s4Prof"><div class="cpf-h" style="margin-bottom:8px">' + ic('closer', 14) + 'Your profile<button class="cpf-edit" style="position:static;margin-left:auto" onclick="pfHome()">Edit</button></div>' +
      cell(st.stage ? ICO[g.stage.l] : 'home', 'Stage', st.stage ? STAGES[g.stage.l].n + (g.stage.home === 'ld' ? ' · long distance' : '') : '<i>not yet</i>') +
      '<div class="s4g">' +
      '<div class="s4p"><div class="s4n">' + (window.SCP ? SCP.avatar('a', 30, n.a, 'vertical-align:middle;margin-right:8px') : '') + esc(n.a) + '</div>' + cell('compass', 'Type', st.whoA ? m.a.self + (m.a.wing ? 'w' + m.a.wing : '') + ' · ' + (T[m.a.self] ? T[m.a.self].n.replace('The ', '') : '') : '<i>not yet</i>') + cell('heart', 'Love language', st.langA ? LN[l.a.p] : '<i>not yet</i>') + '</div>' +
      '<div class="s4p"><div class="s4n">' + (window.SCP ? SCP.avatar('b', 30, n.b, 'vertical-align:middle;margin-right:8px') : '') + esc(n.b) + '</div>' + cell('compass', 'Type', st.whoB ? m.b.self + (m.b.wing ? 'w' + m.b.wing : '') + ' · ' + (T[m.b.self] ? T[m.b.self].n.replace('The ', '') : '') : '<i>not yet</i>') + cell('heart', 'Love language', st.langB ? LN[l.b.p] : '<i>not yet</i>') + '</div>' +
      '</div>' + ((st.stage && st.who && st.lang) ? '' : '<button class="btn btn-ghost" style="width:100%;margin-top:10px;font-size:10.5px;padding:10px" onclick="pfHome()">Finish our profile on the main screen</button>') + '</div>';
    gc.insertAdjacentHTML('beforebegin', h);
  }
  window.pfHome = function () { show('s-welcome'); try { homeCard(); } catch (e) {} setTimeout(function () { var c = document.getElementById('cpfHome'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120); };
  if (typeof goWelcome === 'function') { var _gw = goWelcome; goWelcome = function () { var r = _gw.apply(this, arguments); try { homeCard(); } catch (e) {} return r; }; }
  if (typeof goStep === 'function') { var _gs = goStep; goStep = function (n) { var r = _gs.apply(this, arguments); if (n === 4) { try { s4Strip(); } catch (e) {} } return r; }; }
  /* The game asks for the profile here instead of inside the game. */
  window.addEventListener('message', function (e) {
    if (!e.data) return;
    if (e.data.type === 'scNeedProfile') { try { closeTool(); } catch (x) {} pfOpen(); }
    if (e.data.type === 'scLangDone') { try { closeTool(); } catch (x) {} setTimeout(function () { try { syncNow(); } catch (x) {} pfHome(); }, 300); }
    if (e.data.type === 'scStage') setTimeout(function () { try { homeCard(); s4Strip(); } catch (x) {} }, 200);
  });
  try { homeCard(); } catch (e) {}
  window.cpfRefresh = function () { homeCard(); s4Strip(); mapCard(); };

  /* ── Our map on the daily page: both of you, your 3 quizzes, where you match and what to work on ── */
  function dg() { try { return JSON.parse(localStorage.getItem('sc_dg') || 'null') || null; } catch (e) { return null; } }
  function mapLists() {
    var D = dg() || { S: [], W: [] }, AI = gs().diagAI, S = (D.S || []).slice(), W = (D.W || []).slice();
    if (AI && AI.strengths) {
      AI.strengths.forEach(function (x) { S.push({ ic: 'sparkle', t: x.t, why: x.why, src: x.source, ai: 1 }); });
      AI.work.forEach(function (x) { W.push({ ic: 'sparkle', t: x.t, why: x.why, tr: x.try, src: x.source, ai: 1 }); });
    }
    return { S: S, W: W, D: D, AI: AI };
  }
  function mapCss() {
    if (document.getElementById('omCss')) return;
    var st = document.createElement('style'); st.id = 'omCss';
    st.textContent = '.om{margin:0 0 18px;padding:18px 16px 16px;border-radius:24px;position:relative;overflow:hidden;background:linear-gradient(155deg,rgba(110,28,70,.7),rgba(32,6,24,.9));border:1px solid rgba(230,185,143,.3);box-shadow:0 14px 34px rgba(0,0,0,.3)}' +
      '.om:before{content:"";position:absolute;width:260px;height:260px;right:-90px;top:-110px;border-radius:50%;background:radial-gradient(circle,rgba(232,154,184,.25),transparent 70%);animation:omGlow 6s ease-in-out infinite}@keyframes omGlow{50%{transform:scale(1.15);opacity:.7}}' +
      '.om-ey{position:relative;font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#e6b98f;font-weight:700;text-align:center}.om-t{position:relative;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:26px;color:#fff;text-align:center;margin:2px 0 14px}' +
      '.om-us{position:relative;display:grid;grid-template-columns:1fr 34px 1fr;align-items:start;gap:6px}.om-p{text-align:center}.om-p .om-n{font-family:"Cormorant Garamond",serif;font-size:19px;color:#fff;margin:6px 0 8px}' +
      '.om-av{display:inline-block;border-radius:50%;padding:3px;background:conic-gradient(#e6b98f,#e89ab8,#e6b98f);animation:omSpin 8s linear infinite}.om-av>*{animation:omSpin 8s linear infinite reverse}@keyframes omSpin{to{transform:rotate(360deg)}}' +
      '.om-mid{align-self:center;text-align:center;color:#e89ab8;font-size:20px;animation:omBeat 1.6s ease-in-out infinite}@keyframes omBeat{50%{transform:scale(1.25)}}' +
      '.om-r{display:flex;align-items:center;gap:7px;justify-content:center;padding:6px 8px;margin-top:5px;border-radius:11px;background:rgba(255,255,255,.05);font-size:11px;color:#fff;text-align:left}.om-r span{display:block;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45)}.om-r.miss{opacity:.5}' +
      '.om-btns{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:16px}.om-b{display:flex;flex-direction:column;align-items:center;gap:4px;padding:13px 8px;border-radius:16px;border:1px solid;cursor:pointer;font-family:inherit;color:#fff}' +
      '.om-b b{font-family:"Cormorant Garamond",serif;font-size:28px;line-height:1;font-weight:500}.om-b small{font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:700}' +
      '.om-b.ok{background:linear-gradient(160deg,rgba(159,211,199,.2),rgba(159,211,199,.06));border-color:rgba(159,211,199,.45)}.om-b.ok b{color:#bfe8de}.om-b.wk{background:linear-gradient(160deg,rgba(240,161,127,.2),rgba(240,161,127,.06));border-color:rgba(240,161,127,.45)}.om-b.wk b{color:#ffc2a6}' +
      '.om-foc{position:relative;margin-top:12px;padding:11px 12px;border-radius:14px;background:rgba(243,217,164,.1);font-size:12px;line-height:1.5;color:#fff}.om-foc span{display:block;font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:#e6b98f;font-weight:700;margin-bottom:3px}' +
      '.om-more{position:relative;display:block;width:100%;margin-top:10px;background:none;border:none;color:#e6b98f;font-family:inherit;font-size:11px;letter-spacing:.08em;cursor:pointer}' +
      '.om-sh{position:fixed;inset:0;z-index:9000;background:rgba(10,2,8,.6);display:flex;align-items:flex-end;justify-content:center;animation:omFade .25s both}@keyframes omFade{from{opacity:0}}' +
      '.om-in{width:100%;max-width:480px;max-height:86vh;overflow:auto;padding:20px 18px 28px;border-radius:26px 26px 0 0;background:linear-gradient(180deg,#3b0c28,#1a0512);border-top:1px solid rgba(230,185,143,.35);animation:omUp .35s cubic-bezier(.2,.9,.3,1) both}@keyframes omUp{from{transform:translateY(40px);opacity:0}}' +
      '.om-in h3{font-family:"Cormorant Garamond",serif;font-weight:400;font-size:26px;color:#fff;margin:0 0 4px}.om-it{display:flex;gap:11px;padding:13px 0;border-top:1px solid rgba(255,255,255,.07)}.om-it .ic{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center}' +
      '.om-it b{display:block;font-size:13.5px;color:#fff}.om-it p{font-size:12px;line-height:1.55;color:rgba(255,255,255,.7);margin:3px 0 0}.om-try{margin-top:7px;padding:8px 10px;border-radius:10px;background:rgba(243,217,164,.1);font-size:11.5px;color:#f6e8de;line-height:1.5}.om-src{font-size:9.5px;color:rgba(255,255,255,.4);margin-top:5px;letter-spacing:.04em}';
    document.head.appendChild(st);
  }
  function mapCard() {
    var host = document.getElementById('scMapHome'); if (!host) return;
    mapCss();
    var g = gs(), n = names(), T = window.SC_TYPES || {}, MS = window.SCM && SCM.STYLE, L = mapLists();
    var person = function (w) {
      var m = (g.mirror || {})[w], l = (g.lang || {})[w], mo = (g.money || {})[w];
      var row = function (ok, icon, k, v) { return '<div class="om-r' + (ok ? '' : ' miss') + '">' + ic(icon, 15, ok ? '#f3d9a4' : 'rgba(255,255,255,.4)') + '<div><span>' + k + '</span>' + (ok ? v : 'not yet') + '</div></div>'; };
      return '<div class="om-p"><div class="om-av">' + (window.SCP ? SCP.avatar(w, 54, n[w]) : '') + '</div><div class="om-n">' + esc(n[w]) + '</div>' +
        row(m && m.self, 'compass', 'Type', m && m.self ? m.self + (m.wing ? 'w' + m.wing : '') + ' · ' + (T[m.self] ? T[m.self].n.replace('The ', '') : '') : '') +
        row(l && l.p, (l && l.p && LICO[l.p]) || 'heart', 'Love language', l && l.p ? LN[l.p] : '') +
        row(mdone(mo), 'chart', 'Money', mdone(mo) && MS && MS[mo.extra] ? MS[mo.extra].n.replace('The ', '') : '') + '</div>';
    };
    var focus = (L.AI && L.AI.focus) || ((L.W.filter(function (x) { return x.tr; })[0] || {}).tr) || '';
    host.innerHTML = '<div class="om"><div class="om-ey">Our map</div><div class="om-t">' + esc(n.a) + ' &amp; ' + esc(n.b) + '</div>' +
      '<div class="om-us">' + person('a') + '<div class="om-mid">♥</div>' + person('b') + '</div>' +
      '<div class="om-btns"><button class="om-b ok" onclick="omSheet(\'S\')"><b>' + L.S.length + '</b><small>' + ic('heart', 12, '#bfe8de') + ' Where we match</small></button><button class="om-b wk" onclick="omSheet(\'W\')"><b>' + L.W.length + '</b><small>' + ic('sprout', 12, '#ffc2a6') + ' To work on</small></button></div>' +
      (focus ? '<div class="om-foc"><span>This week\'s focus</span>' + esc(focus) + '</div>' : '') +
      (!L.S.length && !L.W.length ? '<div class="om-foc"><span>Your map is filling in</span>Finish your 3 quizzes and play a few cards together. Your matches and what to work on appear here.</div>' : '') +
      '<button class="om-more" onclick="openTool(\'game\',\'The Pillow Game\')">Open the full map and our results →</button></div>';
  }
  window.omSheet = function (k) {
    var L = mapLists(), items = L[k], ok = k === 'S';
    var o = document.createElement('div'); o.className = 'om-sh'; o.onclick = function (e) { if (e.target === o) o.remove(); };
    o.innerHTML = '<div class="om-in"><div style="width:40px;height:4px;border-radius:4px;background:rgba(255,255,255,.2);margin:0 auto 14px"></div><h3>' + (ok ? 'Where we match' : 'What to work on') + '</h3>' +
      '<p style="font-size:11.5px;color:rgba(255,255,255,.55);margin:0 0 8px">' + (ok ? 'What already works between you. Lean on it.' : 'Small, kind next steps. One at a time.') + '</p>' +
      (items.length ? items.map(function (x) {
        return '<div class="om-it"><div class="ic" style="background:' + (ok ? 'rgba(159,211,199,.15)' : 'rgba(240,161,127,.15)') + '">' + ic(x.ic || (ok ? 'heart' : 'sprout'), 17, ok ? '#9fd3c7' : '#f0a17f') + '</div><div><b>' + esc(x.t) + '</b><p>' + esc(x.why) + '</p>' +
          (x.tr ? '<div class="om-try">' + ic('sparkle', 11, '#f3d9a4') + ' Try this week: ' + esc(x.tr) + '</div>' : '') + (x.src ? '<div class="om-src">' + (x.ai ? 'From your reading · ' : '') + esc(x.src) + '</div>' : '') + '</div></div>';
      }).join('') : '<p style="font-size:12.5px;color:rgba(255,255,255,.7);padding:14px 0">Nothing here yet. It fills in as you finish your quizzes and answer cards together.</p>') +
      '<button class="btn btn-primary" style="width:100%;margin-top:14px" onclick="this.closest(\'.om-sh\').remove()">Close</button></div>';
    document.body.appendChild(o);
  };
  window.addEventListener('storage', function (e) { if (e.key === 'sc_dg' || e.key === 'scg_state') { try { mapCard(); } catch (x) {} } });
  try { mapCard(); } catch (e) {}
})();
