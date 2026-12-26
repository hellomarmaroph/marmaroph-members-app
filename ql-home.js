/* Marmaroph · The Abundance Plan, one calm page per level.
   Top: your goal. Then your month (in · spent · free left), your 3 steps for this level,
   and your money as a few quiet rows. Each row opens its own screen with everything inside. */
(function(){
if(!document.getElementById('apTabs'))return;
window.QL_HOME=true;
var G='#e7c877';
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
var IC={goal:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
 debts:'<path d="M12 3v18M7 7h7.5a3 3 0 0 1 0 6H8.5a3 3 0 0 0 0 6H17"/>',savings:'<path d="M5 11c0-3.3 3.1-6 7-6s7 2.7 7 6v2a3 3 0 0 1-3 3h-1l-1 3h-4l-1-3H8a3 3 0 0 1-3-3z"/><circle cx="15" cy="10" r=".6"/>',
 wealth:'<path d="M4 20h16M6 20V10l6-5 6 5v10"/><path d="M10 20v-5h4v5"/>',invest:'<path d="M4 19h16M6 16l4-5 3 3 5-7"/><path d="M15 7h3v3"/>',
 income:'<path d="M12 4v12M7 11l5 5 5-5"/><path d="M5 20h14"/>',daily:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 14.5h2"/>',
 stmts:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',cats:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'};
function ic(k,s){return '<svg width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+IC[k]+'</svg>'}
/* screens: what each row opens */
var SH={goal:{t:'Your goal',s:'what you\u2019re working toward, and when you get there',ids:['northStar','goalsBox','suggestBox','apRoad','levelUpBox']},
 debts:{t:'Your debts',s:'each balance, rate and minimum · your payoff plan',ids:['levelTools']},
 savings:{t:'Your savings',s:'your emergency fund, safe and apart from daily money',ids:['levelTools']},
 invest:{t:'Your investments',s:'what you own, your mix, and what to add',ids:['levelTools']},
 wealth:{t:'Your wealth',s:'savings, investments, assets and your equity',ids:['wealthBox']},
 income:{t:'Your income',s:'salary, fixed or variable, and every other source',ids:['incomeBox','rentCheck','planHere']},
 daily:{t:'Daily spending',s:'every purchase as it happens, from your wallet or ＋',ids:['freeBar','txList','byMethod','walletBox','addBox','bigBox']},
 stmts:{t:'Monthly statements',s:'each credit card and your bank, once a month',ids:['stmtStatus','cardDates','mtStart']},
 cats:{t:'Categories',s:'every expense in its category and subcategory',ids:['sortCta','monthShare','catBreak','recurBox','cutCard','billsBox','monthGrid','fcPlan']}};
var css='#apTabs,.ap-p{display:none!important}'+
 '#lvHome{padding:6px 14px 4px}.lh-card{position:relative;overflow:hidden;border-radius:26px;padding:20px 18px;border:1px solid transparent;background:radial-gradient(120% 90% at 100% 0,rgba(231,200,119,.16),transparent 60%),linear-gradient(165deg,rgba(255,255,255,.08),rgba(255,255,255,.015)) padding-box,linear-gradient(150deg,rgba(246,227,173,.55),rgba(255,255,255,.05) 45%,rgba(212,174,94,.3)) border-box;animation:lhIn .6s both}'+
 '.lh-card:after{content:"";position:absolute;top:-60%;left:-40%;width:32%;height:220%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.08),transparent);transform:rotate(14deg);animation:lhSh 7s ease-in-out infinite;pointer-events:none}'+
 '@keyframes lhSh{0%,72%{left:-40%}100%{left:130%}}@keyframes lhIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'+
 '.lh-lv{font:700 9px Montserrat,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:#d9c389}'+
 '.lh-goal{display:flex;align-items:center;gap:16px;margin-top:14px;cursor:pointer}.lh-ring{flex:0 0 88px;height:88px;position:relative}.lh-ring svg{display:block}.lh-ring b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-size:24px;color:#fff}'+
 '.lh-ring .arc{transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)}.lh-gn{font-family:"Cormorant Garamond",serif;font-size:29px;line-height:1.05;color:#fff}.lh-gs{font-size:11.5px;line-height:1.5;color:rgba(255,255,255,.62);margin-top:5px}.lh-gs b{color:#f3dfa6;font-weight:600}'+
 '.lh-more{font:600 9.5px Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f3dfa6;margin-top:8px;display:inline-flex;gap:5px;align-items:center}'+
 '.lh-month{display:grid;grid-template-columns:repeat(3,1fr);margin-top:18px;border-radius:18px;background:rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.06);cursor:pointer}.lh-month div{padding:11px 6px;text-align:center}.lh-month div+div{border-left:1px solid rgba(255,255,255,.07)}'+
 '.lh-cur{grid-column:1/-1;text-align:center;font-size:9px!important;letter-spacing:.2em;color:rgba(255,255,255,.35);padding:0 0 8px!important;border:none!important}.lh-month small{display:block;font:600 8.5px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.5)}.lh-month b{display:block;margin-top:4px;font-family:"Cormorant Garamond",serif;font-size:21px;font-weight:500;color:#fff}.lh-month b.ok{color:#9fe8b8}.lh-month b.lo{color:#f5b07a}'+
 '.lh-k{margin:26px 4px 10px;display:flex;justify-content:space-between;align-items:baseline}.lh-k b{font-family:"Cormorant Garamond",serif;font-size:21px;font-weight:500;color:#fff}.lh-k small{font-size:10px;color:rgba(255,255,255,.45)}'+
 '.lh-steps{display:grid;gap:8px}.lh-st{display:grid;grid-template-columns:30px 1fr auto;gap:12px;align-items:center;padding:13px 14px;border-radius:18px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);cursor:pointer;color:#fff;text-align:left;font-family:Montserrat,sans-serif;animation:lhIn .5s both;transition:transform .2s}.lh-st:active{transform:scale(.98)}'+
 '.lh-st .n{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 11px Montserrat,sans-serif;border:1px solid rgba(255,255,255,.2);color:rgba(255,255,255,.6)}.lh-st.done .n{background:rgba(126,224,160,.16);border-color:rgba(126,224,160,.5);color:#7ee0a0}'+
 '.lh-st.now{border-color:rgba(246,227,173,.5);background:linear-gradient(135deg,rgba(246,227,173,.12),rgba(246,227,173,.03))}.lh-st.now .n{background:linear-gradient(135deg,#f6e3ad,#c9a24c);border:none;color:#0b1233;box-shadow:0 0 16px rgba(246,227,173,.55);animation:lhP 2.4s ease-in-out infinite}@keyframes lhP{50%{box-shadow:0 0 26px rgba(246,227,173,.9)}}'+
 '.lh-st b{display:block;font-size:13px;font-weight:600}.lh-st.done b{color:rgba(255,255,255,.55);text-decoration:line-through;text-decoration-color:rgba(255,255,255,.25)}.lh-st small{display:block;font-size:10.5px;line-height:1.45;color:rgba(255,255,255,.5);margin-top:2px}.lh-st .go{font:700 9px Montserrat,sans-serif;letter-spacing:.14em;color:#f3dfa6}'+
 '.lh-rows{border-radius:22px;overflow:hidden;border:1px solid rgba(246,227,173,.16);background:rgba(255,255,255,.03)}.lh-row{width:100%;display:grid;grid-template-columns:36px 1fr auto 14px;gap:12px;align-items:center;padding:14px;border:none;background:none;color:#fff;text-align:left;cursor:pointer;font-family:Montserrat,sans-serif;transition:background .2s}'+
 '.lh-row+.lh-row{border-top:1px solid rgba(255,255,255,.06)}.lh-row:active{background:rgba(246,227,173,.07)}.lh-row .o{width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:'+G+';background:radial-gradient(circle at 30% 25%,rgba(246,227,173,.22),rgba(246,227,173,.05));box-shadow:inset 0 0 0 1px rgba(246,227,173,.2)}'+
 '.lh-row b{display:block;font-size:13.5px;font-weight:600}.lh-row small{display:block;font-size:10px;color:rgba(255,255,255,.45);margin-top:2px}.lh-row .v{font-size:12px;font-weight:600;color:rgba(255,255,255,.8);text-align:right;white-space:nowrap}.lh-row .v.w{color:#f3ce78}.lh-row .v.ok{color:#7ee0a0}.lh-row .c{color:rgba(255,255,255,.35)}'+
 '.lh-sheet{position:fixed;inset:0;z-index:110;overflow-y:auto;-webkit-overflow-scrolling:touch;background:radial-gradient(120% 60% at 50% -10%,#1c2a63,transparent 60%),#0b1233;transform:translateX(100%);transition:transform .45s cubic-bezier(.2,.8,.2,1);visibility:hidden}.lh-sheet.on{transform:none;visibility:visible}'+
 '.lh-sh-h{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:12px;padding:calc(14px + env(safe-area-inset-top)) 16px 12px;background:linear-gradient(#0b1233 70%,rgba(11,18,51,0))}.lh-back{width:38px;height:38px;flex:0 0 38px;border-radius:50%;border:1px solid rgba(246,227,173,.3);background:rgba(255,255,255,.05);color:#f3dfa6;font-size:20px;cursor:pointer}'+
 '.lh-sh-h b{display:block;font-family:"Cormorant Garamond",serif;font-size:26px;font-weight:500;color:#fff;line-height:1.1}.lh-sh-h small{display:block;font-size:10.5px;color:rgba(255,255,255,.5)}.lh-sh-b{padding:4px 16px 120px}.lh-sh-b>*{animation:lhIn .5s both}.lh-sh-b>*+*{margin-top:14px}'+
 '.lh-sh-b .ap-h{display:block!important}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* the screens */
var cur=null;
function sheet(k){var id='sh_'+k,el=document.getElementById(id);if(el)return el;el=document.createElement('div');el.className='lh-sheet';el.id=id;
  el.innerHTML='<div class="lh-sh-h"><button class="lh-back" onclick="lhClose()" aria-label="Back">‹</button><span><b></b><small></small></span></div><div class="lh-sh-b"></div>';document.body.appendChild(el);return el}
function place(){var L=Q.level||1,lt=L<=1?'debts':L===2?'savings':'invest';
  Object.keys(SH).forEach(function(k){if(k==='debts'||k==='savings'||k==='invest'){if(k!==lt)return}var b=sheet(k).querySelector('.lh-sh-b');
    SH[k].ids.forEach(function(id){var e=document.getElementById(id);if(e&&e.parentNode!==b){var pv=e.previousElementSibling;b.appendChild(e)}})})}
function titles(k){var el=sheet(k);el.querySelector('.lh-sh-h b').textContent=SH[k].t;el.querySelector('.lh-sh-h small').textContent=SH[k].s}
window.lhOpen=function(k,scrollId){place();var L=Q.level||1;if(k==='debts'||k==='savings'||k==='invest')k=L<=1?'debts':L===2?'savings':'invest';
  titles(k);var el=sheet(k);if(cur&&cur!==el)cur.classList.remove('on');cur=el;el.scrollTop=0;el.classList.add('on');
  try{history.pushState({lh:k},'')}catch(e){}
  if(k==='goal'&&window.renderNorthStar)setTimeout(renderNorthStar,60);
  if(scrollId)setTimeout(function(){var t=document.getElementById(scrollId);if(t)el.scrollTo({top:Math.max(0,t.offsetTop-90),behavior:'smooth'})},380)};
window.lhClose=function(fromPop){if(!cur)return;cur.classList.remove('on');cur=null;if(!fromPop){try{history.back()}catch(e){}}};
/* a full view (sort, statements, review, setup) opened from a screen must show at once, not wait behind it.
   The screen's history entry stays, so the phone's Back leaves the view and lands home. */
var under=false,skip=0;
window.addEventListener('popstate',function(){if(skip){skip--;return}if(cur){lhClose(true);return}if(under){under=false;goHome()}});
var _sv=window.showView;window.showView=function(id){
  if(id!=='v-home'){if(cur){cur.classList.remove('on');cur=null;under=true}}
  else if(under){under=false;skip++;try{history.back()}catch(e){skip--}}
  return _sv.apply(this,arguments)};
/* old links land on the right screen */
var MAPT={goal:'goal',plan:'income',spend:'daily',month:'cats'};
var _t=window.apTab;window.apTab=function(t,noScroll){_t.apply(this,arguments);if(!noScroll)lhOpen(MAPT[t]||'goal')};
window.apJump=function(t,id){place();var e=id&&document.getElementById(id),sh=e&&e.closest('.lh-sheet');if(sh)lhOpen(sh.id.slice(3),id);else lhOpen(MAPT[t]||'goal')};

/* the numbers */
function mTx(){var k=monthKey();return (Q.tx||[]).filter(function(t){return t.date&&t.date.slice(0,7)===k&&+t.amt>0&&!t.credit})}
function avgSpend(){var by={};(Q.tx||[]).forEach(function(t){if(t.date&&+t.amt>0&&!t.credit)by[t.date.slice(0,7)]=(by[t.date.slice(0,7)]||0)+(+t.amt)});var k=Object.keys(by).sort().slice(-3);return k.length?k.reduce(function(s,x){return s+by[x]},0)/k.length:0}
function owned(){return (Q.deposits||[]).reduce(function(s,d){return s+(+d.amount||0)},0)+(window.investedTotal?investedTotal():0)+(Q.assets||[]).reduce(function(s,a){return s+(+a.value||0)},0)}
function owe(){return totalDebt()+(Q.assets||[]).reduce(function(s,a){return s+(+a.loan||0)},0)}
function sp(k){return (window._sp&&_sp[k])||{}}
function goalInfo(){var L=Q.level||1,G=Q.goals||[];
  if(L<=1){var d=totalDebt(),o=(Q.debts||[]).reduce(function(s,x){return s+Math.max(+x.original||0,+x.balance||0)},0);
    if(!(Q.debts||[]).length)return{p:0,n:'Debt-free',s:'Your one goal this year. List your debts and you get your date.'};
    if(d<=0)return{p:1,n:'Debt-free ✦',s:'Every bad debt is gone. Your next level is waiting.'};
    return{p:o?1-d/o:0,n:'Debt-free',s:'<b>'+money(d)+'</b> left'+(sp('debt').d?' · by <b>'+sp('debt').d+'</b>':'')}}
  if(L===2){var c=cushionSaved(),t=cushionTarget();return{p:t?c/t:0,n:'Emergency fund',s:t?'<b>'+money(c)+'</b> of '+money(t)+(sp('cushion').d?' · full by <b>'+sp('cushion').d+'</b>':''):'6 months of salary, safe in savings. Add your income to set it.'}}
  if(L===3){var g=G.filter(function(x){return x.id===Q.northStar})[0]||G.filter(function(x){return x.term==='medium'})[0]||G[0];
    if(!g)return{p:0,n:'Your dream',s:'Write one dream (1 to 5 years) and one long-term goal.'};
    return{p:g.target?(+g.saved||0)/g.target:0,n:g.name,s:'<b>'+money(+g.saved||0)+'</b> of '+money(g.target)+(sp(g.id).d?' · by <b>'+sp(g.id).d+'</b>':'')}}
  var a=avgSpend()||(+Q.planSpend||0),fn=a*12*25,ow=owned()-owe();return{p:fn?Math.max(0,ow)/fn:0,n:'Freedom',s:fn?'<b>'+money(Math.max(0,ow))+'</b> of '+money(fn)+' · 25× your year':'25 times what you spend in a year.'}}
window.lhGoal=goalInfo;
var LVN={1:'Clear the Weight',2:'Breathing Room',3:'Dream & Build',4:'Make It Grow'};
function steps(){var L=Q.level||1,G=Q.goals||[],T=mTx(),plan=null;try{plan=JSON.parse(localStorage.getItem('qa_plan')||'null')}catch(e){}
  var B=window.freeBudget?freeBudget():{free:0},fs=T.filter(function(t){return t.type!=='need'}).reduce(function(s,t){return s+(+t.amt)},0);
  return {1:[['List every debt','card, loan, buy-now-pay-later','debts',(Q.debts||[]).length>0],['Track every purchase this month','from your wallet, or tap ＋','daily',T.length>0],['Pay your plan amount','then update each balance','debts',(Q.debts||[]).some(function(d){return (+d.original||0)>(+d.balance||0)})]],
    2:[['Set your fund size','6 months of salary, or 12 for peace','income',cushionTarget()>0],['Pay yourself first on payday','move it to savings and log it','savings',(Q.deposits||[]).length>0],['Stay under your free money','watch the bar in daily spending','daily',T.length>0&&fs<=B.free]],
    3:[['Write both goals','one dream, one long-term goal','goal',G.some(function(g){return g.term==='medium'})&&G.some(function(g){return g.term==='long'})],['Split your free money','part to your dream, part to wealth','goal',!!plan],['Invest every month','a wide, low-fee index fund','invest',(Q.investments||[]).length>0]],
    4:[['Know your freedom number','25 times what you spend in a year','goal',avgSpend()>0||+Q.planSpend>0],['Set your mix','growth, calm and cash for your years','invest',(Q.investments||[]).length>0],['Invest and rebalance','monthly, and once or twice a year','invest',(Q.investments||[]).length>1]]}[L]}
function rows(){var L=Q.level||1,T=mTx(),uns=T.filter(function(t){return !t.type}).length,lm=new Date(new Date().getFullYear(),new Date().getMonth()-1,1),lmS=monthKey(lm)+'-01',S=Q.stmts||[];
  var need=(Q.methods||[]).filter(function(m){return m.kind==='credit'}).map(function(m){return S.some(function(x){return x.pm===m.id&&(x.to||'')>=lmS})});
  need.push(S.some(function(x){return (x.type==='bank'||(!x.pm&&x.type!=='credit'))&&(x.to||'')>=lmS}));var got=need.filter(Boolean).length;
  var srcN=(Q.incomes||Q.incomeSources||[]),vary=srcN.some?srcN.some(function(s){return s.vary}):false;
  var R={debts:['debts','Debts','what you owe, and your payoff order',money(totalDebt())],
    savings:['savings','Savings','your emergency fund',money(cushionSaved())+(cushionTarget()?' of '+money(cushionTarget()):'')],
    wealth:['wealth','Wealth','savings, assets and your equity',money(owned()-owe())],
    invest:['invest','Investments','what you own and your mix',money(window.investedTotal?investedTotal():0)],
    income:['income','Income','salary and other sources',(vary?'variable · ':'')+money(incomeFor(monthKey())||+Q.baseIncome||0)],
    daily:['daily','Daily spending','every purchase this month',T.length+' this month'],
    stmts:['stmts','Monthly statements',lm.toLocaleDateString('en-US',{month:'long'})+': each card and your bank',got+' of '+need.length+' in',got<need.length?'w':'ok'],
    cats:['cats','Categories','where your money went',uns?uns+' to sort':(T.length?'all sorted ✓':'—'),uns?'w':(T.length?'ok':'')]};
  var O={1:['debts','income','daily','stmts','cats'],2:['savings','income','daily','stmts','cats'],3:['wealth','invest','income','daily','stmts','cats'],4:['wealth','invest','income','daily','stmts']}[L];
  return O.map(function(k){return R[k]})}
function count(el,to){var t0=null;function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1000),e=1-Math.pow(1-p,3);el.textContent=el.hasAttribute('data-n')?Math.round(to*e).toLocaleString('en-US'):money(Math.round(to*e));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
window.renderLevelHome=function(){var host=document.getElementById('lvHome');if(!host){var tb=document.getElementById('apTabs');if(!tb)return;host=document.createElement('div');host.id='lvHome';tb.parentNode.insertBefore(host,tb)}
  var L=Q.level||1,g=goalInfo(),p=Math.max(0,Math.min(1,g.p||0)),r=38,c=2*Math.PI*r,mk=monthKey(),inc=incomeFor(mk)||+Q.baseIncome||0,T=mTx(),spent=T.reduce(function(s,t){return s+(+t.amt)},0),
    B=window.freeBudget?freeBudget(mk):{free:0},fs=T.filter(function(t){return t.type!=='need'}).reduce(function(s,t){return s+(+t.amt)},0),left=B.free-fs,S=steps(),nowSet=false;
  var h='<div class="lh-card"><div class="lh-lv">Level '+L+' · '+LVN[L]+'</div>'+
    '<div class="lh-goal" onclick="lhOpen(\'goal\')"><div class="lh-ring"><svg width="88" height="88" viewBox="0 0 88 88"><defs><linearGradient id="lhG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e3ad"/><stop offset="1" stop-color="#b8913d"/></linearGradient></defs><circle cx="44" cy="44" r="'+r+'" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="6"/><circle class="arc" cx="44" cy="44" r="'+r+'" fill="none" stroke="url(#lhG)" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+c.toFixed(1)+'" data-off="'+(c*(1-p)).toFixed(1)+'" transform="rotate(-90 44 44)" style="filter:drop-shadow(0 0 6px rgba(246,227,173,.5))"/></svg><b>'+Math.round(p*100)+'%</b></div>'+
    '<div><div class="lh-gn">'+E(g.n)+'</div><div class="lh-gs">'+g.s+'</div><div class="lh-more">Your goal ›</div></div></div>'+
    '<div class="lh-month" onclick="lhOpen(\'daily\')"><div><small>In</small><b data-n data-c="'+Math.round(inc)+'">'+money(0)+'</b></div><div><small>Spent</small><b data-n data-c="'+Math.round(spent)+'">'+money(0)+'</b></div><div><small>Free left</small><b data-n class="'+(left<0?'lo':'ok')+'" data-c="'+Math.round(Math.max(0,left))+'">'+money(0)+'</b></div><div class="lh-cur">'+E(String(money(0)).replace(/[\d.,\s]/g,'')||'')+' THIS MONTH</div></div></div>';
  h+='<div class="lh-k"><b>Your 3 steps</b><small>this level</small></div><div class="lh-steps">'+S.map(function(s,i){var cls=s[3]?'done':(!nowSet?(nowSet=true,'now'):'');
    return '<button type="button" class="lh-st '+cls+'" style="animation-delay:'+(i*70)+'ms" onclick="lhOpen(\''+s[2]+'\')"><span class="n">'+(s[3]?'✓':i+1)+'</span><span><b>'+s[0]+'</b><small>'+s[1]+'</small></span><span class="go">'+(cls==='now'?'NOW ›':s[3]?'':'›')+'</span></button>'}).join('')+'</div>';
  h+='<div class="lh-k"><b>Your money</b><small>tap to open</small></div><div class="lh-rows">'+rows().map(function(x){return '<button type="button" class="lh-row" onclick="lhOpen(\''+x[0]+'\')"><span class="o">'+ic(x[0])+'</span><span><b>'+x[1]+'</b><small>'+x[2]+'</small></span><span class="v '+(x[4]||'')+'">'+x[3]+'</span><span class="c">›</span></button>'}).join('')+'</div>';
  host.innerHTML=h;
  setTimeout(function(){var a=host.querySelector('.arc');if(a)a.style.strokeDashoffset=a.getAttribute('data-off');host.querySelectorAll('[data-c]').forEach(function(b){count(b,+b.getAttribute('data-c'))})},60);
  place()};
var _h=window.renderHome;window.renderHome=function(){_h.apply(this,arguments);try{renderLevelHome()}catch(e){console.error(e)}};
try{if(window.Q)renderLevelHome()}catch(e){}
})();
