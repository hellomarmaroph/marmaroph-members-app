/* Marmaroph · money that moves is not spending.
   Every caught payment asks "What was this?": an expense, paying a card or debt, investing,
   savings, or moving money between your own accounts. Transfers are recognised from the
   notification, never counted as spending, and update the debt, investment or savings they went to. */
(function(){
if(!window.catchSpend)return;
var KIND={exp:['Expense','✦'],pay:['Pay a card or debt','◈'],inv:['Invest','↗'],sav:['Savings','◎'],own:['Between my accounts','⇄']};
var RX={inv:/\b(invest\w*|brokerage|broker|sarwa|ibkr|interactive brokers|etoro|e toro|stake|baraka|wahed|trading ?212|vanguard|fidelity|robinhood|schwab|portfolio|shares|stocks?|etf|index fund|crypto|binance|coinbase)\b/i,
 pay:/\b(credit ?card payment|card payment|payment to (?:your )?card|cc payment|card bill|bill payment|repayment|loan payment|installment|instalment|emi|tabby|tamara|postpay|pay(?:ment)? towards)\b/i,
 sav:/\b(savings?|saver|term deposit|fixed deposit|goal account|vault|pot)\b/i,
 own:/\b(transfer\w*|transferred|sent to|send money|own account|between (?:your |my )?accounts|moved|fund transfer|IBAN|virement|transferencia)\b/i};
function guess(txt){var t=String(txt||'');if(RX.inv.test(t))return 'inv';if(RX.pay.test(t))return 'pay';if(RX.sav.test(t)&&RX.own.test(t))return 'sav';if(RX.own.test(t))return 'own';return null}
function E(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
/* the notification text decides the first guess */
var _p=window.qlParseSpend;if(_p)window.qlParseSpend=function(txt){var r=_p.apply(this,arguments);if(r&&!r.income){var g=guess(txt);if(g)r.move=g}return r};

var css='.mv-k{display:flex;gap:6px;overflow-x:auto;margin:12px -4px 2px;padding:2px 4px 6px;scrollbar-width:none}.mv-k::-webkit-scrollbar{display:none}'+
 '.mv-k button{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:9px 12px;border-radius:22px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#fff;font:600 11px Montserrat,sans-serif;cursor:pointer;transition:all .25s}'+
 '.mv-k button i{font-style:normal;color:#f3dfa6}.mv-k button.on{background:linear-gradient(135deg,#f6e3ad,#c9a24c);border-color:transparent;color:#0b1233}.mv-k button.on i{color:#0b1233}'+
 '.mv-lbl{font:700 9px Montserrat,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#d9c389;margin-top:10px;text-align:left}'+
 '#mvBox{margin-top:10px;text-align:left;animation:mvIn .35s both}@keyframes mvIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}'+
 '.mv-t{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:19px;color:#fff;margin:2px 0 10px;text-align:center}'+
 '.mv-to{display:flex;flex-wrap:wrap;gap:6px}.mv-to button{padding:9px 12px;border-radius:14px;border:1px solid rgba(246,227,173,.25);background:rgba(246,227,173,.05);color:#fff;font:500 11.5px Montserrat,sans-serif;cursor:pointer;text-align:left}.mv-to button small{display:block;font-size:9.5px;color:rgba(255,255,255,.5)}.mv-to button.on{border-color:#f3dfa6;background:rgba(246,227,173,.18)}'+
 '.mv-new{width:100%;margin-top:8px}.mv-save{width:100%;margin-top:12px;padding:15px;border-radius:18px;border:none;background:linear-gradient(135deg,#f6e3ad,#c9a24c);color:#0b1233;font:700 12.5px Montserrat,sans-serif;cursor:pointer;box-shadow:0 14px 30px -14px rgba(246,227,173,.6)}'+
 '.mv-note{font-size:10.5px;line-height:1.5;color:rgba(255,255,255,.55);margin-top:8px;text-align:center}'+
 '.cs.mv-on .cs-q,.cs.mv-on .cs-btns,.cs.mv-on .cs-later:not(.mv-keep),.cs.mv-on #csPay,.cs.mv-on #csSub,.cs.mv-on #csNeedNote,.cs.mv-on .cs-pay{display:none!important}'+
 '.mv-list{margin-top:18px}.mv-row{display:grid;grid-template-columns:30px 1fr auto 24px;gap:10px;align-items:center;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);margin-top:6px}'+
 '.mv-row .o{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(159,196,234,.12);color:#9fc4ea;font-size:14px}.mv-row b{display:block;font-size:12.5px;color:#fff;font-weight:600}.mv-row small{display:block;font-size:10px;color:rgba(255,255,255,.5)}.mv-row .a{font-size:12.5px;color:#9fc4ea;font-weight:600;white-space:nowrap}'+
 '.mv-row .x{background:none;border:none;color:rgba(255,255,255,.35);font-size:14px;cursor:pointer}.tx-mv{flex:0 0 22px;width:22px;height:22px;padding:0;background:none;border:1px solid rgba(159,196,234,.3);color:#9fc4ea;border-radius:50%;font-size:10px;line-height:20px;cursor:pointer;margin-left:2px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var kind='exp',to=null,mvDate=null,fromTx=null;
function targets(k){var L=[];
  if(k==='pay'){(Q.methods||[]).forEach(function(m){if(m.kind==='credit')L.push({id:'m:'+m.id,n:m.name,s:'credit card'})});(Q.debts||[]).forEach(function(d,i){if(+d.balance>0)L.push({id:'d:'+i,n:d.name,s:money(d.balance)+' left'})})}
  if(k==='inv')(Q.investments||[]).forEach(function(v,i){L.push({id:'i:'+i,n:v.name||'Investment',s:money(+v.amount||0)})});
  if(k==='sav')(Q.deposits||[]).forEach(function(d,i){L.push({id:'s:'+i,n:d.name||'Savings',s:money(+d.amount||0)})});
  return L}
function paint(){var box=document.querySelector('#csBg .cs');if(!box)return;var row=document.getElementById('mvK');
  if(!row){box.querySelector('.cs-amt').insertAdjacentHTML('afterend','<div class="mv-lbl">What was this?</div><div class="mv-k" id="mvK"></div>');row=document.getElementById('mvK')}
  row.innerHTML=Object.keys(KIND).map(function(k){return '<button type="button" class="'+(k===kind?'on':'')+'" onclick="mvKind(\''+k+'\')"><i>'+KIND[k][1]+'</i>'+KIND[k][0]+'</button>'}).join('');
  box.classList.toggle('mv-on',kind!=='exp');var old=document.getElementById('mvBox');if(old)old.remove();
  var ks=box.querySelector('#csK');if(ks)ks.textContent=kind==='exp'?(document.getElementById('csAmt').value?'✦ Just spent · caught for you':'✦ Add what you spent'):'⇄ Money moved · not spending';
  if(kind==='exp')return;
  var T=targets(kind),q={pay:'Which card or debt did you pay?',inv:'Where did you invest it?',sav:'Which savings did it go to?',own:'Moved between your own accounts'}[kind];
  if(to&&!T.some(function(t){return t.id===to}))to=null;if(!to&&T.length===1)to=T[0].id;if(!to){var hay=(rawText()+' '+((document.getElementById('csMer')||{}).value||'')).toLowerCase();T.forEach(function(t){var w=String(t.n).toLowerCase().split(/\s+/)[0];if(!to&&w.length>2&&hay.indexOf(w)>=0)to=t.id})}
  var h='<div id="mvBox"><div class="mv-t">'+q+'</div>';
  if(T.length)h+='<div class="mv-to">'+T.map(function(t){return '<button type="button" class="'+(t.id===to?'on':'')+'" onclick="mvTo(\''+t.id+'\')">'+E(t.n)+'<small>'+E(t.s)+'</small></button>'}).join('')+'</div>';
  if(kind==='inv'||kind==='sav')h+='<input class="cs-m mv-new" id="mvNew" placeholder="'+(T.length?'Or a new one: name it':'Name it, e.g. '+(kind==='inv'?'Sarwa, index fund':'Emergency fund'))+'" oninput="mvTo(null,true)">';
  if(kind==='pay'&&!T.length)h+='<div class="mv-note">Add your cards and debts in the plan, and they\u2019ll show here.</div>';
  h+='<button class="mv-save" onclick="mvSave()">Save · '+KIND[kind][0]+'</button><div class="mv-note">'+({pay:'Not spending: your purchases on the card already count. A debt balance goes down.',inv:'Not spending: it adds to your investments and your wealth.',sav:'Not spending: it adds to your savings.',own:'Not spending: your money just changed place.'}[kind])+'</div></div>';
  box.querySelector('#mvK').insertAdjacentHTML('afterend',h)}
window.mvKind=function(k){kind=k;to=null;paint()};
window.mvTo=function(id,typed){if(typed){to=null;document.querySelectorAll('.mv-to button').forEach(function(b){b.classList.remove('on')});return}to=id;paint()};
window.mvSave=function(){var a=parseFloat(document.getElementById('csAmt').value);if(!(a>0)){document.getElementById('csAmt').focus();return}
  var nm=(document.getElementById('mvNew')||{}).value,label='',T=targets(kind);nm=nm&&nm.trim();
  if(T.length&&!to&&!nm&&kind!=='own'){toast(kind==='pay'?'Choose the card or debt':'Choose where it went, or name a new one');return}
  if(to){var p=to.split(':'),i=+p[1];
    if(p[0]==='d'){var d=Q.debts[i];d.balance=Math.max(0,Math.round(((+d.balance||0)-a)*100)/100);label=d.name}
    if(p[0]==='m'){var m=(Q.methods||[]).filter(function(x){return x.id===p[1]})[0];label=m?m.name:'Card'}
    if(p[0]==='i'&&!nm){var v=Q.investments[i];v.amount=(+v.amount||0)+(v.joint?a*100/Math.max(1,+v.share||50):a);label=v.name||'Investment'}
    if(p[0]==='s'&&!nm){var s=Q.deposits[i];s.amount=(+s.amount||0)+a;label=s.name||'Savings'}}
  if(nm&&kind==='inv'){Q.investments=Q.investments||[];Q.investments.push({name:nm,amount:a,type:'other'});label=nm}
  if(nm&&kind==='sav'){Q.deposits=Q.deposits||[];Q.deposits.push({name:nm,amount:a,rate:0,maturity:''});label=nm}
  if(!label)label=kind==='inv'?'Investments':kind==='sav'?'Savings':kind==='own'?'Your accounts':'Payment';
  Q.moves=Q.moves||[];Q.moves.push({id:'mv'+Date.now().toString(36),date:mvDate||todayISO(),amt:a,kind:kind,to:label,ref:to||'',desc:(document.getElementById('csMer').value||'').trim()});
  fromTx=null;sv();csClose();try{renderHome()}catch(e){}
  toast({pay:'Paid '+label+' ✦ not spending',inv:'Invested in '+label+' ✦',sav:'Saved to '+label+' ✦',own:'Moved between your accounts ✦'}[kind])};
function rawText(){try{var q=new URLSearchParams(window._qsRaw||'');return [q.get('sms'),q.get('title'),q.get('text'),q.get('m')].filter(Boolean).join(' ')}catch(e){return ''}}
var _cs=window.catchSpend;window.catchSpend=function(p,src){if(p&&!p.move&&src&&src!=='manual'){var g=guess(rawText()+' '+(p.desc||''));if(g)p.move=g}if(p&&p.desc)p.desc=String(p.desc).replace(/\s*\b(completed|complete|successful(ly)?|processed|done|confirmed|has been|was)\b.*$/i,'').trim()||p.desc;kind=(p&&p.move)||'exp';to=null;mvDate=(p&&p.date)||null;_cs.apply(this,arguments);try{paint()}catch(e){console.error(e)}};
/* an expense logged by mistake becomes a transfer */
window.mvFromTx=function(id){var t=(Q.tx||[]).filter(function(x){return x.id===id})[0];if(!t)return;
  Q.tx=Q.tx.filter(function(x){return x.id!==id});Q.txDel=Q.txDel||{};Q.txDel[id]=1;sv();
  catchSpend({amt:t.amt,desc:t.desc,move:guess(t.desc)||'own',date:t.date},'manual');try{renderHome()}catch(e){}};
window.mvUndo=function(id){var M=Q.moves||[],m=M.filter(function(x){return x.id===id})[0];if(!m||!confirm('Remove this transfer?'))return;
  var p=(m.ref||'').split(':'),i=+p[1];
  if(p[0]==='d'&&Q.debts[i])Q.debts[i].balance=(+Q.debts[i].balance||0)+m.amt;
  if(p[0]==='i'&&Q.investments[i]){var v=Q.investments[i];v.amount=Math.max(0,(+v.amount||0)-(v.joint?m.amt*100/Math.max(1,+v.share||50):m.amt))}
  if(p[0]==='s'&&Q.deposits[i])Q.deposits[i].amount=Math.max(0,(+Q.deposits[i].amount||0)-m.amt);
  Q.moves=M.filter(function(x){return x.id!==id});sv();renderHome()};
/* the daily list: a ⇄ on each expense, and this month's transfers below */
var _r=window.renderTxList;window.renderTxList=function(){_r.apply(this,arguments);var el=document.getElementById('txList');if(!el)return;
  el.querySelectorAll('.tx-row').forEach(function(row){var x=row.querySelector('.x-btn');if(!x||row.querySelector('.tx-mv'))return;var m=/delTx\('([^']+)'\)/.exec(x.getAttribute('onclick')||'');if(!m)return;
    x.insertAdjacentHTML('beforebegin','<button class="tx-mv" title="This was a transfer, not spending" aria-label="Mark as transfer" onclick="mvFromTx(\''+m[1]+'\')">⇄</button>')});
  var mk=window._txMk||monthKey(),M=(Q.moves||[]).filter(function(m){return (m.date||'').slice(0,7)===mk}).sort(function(a,b){return a.date<b.date?1:-1});if(!M.length)return;
  var tot=M.reduce(function(s,m){return s+m.amt},0);
  el.insertAdjacentHTML('beforeend','<div class="mv-list"><div class="flbl" style="margin:0 4px 4px;color:#9fc4ea">⇄ Money moved · not spending · '+money(tot)+'</div>'+M.map(function(m){
    return '<div class="mv-row"><span class="o">'+KIND[m.kind][1]+'</span><div><b>'+E(m.to)+'</b><small>'+KIND[m.kind][0]+' · '+fmtDate(m.date)+'</small></div><span class="a">'+money(m.amt,true)+'</span><button class="x" onclick="mvUndo(\''+m.id+'\')" aria-label="Remove">✕</button></div>'}).join('')+'</div>')};
/* a statement line that is a transfer you already saved never comes back as spending */
var _imp=window.importToSort;if(_imp)window.importToSort=function(){var before={};(Q.tx||[]).forEach(function(t){before[t.id]=1});var r=_imp.apply(this,arguments);
  var M=Q.moves||[];if(M.length){var drop=0;Q.tx=Q.tx.filter(function(t){if(before[t.id])return true;var hit=M.some(function(m){return Math.abs(m.amt-t.amt)<=Math.max(.01,m.amt*.005)&&Math.abs(new Date(m.date)-new Date(t.date))<=3*864e5});if(hit)drop++;return !hit});if(drop){sv();try{renderHome()}catch(e){}}}
  return r};
})();
