/* Marmaroph · What you've built: savings, investments, assets and equity.
   Equity = everything you own − everything you owe. Shown as a living balance, tap any part to see and add. */
(function(){
if(!document.getElementById('apTabs'))return;
var open=null,form=null;
var AK={home:['Home','#c9a3e8','grows'],land:['Land','#b8a07a','grows'],car:['Car','#e59a6e','loses'],gold:['Gold & jewellery','#f6e3ad','keeps'],business:['Business','#9fd6eb','grows'],other:['Other','#aab','keeps']};
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function A(){return Q.assets||(Q.assets=[])}
function nums(){var sav=(Q.deposits||[]).reduce(function(s,d){return s+(+d.amount||0)},0),inv=window.investedTotal?investedTotal():0,
  as=A().reduce(function(s,a){return s+(+a.value||0)},0),loans=A().reduce(function(s,a){return s+(+a.loan||0)},0),debt=totalDebt();
  return{sav:sav,inv:inv,as:as,own:sav+inv+as,debt:debt,loans:loans,owe:debt+loans,eq:sav+inv+as-debt-loans}}
var ICON={sav:'<path d="M5 11c0-3.3 3.1-6 7-6s7 2.7 7 6v2a3 3 0 0 1-3 3h-1l-1 3h-4l-1-3H8a3 3 0 0 1-3-3z"/><path d="M12 8v4M10 10h4"/>',
  inv:'<path d="M4 19h16M6 16l4-5 3 3 5-7"/><path d="M15 7h3v3"/>',as:'<path d="M4 11l8-6 8 6v8H4z"/><path d="M10 19v-5h4v5"/>',
  owe:'<path d="M12 4v16M8 8h6a3 3 0 0 1 0 6H9"/><path d="M5 20l14-16"/>'};
function ic(k,c){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ICON[k]+'</svg>'}
var css='#wealthBox{position:relative;overflow:hidden;margin-top:14px;padding:18px 16px 14px;border-radius:24px;border:1px solid transparent;background:radial-gradient(120% 80% at 100% 0,rgba(176,122,214,.22),transparent 60%),radial-gradient(100% 70% at 0 100%,rgba(126,224,160,.14),transparent 60%),linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02)) padding-box,linear-gradient(150deg,rgba(246,227,173,.6),rgba(255,255,255,.05) 50%,rgba(176,122,214,.45)) border-box}'+
 '#wealthBox:after{content:"";position:absolute;inset:-50% auto auto -30%;width:40%;height:200%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.08),transparent);transform:rotate(15deg);animation:wbSh 7s ease-in-out infinite;pointer-events:none}@keyframes wbSh{0%,75%{left:-40%}100%{left:130%}}'+
 '.wb-k{font:700 9px Montserrat,sans-serif;letter-spacing:.26em;text-transform:uppercase;color:#d9c389}.wb-eq{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-top:6px}'+
 '.wb-eq{flex-wrap:wrap}.wb-eq b{display:block;white-space:nowrap;font-family:"Cormorant Garamond",serif;font-size:36px;line-height:1;color:#fff;font-weight:500;text-shadow:0 0 24px rgba(246,227,173,.25)}.wb-eq b.neg{color:#f5b07a}.wb-eq small{display:block;font-size:10.5px;color:rgba(255,255,255,.55);margin-top:4px}'+
 '.wb-d{font:700 9.5px Montserrat,sans-serif;padding:5px 9px;border-radius:20px;background:rgba(126,224,160,.14);color:#7ee0a0;white-space:nowrap}.wb-d.dn{background:rgba(245,176,122,.14);color:#f5b07a}'+
 '.wb-bal{margin:16px 0 4px}.wb-row{display:grid;grid-template-columns:54px 1fr;align-items:center;gap:10px;margin-top:9px;font:600 9.5px Montserrat,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55)}'+
 '.wb-bar{display:flex;gap:2px;height:16px;border-radius:9px;overflow:hidden;background:rgba(255,255,255,.06)}.wb-bar i{display:block;height:100%;width:0;transition:width 1.3s cubic-bezier(.2,.8,.2,1);cursor:pointer}.wb-bar i:first-child{border-radius:9px 0 0 9px}.wb-bar i:last-child{border-radius:0 9px 9px 0}'+
 '.wb-gap{margin:6px 0 0 64px;font-size:10px;color:#f3dfa6}.wb-t{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}'+
 '.wb-c{display:flex;align-items:center;gap:9px;padding:11px 10px;border-radius:16px;cursor:pointer;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:#fff;text-align:left;font-family:Montserrat,sans-serif;transition:transform .25s,border-color .25s,background .25s;animation:stIn .5s both}'+
 '.wb-c:active{transform:scale(.97)}.wb-c.on{border-color:rgba(246,227,173,.55);background:rgba(246,227,173,.08)}.wb-c .o{flex:0 0 34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06)}'+
 '.wb-c b{display:block;font-size:13px;font-weight:600}.wb-c small{display:block;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5)}'+
 '.wb-p{margin-top:10px;padding:12px;border-radius:16px;background:rgba(0,0,0,.18);animation:stIn .35s both}.wb-i{display:grid;grid-template-columns:1fr auto 22px;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:12px;color:#fff}'+
 '.wb-i small{display:block;font-size:10px;color:rgba(255,255,255,.5)}.wb-i .x{background:none;border:none;color:rgba(255,255,255,.35);font-size:15px;cursor:pointer}.wb-note{font-size:10.5px;line-height:1.5;color:rgba(255,255,255,.6);margin-top:8px}.wb-note b{color:#f3dfa6}'+
 '.wb-f{display:grid;gap:8px;margin-top:10px}.wb-f .rw{display:grid;grid-template-columns:1fr 1fr;gap:8px}.wb-ch{display:flex;flex-wrap:wrap;gap:6px}.wb-ch button{padding:7px 10px;border-radius:20px;border:1px solid rgba(255,255,255,.14);background:none;color:#fff;font:600 10.5px Montserrat,sans-serif;cursor:pointer}.wb-ch button.on{background:#f3dfa6;color:#0b1233;border-color:#f3dfa6}'+
 '.wb-add{width:100%;margin-top:10px;padding:10px;border-radius:14px;border:1px dashed rgba(246,227,173,.4);background:none;color:#f3dfa6;font:600 11px Montserrat,sans-serif;cursor:pointer}'+
 '.wb-learn{display:flex;gap:10px;align-items:flex-start;margin-top:12px;padding:10px 12px;border-radius:14px;background:rgba(159,196,234,.08);font-size:10.5px;line-height:1.5;color:rgba(255,255,255,.7)}.wb-learn b{color:#9fc4ea}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function count(el,to){var t0=null,from=0,d=1100;function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/d),e=1-Math.pow(1-p,3);el.textContent=money(Math.round(from+(to-from)*e));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
function hist(eq){var mk=monthKey();Q.wealthHist=Q.wealthHist||{};if(Q.wealthHist[mk]!==Math.round(eq)){Q.wealthHist[mk]=Math.round(eq);try{localStorage.setItem('ql_v2',JSON.stringify(Q))}catch(e){}}
  var ks=Object.keys(Q.wealthHist).sort(),i=ks.indexOf(mk);return i>0?{d:Q.wealthHist[mk]-Q.wealthHist[ks[i-1]],m:ks[i-1]}:null}
var LEARN={1:'<b>Equity</b> is what is truly yours: what you own minus what you owe. Every debt you clear raises it, even before you save a dirham.',
  2:'<b>Savings</b> are your safety. Your emergency fund lives here, apart from daily money, so a bad month never becomes debt.',
  3:'<b>Assets</b> put money in your pocket or grow in value: shares, property, a business. A car or a designer bag loses value: that is lifestyle, not wealth.',
  4:'Your <b>equity</b> is your freedom number at work. Keep assets growing and debts at zero, and work becomes a choice.'};
window.renderWealth=function(){var el=document.getElementById('wealthBox');if(!el||!Q)return;var N=nums(),h=hist(N.eq),mx=Math.max(N.own,N.owe,1),L=Q.level||1;
  function seg(v,c,k){return v>0?'<i data-w="'+(v/mx*100).toFixed(2)+'" style="background:'+c+'" onclick="wbOpen(\''+k+'\')"></i>':''}
  var x='<div class="wb-k">What you\u2019ve built</div><div class="wb-eq"><div><b class="'+(N.eq<0?'neg':'')+'" id="wbEq">'+money(0)+'</b><small>your equity · what you own minus what you owe</small></div>'+
    (h&&h.d?'<span class="wb-d'+(h.d<0?' dn':'')+'">'+(h.d>0?'▲ +':'▼ ')+money(Math.abs(h.d))+' this month</span>':'')+'</div>'+
    '<div class="wb-bal"><div class="wb-row"><span>Own</span><div class="wb-bar">'+seg(N.sav,'linear-gradient(90deg,#4fbf86,#7ee0a0)','sav')+seg(N.inv,'linear-gradient(90deg,#8a5bb8,#b07ad6)','inv')+seg(N.as,'linear-gradient(90deg,#b8913d,#f6e3ad)','as')+'</div></div>'+
    '<div class="wb-row"><span>Owe</span><div class="wb-bar">'+seg(N.debt,'linear-gradient(90deg,#c9505f,#e59a6e)','owe')+seg(N.loans,'linear-gradient(90deg,#d07a4a,#f5b07a)','owe')+'</div></div>'+
    '<div class="wb-gap">'+(N.own||N.owe?(N.eq>=0?'The gap between them is yours: '+money(N.eq):'You owe '+money(-N.eq)+' more than you own. Each payment closes the gap.'):'Add what you have below and watch it grow.')+'</div></div>'+
    '<div class="wb-t">'+[['sav','Savings',N.sav,'#7ee0a0'],['inv','Investments',N.inv,'#b07ad6'],['as','Assets',N.as,'#f6e3ad'],['owe','You owe',N.owe,'#e59a6e']].map(function(c,i){
      return '<button type="button" class="wb-c'+(open===c[0]?' on':'')+'" style="animation-delay:'+(i*60)+'ms" onclick="wbOpen(\''+c[0]+'\')"><span class="o">'+ic(c[0],c[3])+'</span><span><small>'+c[1]+'</small><b>'+money(c[2])+'</b></span></button>'}).join('')+'</div>';
  if(open)x+='<div class="wb-p">'+panel(open,N)+'</div>';
  x+='<div class="wb-learn"><span style="font-size:15px">💡</span><span>'+LEARN[L]+'</span></div>';
  el.innerHTML=x;count(document.getElementById('wbEq'),N.eq);
  setTimeout(function(){el.querySelectorAll('.wb-bar i[data-w]').forEach(function(i){i.style.width=i.getAttribute('data-w')+'%'})},60)};
function panel(k,N){var h='';
  if(k==='sav'){(Q.deposits||[]).forEach(function(d,i){h+='<div class="wb-i"><div>'+E(d.name||'Savings')+'<small>'+(d.rate?d.rate+'% a year':'savings')+(d.maturity?' · until '+E(d.maturity):'')+'</small></div><b>'+money(+d.amount||0)+'</b><button class="x" onclick="wbDel(\'sav\','+i+')">×</button></div>'});
    if(!(Q.deposits||[]).length)h+='<div class="wb-note">No savings yet. Your emergency fund and any savings or term deposit go here.</div>';
    h+=form==='sav'?'<div class="wb-f"><input class="finp" id="wbN" placeholder="Name, e.g. Emergency fund"><div class="rw"><input class="finp" id="wbV" type="number" inputmode="decimal" placeholder="Amount"><input class="finp" id="wbR" type="number" inputmode="decimal" placeholder="Interest % (optional)"></div><div class="row-btns" style="margin:0"><button class="btn btn-ghost" onclick="wbForm(null)">Cancel</button><button class="btn btn-primary" onclick="wbSave(\'sav\')">Add savings</button></div></div>':'<button class="wb-add" onclick="wbForm(\'sav\')">+ Add savings or a term deposit</button>'}
  if(k==='inv'){(Q.investments||[]).forEach(function(v,i){h+='<div class="wb-i"><div>'+E(v.name||'Investment')+'<small>'+(v.joint?'joint · your share':'yours')+'</small></div><b>'+money((+v.amount||0)*(v.joint?Math.max(0,Math.min(100,+v.share||50))/100:1))+'</b><button class="x" onclick="wbDel(\'inv\','+i+')">×</button></div>'});
    if(!(Q.investments||[]).length)h+='<div class="wb-note">Shares, index funds, bonds, gold funds, a pension: anything that grows over years.</div>';
    h+=form==='inv'?'<div class="wb-f"><input class="finp" id="wbN" placeholder="Name, e.g. Index fund"><input class="finp" id="wbV" type="number" inputmode="decimal" placeholder="Value today"><div class="row-btns" style="margin:0"><button class="btn btn-ghost" onclick="wbForm(null)">Cancel</button><button class="btn btn-primary" onclick="wbSave(\'inv\')">Add investment</button></div></div>':'<button class="wb-add" onclick="wbForm(\'inv\')">+ Add an investment</button>';
    if((Q.level||1)>=3)h+='<div class="wb-note">To scan a portfolio statement and see your mix, open <b>Your investments</b> in step 1.</div>'}
  if(k==='as'){A().forEach(function(a,i){var t=AK[a.kind]||AK.other,yr=(+a.value||0)-(+a.loan||0);h+='<div class="wb-i"><div>'+E(a.name||t[0])+'<small>'+(a.loan?'loan '+money(a.loan)+' · yours '+money(yr):t[0])+' · '+(t[2]==='grows'?'can grow':t[2]==='loses'?'loses value each year':'keeps value')+'</small></div><b>'+money(+a.value||0)+'</b><button class="x" onclick="wbDel(\'as\','+i+')">×</button></div>'});
    if(!A().length)h+='<div class="wb-note">A home, land, a car, gold, a business you own. Add what it\u2019s worth today and any loan left on it.</div>';
    h+=form==='as'?'<div class="wb-f"><div class="wb-ch" id="wbK">'+Object.keys(AK).map(function(x,i){return '<button type="button" data-k="'+x+'" class="'+(i?'':'on')+'" onclick="wbKind(this)">'+AK[x][0]+'</button>'}).join('')+'</div><input class="finp" id="wbN" placeholder="Name (optional)"><div class="rw"><input class="finp" id="wbV" type="number" inputmode="decimal" placeholder="Worth today"><input class="finp" id="wbL" type="number" inputmode="decimal" placeholder="Loan left (0 if none)"></div><div class="row-btns" style="margin:0"><button class="btn btn-ghost" onclick="wbForm(null)">Cancel</button><button class="btn btn-primary" onclick="wbSave(\'as\')">Add asset</button></div></div>':'<button class="wb-add" onclick="wbForm(\'as\')">+ Add an asset</button>';
    if(A().some(function(a){return a.kind==='car'}))h+='<div class="wb-note">A car is an asset that <b>loses value</b> every year. It counts, but it doesn\u2019t build wealth.</div>'}
  if(k==='owe'){(Q.debts||[]).forEach(function(d){if(d.balance>0)h+='<div class="wb-i"><div>'+E(d.name)+'<small>'+(d.rate?d.rate+'% a year':'debt')+'</small></div><b>'+money(d.balance)+'</b><span></span></div>'});
    A().forEach(function(a){if(+a.loan>0)h+='<div class="wb-i"><div>Loan on '+E(a.name||(AK[a.kind]||AK.other)[0])+'<small>mortgage or financing</small></div><b>'+money(a.loan)+'</b><span></span></div>'});
    if(!N.owe)h+='<div class="wb-note">Nothing owed. Beautiful.</div>';
    h+='<button class="wb-add" onclick="apJump(\'goal\',\'levelTools\')">Edit your debts ›</button>'}
  return h}
window.wbOpen=function(k){open=open===k?null:k;form=null;renderWealth()};
window.wbForm=function(k){form=k;renderWealth();var n=document.getElementById('wbV');if(n)n.focus()};
window.wbKind=function(b){document.querySelectorAll('#wbK button').forEach(function(x){x.classList.toggle('on',x===b)})};
window.wbSave=function(k){var n=(document.getElementById('wbN')||{}).value||'',v=+(document.getElementById('wbV')||{}).value||0;if(!(v>0)){toast('Add the amount');return}
  if(k==='sav'){Q.deposits=Q.deposits||[];Q.deposits.push({name:n.trim()||'Savings',amount:v,rate:+(document.getElementById('wbR').value)||0,maturity:''})}
  if(k==='inv'){Q.investments=Q.investments||[];Q.investments.push({name:n.trim()||'Investment',amount:v,type:'other'})}
  if(k==='as'){var kb=document.querySelector('#wbK button.on');A().push({id:'a'+Date.now(),kind:kb?kb.getAttribute('data-k'):'other',name:n.trim(),value:v,loan:+(document.getElementById('wbL').value)||0})}
  form=null;sv();renderHome();toast('Added ✦')};
window.wbDel=function(k,i){if(!confirm('Remove this?'))return;if(k==='sav')Q.deposits.splice(i,1);if(k==='inv')Q.investments.splice(i,1);if(k==='as')A().splice(i,1);sv();renderHome()};
var _h=window.renderHome;window.renderHome=function(){_h.apply(this,arguments);try{renderWealth()}catch(e){console.error(e)}};
try{if(window.Q)renderWealth()}catch(e){}
})();
