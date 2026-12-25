/* Marmaroph · The Abundance Plan in 4 clear steps
   1 Goal (by level) · 2 Income (fixed or variable, other sources) ·
   3 Spending (daily from the wallet, monthly from statements) · 4 Sort (categories and subcategories).
   Each tab opens with what to do, shows when it's done, and ends with the next step. */
(function(){
if(!document.getElementById('apTabs'))return;
var ORDER=['goal','plan','spend','month'];
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function mk(){return monthKey()}
function txM(k){return (Q.tx||[]).filter(function(t){return t.date&&t.date.slice(0,7)===k&&+t.amt>0&&!t.credit})}
function lastMonth(){var n=new Date(),d=new Date(n.getFullYear(),n.getMonth()-1,1);return{k:monthKey(d),s:monthKey(d)+'-01',n:d.toLocaleDateString('en-US',{month:'long'})}}
function stmtRows(){var lm=lastMonth(),S=Q.stmts||[],R=[];
  (Q.methods||[]).forEach(function(m){if(m.kind!=='credit')return;var st=S.filter(function(x){return x.pm===m.id&&(x.to||'')>=lm.s}).sort(function(a,b){return (a.to||'')<(b.to||'')?1:-1})[0];R.push({i:'💳',n:m.name,ok:!!st,st:st})});
  var b=S.filter(function(x){return (x.type==='bank'||(!x.pm&&x.type!=='credit'))&&(x.to||'')>=lm.s}).sort(function(a,c){return (a.to||'')<(c.to||'')?1:-1})[0];
  R.push({i:'🏦',n:'Bank account',ok:!!b,st:b});return R}
function goalHow(L){return {1:'Your one goal this year: <b>debt-free</b>. List every debt below: card, loan, buy-now-pay-later. Your plan gives you the date.',
  2:'Your short-term goal: an <b>emergency fund</b> of 6 months of salary, safe in savings. If you like, add <b>one medium goal</b> (1 to 5 years).',
  3:'Write your <b>medium goal</b> (a dream in 1 to 5 years) and your <b>long-term goal</b> (5 years and more). Your money is shared between them.',
  4:'Set your <b>long-term goal</b>: freedom, about 25 times what you spend in a year. Add medium goals for the dreams on the way.'}[L]}
var STEP={
  goal:{n:1,t:'Your goal',how:function(){return goalHow(Q.level||1)},done:function(){var L=Q.level||1,G=Q.goals||[];
    if(L<=1)return (Q.debts||[]).length>0;if(L===2)return cushionTarget()>0;if(L===3)return G.some(function(g){return g.term==='medium'})&&G.some(function(g){return g.term==='long'});return G.some(function(g){return g.term==='long'})}},
  plan:{n:2,t:'Your income',how:function(){return 'Add your <b>salary</b> after tax and say if it\u2019s <b>fixed</b> (the same every month) or <b>variable</b> (it changes). Then add <b>every other source</b>: rent, freelance, a side business, a yearly bonus.'},
    done:function(){return +Q.baseIncome>0||(Q.incomes||Q.incomeSources||[]).length>0}},
  spend:{n:3,t:'Your spending',how:function(){return '<b>Daily:</b> each purchase comes in from your wallet as it happens, or tap ＋.<br><b>Monthly:</b> add each credit card statement and your bank statement. They\u2019re checked against your daily spending, so nothing is missed.'},
    done:function(){return txM(mk()).length>0&&stmtRows().every(function(r){return r.ok})}},
  month:{n:4,t:'Sort it',how:function(){return 'Give each expense its <b>category</b>: Need, Makes me happy, Show-off or Autopilot. Then its <b>subcategory</b>: groceries, bills &amp; housing, transport, travel, clothes, health &amp; fitness, personal care, education\u2026 Groceries and bills are always Need.'},
    done:function(){var T=txM(mk());return T.length>0&&T.every(function(t){return !!t.type})}}};
function status(k){try{return STEP[k].done()}catch(e){return false}}
var css='.st-head{margin:14px 0 6px;padding:16px;border-radius:20px;border:1px solid transparent;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02)) padding-box,linear-gradient(150deg,rgba(246,227,173,.5),rgba(255,255,255,.05) 50%,rgba(212,174,94,.3)) border-box;animation:stIn .45s both}'+
 '@keyframes stIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'+
 '.st-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.st-k{font:700 9px Montserrat,sans-serif;letter-spacing:.26em;text-transform:uppercase;color:#d9c389}'+
 '.st-dots{display:flex;gap:5px}.st-dots i{width:22px;height:4px;border-radius:3px;background:rgba(255,255,255,.12)}.st-dots i.d{background:#7ee0a0}.st-dots i.c{background:linear-gradient(90deg,#b8913d,#f6e3ad);box-shadow:0 0 8px rgba(246,227,173,.6)}'+
 '.st-t{display:flex;align-items:center;gap:10px;margin-top:8px;font-family:"Cormorant Garamond",serif;font-size:27px;color:#fff;line-height:1.1}.st-ok{font:700 9px Montserrat,sans-serif;letter-spacing:.14em;padding:5px 9px;border-radius:20px;background:rgba(126,224,160,.14);color:#7ee0a0;border:1px solid rgba(126,224,160,.35)}.st-ok.no{background:rgba(246,227,173,.1);color:#f3dfa6;border-color:rgba(246,227,173,.35)}'+
 '.st-how{margin-top:8px;font-size:12px;line-height:1.6;color:rgba(255,255,255,.75)}.st-how b{color:#f3dfa6;font-weight:600}'+
 '.st-next{margin:22px 0 4px}.st-next button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:15px 16px;border-radius:18px;cursor:pointer;border:none;background:linear-gradient(135deg,#f6e3ad,#c9a24c);color:#0b1233;font:700 12px Montserrat,sans-serif;letter-spacing:.04em;box-shadow:0 14px 30px -14px rgba(246,227,173,.6)}.st-next button small{display:block;font-weight:600;font-size:9.5px;letter-spacing:.18em;opacity:.7;text-align:left}'+
 '.st-pill{display:inline-block;vertical-align:middle;margin-right:6px;padding:3px 8px;border-radius:12px;font:700 8.5px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;background:rgba(159,196,234,.16);color:#9fc4ea}.st-pill.m{background:rgba(176,122,214,.18);color:#d1a8ee}'+
 '#stmtStatus{padding:14px 16px;margin-bottom:12px}.ss-row{display:grid;grid-template-columns:26px 1fr auto;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)}.ss-row b{font-size:12.5px;color:#fff;font-weight:600}.ss-row small{display:block;font-size:10px;color:rgba(255,255,255,.5)}.ss-st{font:700 9px Montserrat,sans-serif;letter-spacing:.12em}'+
 '#apTabs button i.ok{color:#7ee0a0}#apTabs button.on i.ok{color:#0b6b3a}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function paintHeads(){var cur=(document.querySelector('.ap-p.on')||{}).getAttribute&&document.querySelector('.ap-p.on').getAttribute('data-p');
  ORDER.forEach(function(k){var S=STEP[k],ok=status(k);
    document.querySelectorAll('.st-head[data-step="'+k+'"]').forEach(function(el){
      el.innerHTML='<div class="st-top"><div class="st-k">Step '+S.n+' of 4</div><div class="st-dots">'+ORDER.map(function(o){return '<i class="'+(o===k?'c':status(o)?'d':'')+'"></i>'}).join('')+'</div></div>'+
        '<div class="st-t">'+S.t+'<span class="st-ok'+(ok?'':' no')+'">'+(ok?'✓ DONE':'TO DO')+'</span></div><div class="st-how">'+S.how()+'</div>'});
    document.querySelectorAll('.st-next[data-step="'+k+'"]').forEach(function(el){var i=ORDER.indexOf(k),nx=ORDER[i+1];
      el.innerHTML=nx?'<button onclick="apTab(\''+nx+'\')"><span><small>NEXT · STEP '+STEP[nx].n+' OF 4</small>'+STEP[nx].t+'</span><span>›</span></button>':
        '<button onclick="apTab(\'goal\')"><span><small>ALL 4 STEPS</small>'+(ORDER.every(status)?'Your plan is complete ✦':'Back to step 1 · your goal')+'</span><span>›</span></button>'});
    var tb=document.querySelector('#apTabs button[data-t="'+k+'"] i');if(tb){tb.textContent=ok?'✓':String(S.n);tb.classList.toggle('ok',ok)}});
}
function paintStmts(){var el=document.getElementById('stmtStatus');if(!el)return;var lm=lastMonth(),R=stmtRows(),got=R.filter(function(r){return r.ok}).length;
  el.innerHTML='<div class="fb-k">'+lm.n+' statements · '+got+' of '+R.length+' in</div>'+
    R.map(function(r){return '<div class="ss-row"><span style="font-size:16px;text-align:center">'+r.i+'</span><div><b>'+E(r.n)+'</b><small>'+(r.ok?'statement to '+E(r.st.to)+' · '+r.st.n+' purchases':'not added yet')+'</small></div><span class="ss-st" style="color:'+(r.ok?'#7ee0a0':'#f3ce78')+'">'+(r.ok?'✓ IN':'TO ADD')+'</span></div>'}).join('')+
    ((Q.methods||[]).some(function(m){return m.kind==='credit'})?'':'<div class="subtext" style="font-size:11px;margin:8px 0 0">Add your credit cards (＋ Card or account) and each one gets its own line here.</div>')+
    '<div class="row-btns" style="margin:12px 0 0"><button class="btn btn-primary" onclick="showView(\'v-import\')">'+(got<R.length?'＋ Add '+lm.n+'\u2019s statements':'＋ Add a statement')+'</button>'+((Q.methods||[]).some(function(m){return m.kind==='credit'})?'':'<button class="btn btn-ghost" onclick="openPm()">＋ Card or account</button>')+'</div>'+
    '<div class="subtext" style="font-size:10.5px;margin:8px 0 0">Every purchase on them is matched with your daily spending. What you missed is added, ready to sort.</div>'}
/* a jump goes to the tab that really holds the section */
var _j=window.apJump;window.apJump=function(t,id){var e=id&&document.getElementById(id),p=e&&e.closest('.ap-p');_j(p?p.getAttribute('data-p'):t,id)};
var _t=window.apTab;window.apTab=function(t){_t.apply(this,arguments);paintHeads()};
var _h=window.renderHome;window.renderHome=function(){_h.apply(this,arguments);try{paintHeads();paintStmts()}catch(e){console.error(e)}};
try{if(window.Q)renderHome()}catch(e){}
})();
