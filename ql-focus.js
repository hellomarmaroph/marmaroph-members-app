/* Marmaroph · Quiet Abundance · "What would you like help with?"
   In the ritual: chosen once at the start (and changed any time in My Progress),
   then shown as her focus tiles in Stage 4.
   In The Abundance Plan: each focus opens its tool, and four tools live here:
   recurring charges to trim, bills ahead, a big-expense check, and all her accounts. */
(function(){
var KEY='qa_focus';
function get(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
var I={ /* gold line icons */
 month:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M8 14h3M8 17h6"/>',
 accounts:'<path d="M4 10h16M6 10v7M10 10v7M14 10v7M18 10v7M3 20h18M12 3l9 5H3z"/>',
 where:'<path d="M5 20V11M10 20V5M15 20v-9M20 20V8M3 20h18"/>',
 recurring:'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
 bills:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 budget:'<circle cx="12" cy="12" r="8"/><path d="M12 12V4a8 8 0 0 1 8 8z"/>',
 bigexp:'<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6M12 17h.01"/>',
 emergency:'<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
 bigbuy:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12l7-7M16 5h3v3"/>',
 debt:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
 uneven:'<path d="M4 4v16h16M7 15l4-5 3 3 5-6"/>',
 invest:'<path d="M12 20v-7M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2-5-5-5 0 3 2 5 5 5z"/>',
 freedom:'<path d="M3 13c4-1 6-4 9-8 1 4 4 6 9 7-4 1-7 3-9 7-1-3-4-5-9-6z"/>'};
var G=[['accounts','Keep track of all my accounts','plan','acctBox'],['where','Know where my money goes','month','catBreak'],['recurring','Find recurring charges to trim','month','recurBox'],['bills','Stay ahead of upcoming bills','month','billsBox'],
 ['budget','Set up and track a budget','spend','freeBar'],['bigexp','Think through a big expense','plan','bigBox'],['emergency','Start saving for emergencies','plan','levelTools'],['bigbuy','Save for a big purchase','goal','goalsBox'],
 ['debt','Make a plan to pay off debt','plan','planHere'],['uneven','Plan around uneven income','plan','incomeBox'],['invest','Grow my investments','plan','invBox'],['freedom','Plan my financial freedom','goal','northStar']];
var BY={};G.forEach(function(g){BY[g[0]]=g});
function svg(k,sz){return '<svg viewBox="0 0 24 24" width="'+(sz||26)+'" height="'+(sz||26)+'" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>'}
var css=''+
'.fc-bg{position:fixed;inset:0;z-index:9000;background:radial-gradient(120% 80% at 50% 0%,#1a2256,#070b24 70%);overflow-y:auto;opacity:0;pointer-events:none;transition:opacity .45s}.fc-bg.on{opacity:1;pointer-events:auto}'+
'.fc-in{max-width:520px;margin:0 auto;padding:54px 18px 120px}.fc-x{position:absolute;top:18px;left:16px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(246,227,173,.3);background:rgba(255,255,255,.04);color:#f3dfa6;font-size:18px;cursor:pointer}'+
'.fc-k{text-align:center;font:700 9px Montserrat,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#d9c389}.fc-t{text-align:center;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:34px;line-height:1.1;color:#fff;margin:10px 0 6px}.fc-s{text-align:center;font-size:12px;color:rgba(255,255,255,.6);margin-bottom:22px}'+
'.fc-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}'+
'.fc-g button{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px;padding:22px 10px 18px;border-radius:22px;cursor:pointer;color:#fff;font:600 13px/1.35 Montserrat,sans-serif;text-align:center;transition:transform .25s,box-shadow .35s,background .35s;'+
  'border:1px solid transparent;background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02)) padding-box,linear-gradient(150deg,rgba(246,227,173,.35),rgba(255,255,255,.04) 45%,rgba(212,174,94,.2)) border-box;animation:fcIn .5s both}'+
'.fc-g button svg{color:#e7c877;transition:transform .4s}.fc-g button:active{transform:scale(.97)}'+
'.fc-g button.on{background:linear-gradient(160deg,rgba(231,200,119,.22),rgba(212,174,94,.08)) padding-box,linear-gradient(150deg,#f6e3ad,#b8913d 60%,#f6e3ad) border-box;box-shadow:0 14px 30px -14px rgba(246,227,173,.55)}'+
'.fc-g button.on svg{transform:scale(1.12)}.fc-g button.on:after{content:"✓";position:absolute;top:10px;right:12px;width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#f6e3ad,#c9a24c);color:#0b1233;font-size:11px;line-height:20px}'+
'@keyframes fcIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}'+
'.fc-go{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);width:min(480px,calc(100% - 36px));z-index:9001}'+
'.fc-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 16px 0}.fc-row button{display:flex;align-items:center;gap:10px;padding:13px 12px;border-radius:16px;cursor:pointer;color:#fff;font:600 11.5px/1.3 Montserrat,sans-serif;text-align:left;'+
  'border:1px solid transparent;background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02)) padding-box,linear-gradient(150deg,rgba(246,227,173,.4),rgba(255,255,255,.04) 50%,rgba(212,174,94,.25)) border-box}.fc-row button svg{flex:0 0 auto;color:#e7c877}'+
'.fc-edit{display:block;margin:10px auto 0;background:none;border:none;color:#9fc4ea;font:700 9.5px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;cursor:pointer}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ── the picker (both pages) ── */
var sel=[];
window.openFocus=function(first){sel=(get()||[]).slice();var bg=document.getElementById('fcBg');if(!bg){bg=document.createElement('div');bg.id='fcBg';bg.className='fc-bg';document.body.appendChild(bg)}
  bg.innerHTML='<div class="fc-in"><button class="fc-x" onclick="closeFocus()" aria-label="Close">✕</button><div class="fc-k">Quiet Abundance</div><div class="fc-t">What would you like<br>help with?</div><div class="fc-s">Your level already decides what we track. Pick anything you want to see first.</div>'+
    '<div class="fc-g">'+G.map(function(g,i){return '<button type="button" data-k="'+g[0]+'" class="'+(sel.indexOf(g[0])>=0?'on':'')+'" style="animation-delay:'+(i*35)+'ms">'+svg(g[0],30)+'<span>'+g[1]+'</span></button>'}).join('')+'</div></div>'+
    '<button class="btn btn-primary fc-go" id="fcGo" onclick="saveFocus()">'+(first?'Continue ✦':'Save ✦')+'</button>';
  bg.querySelectorAll('.fc-g button').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-k'),i=sel.indexOf(k);if(i>=0)sel.splice(i,1);else sel.push(k);b.classList.toggle('on');try{chime()}catch(e){}
    document.getElementById('fcGo').textContent=sel.length?(first?'Continue with '+sel.length+' ✦':'Save '+sel.length+' ✦'):(first?'Continue ✦':'Save ✦')}});
  requestAnimationFrame(function(){bg.classList.add('on')})};
window.closeFocus=function(){var bg=document.getElementById('fcBg');if(bg)bg.classList.remove('on');if(!get())set([])};
window.saveFocus=function(){set(sel);closeFocus();paintAll();try{if(window.toast)toast(sel.length?'Your focus is saved ✦':'Saved')}catch(e){}};
function tiles(list,go){return '<div class="fc-row">'+list.map(function(k){var g=BY[k];return g?'<button type="button" onclick="'+go+'(\''+k+'\')">'+svg(k,22)+'<span>'+g[1]+'</span></button>':''}).join('')+'</div>'}


/* ── trackers: every focus is a live number, and each level tracks its own set ── */
var LV={1:['debt','budget','where','bills','recurring','bigexp'],2:['emergency','budget','where','uneven','bills','bigexp'],3:['bigbuy','invest','accounts','where','recurring','bigexp'],4:['freedom','invest','accounts','uneven','where','recurring']};
var TL={month:'This month',accounts:'Net worth',where:'Where it goes',recurring:'Recurring charges',bills:'Bills ahead',budget:'Free to spend',bigexp:'Biggest purchase',emergency:'Emergency cushion',bigbuy:'Your dream',debt:'Debt left',uneven:'Your income',invest:'Investments',freedom:'Freedom number'};
var LVN={1:'Clear the Weight',2:'Breathing Room',3:'Dream & Build',4:'Make It Grow'};
function keysFor(l){var f=get()||[],L=LV[l]||LV[1],out=[];f.concat(L).forEach(function(k){if(BY[k]&&out.indexOf(k)<0)out.push(k)});return out}
function mTx(mk){return (Q.tx||[]).filter(function(t){return t.date&&t.date.slice(0,7)===mk&&+t.amt>0&&!t.credit&&t.type!=='income'})}
function avgSpend(){var by={};(Q.tx||[]).forEach(function(t){if(t.date&&+t.amt>0&&!t.credit)by[t.date.slice(0,7)]=(by[t.date.slice(0,7)]||0)+(+t.amt)});var k=Object.keys(by).sort().slice(-3);return k.length?k.reduce(function(s,x){return s+by[x]},0)/k.length:0}
function owned(){return (Q.deposits||[]).reduce(function(s,d){return s+(+d.amount||0)},0)+(window.investedTotal?investedTotal():0)+(Q.assets||[]).reduce(function(s,a){return s+(+a.value||0)-(+a.loan||0)},0)}
function monthCard(){var now=new Date(),lm=new Date(now.getFullYear(),now.getMonth()-1,1),lmk=monthKey(lm),lmS=lmk+'-01',ln=lm.toLocaleDateString('en-US',{month:'long'}),tn=now.toLocaleDateString('en-US',{month:'long'});
  var S=Q.stmts||[],need=[];(Q.methods||[]).forEach(function(m){if(m.kind==='credit')need.push({n:m.name,ok:S.some(function(x){return x.pm===m.id&&(x.to||'')>=lmS})})});
  need.push({n:'Bank account',ok:S.some(function(x){return x.type!=='credit'&&!x.pm&&(x.to||'')>=lmS})||S.some(function(x){return x.type==='bank'&&(x.to||'')>=lmS})});
  var got=need.filter(function(x){return x.ok}).length,miss=need.filter(function(x){return !x.ok}).map(function(x){return x.n});
  var dn=now.getDate(),cur=mTx(monthKey()).reduce(function(a,t){return a+(+t.amt)},0),prev=(Q.tx||[]).filter(function(t){return t.date&&t.date.slice(0,7)===lmk&&+t.amt>0&&!t.credit&&+t.date.slice(8,10)<=dn}).reduce(function(a,t){return a+(+t.amt)},0);
  var dl=prev?Math.round((cur-prev)/prev*100):null;
  return{k:'month',wide:1,v:tn+' · '+money(cur),s:(dl==null?'spent so far':'spent so far · '+(dl>0?'+':'')+dl+'% vs '+ln+' by day '+dn)+' — '+(miss.length?ln+' statements: '+got+' of '+need.length+' in · add '+miss.join(', '):ln+' statements all in ✓ matched with your daily spending'),p:need.length?got/need.length:null,w:miss.length?1:0}}
function metric(k){var mk=monthKey(),T=mTx(mk),inc=incomeFor(mk)||0;
  try{switch(k){
  case 'month':return monthCard();
  case 'where':{var tot=T.reduce(function(s,t){return s+(+t.amt)},0);if(!tot)return{e:'Your first purchase starts this'};var by={};T.forEach(function(t){var y=t.type||'unsorted';by[y]=(by[y]||0)+(+t.amt)});var top=Object.keys(by).sort(function(a,b){return by[b]-by[a]})[0];
    return{v:money(tot),s:'spent this month · most on '+(top==='unsorted'?'not sorted yet':((window.TYPES&&TYPES[top])?TYPES[top].l:top))+' ('+Math.round(by[top]/tot*100)+'%)'}}
  case 'budget':{var B=window.freeBudget?freeBudget(mk):null;if(!B||!B.inc)return{e:'Add your income in the plan'};var sp=T.filter(function(t){return t.type!=='need'}).reduce(function(s,t){return s+(+t.amt)},0),left=B.free-sp,p=B.free?sp/B.free:1;
    return{v:money(Math.max(0,left)),s:(left<0?money(-left)+' over · ':'')+'left of '+money(B.free)+' free',p:Math.min(1,p),w:p>=1?3:p>=.9?2:p>=.75?1:0}}
  case 'bills':{var L=billsList();if(!L.length)return{e:'Add card payment and rent days'};var n=L[0],dd=Math.round((n.d-new Date())/864e5);
    return{v:L.length+' due',s:'next: '+String(n.n).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&')+' '+(dd<=0?'today':dd===1?'tomorrow':'in '+dd+' days'),w:dd<=3?2:0}}
  case 'recurring':{var R=recurring(),Tm=Q.trim||{},sum=0,tr=0;R.forEach(function(r){sum+=r.amt;if(Tm[r.key])tr+=r.amt});if(!R.length)return{e:'Shows once a charge repeats'};
    return{v:money(sum)+'/mo',s:R.length+' charge'+(R.length>1?'s':'')+(tr?' · '+money(tr*12)+' a year back':' · choose what to trim')}}
  case 'bigexp':{if(!T.length)return{e:'Check a big buy before it happens'};var b=T.slice().sort(function(a,c){return c.amt-a.amt})[0],B2=window.freeBudget?freeBudget(mk):{free:0},pc=B2.free?Math.round(b.amt/B2.free*100):0;
    return{v:money(b.amt),s:String(b.desc||'').slice(0,22)+(pc?' · '+pc+'% of your free money':''),w:pc>=50?2:0}}
  case 'emergency':{var sv2=cushionSaved(),tg=cushionTarget();if(!tg)return{e:'Add your income to set your cushion'};var avg=avgSpend();
    return{v:money(sv2),s:'of '+money(tg)+(avg?' · covers '+(sv2/avg).toFixed(1)+' months':''),p:Math.min(1,sv2/tg)}}
  case 'bigbuy':{var G=Q.goals||[],g=G.filter(function(x){return x.id===Q.northStar})[0]||G.filter(function(x){return x.term!=='long'})[0]||G[0];if(!g||!+g.target)return{e:'Name your dream and its price'};
    return{v:money(+g.saved||0),s:String(g.name||'Your dream').slice(0,22)+' · of '+money(g.target),p:Math.min(1,(+g.saved||0)/g.target)}}
  case 'debt':{var d=totalDebt(),o=totalOriginalDebt();if(!(Q.debts||[]).length)return{e:'Add your debts to see your free date'};if(d<=0)return{v:'Debt-free ✦',s:'every bad debt is gone',p:1};
    return{v:money(d),s:Math.round((1-d/Math.max(o,d))*100)+'% paid off',p:Math.max(0,1-d/Math.max(o,d))}}
  case 'uneven':{var ks=[],dt=new Date();for(var i=0;i<3;i++){ks.push(monthKey(new Date(dt.getFullYear(),dt.getMonth()-i,1)))}var V=ks.map(function(x){return +incomeFor(x)||0}).filter(Boolean);if(!V.length)return{e:'Add what came in each month'};
    var av=V.reduce(function(s,x){return s+x},0)/V.length,mn=Math.min.apply(null,V);return{v:money(av),s:'average · lowest month '+money(mn)+(av?' ('+Math.round(mn/av*100)+'%)':'')}}
  case 'invest':{var it=window.investedTotal?investedTotal():0,n2=(Q.investments||[]).length;if(!n2)return{e:'Log or scan your investments'};return{v:money(it),s:n2+' holding'+(n2>1?'s':'')+' · your share'}}
  case 'accounts':{var ow=owned(),de=totalDebt();if(!ow&&!de&&!(Q.methods||[]).length)return{e:'Add your cards, savings and debts'};return{v:money(ow-de),s:'own '+money(ow)+' · owe '+money(de),w:ow-de<0?1:0}}
  case 'freedom':{var a2=avgSpend();if(!a2)return{e:'A few months of spending sets this'};var fn=a2*12*25,ow2=owned();return{v:Math.round(Math.min(1,ow2/fn)*100)+'%',s:'of '+money(fn)+' · 25× your year',p:Math.min(1,ow2/fn)}}
  }}catch(e){console.error(e)}return{e:'Open to start'}}
function snap(){var l=+Q.level||+localStorage.getItem('qa_p')||1,K=['month'].concat(keysFor(l)),it=K.map(function(k){var m=metric(k);m.k=k;return m});
  try{localStorage.setItem('qa_trk',JSON.stringify({l:l,at:Date.now(),it:it}))}catch(e){}return{l:l,it:it}}
var css2='.tk-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 16px 0}#fcPlan .tk-g,#fcPlan .tk-hd{margin-left:0;margin-right:0}'+
 '.tk{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:3px;padding:13px 13px 12px;border-radius:18px;cursor:pointer;text-align:left;color:#fff;font-family:Montserrat,sans-serif;border:1px solid transparent;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02)) padding-box,linear-gradient(150deg,rgba(246,227,173,.45),rgba(255,255,255,.04) 50%,rgba(212,174,94,.28)) border-box;animation:fcIn .5s both;transition:transform .25s}'+
 '.tk:active{transform:scale(.97)}.tk:before{content:"";position:absolute;top:-40%;left:-60%;width:50%;height:180%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.07),transparent);transform:rotate(12deg);animation:tkSh 6s ease-in-out infinite}'+
 '@keyframes tkSh{0%,70%{left:-60%}100%{left:130%}}'+
 '.tk-h{display:flex;align-items:center;gap:7px;font:700 8.5px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#d9c389}.tk-h svg{color:#e7c877;flex:0 0 auto}'+
 '.tk-v{font-family:"Cormorant Garamond",serif;font-size:25px;line-height:1.1;color:#fff;margin-top:5px}.tk-s{font-size:10px;line-height:1.4;color:rgba(255,255,255,.6)}'+
 '.tk.e .tk-v{color:rgba(255,255,255,.35)}.tk.e .tk-s{color:#9fc4ea}'+
 '.tk-b{height:4px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:7px;overflow:hidden}.tk-b i{display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#b8913d,#f6e3ad);transition:width 1.2s cubic-bezier(.2,.8,.2,1);box-shadow:0 0 10px rgba(246,227,173,.5)}'+
 '.tk.w1 .tk-b i{background:linear-gradient(90deg,#d9a54a,#f3ce78)}.tk.w2 .tk-b i,.tk.w3 .tk-b i{background:linear-gradient(90deg,#e0606f,#f5b07a)}.tk.w2 .tk-s,.tk.w3 .tk-s{color:#f5b07a}'+
 '.tk-hd{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;justify-content:space-between;margin:4px 16px 0}.tk-hd0{display:flex;align-items:baseline;justify-content:space-between;margin:4px 18px 0}.tk-hd b{font:700 9px Montserrat,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#d9c389}.tk-hd small{font-size:9.5px;color:rgba(255,255,255,.45)}';
var st2=document.createElement('style');st2.textContent=css2;document.head.appendChild(st2);
function trackers(d,go){var h='<div class="tk-hd"><b>Level '+d.l+' · '+(LVN[d.l]||'')+' · what we track</b>'+(d.at?'<small>updated '+new Date(d.at).toLocaleDateString('en-US',{month:'short',day:'numeric'})+'</small>':'')+'</div><div class="tk-g">'+
  d.it.map(function(m,i){var e=!!m.e;return '<button type="button" class="tk'+(e?' e':'')+(m.w?' w'+m.w:'')+'" style="animation-delay:'+(i*45)+'ms'+(m.k==='month'?';grid-column:1/-1':'')+'" onclick="'+go+'(\''+m.k+'\')"><div class="tk-h">'+svg(m.k,15)+'<span>'+TL[m.k]+'</span></div><div class="tk-v">'+(e?'—':E(m.v))+'</div><div class="tk-s">'+E(e?m.e:m.s)+'</div>'+(m.p!=null&&!e?'<div class="tk-b"><i data-p="'+Math.round(m.p*100)+'"></i></div>':'')+'</button>'}).join('')+'</div>';
  return h}
function fill(root){setTimeout(function(){(root||document).querySelectorAll('.tk-b i[data-p]').forEach(function(i){i.style.width=Math.max(3,+i.getAttribute('data-p'))+'%'})},80)}
function ritualData(){var d=null;try{d=JSON.parse(localStorage.getItem('qa_trk')||'null')}catch(e){}var l=+localStorage.getItem('qa_p')||(d&&d.l)||1;
  if(d&&d.l===l){var K=keysFor(l),have={};d.it.forEach(function(m){have[m.k]=m});d.it=['month'].concat(K).map(function(k){return have[k]||{k:k,e:'Open your plan to start'}});return d}
  return{l:l,it:['month'].concat(keysFor(l)).map(function(k){return{k:k,e:'Open your plan to start'}})}}

/* ── in the ritual ── */
var inRitual=!!document.getElementById('s-r4')&&!document.getElementById('v-home');
window.focusOpenTool=function(k){var g=BY[k];if(window.openTool)openTool('finance','The Abundance Plan','#focus-'+k);else location.href='finance-tracker.html#focus-'+k};
function paintRitual(){var d=ritualData();
  var s4=document.getElementById('planSec');if(s4){var o=document.getElementById('fcS4');if(o)o.remove();s4.insertAdjacentHTML('beforebegin','<div id="fcS4"><div class="sec-title" style="font-size:18px;margin-top:6px">What you\u2019re tracking</div><div class="sec-title-sub">your level decides what we watch together</div>'+trackers(d,'focusOpenTool')+'<button class="fc-edit" onclick="openFocus()">Choose what to track first</button></div>');fill(s4.parentNode)}
  var pg=document.getElementById('planHome');if(pg){var o2=document.getElementById('fcPg');if(o2)o2.remove();
    pg.insertAdjacentHTML('afterend','<div id="fcPg"><div class="rule-label" style="margin-top:22px"><span class="eyebrow">What you\u2019re tracking</span></div>'+trackers(d,'focusOpenTool')+'<button class="fc-edit" onclick="openFocus()">Choose what to track first</button></div>');fill(pg.parentNode)}}
if(inRitual){var _gh=window.goHome;if(_gh)window.goHome=function(){_gh.apply(this,arguments);if(get()===null)setTimeout(function(){openFocus(true)},500)};
  var _gs=window.goStep;if(_gs)window.goStep=function(n){_gs.apply(this,arguments);if(n===4)paintRitual()};
  var _rp=window.renderProgress;if(_rp)window.renderProgress=function(){_rp.apply(this,arguments);paintRitual()};
  paintRitual()}

/* ── in The Abundance Plan ── */
var inPlan=!!document.getElementById('v-home')&&typeof Q!=='undefined';
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
window.focusGo=function(k){if(k==='month'){if(typeof showView==='function')showView('v-import');return}var g=BY[k];if(!g)return;if(typeof showView==='function')showView('v-home');var go=function(){if(window.apJump)apJump(g[2],document.getElementById(g[3])?g[3]:'');var el=document.getElementById(g[3]);if(el){el.style.transition='box-shadow .6s';el.style.boxShadow='0 0 0 2px rgba(246,227,173,.7),0 0 40px rgba(246,227,173,.25)';setTimeout(function(){el.style.boxShadow=''},2200)}};setTimeout(go,120)};
function box(id,afterId,cls){var el=document.getElementById(id);if(el)return el;var a=document.getElementById(afterId);if(!a)return null;el=document.createElement('div');el.id=id;el.className='glass '+(cls||'');el.style.cssText='padding:16px;margin-top:12px';a.parentNode.insertBefore(el,a.nextSibling);return el}

/* recurring charges: the same shop in 2+ months at a similar amount, or a subscription-like name */
var SUBN=/netflix|spotify|apple\.com|icloud|google ?(one|storage)|youtube|disney|osn|shahid|anghami|amazon prime|prime video|chatgpt|openai|claude|canva|adobe|microsoft|office 365|dropbox|notion|gym|fitness|membership|subscription|abonnement|insurance|du |etisalat|\be&|dewa|salik|deezer|audible|kindle|linkedin|duolingo|headspace|calm/i;
function recurring(){var by={};(Q.tx||[]).forEach(function(t){var k=String(t.desc||'').toLowerCase().replace(/[^a-z]/g,'').slice(0,14);if(!k)return;(by[k]=by[k]||[]).push(t)});
  var out=[];Object.keys(by).forEach(function(k){var L=by[k].sort(function(a,b){return a.date<b.date?-1:1}),mons={};L.forEach(function(t){mons[t.date.slice(0,7)]=t});var M=Object.keys(mons);
    var last=L[L.length-1],sim=M.length>=2&&M.slice(-3).every(function(m){return Math.abs(mons[m].amt-last.amt)<=Math.max(1,last.amt*.15)});
    if(sim||(SUBN.test(last.desc)&&M.length>=1))out.push({key:k,desc:last.desc,amt:last.amt,last:last.date,months:M.length,sub:typeof subOf==='function'?subOf(last):''})});
  return out.sort(function(a,b){return b.amt-a.amt})}
function renderRecur(){var el=box('recurBox','catBreak');if(!el)return;var R=recurring(),T=Q.trim||{},sum=0,trim=0;R.forEach(function(r){sum+=r.amt;if(T[r.key])trim+=r.amt});
  var h='<div class="fb-k" style="display:flex;align-items:center;gap:8px">'+svg('recurring',16)+'Recurring charges</div>';
  if(!R.length){el.innerHTML=h+'<div class="subtext" style="margin:8px 0 0;font-size:11.5px">Once a shop shows up two months in a row, or a subscription appears, it\u2019s listed here so you can decide what to keep.</div>';return}
  h+='<div style="display:flex;gap:8px;margin:10px 0 6px"><div style="flex:1;padding:10px;border-radius:14px;background:rgba(255,255,255,.04);text-align:center"><b style="display:block;font-family:Cormorant Garamond,serif;font-size:24px;color:#fff;font-weight:500">'+money(sum)+'</b><small style="font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.5)">a month · '+money(sum*12)+' a year</small></div>'+
    '<div style="flex:1;padding:10px;border-radius:14px;background:rgba(126,224,160,.08);text-align:center"><b style="display:block;font-family:Cormorant Garamond,serif;font-size:24px;color:#7ee0a0;font-weight:500">'+money(trim*12)+'</b><small style="font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.5)">a year back if you trim</small></div></div>';
  h+=R.map(function(r){var on=!!T[r.key];return '<div style="display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06)"><div style="font-size:12.5px;color:#fff">'+E(r.desc)+'<small style="display:block;font-size:10px;color:rgba(255,255,255,.5)">'+(r.months>1?r.months+' months in a row':'subscription')+' · last '+r.last.slice(5)+' · '+money(r.amt*12)+'/yr</small></div><b style="font-family:Cormorant Garamond,serif;font-size:17px;color:#f3dfa6;font-weight:500">'+money(r.amt)+'</b>'+
    '<button onclick="trimToggle(\''+r.key+'\')" style="padding:7px 10px;border-radius:12px;border:1px solid '+(on?'#7ee0a0':'rgba(255,255,255,.2)')+';background:'+(on?'rgba(126,224,160,.14)':'transparent')+';color:'+(on?'#7ee0a0':'rgba(255,255,255,.75)')+';font:700 9.5px Montserrat,sans-serif;letter-spacing:.06em;cursor:pointer">'+(on?'✓ TRIM':'KEEP')+'</button></div>'}).join('')+
  '<div class="subtext" style="margin:8px 0 0;font-size:10.5px">Tap KEEP to mark one to cancel. Ask yourself: did I use it this month, and would I sign up again today?</div>';el.innerHTML=h}
window.trimToggle=function(k){Q.trim=Q.trim||{};if(Q.trim[k])delete Q.trim[k];else Q.trim[k]=1;sv();renderRecur()};

/* bills in the next 30 days: card payments and repeating charges */
function billsList(){var now=new Date(),end=new Date(now.getTime()+30*864e5),L=[];
  (Q.methods||[]).forEach(function(m){if(m.kind!=='credit'||!m.due)return;var d=new Date(now.getFullYear(),now.getMonth(),Math.min(+m.due,28));if(d<now)d=new Date(now.getFullYear(),now.getMonth()+1,Math.min(+m.due,28));if(d<=end)L.push({d:d,n:'💳 '+m.name+' payment',a:m.payMode&&m.payMode!=='full'&&m.balance?null:null,tag:'Pay the full bill'})});
  recurring().forEach(function(r){var p=r.last.split('-'),d=new Date(+p[0],+p[1],+p[2]);while(d<now)d=new Date(d.getFullYear(),d.getMonth()+1,d.getDate());if(d<=end&&!(Q.trim||{})[r.key])L.push({d:d,n:E(r.desc),a:r.amt,tag:'expected'})});
  if(+Q.rent>0&&+Q.rentDay>0){var rd=new Date(now.getFullYear(),now.getMonth(),Math.min(+Q.rentDay,28));if(rd<now)rd=new Date(now.getFullYear(),now.getMonth()+1,Math.min(+Q.rentDay,28));if(rd<=end)L.push({d:rd,n:'🏡 Rent',a:+Q.rent,tag:'rent'})}
  L.sort(function(a,b){return a.d-b.d});return L}
function renderBills(){var el=box('billsBox','recurBox');if(!el)return;var now=new Date(),L=billsList();
  var tot=L.reduce(function(s,x){return s+(x.a||0)},0);
  var h='<div class="fb-k" style="display:flex;align-items:center;gap:8px">'+svg('bills',16)+'Coming up · next 30 days</div>';
  if(!L.length)h+='<div class="subtext" style="margin:8px 0 0;font-size:11.5px">Add your cards\u2019 payment days and your rent day, and repeating bills appear here before they\u2019re due.</div>';
  else h+='<div class="subtext" style="margin:4px 0 8px;font-size:11px">'+L.length+' payment'+(L.length>1?'s':'')+(tot?' · about '+money(tot)+' known':'')+'</div>'+L.map(function(x){var dd=Math.round((x.d-now)/864e5);return '<div style="display:grid;grid-template-columns:46px 1fr auto;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)"><div style="text-align:center;padding:5px 0;border-radius:10px;background:'+(dd<=3?'rgba(240,150,90,.18)':'rgba(255,255,255,.05)')+'"><b style="display:block;font-size:15px;color:#fff">'+x.d.getDate()+'</b><small style="font-size:8.5px;letter-spacing:.1em;color:rgba(255,255,255,.55)">'+x.d.toLocaleDateString('en-US',{month:'short'}).toUpperCase()+'</small></div><div style="font-size:12px;color:#fff">'+x.n+'<small style="display:block;font-size:10px;color:'+(dd<=3?'#f5b07a':'rgba(255,255,255,.5)')+'">'+(dd===0?'today':dd===1?'tomorrow':'in '+dd+' days')+' · '+x.tag+'</small></div><b style="font-family:Cormorant Garamond,serif;font-size:17px;color:#f3dfa6;font-weight:500">'+(x.a?money(x.a):'')+'</b></div>'}).join('');
  if(+Q.rent>0&&!(+Q.rentDay>0))h+='<button class="btn btn-ghost btn-sm" style="margin-top:10px" onclick="setRentDay()">＋ Add the day you pay rent</button>';el.innerHTML=h}
window.setRentDay=function(){var v=parseInt(prompt('Which day of the month do you pay rent? (1–31)',Q.rentDay||1),10);if(v>=1&&v<=31){Q.rentDay=v;sv();renderBills()}};

/* a big expense, thought through */
function renderBig(){var el=box('bigBox','incomeBox','fb');if(!el)return;var B=window._big||{};
  var h='<div class="fb-k" style="display:flex;align-items:center;gap:8px">'+svg('bigexp',16)+'Think through a big expense</div><div class="subtext" style="margin:6px 0 10px;font-size:11px">Before you buy it, see what it really costs you.</div>'+
    '<div style="display:grid;grid-template-columns:1.3fr 1fr;gap:8px"><input class="finp" id="bgW" placeholder="What is it? e.g. a new laptop" value="'+E(B.w||'')+'"><input class="finp" id="bgA" type="number" inputmode="decimal" placeholder="Price" value="'+(B.a||'')+'"></div>'+
    '<select class="finp" id="bgP" style="margin-top:8px">'+[['free','From this month\u2019s free money'],['save','From my savings'],['card','Credit card, paid in full'],['inst','Instalments or a loan']].map(function(o){return '<option value="'+o[0]+'"'+(B.p===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>'+
    '<button class="btn btn-primary" style="width:100%;margin-top:10px" onclick="bigRun()">See what it means ✦</button><div id="bgOut"></div>';el.innerHTML=h;if(B.a)bigRun(true)}
window.bigRun=function(quiet){var w=document.getElementById('bgW').value.trim(),a=parseFloat(document.getElementById('bgA').value),p=document.getElementById('bgP').value;window._big={w:w,a:a,p:p};if(!(a>0)){if(!quiet)toast('Add the price');return}
  var inc=+Q.baseIncome||0,fb=window.freeBudget?freeBudget():{free:0},free=fb.free||0,hours=inc?a/(inc/(21.7*8)):0,save=window.autoFor?autoFor(monthKey()):inc*.1,ns=(Q.goals||[]).filter(function(g){return g.id===Q.northStar})[0];
  var L=[];if(free)L.push(['Of your free money this month',Math.round(a/free*100)+'%',a>free?'#f06e82':a>free*.5?'#f3ce78':'#7ee0a0']);
  if(inc)L.push(['Hours of work',Math.round(hours)+' h','#9fc4ea']);if(save)L.push(['Months of your saving',(a/save).toFixed(1),'#e7c877']);
  if(ns&&save&&p!=='free')L.push(['Moves "'+E(ns.name)+'" by','+'+Math.max(1,Math.round(a/save))+' mo','#f3ce78']);
  var verdict=p==='inst'?'⚠️ Instalments and loans are consumer debt: if you can\u2019t pay it in full, it\u2019s Level 1 work to avoid. Save first, then buy.':a>free&&p==='free'?'It\u2019s more than your free money this month. Wait, or save for it over '+Math.ceil(a/Math.max(1,free))+' months.':p==='save'&&ns?'It comes out of your future. Is it worth moving your North Star?':'It fits. Enjoy it with intention.';
  document.getElementById('bgOut').innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">'+L.map(function(x){return '<div style="padding:12px 8px;border-radius:14px;background:rgba(255,255,255,.04);text-align:center"><b style="display:block;font-family:Cormorant Garamond,serif;font-size:24px;color:'+x[2]+';font-weight:500">'+x[1]+'</b><small style="font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.55)">'+x[0]+'</small></div>'}).join('')+'</div>'+
    '<div class="fb-msg '+(p==='inst'||a>free?'w2':'ok')+'" style="margin-top:10px"><span>✦</span><div>'+verdict+'</div></div>'+
    '<div class="subtext" style="margin:10px 0 0;font-size:11px;line-height:1.6"><b style="color:#f3dfa6">Before you buy:</b> wait 72 hours · is it need, joy or show-off? · will you still love it in a year? · could it come second-hand or on sale?</div>'};

/* all her accounts, and what she is worth */
function renderAccts(){var el=box('acctBox','incomeBox');if(!el)return;var M=(Q.methods||[]).filter(function(m){return m.kind!=='cash'}),dep=(Q.deposits||[]).reduce(function(s,d){return s+(+d.amount||0)},0),inv=window.investedTotal?investedTotal():0,
    owe=(Q.debts||[]).reduce(function(s,d){return s+(+d.balance||0)},0),cush=(Q.saved&&Object.keys(Q.saved).reduce(function(s,k){return s+(+Q.saved[k]||0)},0))||0,own=dep+inv,nw=own-owe;
  var row=function(i,n,s,a,c){return '<div style="display:grid;grid-template-columns:28px 1fr auto;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)"><span style="font-size:16px;text-align:center">'+i+'</span><div style="font-size:12.5px;color:#fff">'+n+'<small style="display:block;font-size:10px;color:rgba(255,255,255,.5)">'+s+'</small></div><b style="font-family:Cormorant Garamond,serif;font-size:17px;color:'+(c||'#f3dfa6')+';font-weight:500">'+a+'</b></div>'};
  var h='<div class="fb-k" style="display:flex;align-items:center;gap:8px">'+svg('accounts',16)+'All my accounts</div><div style="text-align:center;margin:12px 0 6px"><div style="font-family:Cormorant Garamond,serif;font-size:36px;color:'+(nw<0?'#f5b07a':'#fff')+'">'+money(nw)+'</div><small style="font:700 9px Montserrat,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.5)">net worth · own '+money(own)+' − owe '+money(owe)+'</small></div>';
  M.forEach(function(m){h+=row(m.kind==='credit'?'💳':'🏧',E(m.name),m.kind==='credit'?(m.payMode&&m.payMode!=='full'&&m.balance?'carrying a balance':'paid in full')+(m.limit?' · limit '+money(m.limit):''):'debit card',m.kind==='credit'&&m.balance&&m.payMode!=='full'?'−'+money(m.balance):'',m.balance?'#f5b07a':'')});
  if(dep)h+=row('🏦','Savings & deposits',(Q.deposits||[]).length+' account'+((Q.deposits||[]).length>1?'s':''),money(dep));
  if(inv)h+=row('🌱','Investments','your share',money(inv));
  (Q.debts||[]).filter(function(d){return d.balance>0&&!d.pm}).forEach(function(d){h+=row('⛓️',E(d.name),'debt'+(d.rate?' · '+d.rate+'%':''),'−'+money(d.balance),'#f5b07a')});
  if(!M.length&&!dep&&!inv&&!owe)h+='<div class="subtext" style="font-size:11.5px">Add your cards in Spending, and your savings, investments and debts in your plan: they all appear here together.</div>';
  else h+='<div class="row-btns" style="margin:10px 0 0"><button class="btn btn-ghost btn-sm" onclick="openPm()">＋ Card or account</button></div>';el.innerHTML=h}

function paintFocusRow(){var host=document.querySelector('.ap-tabs');if(!host)return;var o=document.getElementById('fcPlan');if(o)o.remove();var d=snap();d.at=0;
  host.insertAdjacentHTML('beforebegin','<div id="fcPlan" style="margin:0 0 10px">'+trackers(d,'focusGo')+'<button class="fc-edit" style="margin-top:8px" onclick="openFocus()">Choose what to track first</button></div>');fill(document.getElementById('fcPlan'))}
function paintAll(){if(inRitual)paintRitual();if(inPlan)try{renderHome()}catch(e){}}
if(inPlan){var _h=window.renderHome;window.renderHome=function(){_h.apply(this,arguments);try{paintFocusRow();renderRecur();renderBills();renderBig();renderAccts()}catch(e){console.error(e)}};
  var m=location.hash.match(/^#focus-(\w+)/);if(m)setTimeout(function(){focusGo(m[1])},700);
  try{renderHome()}catch(e){}}
})();
