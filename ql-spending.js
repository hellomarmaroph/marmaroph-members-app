/* Marmaroph · The Abundance Plan · daily spending
   1. Free-to-spend bar: income − saved first − essentials (− debt minimums at Level 1).
      Joy, show-off, autopilot and unsorted purchases use it up; needs use the essentials.
      Warns at 75%, 90% and 100%, and shows what is left per day.
   2. Payment methods: credit cards (with statement cut-off day and payment day),
      debit cards and cash. Every purchase remembers which one paid.
   3. Card dates in This month: when each cycle closes, when to pay, and what's on it. */
(function(){
if(typeof Q==='undefined')return;
var css=''+
'.fb{padding:18px 16px 16px;margin-bottom:14px}.fb-top{display:flex;justify-content:space-between;align-items:flex-end;gap:10px}'+
'.fb-k{font:700 8.5px Montserrat,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--gold,#d4ae5e)}'+
'.fb-big{font-family:"Cormorant Garamond",serif;font-size:32px;line-height:1.05;color:#fff;margin-top:4px}.fb-big small{display:block;font:500 11px Montserrat,sans-serif;color:rgba(255,255,255,.5);margin-top:3px}'+
'.fb-day{text-align:right}.fb-day b{display:block;font-family:"Cormorant Garamond",serif;font-size:24px;color:#f3dfa6;font-weight:500}.fb-day small{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5)}'+
'.fb-bar{position:relative;height:14px;border-radius:10px;background:rgba(255,255,255,.07);margin:14px 0 6px;overflow:hidden}'+
'.fb-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:10px;transition:width 1s cubic-bezier(.2,.8,.2,1)}'+
'.fb-bar u{position:absolute;top:-2px;bottom:-2px;width:1px;background:rgba(255,255,255,.3)}'+
'.fb-bar em{position:absolute;top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 6px #fff;border-radius:2px}'+
'.fb-scale{display:flex;justify-content:space-between;font-size:9.5px;color:rgba(255,255,255,.45)}'+
'.fb-msg{margin-top:12px;padding:11px 13px;border-radius:14px;font-size:12px;line-height:1.55;display:flex;gap:10px;align-items:flex-start}.fb-msg span{font-size:16px;line-height:1.2}'+
'.fb-msg.ok{background:rgba(126,224,160,.08);border:1px solid rgba(126,224,160,.22);color:rgba(255,255,255,.85)}'+
'.fb-msg.w1{background:rgba(243,206,120,.1);border:1px solid rgba(243,206,120,.35);color:#fff}'+
'.fb-msg.w2{background:rgba(240,150,90,.12);border:1px solid rgba(240,150,90,.45);color:#fff}'+
'.fb-msg.w3{background:rgba(240,110,130,.13);border:1px solid rgba(240,110,130,.5);color:#fff;animation:fbPulse 2.4s ease-in-out infinite}'+
'@keyframes fbPulse{50%{box-shadow:0 0 0 4px rgba(240,110,130,.12)}}'+
'.fb-how{margin-top:12px;display:grid;grid-template-columns:1fr auto;gap:6px 10px;font-size:11px;color:rgba(255,255,255,.6)}.fb-how b{color:#fff;font-weight:600;text-align:right}.fb-how .t{border-top:1px solid rgba(255,255,255,.1);padding-top:6px;color:#f3dfa6}.fb-how .t+b{border-top:1px solid rgba(255,255,255,.1);padding-top:6px;color:#f3dfa6}'+
'.fb-how button{background:none;border:none;color:#9fc4ea;font:600 11px Montserrat,sans-serif;padding:0;cursor:pointer;text-align:left}'+
'.fb-today{display:flex;gap:8px;margin-top:12px}.fb-today div{flex:1;padding:10px 8px;border-radius:14px;background:rgba(255,255,255,.04);text-align:center}.fb-today b{display:block;font-family:"Cormorant Garamond",serif;font-size:20px;color:#fff;font-weight:500}.fb-today small{font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5)}'+
'.pm-row{display:grid;grid-template-columns:30px 1fr auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06)}.pm-row:last-child{border-bottom:none}'+
'.pm-ic{width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:15px;background:rgba(255,255,255,.06)}'+
'.pm-n{font-size:12.5px;color:#fff}.pm-n small{display:block;font-size:10px;color:rgba(255,255,255,.5);margin-top:2px}.pm-a{font-family:"Cormorant Garamond",serif;font-size:18px;color:#f3dfa6;text-align:right}'+
'.pm-bar{grid-column:2/4;height:5px;border-radius:4px;background:rgba(255,255,255,.07);overflow:hidden;margin-top:-4px}.pm-bar i{display:block;height:100%;border-radius:4px}'+
'.cd{padding:16px;margin-top:12px}.cd-card{padding:14px;border-radius:16px;margin-top:10px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09)}'+
'.cd-card.soon{border-color:rgba(240,150,90,.55);background:rgba(240,150,90,.07)}'+
'.cd-h{display:flex;justify-content:space-between;align-items:center;gap:8px}.cd-n{font-family:"Cormorant Garamond",serif;font-size:19px;color:#fff}.cd-n small{display:block;font:600 9.5px Montserrat,sans-serif;letter-spacing:.08em;color:rgba(255,255,255,.45);margin-top:2px}'+
'.cd-tl{position:relative;height:58px;margin:12px 10px 0}.cd-tl:before{content:"";position:absolute;left:0;right:0;top:27px;height:3px;border-radius:3px;background:rgba(255,255,255,.08)}'+
'.cd-tl i{position:absolute;top:27px;height:3px;border-radius:3px;background:linear-gradient(90deg,#8fc1ee,#e7c877)}'+
'.cd-tl span{position:absolute;top:0;transform:translateX(-50%);font:700 8px Montserrat,sans-serif;letter-spacing:.08em;color:rgba(255,255,255,.6);white-space:nowrap;background:none!important;border:none!important;padding:0!important;box-shadow:none!important;backdrop-filter:none!important}'+
'.cd-tl span:after{content:"";position:absolute;left:50%;top:22px;width:9px;height:9px;margin-left:-6.5px;border-radius:50%;background:#0b1233;border:2px solid currentColor}'+
'.cd-tl span.lo{top:40px}.cd-tl span.lo:after{top:-29px}.cd-tl span.e0{transform:none;left:0!important}.cd-tl span.e0:after{left:4px;margin:0}.cd-tl span.e1{transform:translateX(-100%)}.cd-tl span.e1:after{left:auto;right:4px;margin:0}'+
'.cd-tl .cut{color:#8fc1ee}.cd-tl .due{color:#e7c877}.cd-tl .now{color:#fff}'+
'.cd-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.cd-g div{padding:10px;border-radius:12px;background:rgba(0,0,0,.18)}.cd-g b{display:block;font-size:13px;color:#fff}.cd-g small{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.5)}'+
'.cd-g .hot b{color:#f5b07a}'+
'.cd-x{background:none;border:none;color:rgba(255,255,255,.4);font-size:16px;cursor:pointer;padding:2px 6px}'+
'.pmf{margin-top:12px;padding:14px;border-radius:16px;background:rgba(0,0,0,.2);border:1px dashed rgba(246,227,173,.3)}'+
'.pmf .seg{display:flex;gap:6px;margin:8px 0}.pmf .seg button{flex:1;padding:9px 4px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:rgba(255,255,255,.75);font:600 11px Montserrat,sans-serif;cursor:pointer}'+
'.pmf .seg button.on{border-color:#d4ae5e;background:rgba(212,174,94,.16);color:#fff}.pmf label{display:block;font-size:10px;letter-spacing:.08em;color:rgba(255,255,255,.55);margin:8px 0 4px}'+
'.pmf .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
'.cs-pay{flex-wrap:wrap}.cs-pay button.add{border-style:dashed;color:#f3dfa6}'+
'.tx-pm{background:none;border:none;padding:0;margin-left:4px;color:#9fc4ea;font:inherit;cursor:pointer}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function sv2(){try{sv()}catch(e){}}
var KIND={credit:{ic:'💳',l:'Credit card'},debit:{ic:'🏧',l:'Debit card'},cash:{ic:'💵',l:'Cash'}};
function methods(){if(!Q)return [{id:'cash',name:'Cash',kind:'cash'}];if(!Q.methods||!Q.methods.length){Q.methods=[{id:'cash',name:'Cash',kind:'cash'}]}return Q.methods}
function pmById(id){return methods().filter(function(m){return m.id===id})[0]}
function pmOf(t){if(t.pm&&pmById(t.pm))return pmById(t.pm);if(t.method==='cash')return pmById('cash');return null}
function dim(y,m){return new Date(y,m+1,0).getDate()}
function dayIn(y,m,d){return new Date(y,m,Math.min(d,dim(y,m)))}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function fmt(d){return d.toLocaleDateString('en-US',{month:'short',day:'numeric'})}
function days(a,b){return Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5)}

/* ── 1 · free to spend ── */
function needsBudget(mk){if(+Q.needsBudget>0)return {v:+Q.needsBudget,est:false};
  var p=prevMonthKey(),n=split(p).need;if(n>0)return {v:Math.round(n),est:true,from:'last month'};
  var inc=incomeFor(mk)||0;return {v:Math.round(inc*.5),est:true,from:'half your income'}}
function debtMins(){return Q.level===1?(Q.debts||[]).reduce(function(s,d){return s+(d.balance>0?(+d.minPay||0):0)},0):0}
window.freeBudget=function(mk){mk=mk||monthKey();var inc=incomeFor(mk)||0,au=autoFor(mk),nb=needsBudget(mk),dm=debtMins();
  return {inc:inc,auto:au,needs:nb,debt:dm,free:Math.max(0,inc-au-nb.v-dm)}};
function freeSpent(mk){var r=split(mk);return {free:r.happy+r.show+r.auto+r.unsorted,need:r.need,unsorted:r.unsorted}}
function level(p){return p>=1?3:p>=.9?2:p>=.75?1:0}
function renderFreeBar(){var el=document.getElementById('freeBar');if(!el)return;var mk=monthKey(),B=freeBudget(mk),S=freeSpent(mk);
  if(!B.inc){el.innerHTML='<div class="fb-k">Free to spend this month</div><div class="subtext" style="margin:8px 0 0">Add your income in the Plan tab and this bar shows how much you can spend freely each day.</div>';return}
  var now=new Date(),dl=dim(now.getFullYear(),now.getMonth())-now.getDate()+1,left=B.free-S.free,pct=B.free?S.free/B.free:(S.free?1:0),lv=level(pct),perDay=Math.max(0,left)/dl;
  var dayPct=(now.getDate()-1+.5)/dim(now.getFullYear(),now.getMonth());
  var today=Q.tx.filter(function(t){return t.date===todayISO()}),tFree=today.filter(function(t){return t.type!=='need'}).reduce(function(s,t){return s+t.amt},0),tAll=today.reduce(function(s,t){return s+t.amt},0);
  var col=['linear-gradient(90deg,#7ee0a0,#e7c877)','linear-gradient(90deg,#e7c877,#f3ce78)','linear-gradient(90deg,#f3ce78,#f0965a)','linear-gradient(90deg,#f0965a,#f06e82)'][lv];
  var msg=[['ok','🌿',pct<dayPct?'You\u2019re spending slower than the month is passing. Beautiful pace.':'On track. Keep an eye on joy and show-off.'],
    ['w1','🔔','You\u2019ve used '+Math.round(pct*100)+'% of your free spending. Slow down a little: '+money(perDay)+' a day keeps you inside.'],
    ['w2','⚠️','Almost at your limit: only '+money(Math.max(0,left))+' left for '+dl+' day'+(dl>1?'s':'')+'. Ask before each purchase: need, joy or show-off?'],
    ['w3','⛔','You\u2019ve gone past your free spending by '+money(-left)+'. Pause joy and show-off until next month, or it comes out of your savings.']][lv];
  var nb=B.needs;
  el.innerHTML='<div class="fb-top"><div><div class="fb-k">Free to spend · '+monthName(mk)+'</div><div class="fb-big">'+money(Math.max(0,left))+' <small>left of '+money(B.free)+'</small></div></div>'+
    '<div class="fb-day"><b>'+money(perDay)+'</b><small>per day · '+dl+' day'+(dl>1?'s':'')+' left</small></div></div>'+
    '<div class="fb-bar"><i style="width:'+Math.min(100,pct*100)+'%;background:'+col+'"></i><u style="left:75%"></u><u style="left:90%"></u><em style="left:calc('+(dayPct*100)+'% - 1px)" title="today"></em></div>'+
    '<div class="fb-scale"><span>'+money(S.free)+' used</span><span>│ = today in the month</span><span>'+Math.round(pct*100)+'%</span></div>'+
    '<div class="fb-msg '+msg[0]+'"><span>'+msg[1]+'</span><div>'+msg[2]+'</div></div>'+
    '<div class="fb-today"><div><b>'+money(tAll)+'</b><small>spent today</small></div><div><b>'+money(tFree)+'</b><small>free spending today</small></div><div><b>'+money(S.need)+'</b><small>needs this month</small></div></div>'+
    '<div class="fb-how"><span>Income</span><b>'+money(B.inc)+'</b><span>Saved first · automatic</span><b>−'+money(B.auto)+'</b>'+
    '<button onclick="setNeeds()">Essentials / needs '+(nb.est?'(estimated from '+nb.from+') ✎':'✎')+'</button><b>−'+money(nb.v)+'</b>'+
    (B.debt?'<span>Debt minimums</span><b>−'+money(B.debt)+'</b>':'')+
    '<span class="t">Free to spend</span><b>'+money(B.free)+'</b></div>'+
    (S.unsorted?'<div class="subtext" style="margin:8px 0 0;font-size:10.5px">'+money(S.unsorted)+' not sorted yet is counted as free spending until you mark it as a need.</div>':'')+
    (S.need>nb.v?'<div class="subtext" style="margin:6px 0 0;font-size:10.5px;color:#f5b07a">Your needs ('+money(S.need)+') are above your essentials budget. Raise it if that\u2019s your real cost.</div>':'')}
window.setNeeds=function(){var cur=needsBudget(monthKey()),v=prompt('Your essentials each month: rent, bills, groceries, transport, school… (after this, the rest is free to spend)',cur.v);
  if(v===null)return;v=parseFloat(String(v).replace(/[^\d.]/g,''));if(!(v>=0))return;Q.needsBudget=v;sv2();renderHome()};
/* warn the moment a purchase crosses a line */
function checkCross(before){var mk=monthKey(),B=freeBudget(mk);if(!B.free)return;var after=freeSpent(mk).free/B.free,a=level(before),b=level(after);
  if(b>a)setTimeout(function(){toast(['','🔔 You\u2019ve used 75% of your free spending this month','⚠️ 90% of your free spending is gone','⛔ You\u2019ve gone past your free spending this month'][b]);try{if(navigator.vibrate)navigator.vibrate([60,80,60])}catch(e){}},2700)}
function freePct(){var B=freeBudget(monthKey());return B.free?freeSpent(monthKey()).free/B.free:0}

/* ── 2 · payment methods in the quick-add sheet ── */
var pick=null;
var _cs=window.catchSpend;window.catchSpend=function(p,src,method){_cs.apply(this,arguments);var row=document.getElementById('csPay');if(!row)return;
  var M=methods();pick=method==='cash'?'cash':(Q.lastPm&&pmById(Q.lastPm)?Q.lastPm:(M.filter(function(m){return m.kind!=='cash'})[0]||M[0]).id);
  function paint(){row.innerHTML=M.map(function(m){return '<button data-id="'+m.id+'" class="'+(m.id===pick?'on':'')+'">'+KIND[m.kind].ic+' '+E(m.name)+'</button>'}).join('')+'<button class="add" data-add="1">＋ Card</button>';
    row.querySelectorAll('button').forEach(function(b){b.onclick=function(){if(b.getAttribute('data-add')){openPm(null,function(id){pick=id;paint()});return}pick=b.getAttribute('data-id');paint()}})}
  paint()};
var _save=window.csSave;window.csSave=function(type){var before=freePct(),n=Q.tx.length;_save.apply(this,arguments);var t=Q.tx[Q.tx.length-1];
  if(Q.tx.length>n&&t){var m=pmById(pick)||pmById('cash');t.pm=m.id;t.method=m.kind==='cash'?'cash':'card';if(m.kind!=='cash')Q.lastPm=m.id;sv2();try{renderHome()}catch(e){}}checkCross(before)};
var _add=window.addManual;window.addManual=function(){var before=freePct();_add.apply(this,arguments);checkCross(before)};
window.cyclePm=function(id){var t=Q.tx.filter(function(x){return x.id===id})[0];if(!t)return;var M=methods(),cur=pmOf(t),i=cur?M.indexOf(cur):-1,m=M[(i+1)%M.length];t.pm=m.id;t.method=m.kind==='cash'?'cash':'card';sv2();renderHome()};

/* card manager */
window.openPm=function(id,cb){var m=id?JSON.parse(JSON.stringify(pmById(id))):{name:'',kind:'credit',cut:'',due:'',limit:''},bg=document.getElementById('pmBg'),files=[],found=null;
  if(!bg){bg=document.createElement('div');bg.id='pmBg';bg.className='cs-bg';document.body.appendChild(bg)}
  var k=m.kind;function draw(){bg.innerHTML='<div class="cs" role="dialog" aria-label="Card"><div class="cs-k">'+(id?'✦ Edit':'✦ Add a way you pay')+'</div>'+
    '<div class="pmf" style="border:none;background:none;padding:0;margin:0"><div class="seg">'+['credit','debit','cash'].map(function(x){return '<button data-k="'+x+'" class="'+(x===k?'on':'')+'">'+KIND[x].ic+' '+KIND[x].l+'</button>'}).join('')+'</div>'+
    '<label>Name it (no card numbers)</label><input class="finp" id="pmName" placeholder="'+(k==='credit'?'e.g. Emirates NBD Visa':k==='debit'?'e.g. ADCB debit':'Cash')+'" value="'+E(m.name)+'">'+
    (k==='credit'&&id?savedNote(m):'')+(k==='credit'?'<label>Your card statements (optional)</label><button type="button" class="btn btn-ghost" style="width:100%" id="pmStmt">📄 '+(files.length?'Add another statement':'Add statements · I\u2019ll read the dates')+'</button><input type="file" id="pmStmtIn" accept=".pdf,.csv" multiple style="display:none"><div id="pmStmtInfo">'+stmtInfo()+'</div>'+
      '<div class="two"><div><label>Statement cut-off day</label><input class="finp" id="pmCut" type="number" min="1" max="31" inputmode="numeric" placeholder="e.g. 25" value="'+E(m.cut)+'"></div><div><label>Payment due day</label><input class="finp" id="pmDue" type="number" min="1" max="31" inputmode="numeric" placeholder="e.g. 15" value="'+E(m.due)+'"></div></div>'+
      '<label>Credit limit (optional)</label><input class="finp" id="pmLim" type="number" inputmode="decimal" placeholder="e.g. 20000" value="'+E(m.limit)+'">'+
      '<label>How do you pay this card each month?</label><div class="seg" id="pmMode">'+[['full','Full bill, one payment'],['part','Part of it'],['inst','Instalments']].map(function(x){return '<button data-v="'+x[0]+'" class="'+((m.payMode||'full')===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+
      '<div id="pmDebt" style="'+((m.payMode||'full')==='full'?'display:none':'')+'"><div class="two"><div><label>Still owed on it</label><input class="finp" id="pmBal" type="number" inputmode="decimal" placeholder="e.g. 8000" value="'+E(m.balance)+'"></div><div><label>Interest rate % a year</label><input class="finp" id="pmApr" type="number" inputmode="decimal" placeholder="e.g. 36" value="'+E(m.apr)+'"></div></div>'+
      '<div class="fb-msg w2" style="margin-top:10px"><span>⚠️</span><div>Anything you don\u2019t pay in full is consumer debt with interest. We\u2019ll add it to your debt plan so it gets cleared first.</div></div></div>'+
      '<div class="fb-msg ok" id="pmRule" style="margin-top:10px;'+((m.payMode||'full')==='full'?'':'display:none')+'"><span>✦</span><div>The rule: pay the full bill in one payment by the due day. No interest, no instalments.</div></div>'+
      '<div class="subtext" style="margin:8px 0 0;font-size:10.5px">Both days are on your card statement. The cut-off day closes the month\u2019s bill; the payment day is when it must be paid.</div>':'')+
    '</div><div style="display:flex;gap:8px;margin-top:16px">'+(id&&id!=='cash'?'<button class="btn btn-ghost" id="pmDel">Remove</button>':'')+'<button class="btn btn-primary" style="flex:1" id="pmOk">Save</button></div><button class="cs-later" id="pmNo">Cancel</button></div>';
    bg.querySelectorAll('.seg:not(#pmMode) button').forEach(function(b){b.onclick=function(){keepForm();k=b.getAttribute('data-k');draw()}});
    var sb=bg.querySelector('#pmStmt');if(sb){var si=bg.querySelector('#pmStmtIn');sb.onclick=function(){si.click()};si.onchange=function(){var fs=[].slice.call(si.files||[]);si.value='';if(!fs.length)return;
      keepForm();fs.forEach(function(f){files.push(f)});bg.querySelector('#pmStmtInfo').innerHTML='<div class="subtext" style="font-size:11px;margin-top:8px">Reading '+fs.length+' statement'+(fs.length>1?'s':'')+'…</div>';
      readStatements(fs).then(function(r){found=mergeFound(found,r);if(found){if(found.cut)m.cut=found.cut;if(found.due)m.due=found.due;if(found.limit)m.limit=found.limit;if(found.owed&&!m.name)m.name=m.name}draw()})}}
    function keepForm(){var g=function(i){var e=document.getElementById(i);return e?e.value:undefined};m.name=g('pmName')!=null?g('pmName'):m.name;if(g('pmCut')!=null){m.cut=g('pmCut');m.due=g('pmDue');m.limit=g('pmLim')}}
    bg.querySelectorAll('#pmMode button').forEach(function(b){b.onclick=function(){m.payMode=b.getAttribute('data-v');bg.querySelectorAll('#pmMode button').forEach(function(x){x.classList.toggle('on',x===b)});var f=m.payMode==='full';bg.querySelector('#pmDebt').style.display=f?'none':'';bg.querySelector('#pmRule').style.display=f?'':'none'}});
    bg.querySelector('#pmNo').onclick=function(){bg.classList.remove('on')};
    var del=bg.querySelector('#pmDel');if(del)del.onclick=function(){if(!confirm('Remove '+m.name+'? Past purchases keep their amounts.'))return;Q.methods=methods().filter(function(x){return x.id!==id});Q.debts=(Q.debts||[]).filter(function(d){return d.pm!==id});sv2();bg.classList.remove('on');renderHome()};
    bg.querySelector('#pmOk').onclick=function(){var nm=document.getElementById('pmName').value.trim()||KIND[k].l;nm=nm.replace(/\d{6,}/g,'');var o={id:id||('pm'+Date.now().toString(36)),name:nm,kind:k};
      if(k==='credit'){var c=parseInt(document.getElementById('pmCut').value,10),d=parseInt(document.getElementById('pmDue').value,10),l=parseFloat(document.getElementById('pmLim').value);if(c>=1&&c<=31)o.cut=c;if(d>=1&&d<=31)o.due=d;if(l>0)o.limit=l;o.payMode=m.payMode||'full';if(o.payMode!=='full'){var bl=parseFloat(document.getElementById('pmBal').value),ap=parseFloat(document.getElementById('pmApr').value);o.balance=bl>0?bl:0;o.apr=ap>0?ap:36}syncDebt(o)}
      var M=methods(),i=M.findIndex(function(x){return x.id===o.id});if(i>=0)M[i]=o;else M.push(o);sv2();bg.classList.remove('on');try{renderHome()}catch(e){}if(cb)cb(o.id);toast(id?'Saved ✦':KIND[k].ic+' '+nm+' added');
      if(files.length&&window.stImportFiles){if(found&&found.owed)setBill(o,found);sv2();setTimeout(function(){stImportFiles(files,'credit',o.id)},300)}}}
  function savedNote(m){var L=(Q.stmts||[]).filter(function(x){return x.pm===m.id}).sort(function(a,b){return (a.to||'')<(b.to||'')?-1:1}),last=L[L.length-1];if(!m.cut&&!last)return '';
    return '<div class="fb-msg ok" style="margin-top:10px"><span>✓</span><div><b>Saved:</b> '+[m.cut?'cut-off '+ord(m.cut):'',m.due?'pay by '+ord(m.due):'',m.limit?'limit '+money(m.limit):''].filter(Boolean).join(' · ')+'. You don\u2019t need to scan again.'+(last?'<br>Last statement: '+E(last.name)+', added '+last.on+' ('+last.n+' purchases). Only add a statement when a new month arrives.':'')+'</div></div>'}
  function stmtInfo(){if(!files.length)return '';var h='<div style="margin-top:8px">'+files.map(function(f){return '<div class="subtext" style="font-size:11px;margin:3px 0">📄 '+E(f.name)+'</div>'}).join('');
    if(found)h+='<div class="fb-msg ok" style="margin-top:8px"><span>✦</span><div>Read from your statement'+(found.n>1?'s':'')+': '+[found.cut?'cut-off '+ord(found.cut):'',found.due?'pay by '+ord(found.due):'',found.limit?'limit '+money(found.limit):'',found.owed?'amount due '+money(found.owed):''].filter(Boolean).join(' · ')+'. Check them below.</div></div>';
    else if(files.some(function(f){return /\.pdf$/i.test(f.name)}))h+='<div class="subtext" style="font-size:10.5px;margin-top:6px">Couldn\u2019t find the dates on it. Type them below; the purchases will still be added.</div>';
    else h+='<div class="subtext" style="font-size:10.5px;margin-top:6px">CSV files don\u2019t include the dates: type them below. The purchases will be added when you save.</div>';
    return h+'<div class="subtext" style="font-size:10.5px;margin-top:6px">When you save, the purchases on '+(files.length>1?'these statements':'this statement')+' are added to this card.</div></div>'}
  draw();bg.classList.add('on');setTimeout(function(){var n=document.getElementById('pmName');if(n&&!id)n.focus()},200)};

/* ── reading a card statement PDF: statement date, due date, limit, amount due ── */
var MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
function pdate(t){t=String(t||'');var m=t.match(/(\d{1,2})[\s\-\/\.]+([A-Za-z]{3,9})[\s\-\/\.,]+(\d{2,4})/);if(m&&MON[m[2].slice(0,3).toLowerCase()])return {d:+m[1],m:MON[m[2].slice(0,3).toLowerCase()],y:+m[3]};
  m=t.match(/([A-Za-z]{3,9})[\s\.]+(\d{1,2}),?[\s]+(\d{2,4})/);if(m&&MON[m[1].slice(0,3).toLowerCase()])return {d:+m[2],m:MON[m[1].slice(0,3).toLowerCase()],y:+m[3]};
  m=t.match(/(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})/);if(m){var a=+m[1],b=+m[2],us=/^(US\$|\$)/.test(Q.cur||'');return (a>12||!us&&b<=12)?{d:a,m:b,y:+m[3]}:{d:b,m:a,y:+m[3]}}
  m=t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return {d:+m[3],m:+m[2],y:+m[1]};return null}
function after(txt,re,span){var m=txt.match(re);if(!m)return '';return txt.slice(m.index+m[0].length,m.index+m[0].length+(span||60))}
function num(t){var m=String(t).match(/(\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+\.\d{2}|\d{3,})/);return m?parseFloat(m[1].replace(/,/g,'')):0}
function scanText(txt){txt=txt.replace(/\s+/g,' ');var r={};
  var sd=pdate(after(txt,/statement (date|closing date|period end(ing)?|cycle (end )?date|generation date)|closing date|billing date/i));
  var dd=pdate(after(txt,/(payment )?due date|pay(ment)? by|payment due( on)?|due on/i));
  var lim=num(after(txt,/(total )?credit limit/i,40)),owed=num(after(txt,/total (amount|payment) due|total outstanding|statement balance|closing balance|new balance|outstanding balance/i,40))||num(after(txt,/amount due/i,40)),mind=num(after(txt,/minimum (amount|payment)( due)?/i,40));
  if(sd&&sd.d>=1&&sd.d<=31){r.cut=sd.d;r.stDate=sd}if(dd&&dd.d>=1&&dd.d<=31){r.due=dd.d;r.dueDate=dd}if(lim>0)r.limit=lim;if(owed>0)r.owed=owed;if(mind>0)r.min=mind;return (r.cut||r.due||r.limit)?r:null}
function pdfText(f){return new Promise(function(res){if(!/\.pdf$/i.test(f.name)||typeof pdfjsLib==='undefined')return res('');
  try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}catch(e){}
  var rd=new FileReader();rd.onload=function(e){pdfjsLib.getDocument({data:new Uint8Array(e.target.result)}).promise.then(function(pdf){var out=[],n=Math.min(pdf.numPages,3),i=0;
    (function nx(){i++;if(i>n)return res(out.join(' '));pdf.getPage(i).then(function(p){return p.getTextContent()}).then(function(tc){out.push(tc.items.map(function(x){return x.str}).join(' '));nx()}).catch(function(){res(out.join(' '))})})()}).catch(function(){res('')})};rd.onerror=function(){res('')};rd.readAsArrayBuffer(f)})}
function readStatements(fs){return Promise.all(fs.map(pdfText)).then(function(ts){var best=null,n=0;ts.forEach(function(t){var r=t&&scanText(t);if(!r)return;n++;var k=r.stDate?r.stDate.y*400+r.stDate.m*32+r.stDate.d:0,bk=best&&best.stDate?best.stDate.y*400+best.stDate.m*32+best.stDate.d:-1;if(!best||k>bk)best=r});if(best)best.n=n;return best})}
function mergeFound(a,b){if(!b)return a;if(!a)return b;var ka=a.stDate?a.stDate.y*400+a.stDate.m*32+a.stDate.d:0,kb=b.stDate?b.stDate.y*400+b.stDate.m*32+b.stDate.d:0;var r=kb>=ka?Object.assign({},a,b):Object.assign({},b,a);r.n=(a.n||1)+(b.n||1);return r}
window._qlScan=scanText;
/* the newest statement always sets the card's bill: total due, minimum, statement date and payment date */
function dkey(d){return d?d.y*400+d.m*32+d.d:0}
window.setBill=function(m,f){if(!m||!f||!(f.owed>0))return false;var old=m.lastBill&&typeof m.lastBill==='object'?m.lastBill:null;if(old&&dkey(old.stDate)>dkey(f.stDate))return false;
  m.lastBill={owed:f.owed,min:f.min||0,stDate:f.stDate||null,dueDate:f.dueDate||null,at:Date.now()};if(f.cut)m.cut=f.cut;if(f.due)m.due=f.due;if(f.limit)m.limit=f.limit;return true};
function dstr(d){if(!d)return '';var y=d.y<100?2000+d.y:d.y;return new Date(y,d.m-1,d.d).toLocaleDateString('en-US',{month:'short',day:'numeric'})}
function ddate(d){if(!d)return null;var y=d.y<100?2000+d.y:d.y;return new Date(y,d.m-1,d.d)}
window.cardStmt=function(id){openPm(id);setTimeout(function(){var b=document.getElementById('pmStmt');if(b)b.click()},250)};

/* spending by card */
function renderByMethod(){var el=document.getElementById('byMethod');if(!el)return;var mk=monthKey(),list=txFor(mk),M=methods(),tot={},none=0,all=0;
  list.forEach(function(t){var m=pmOf(t);all+=t.amt;if(m)tot[m.id]=(tot[m.id]||0)+t.amt;else none+=t.amt});
  var mx=Math.max.apply(null,[1,none].concat(M.map(function(m){return tot[m.id]||0})));
  var h='<div class="flbl" style="margin:0 0 4px;display:flex;justify-content:space-between;align-items:center"><span>Paid with · '+monthName(mk)+'</span><button class="btn btn-ghost btn-sm" onclick="openPm()">＋ Card or cash</button></div>';
  M.forEach(function(m){var v=tot[m.id]||0,lim=m.kind==='credit'&&m.limit?cycleSpent(m)/m.limit:null;
    h+='<div class="pm-row" onclick="openPm(\''+m.id+'\')" style="cursor:pointer"><div class="pm-ic">'+KIND[m.kind].ic+'</div><div class="pm-n">'+E(m.name)+'<small>'+KIND[m.kind].l+(m.kind==='credit'&&m.cut?' · cut-off '+ord(m.cut)+' · pay by '+ord(m.due||m.cut):'')+(lim!=null?' · '+Math.round(lim*100)+'% of limit this cycle':'')+'</small></div><div class="pm-a">'+money(v)+'</div>'+
      '<div class="pm-bar"><i style="width:'+(v/mx*100)+'%;background:'+(m.kind==='cash'?'#7ee0a0':m.kind==='debit'?'#8fc1ee':'#e7c877')+'"></i></div></div>'});
  if(none)h+='<div class="pm-row"><div class="pm-ic">？</div><div class="pm-n">Not set<small>tap the card name on a purchase below to set it</small></div><div class="pm-a">'+money(none)+'</div></div>';
  if(M.length===1)h+='<div class="subtext" style="margin:10px 0 0;font-size:11px">Add each credit and debit card you use. Then every purchase shows which one paid, and your cards\u2019 cut-off and payment days appear in This month.</div>';
  el.innerHTML=h}
function ord(n){n=+n;var s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}

/* ── 3 · card dates ── */
function cycle(m){var now=new Date(),y=now.getFullYear(),mo=now.getMonth(),c=+m.cut,thisCut=dayIn(y,mo,c),lastCut,nextCut;
  if(now<=thisCut){nextCut=thisCut;lastCut=dayIn(y,mo-1,c)}else{lastCut=thisCut;nextCut=dayIn(y,mo+1,c)}
  var prevCut=dayIn(lastCut.getFullYear(),lastCut.getMonth()-1,c),d=+m.due||c,due=dayIn(lastCut.getFullYear(),lastCut.getMonth()+(d<=c?1:0),d);
  var rolled=false;if(due<new Date(now.getFullYear(),now.getMonth(),now.getDate())){due=dayIn(nextCut.getFullYear(),nextCut.getMonth()+(d<=c?1:0),d);rolled=true}
  return {last:lastCut,next:nextCut,prev:prevCut,due:due,rolled:rolled}}
function sumPm(m,from,to){var a=iso(from),b=iso(to);return Q.tx.filter(function(t){var p=pmOf(t);return p&&p.id===m.id&&t.date>a&&t.date<=b}).reduce(function(s,t){return s+t.amt},0)}
function cycleSpent(m){if(!m.cut)return 0;var c=cycle(m);return sumPm(m,c.last,new Date(2100,0,1))}
function renderCardDates(){var el=document.getElementById('cardDates');if(!el)return;var C=methods().filter(function(m){return m.kind==='credit'}),now=new Date();
  var h='<div class="flbl" style="margin:0;display:flex;justify-content:space-between;align-items:center"><span>Card dates</span><button class="btn btn-ghost btn-sm" onclick="openPm()">＋ Card</button></div>';
  if(!C.length){el.innerHTML=h+'<div class="subtext" style="margin:8px 0 0">Add your credit cards with their statement cut-off day and payment day. You\u2019ll see when each bill closes, what\u2019s on it and when to pay, so you never pay interest or a late fee.</div>';return}
  C.forEach(function(m){if(!m.cut){h+='<div class="cd-card"><div class="cd-h"><div class="cd-n">💳 '+E(m.name)+'</div><button class="btn btn-ghost btn-sm" onclick="openPm(\''+m.id+'\')">Add dates</button></div></div>';return}
    var c=cycle(m),LB=m.lastBill&&typeof m.lastBill==='object'?m.lastBill:null,LBd=LB&&ddate(LB.dueDate);if(LBd&&LBd>=new Date(now.getFullYear(),now.getMonth(),now.getDate()))c.due=LBd;var toDue=days(now,c.due),toCut=days(now,c.next),stmt=c.rolled?sumPm(m,c.last,new Date(2100,0,1)):sumPm(m,c.prev,c.last),cyc=sumPm(m,c.last,new Date(2100,0,1)),soon=toDue<=5&&stmt>0;
    var a=c.last.getTime(),z=Math.max(c.next.getTime(),c.due.getTime()),pos=function(d){return Math.max(0,Math.min(100,(d.getTime()-a)/(z-a)*100))};
    h+='<div class="cd-card'+(soon?' soon':'')+'"><div class="cd-h"><div class="cd-n">💳 '+E(m.name)+'<small>cut-off '+ord(m.cut)+' · pay by '+ord(m.due||m.cut)+(m.limit?' · limit '+money(m.limit):'')+'</small></div><span><button class="cd-x" style="font-size:12px;color:#f3dfa6" onclick="cardStmt(\''+m.id+'\')">📄 Statement</button><button class="cd-x" onclick="openPm(\''+m.id+'\')" aria-label="Edit">✎</button></span></div>'+
      '<div class="cd-tl"><i style="left:0;width:'+pos(now)+'%"></i><span class="cut lo e0" style="left:0">CUT '+fmt(c.last).toUpperCase()+'</span><span class="now'+(pos(now)>85?' e1':'')+'" style="left:'+pos(now)+'%">TODAY</span>'+
      '<span class="cut lo'+(pos(c.next)>85?' e1':'')+'" style="left:'+pos(c.next)+'%">CUT '+fmt(c.next).toUpperCase()+'</span>'+(c.due>c.last?'<span class="due'+(pos(c.due)>85?' e1':'')+'" style="left:'+pos(c.due)+'%">PAY '+fmt(c.due).toUpperCase()+'</span>':'')+'</div>'+
      '<div class="cd-g"><div class="'+(soon?'hot':'')+'"><b>'+(toDue===0?'Today':toDue===1?'Tomorrow':fmt(c.due)+' · '+toDue+' days')+'</b><small>pay by</small></div>'+(LB&&LBd&&LBd>=new Date(now.getFullYear(),now.getMonth(),now.getDate())?'<div class="hot"><b>'+money(LB.owed,true)+'</b><small>total due · statement '+dstr(LB.stDate)+'</small></div>':'<div><b>'+money(stmt)+'</b><small>'+(c.rolled?'next bill so far':'bill to pay (tracked)')+'</small></div>')+
      '<div><b>'+fmt(c.next)+' · '+toCut+' days</b><small>this cycle closes</small></div><div><b>'+money(cyc)+(m.limit?' · '+Math.round(cyc/m.limit*100)+'%':'')+'</b><small>on the card this cycle</small></div></div>'+
      (LB&&LBd&&LBd>=new Date(now.getFullYear(),now.getMonth(),now.getDate())?'<div class="fb-msg '+(toDue<=5?'w2':'ok')+'" style="margin-top:10px"><span>'+(toDue<=5?'⏰':'📄')+'</span><div>Your statement of '+dstr(LB.stDate)+' says <b>'+money(LB.owed,true)+'</b> is due by '+dstr(LB.dueDate)+(LB.min?' (minimum '+money(LB.min,true)+')':'')+'. Pay the <b>full '+money(LB.owed,true)+'</b>, not the minimum, to pay no interest.'+(Math.abs(LB.owed-stmt)>1&&stmt>0?'<br><small style="color:rgba(255,255,255,.55)">Purchases tracked in the app for this period: '+money(stmt)+'. The statement total can differ: it includes fees, interest, an earlier balance and payments.</small>':'')+'</div></div>':(soon?'<div class="fb-msg w2" style="margin-top:10px"><span>⏰</span><div>Pay the full '+money(stmt)+' by '+fmt(c.due)+' to avoid interest and late fees.</div></div>':''))+
      (function(){var L=(Q.stmts||[]).filter(function(x){return x.pm===m.id}).sort(function(a,b){return (a.to||'')<(b.to||'')?-1:1}),l=L[L.length-1];return l?'<div class="subtext" style="margin:8px 0 0;font-size:10.5px;color:#7ee0a0">✓ Last statement added '+l.on+' · '+l.n+' purchases'+(l.from?' ('+l.from.slice(5)+' to '+l.to.slice(5)+')':'')+'</div>':''})()+
      '<div class="subtext" style="margin:8px 0 0;font-size:10px">Tip: buying right after the cut-off day gives you the longest time before paying.</div></div>'});
  el.innerHTML=h}


/* ── a card not paid in full is consumer debt: it joins the Level 1 debt plan ── */
function syncDebt(o){Q.debts=Q.debts||[];var d=Q.debts.filter(function(x){return x.pm===o.id})[0];
  if(o.payMode==='full'||!(o.balance>0)){if(d&&o.payMode==='full'&&d.balance>0){/* keep history: she said it's paid in full now */d.balance=0}return}
  var min=Math.max(25,Math.round(o.balance*.03));
  if(d){d.name=o.name+' (card)';if(o.balance>d.original)d.original=o.balance;d.balance=o.balance;d.rate=o.apr;d.minPay=min}
  else Q.debts.push({name:o.name+' (card)',balance:o.balance,original:o.balance,rate:o.apr,minPay:min,pm:o.id})}
function payFor(b,apr,months){var r=apr/1200;return r?b*r/(1-Math.pow(1+r,-months)):b/months}
function interestMin(b,apr){var r=apr/1200,m=0,i=0;while(b>0.5&&m<600){var p=Math.min(b*(1+r),Math.max(25,b*r+b*.01));i+=b*r;b=b*(1+r)-p;m++}return {m:m,i:i}}
function debtPlan(m){var b=+m.balance||0,a=+m.apr||36,six=payFor(b,a,6),twelve=payFor(b,a,12),mn=interestMin(b,a),i12=twelve*12-b;
  return '<div class="fb-msg w3" style="margin-top:10px;animation:none"><span>⚠️</span><div><b>'+money(b)+' is carried on this card at '+a+'%: that\u2019s consumer debt.</b> It costs about '+money(b*a/1200)+' in interest this month.</div></div>'+
    '<div class="cd-g"><div class="hot"><b>'+money(six)+' / month</b><small>clear it in 6 months</small></div><div><b>'+money(twelve)+' / month</b><small>clear it in 12 months</small></div>'+
    '<div><b>'+(mn.m>=600?'never':Math.round(mn.m/12)+' years')+'</b><small>minimum only</small></div><div><b>'+money(Math.max(0,mn.i-i12))+'</b><small>interest saved vs minimum</small></div></div>'+
    '<div class="subtext" style="margin:10px 0 0;font-size:11px;line-height:1.6">Your plan: ① stop using this card until it\u2019s clear (pay with debit or cash) ② pay the 6- or 12-month amount on the due day, every month ③ once it\u2019s clear, pay the full bill in one payment, always. It\u2019s in your Level 1 debt plan in the Plan tab.</div>'+
    (Q.level>1?'<div class="subtext" style="margin:6px 0 0;font-size:11px;color:#f5b07a">Card debt is Level 1 work: clear it before building your cushion or investing.</div>':'')}
var _cd=renderCardDates;renderCardDates=function(){_cd();var el=document.getElementById('cardDates');if(!el)return;
  var C=methods().filter(function(m){return m.kind==='credit'});if(!C.length)return;
  el.querySelector('.flbl').insertAdjacentHTML('afterend','<div class="fb-msg ok" style="margin-top:10px"><span>✦</span><div><b>The card rule:</b> pay every credit card\u2019s full bill, in one payment, by the due day. No interest, no instalments. If a card isn\u2019t paid this way, it\u2019s consumer debt and gets a plan below.</div></div>');
  el.querySelectorAll('.cd-card').forEach(function(card,i){var m=C[i];if(!m)return;
    if(m.payMode&&m.payMode!=='full'&&m.balance>0){card.classList.add('soon');card.insertAdjacentHTML('beforeend',debtPlan(m))}
    else if(m.cut)card.insertAdjacentHTML('beforeend','<div class="subtext" style="margin:6px 0 0;font-size:10.5px;color:#7ee0a0">✓ Paid in full each month: no interest.</div>')})};

/* ── rent check: housing should stay a small part of income ── */
function rentLevel(p){return p<=.25?0:p<=.3?1:p<=.4?2:3}
function renderRent(){var el=document.getElementById('rentCheck');if(!el)return;var inc=+Q.baseIncome||0,r=+Q.rent||0,p=inc?r/inc:0,lv=rentLevel(p);
  var msgs=[['ok','🌿','Comfortable. Rent at '+Math.round(p*100)+'% of your income leaves real room to save and enjoy.'],
    ['w1','👍','Okay. '+Math.round(p*100)+'% is within the usual 30% guideline, but close to the edge.'],
    ['w2','⚠️','Tight. At '+Math.round(p*100)+'% your rent squeezes saving and free spending. Aim for 30% or less: about '+money(inc*.3)+' a month for you.'],
    ['w3','⛔','Very tight. '+Math.round(p*100)+'% of your income goes to rent. Most plans struggle above 40%. Look at a smaller place, a flatmate, negotiating the renewal, or growing your income. Under 30% would be about '+money(inc*.3)+'.']];
  var h='<div class="fb-top"><div><div class="fb-k">Rent check</div><div class="fb-big">'+(r?money(r):'—')+' <small>'+(r?'a month · '+Math.round(p*100)+'% of your income':'add your monthly rent or mortgage')+'</small></div></div>'+
    '<button class="btn btn-ghost btn-sm" onclick="setRent()">'+(r?'✎ Edit':'＋ Add rent')+'</button></div>';
  if(r&&inc){var col=['#7ee0a0','#e7c877','#f0965a','#f06e82'][lv];
    h+='<div class="fb-bar" style="margin-top:16px"><i style="width:'+Math.min(100,p/.6*100)+'%;background:'+col+'"></i><u style="left:'+(25/60*100)+'%"></u><u style="left:'+(30/60*100)+'%"></u><u style="left:'+(40/60*100)+'%"></u></div>'+
      '<div class="fb-scale"><span>0%</span><span>25%</span><span>30%</span><span>40%</span><span>60%</span></div>'+
      '<div class="fb-msg '+msgs[lv][0]+'"><span>'+msgs[lv][1]+'</span><div>'+msgs[lv][2]+'</div></div>'}
  else h+='<div class="subtext" style="margin:10px 0 0;font-size:11px;line-height:1.6">A common guideline: keep rent or mortgage at 30% of your take-home income or less, ideally 25%. Above 40% your finances get very tight.</div>';
  el.innerHTML=h}
window.setRent=function(){var v=prompt('Your rent or mortgage each month',Q.rent||'');if(v===null)return;v=parseFloat(String(v).replace(/[^\d.]/g,''));if(!(v>=0))return;Q.rent=v;
  if(!(+Q.needsBudget>0)&&v>0)toast('Rent is part of your essentials. Set essentials in Spending.');sv2();renderHome()};
var _fb=renderFreeBar;renderFreeBar=function(){_fb();var el=document.getElementById('freeBar'),inc=+Q.baseIncome||0,r=+Q.rent||0;if(!el||!inc||!r)return;var p=r/inc;
  if(p>.3)el.insertAdjacentHTML('beforeend','<div class="subtext" style="margin:8px 0 0;font-size:10.5px;color:#f5b07a">Rent is '+Math.round(p*100)+'% of your income (guideline: 30% or less). It\u2019s the biggest reason free spending feels tight.</div>')};

/* show which card paid in the daily list */
var _tx=window.renderTxList;window.renderTxList=function(){_tx.apply(this,arguments);var box=document.getElementById('txList');if(!box)return;
  box.querySelectorAll('.tx-row').forEach(function(r){var btn=r.querySelector('[onclick^="cycleType"]');if(!btn)return;var id=(btn.getAttribute('onclick').match(/'([^']+)'/)||[])[1],t=Q.tx.filter(function(x){return x.id===id})[0];if(!t)return;
    var m=pmOf(t),meta=r.querySelector('.tx-meta');if(meta)meta.insertAdjacentHTML('beforeend',' · <button class="tx-pm" onclick="cyclePm(\''+id+'\')">'+(m?KIND[m.kind].ic+' '+E(m.name):'＋ paid with?')+'</button>')})};

var _home=window.renderHome;window.renderHome=function(){_home.apply(this,arguments);try{renderFreeBar();renderByMethod();renderCardDates();renderRent()}catch(e){console.error(e)}};
try{if(Q){methods();if(Q.level)renderHome()}}catch(e){}
})();
