/* Marmaroph · one currency for the whole plan, every currency in the daily log.
   She chooses her plan's currency (the one her cards are paid in, e.g. AED). Every purchase keeps
   the currency it was paid in, and is converted into the plan's currency with today's rate,
   fetched on the phone once a day. All analysis and monthly summaries are in the plan's currency. */
(function(){
if(typeof window.catchSpend!=='function')return;
var CURS=[['AED','AED ','UAE dirham'],['USD','US$ ','US dollar'],['EUR','€','Euro'],['GBP','£','British pound'],['SAR','SAR ','Saudi riyal'],['QAR','QAR ','Qatari riyal'],['KWD','KWD ','Kuwaiti dinar'],['OMR','OMR ','Omani rial'],['BHD','BHD ','Bahraini dinar'],
 ['COP','COP ','Colombian peso'],['MXN','MX$','Mexican peso'],['CAD','C$ ','Canadian dollar'],['AUD','A$','Australian dollar'],['CHF','CHF ','Swiss franc'],['INR','₹','Indian rupee'],['JPY','¥','Japanese yen'],['TRY','TRY ','Turkish lira'],['THB','THB ','Thai baht']];
function E(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var _hc=window.homeCode;window.homeCode=function(){var c=String(Q&&Q.cur||'').trim();for(var i=0;i<CURS.length;i++){if(CURS[i][1].trim()===c)return CURS[i][0]}return _hc()};
/* today's rates, on the phone, once a day */
function live(){if(!window.Q)return null;var L=Q.fxLive;return L&&L.base===homeCode()&&Date.now()-L.at<12*36e5?L:null}
var busy=false,waiting=[];function fetchRates(cb){if(!window.Q)return;var home=homeCode();if(live()){cb&&cb();return}if(cb)waiting.push(cb);if(busy)return;busy=true;
  fetch('https://open.er-api.com/v6/latest/'+home).then(function(r){return r.json()}).then(function(d){busy=false;if(d&&d.rates){Q.fxLive={base:home,at:Date.now(),rates:d.rates};try{sv()}catch(e){}var w=waiting;waiting=[];w.forEach(function(f){try{f()}catch(e){}})}}).catch(function(){busy=false;waiting=[]})}
window.qlRate=function(from){if(!window.Q)return 0;var L=live()||Q.fxLive;if(!L||L.base!==homeCode()||!L.rates[from])return 0;return 1/L.rates[from]};
fetchRates();
/* the purchase sheet: today's rate filled in, and the choice to make this currency the plan's */
var lastP=null,lastSrc=null;var _cs=window.catchSpend;window.catchSpend=function(p,src){if(p)lastP=JSON.parse(JSON.stringify(p));lastSrc=src;_cs.apply(this,arguments);if(!p||!p.code||p.code===homeCode())return;
  function fill(){var f=document.getElementById('fxRate'),r=qlRate(p.code);if(!f||!(r>0))return;if(f._user)return;f.value=r<1?r.toFixed(4):r.toFixed(r<10?4:2);f.dispatchEvent(new Event('input'));
    [].forEach.call(f.parentNode.querySelectorAll('div'),function(d){if(/Add today|so it\u2019s added/.test(d.textContent)&&!d.classList.contains('cur-note'))d.style.display='none'});var note=f.parentNode.querySelector('.cur-note');if(!note){f.parentNode.insertAdjacentHTML('beforeend','<div class="cur-note" style="font-size:10px;color:rgba(255,255,255,.5);margin-top:3px">Today\u2019s rate · your bank may add a small fee. Your card statement shows the exact amount.</div>')}}
  var f=document.getElementById('fxRate');if(f)f.addEventListener('input',function(e){if(e.isTrusted)f._user=true});
  fill();if(!live())fetchRates(fill);
  var row=document.getElementById('fxRow');if(row&&!Q.curSet)row.insertAdjacentHTML('beforeend','<div style="margin-top:6px"><button type="button" onclick="curMake(\''+p.code+'\')" style="background:none;border:1px solid rgba(246,227,173,.4);color:#f3dfa6;border-radius:14px;padding:6px 10px;font:600 10.5px Montserrat,sans-serif;cursor:pointer">Is '+p.code+' your main currency? Use '+p.code+' for my plan</button></div>')};
/* choosing the plan's currency */
var css='.cur-bg{position:fixed;inset:0;z-index:200;background:rgba(5,8,28,.7);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:flex-end;justify-content:center}'+
 '.cur-sh{width:100%;max-width:480px;max-height:88vh;overflow:auto;padding:24px 20px calc(24px + env(safe-area-inset-bottom));border-radius:28px 28px 0 0;background:radial-gradient(120% 70% at 50% 0,#22306b,#0b1233 70%);border-top:1px solid rgba(246,227,173,.35);color:#fff;font-family:Montserrat,sans-serif;animation:curUp .4s cubic-bezier(.2,.8,.2,1)}@keyframes curUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}'+
 '.cur-k{font:700 9px Montserrat,sans-serif;letter-spacing:.26em;text-transform:uppercase;color:#d9c389;text-align:center}.cur-t{font:400 28px/1.1 "Cormorant Garamond",serif;text-align:center;margin:8px 0 6px}.cur-s{font-size:12px;line-height:1.6;color:rgba(255,255,255,.65);text-align:center;margin-bottom:14px}'+
 '.cur-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cur-g button{display:flex;align-items:center;gap:9px;padding:11px 12px;border-radius:16px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#fff;font:600 12px Montserrat,sans-serif;text-align:left;cursor:pointer}'+
 '.cur-g button b{flex:0 0 40px;font:700 11px Montserrat,sans-serif;color:#f3dfa6}.cur-g button small{display:block;font-weight:400;font-size:10px;color:rgba(255,255,255,.5)}.cur-g button.on{border-color:#f3dfa6;background:rgba(246,227,173,.14)}'+
 '.cur-x{display:block;margin:14px auto 0;background:none;border:none;color:rgba(255,255,255,.5);font:500 12px Montserrat,sans-serif;cursor:pointer}'+
 '.cur-pill{display:inline-flex;align-items:center;gap:6px;margin:10px auto 0;padding:7px 12px;border-radius:20px;border:1px solid rgba(246,227,173,.3);background:rgba(255,255,255,.04);color:#f3dfa6;font:600 10px Montserrat,sans-serif;letter-spacing:.08em;cursor:pointer}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
window.openCurrency=function(){var home=homeCode(),bg=document.createElement('div');bg.className='cur-bg';bg.onclick=function(e){if(e.target===bg)bg.remove()};
  bg.innerHTML='<div class="cur-sh"><div class="cur-k">Your plan\u2019s currency</div><div class="cur-t">One currency for your plan</div><div class="cur-s">Choose the currency you pay your credit cards in. Your summaries, goals and analysis are all in it. Purchases in other currencies are converted with today\u2019s rate, and each one keeps what you really paid.</div>'+
    '<div class="cur-g">'+CURS.map(function(c){return '<button type="button" class="'+(c[0]===home?'on':'')+'" onclick="curMake(\''+c[0]+'\')"><b>'+c[0]+'</b><span>'+c[2]+'<small>'+E(c[1].trim())+'</small></span></button>'}).join('')+'</div>'+
    '<div class="cur-s" style="margin:14px 0 0;font-size:10.5px">Your amounts keep their numbers: only the currency changes. Use this if they were already in this currency.</div><button class="cur-x" onclick="this.closest(\'.cur-bg\').remove()">Close</button></div>';
  document.body.appendChild(bg)};
window.curMake=function(code){var c=CURS.filter(function(x){return x[0]===code})[0];if(!c)return;Q.cur=c[1];Q.curSet=1;Q.fxLive=null;sv();
  var bg=document.querySelector('.cur-bg');if(bg)bg.remove();fetchRates(function(){});try{var cb=document.getElementById('csBg');if(cb&&cb.classList.contains('on')&&lastP){var p2=JSON.parse(JSON.stringify(lastP));window.catchSpend(p2,'manual')}}catch(e){}
  try{renderHome()}catch(e){}toast('Your plan is in '+code+' ✦')};
/* shown on the plan's home, under the month, and at the top of Income */
var _h=window.renderHome;window.renderHome=function(){_h.apply(this,arguments);try{
  var m=document.querySelector('#lvHome .lh-month');if(m&&!document.getElementById('curPill')){m.insertAdjacentHTML('afterend','<div style="text-align:center"><button id="curPill" class="cur-pill" onclick="openCurrency()">◎ Your plan in '+homeCode()+' · change</button></div>')}
  else if(document.getElementById('curPill'))document.getElementById('curPill').textContent='◎ Your plan in '+homeCode()+' · change';
  var ib=document.getElementById('incomeBox');if(ib&&!document.getElementById('curRow')){ib.insertAdjacentHTML('beforebegin','<div id="curRow" class="glass" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px"><div><div style="font:700 9px Montserrat,sans-serif;letter-spacing:.22em;color:#d9c389">YOUR PLAN\u2019S CURRENCY</div><div style="font:500 22px \'Cormorant Garamond\',serif;color:#fff;margin-top:2px" id="curRowV">'+homeCode()+'</div><div style="font-size:10.5px;color:rgba(255,255,255,.5)">the one you pay your cards in · other currencies convert at today\u2019s rate</div></div><button class="btn btn-ghost" onclick="openCurrency()" style="flex:0 0 auto">Change</button></div>')}
  else if(document.getElementById('curRowV'))document.getElementById('curRowV').textContent=homeCode();decorate()}catch(e){console.error(e)}};
/* the daily list says what was really paid */
function decorate(){document.querySelectorAll('#txList .tx-row').forEach(function(row){var b=row.querySelector('[onclick^="cycleType"],[onclick*="delTx"]');if(!b)return;
  var id=(b.getAttribute('onclick').match(/'([^']+)'/)||[])[1],t=(Q.tx||[]).filter(function(x){return x.id===id})[0],meta=row.querySelector('.tx-meta');if(!t||!t.fx||!meta)return;
  if(meta.textContent.indexOf('paid '+t.fx)>=0)return;meta.innerHTML=meta.innerHTML.replace(/ · 🌍[^<]*/g,'')+' · 🌍 paid '+E(t.fx)})}
var _r=window.renderTxList;if(_r)window.renderTxList=function(){_r.apply(this,arguments);decorate()};
var _sv=window.csSave;if(_sv)window.csSave=function(){var r=_sv.apply(this,arguments);try{decorate()}catch(e){}return r};
try{if(window.Q&&Q.level)renderHome()}catch(e){}
})();
