/* Marmaroph · The Abundance Plan · statements and daily tracking, together
   1. Before she starts tracking daily, statements are her starting picture: everything is added.
   2. Once she tracks daily, a statement is matched line by line with what she logged:
        ✓ matched   (same amount, within 3 days; her own category and feeling stay, the card is filled in)
        ＋ missed   (on the statement, not logged: added so she can sort it)
        ? not on it (logged, but not on this statement: cash, another card, or not posted yet)
   3. The daily list can show any month, and unsorted purchases have a "Sort" button right there. */
(function(){
if(typeof Q==='undefined'||!Q)return;
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
var LOGGED={manual:1,wallet:1,ritual:1,undefined:1,'':1};
function isLogged(t){return !t.src||LOGGED[t.src]}
/* the day she started tracking daily: her first purchase logged by hand or from the wallet */
window.trackStart=function(){if(Q.trackStart)return Q.trackStart;var d=(Q.tx||[]).filter(isLogged).map(function(t){return t.date}).sort()[0];return d||''};
function ensureStart(){if(!Q.trackStart){var d=trackStart();if(d){Q.trackStart=d;sv()}}}

var css=''+
'.mt-nav{display:flex;align-items:center;justify-content:space-between;margin:0 18px 6px}.mt-nav button{background:none;border:none;color:#f3dfa6;font-size:20px;padding:4px 10px;cursor:pointer}.mt-nav span{font:700 9.5px Montserrat,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.7)}'+
'.mt-sort{display:flex;align-items:center;gap:12px;margin:0 18px 10px;padding:13px 14px;border-radius:16px;background:rgba(212,174,94,.1);border:1px solid rgba(212,174,94,.35);cursor:pointer}.mt-sort b{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#f6e3ad,#c9a24c);color:#0b1233;font-size:12px}.mt-sort div{flex:1;font-size:12px;color:#fff}.mt-sort small{display:block;font-size:10px;color:rgba(255,255,255,.55);margin-top:2px}'+
'.mt-start{padding:16px;margin-bottom:14px}.mt-start p{font-size:12px;line-height:1.65;color:rgba(255,255,255,.8);margin:6px 0 12px}'+
'.mt-bdg{display:inline-block;margin-left:4px;padding:1px 6px;border-radius:8px;font:700 8px Montserrat,sans-serif;letter-spacing:.06em}.mt-bdg.ok{background:rgba(126,224,160,.15);color:#7ee0a0}.mt-bdg.add{background:rgba(243,206,120,.15);color:#f3ce78}'+
'.rc{padding:0 16px 10px}.rc-h{font-family:"Cormorant Garamond",serif;font-size:26px;color:#fff;text-align:center;margin:10px 0 4px}.rc-s{text-align:center;font-size:11.5px;color:rgba(255,255,255,.6);margin-bottom:14px}'+
'.rc-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.rc-g div{padding:12px 6px;border-radius:16px;text-align:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}.rc-g b{display:block;font-family:"Cormorant Garamond",serif;font-size:26px;font-weight:500}.rc-g small{font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55)}'+
'.rc-sec{margin-top:16px}.rc-sec h4{margin:0 0 6px;font:700 9px Montserrat,sans-serif;letter-spacing:.18em;text-transform:uppercase}.rc-row{display:flex;justify-content:space-between;gap:10px;padding:8px 2px;border-bottom:1px solid rgba(255,255,255,.06);font-size:11.5px;color:rgba(255,255,255,.85)}.rc-row small{display:block;font-size:9.5px;color:rgba(255,255,255,.45)}.rc-row b{color:#f3dfa6;white-space:nowrap}'+
'.rc-bar{display:flex;height:10px;border-radius:6px;overflow:hidden;margin:14px 0 4px;background:rgba(255,255,255,.06)}.rc-bar i{height:100%}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ── 1+2 · the report after an import (the matching itself happens in the statements import) ── */
window.qlMatchReport=function(r){r.tracking=!!(r.start&&r.to>=r.start);r.caught=0;try{renderHome()}catch(e){}showReport(r)};
function row(t,note){var m=(Q.methods||[]).filter(function(x){return x.id===t.pm})[0];return '<div class="rc-row"><span>'+E(t.desc)+'<small>'+t.date+(m?' · '+E(m.name):'')+(note?' · '+note:'')+'</small></span><b>'+money(t.amt)+'</b></div>'}
function showReport(r){var v=document.getElementById('v-match');if(!v){v=document.createElement('div');v.className='view';v.id='v-match';document.getElementById('v-import').parentNode.appendChild(v)}
  var m=r.matched.length+r.caught,a=r.missed.length,n=r.notOn.length,b=r.baseline.length,h='<div style="padding:48px 0 0"></div><div class="rc">';
  if(!r.tracking||(!m&&!a&&!n)){h+='<div class="sec-lbl" style="text-align:center">YOUR STARTING PICTURE</div><div class="rc-h">'+b+' purchases added</div><div class="rc-s">'+r.from+' to '+r.to+' · this is your real spending before you started tracking. From now on, log each purchase as it happens, and next month\u2019s statement will be matched with it.</div>'}
  else{var tot=m+a||1;h+='<div class="sec-lbl" style="text-align:center">STATEMENT CHECK</div><div class="rc-h">'+(a===0?'Everything matches ✦':Math.round(m/tot*100)+'% matched')+'</div><div class="rc-s">'+r.from+' to '+r.to+'</div>'+
    '<div class="rc-g"><div><b style="color:#7ee0a0">'+m+'</b><small>✓ matched</small></div><div><b style="color:#f3ce78">'+a+'</b><small>＋ missed</small></div><div><b style="color:#9fc4ea">'+n+'</b><small>? not on it</small></div></div>'+
    '<div class="rc-bar"><i style="width:'+(m/tot*100)+'%;background:#7ee0a0"></i><i style="width:'+(a/tot*100)+'%;background:#f3ce78"></i></div>'+
    '<div class="subtext" style="font-size:11px;text-align:center">'+(a===0?'Your daily tracking caught every purchase on this statement.':'You logged '+m+' of '+(m+a)+' purchases on this statement. The missed ones are added now: sort them so your plan is exact.')+'</div>';
    if(a)h+='<div class="rc-sec"><h4 style="color:#f3ce78">＋ Missed · added now</h4>'+r.missed.map(function(t){return row(t)}).join('')+'</div>';
    if(n)h+='<div class="rc-sec"><h4 style="color:#9fc4ea">? Logged but not on this statement</h4><div class="subtext" style="font-size:10.5px;margin:0 0 4px">Usually cash, another card, or not posted yet. Tap the card on each purchase in Spending to set it.</div>'+r.notOn.map(function(t){return row(t)}).join('')+'</div>';
    if(r.matched.length)h+='<div class="rc-sec"><h4 style="color:#7ee0a0">✓ Matched</h4><div class="subtext" style="font-size:10.5px;margin:0 0 4px">Your categories and feelings are kept; the card is filled in.</div>'+r.matched.slice(0,30).map(function(t){return row(t)}).join('')+'</div>'}
  (r.bills||[]).forEach(function(x){var b=x.b,d=function(v){return v?new Date(v.y<100?2000+v.y:v.y,v.m-1,v.d).toLocaleDateString('en-US',{month:'short',day:'numeric'}):''};
    h+='<div class="fb-msg ok" style="margin-top:14px"><span>📄</span><div><b>'+E(x.name)+'</b>: statement total due <b>'+money(b.owed,true)+'</b>'+(b.dueDate?' by '+d(b.dueDate):'')+(b.min?' · minimum '+money(b.min,true):'')+'. Saved to your card: Card dates now shows this amount.</div></div>'});
  var uns=Q.tx.filter(function(t){return !t.type}).length;
  h+='<div class="row-btns" style="margin-top:18px">'+(uns?'<button class="btn btn-primary" onclick="rcSort()">Sort '+uns+' purchase'+(uns>1?'s':'')+' ✦</button>':'')+'<button class="btn btn-ghost" onclick="rcDone(\''+r.to.slice(0,7)+'\')">See them in Spending</button></div></div>';
  v.innerHTML=h;showView('v-match')}
window.rcSort=function(){startSort()};
window.rcDone=function(mk){window._txMk=mk;goHome();setTimeout(function(){if(window.apJump)apJump('spend','txList');else apTab('spend')},150)};

/* ── 3 · daily list: any month, sort button, badges ── */
function navHtml(){var mk=window._txMk||monthKey(),cur=monthKey();
  return '<div class="mt-nav"><button onclick="txMove(-1)" aria-label="Previous month">‹</button><span>'+monthName(mk)+'</span><button onclick="txMove(1)" aria-label="Next month" style="'+(mk>=cur?'opacity:.25':'')+'">›</button></div>'}
window.txMove=function(d){var p=(window._txMk||monthKey()).split('-'),dt=new Date(+p[0],+p[1]-1+d,1),k=monthKey(dt);if(k>monthKey())k=monthKey();window._txMk=k;renderTxList()};
var _tx=window.renderTxList;window.renderTxList=function(){_tx.apply(this,arguments);var box=document.getElementById('txList');if(!box)return;
  var mk=window._txMk||monthKey(),uns=Q.tx.filter(function(t){return !t.type}).length;
  box.insertAdjacentHTML('afterbegin',navHtml()+(uns?'<div class="mt-sort" onclick="startSort()"><b>'+uns+'</b><div>Sort '+(uns===1?'this purchase':'these purchases')+'<small>Need, joy, show-off or autopilot · groceries and bills are already needs</small></div><span style="color:#f3dfa6;font-size:18px">›</span></div>':''));
  box.querySelectorAll('.tx-row').forEach(function(r){var btn=r.querySelector('[onclick^="cycleType"]');if(!btn)return;var id=(btn.getAttribute('onclick').match(/'([^']+)'/)||[])[1],t=Q.tx.filter(function(x){return x.id===id})[0];if(!t)return;
    var meta=r.querySelector('.tx-meta');if(!meta)return;if(t.matched)meta.insertAdjacentHTML('beforeend','<span class="mt-bdg ok">✓ ON STATEMENT</span>');else if(t.missed)meta.insertAdjacentHTML('beforeend','<span class="mt-bdg add">＋ FROM STATEMENT</span>')})};

/* ── start with the real picture ── */
function renderStart(){var host=document.getElementById('freeBar');if(!host)return;var old=document.getElementById('mtStart');if(old)old.remove();
  var hasStmt=(Q.stmts||[]).length||(Q.tx||[]).some(function(t){return t.src==='bank'||t.src==='card'});if(hasStmt)return;
  host.insertAdjacentHTML('beforebegin','<div class="glass mt-start" id="mtStart"><div class="fb-k">Start with your real picture</div><p>Add last month\u2019s bank and credit card statements first. They show where your money really goes before the ritual begins. Then track each purchase day by day, and at the end of the month your statements are checked against what you logged.</p><button class="btn btn-primary" style="width:100%" onclick="showView(\'v-import\')">📄 Add my statements</button></div>')}
var _home=window.renderHome;window.renderHome=function(){_home.apply(this,arguments);try{renderStart()}catch(e){}};

/* the day she starts tracking is remembered the first time she logs something herself */
var _cs=window.csSave;window.csSave=function(){_cs.apply(this,arguments);ensureStart()};
var _am=window.addManual;window.addManual=function(){_am.apply(this,arguments);ensureStart()};
try{renderHome()}catch(e){}
})();
