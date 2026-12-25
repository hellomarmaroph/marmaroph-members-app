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
function goalHow(L){return {1:'Your one goal: <b>be debt-free</b>. Add your debts and you get your date.',
  2:'Your goal: an <b>emergency fund</b> of 6 months of salary. One medium goal is optional.',
  3:'Write <b>one dream</b> (1 to 5 years) and <b>one long-term goal</b> (5+ years).',
  4:'Set your <b>freedom goal</b>: 25 times what you spend in a year.'}[L]}
var STEP={
  goal:{n:1,t:'Your goal',how:function(){return goalHow(Q.level||1)},done:function(){var L=Q.level||1,G=Q.goals||[];
    if(L<=1)return (Q.debts||[]).length>0;if(L===2)return cushionTarget()>0;if(L===3)return G.some(function(g){return g.term==='medium'})&&G.some(function(g){return g.term==='long'});return G.some(function(g){return g.term==='long'})}},
  plan:{n:2,t:'Income & wealth',how:function(){return 'Add your <b>salary</b> after tax, <b>fixed</b> or <b>variable</b>, and any <b>other income</b>. Then see what you\u2019ve built: <b>savings</b>, <b>assets</b> and your <b>equity</b>.'},
    done:function(){return +Q.baseIncome>0||(Q.incomes||Q.incomeSources||[]).length>0}},
  spend:{n:3,t:'Your spending',how:function(){return '<b>Daily:</b> purchases arrive from your wallet, or tap ＋. <b>Monthly:</b> add your card and bank statements.'},
    done:function(){return txM(mk()).length>0&&stmtRows().every(function(r){return r.ok})}},
  month:{n:4,t:'Sort it',how:function(){return 'Give each expense its <b>category</b> and <b>subcategory</b>. Groceries and bills are always Need.'},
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

/* ── simple structure: each tab shows only what you do there; the rest waits in drawers ── */
var DRAW={goal:[['road','How you get there','your level\u2019s 3 steps',['apRoad']],['money','Your money each month','what goes to your goal',['suggestBox']],['tools',function(){return {1:'Your debts',2:'Your savings',3:'Your investments',4:'Your investments'}[Q.level||1]},function(){return {1:'balance, rate and minimum of each',2:'where your fund is kept',3:'what you own, and the mix',4:'what you own, and the mix'}[Q.level||1]},['levelTools'],function(){return (Q.level||1)<=1&&!(Q.debts||[]).length}]],
  plan:[['rent','Rent check','how much of your income rent should be',['rentCheck']],['big','Big expense check','before a big buy',['bigBox']],['nums','Your numbers','spending, savings rate and your ritual length',['planHere']]],
  spend:[['start','Your starting picture','from your first statements',['mtStart']],['wal','Connect your wallet','purchases arrive by themselves',['walletBox','addBox']],['meth','By card, debit and cash','where each purchase was paid',['byMethod']],['cards','Card dates','cut-off, payment day and total due',['cardDates']]],
  month:[['cat','By category','every subcategory, biggest first',['catBreak']],['glance','Your month at a glance','everything your level tracks',['fcPlan']],['nums2','This month\u2019s numbers','income, spending, saved',['monthGrid']],['rec','Recurring charges','subscriptions to keep or trim',['recurBox','cutCard']],['bills','Bills ahead','the next 30 days',['billsBox']]]};
var GL={road:'☍',money:'◈',tools:'⚖',rent:'⌂',big:'◆',nums:'∑',start:'☼',wal:'◎',meth:'▭',cards:'☾',cat:'❖',glance:'✧',nums2:'▤',rec:'↻',bills:'✉'};
var css2='.more{margin:10px 0 0;border-radius:18px;border:1px solid rgba(246,227,173,.16);background:rgba(255,255,255,.03);overflow:hidden}.more>summary{list-style:none;display:flex;align-items:center;gap:12px;padding:14px 16px;cursor:pointer}.more>summary::-webkit-details-marker{display:none}'+
 '.more>summary b{display:block;font:600 13px Montserrat,sans-serif;color:#fff}.more>summary small{display:block;font-size:10.5px;color:rgba(255,255,255,.5);margin-top:2px}.more>summary .ch{margin-left:auto;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(246,227,173,.1);color:#f3dfa6;transition:transform .3s}'+
 '.more[open]>summary .ch{transform:rotate(90deg)}.more-b{padding:0 10px 12px;animation:stIn .35s both}.more-b>.glass,.more-b>div{margin-top:0}.more-b .ap-h{display:none}'+
 '.fb-more>summary{list-style:none;cursor:pointer;margin-top:12px;font:600 10.5px Montserrat,sans-serif;letter-spacing:.06em;color:#f3dfa6;display:flex;gap:6px;align-items:center}.fb-more>summary::-webkit-details-marker{display:none}.fb-more>summary span{transition:transform .3s}.fb-more[open]>summary span{transform:rotate(90deg)}'+
 '#sortCta{margin-top:10px}'+
 '.more>summary .gl{flex:0 0 32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;color:#f3dfa6;background:radial-gradient(circle at 30% 30%,rgba(246,227,173,.28),rgba(246,227,173,.06));box-shadow:inset 0 0 0 1px rgba(246,227,173,.25)}'+
 '.more{transition:border-color .3s,background .3s,transform .25s}.more:active{transform:scale(.99)}.more[open]{border-color:rgba(246,227,173,.45);background:rgba(246,227,173,.05);box-shadow:0 18px 40px -24px rgba(246,227,173,.5)}'+
 '.st-head{position:relative;overflow:hidden}.st-head:after{content:"";position:absolute;top:-60%;left:-40%;width:35%;height:220%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.09),transparent);transform:rotate(14deg);animation:wbSh2 6s ease-in-out infinite;pointer-events:none}@keyframes wbSh2{0%,70%{left:-40%}100%{left:130%}}'+
 '.st-dots i.c{animation:stDot 2s ease-in-out infinite}@keyframes stDot{50%{box-shadow:0 0 14px rgba(246,227,173,.9)}}'+
 '.st-next button{position:relative;overflow:hidden}.st-next button:after{content:"";position:absolute;top:-50%;left:-30%;width:25%;height:200%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:rotate(18deg);animation:wbSh2 4.5s ease-in-out infinite}'+
 '.st-next button:active{transform:scale(.98)}#apTabs button i.ok{animation:tkPop .5s both}@keyframes tkPop{0%{transform:scale(.4)}70%{transform:scale(1.3)}100%{transform:scale(1)}}'+
 '.ap-p.on{animation:apSlide .5s cubic-bezier(.2,.8,.2,1)}@keyframes apSlide{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}'+
 '.ap-p .ap-h+.more{margin-top:4px}#fcPlan .tk-hd{display:none}';
var st2=document.createElement('style');st2.textContent=css2;document.head.appendChild(st2);
function tidy(){var fb=document.getElementById('freeBar');if(fb&&!fb.querySelector('details.fb-more')){var a=fb.querySelector('.fb-today'),h=fb.querySelector('.fb-how');if(a||h){var d=document.createElement('details');d.className='fb-more';
    d.innerHTML='<summary>How it\u2019s worked out <span>›</span></summary>';var first=a||h;fb.insertBefore(d,first);var n=first;while(n){var nx=n.nextSibling;d.appendChild(n);n=nx}}}
  var mp=document.querySelector('.ap-p[data-p="month"]'),sc=document.getElementById('sortCta'),hd=mp&&mp.querySelector('.st-head');if(!window.QL_HOME&&sc&&hd&&hd.nextElementSibling!==sc)hd.after(sc)}
function organize(){tidy();if(window.QL_HOME)return;ORDER.forEach(function(k){var pane=document.querySelector('.ap-p[data-p="'+k+'"]');if(!pane)return;var nx=pane.querySelector('.st-next');
  (DRAW[k]||[]).forEach(function(d){var id='dr_'+d[0],dr=document.getElementById(id),t=typeof d[1]==='function'?d[1]():d[1],sb=typeof d[2]==='function'?d[2]():d[2];
    if(!dr){dr=document.createElement('details');dr.className='more';dr.id=id;dr.innerHTML='<summary><span class="gl">'+(GL[d[0]]||'✦')+'</span><span><b></b><small></small></span><span class="ch">›</span></summary><div class="more-b"></div>';pane.insertBefore(dr,nx);
      if(d[4]&&d[4]())dr.open=true}
    dr.querySelector('summary b').textContent=t;dr.querySelector('summary small').textContent=sb;
    var body=dr.querySelector('.more-b');d[3].forEach(function(eid){var e=document.getElementById(eid);if(!e||e.parentNode===body)return;
      var pv=e.previousElementSibling;if(pv&&pv.classList.contains('ap-h')&&!pv.querySelector('.st-pill,#monthLabel'))pv.style.display='none';body.appendChild(e)});
    var any=d[3].some(function(eid){var e=document.getElementById(eid);return e&&e.innerHTML.trim()&&!e.classList.contains('hide')});dr.style.display=any?'':'none'})})}
/* a jump goes to the tab that really holds the section */
var _j=window.apJump;window.apJump=function(t,id){var e=id&&document.getElementById(id),p=e&&e.closest('.ap-p'),dr=e&&e.closest('details.more');if(dr)dr.open=true;_j(p?p.getAttribute('data-p'):t,id)};
var _t=window.apTab;window.apTab=function(t){_t.apply(this,arguments);paintHeads()};
var _h=window.renderHome;window.renderHome=function(){_h.apply(this,arguments);try{paintHeads();paintStmts();organize()}catch(e){console.error(e)}};
try{if(window.Q)renderHome()}catch(e){}
})();
