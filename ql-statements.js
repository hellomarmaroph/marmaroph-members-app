/* Marmaroph · The Abundance Plan · statements
   Bank statements and credit card statements, as many as she likes at once.
   Each statement is tied to where the money came from (a bank account or a
   specific credit card), so every purchase lands on the right card.
   Card payments, refunds and transfers between her own accounts are left out,
   so nothing is counted twice. Everything is read on the phone. */
(function(){
if(typeof Q==='undefined')return;
var css=''+
'.st-k{font:700 8.5px Montserrat,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--gold,#d4ae5e);margin:16px 0 8px}'+
'.st-type{display:grid;grid-template-columns:1fr 1fr;gap:8px}.st-type button{padding:14px 8px;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:rgba(255,255,255,.8);font:600 12px Montserrat,sans-serif;cursor:pointer}'+
'.st-type button i{display:block;font-style:normal;font-size:22px;margin-bottom:4px}.st-type button.on{border-color:#d4ae5e;background:rgba(212,174,94,.14);color:#fff}'+
'.st-src{display:flex;flex-wrap:wrap;gap:6px}.st-src button{padding:9px 12px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:rgba(255,255,255,.8);font:600 11px Montserrat,sans-serif;cursor:pointer}'+
'.st-src button.on{border-color:#d4ae5e;background:rgba(212,174,94,.14);color:#fff}.st-src button.add{border-style:dashed;color:#f3dfa6}'+
'.st-list{margin-top:14px;display:flex;flex-direction:column;gap:8px}'+
'.st-it{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:12px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}'+
'.st-it .ic{width:34px;height:34px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:17px;background:rgba(212,174,94,.12)}'+
'.st-it .n{font-size:12px;color:#fff;word-break:break-word}.st-it .n small{display:block;font-size:10px;color:rgba(255,255,255,.5);margin-top:2px}'+
'.st-it .r{text-align:right;font-family:"Cormorant Garamond",serif;font-size:17px;color:#f3dfa6}.st-it .r button{display:block;margin-left:auto;background:none;border:none;color:rgba(255,255,255,.4);font-size:14px;cursor:pointer;padding:2px 0 0}'+
'.st-it select{margin-top:6px;width:100%;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.3);color:#fff;border:1px solid rgba(255,255,255,.15);font:500 11px Montserrat,sans-serif}'+
'.st-skip{margin-top:10px;padding:11px 13px;border-radius:14px;background:rgba(143,193,238,.07);border:1px solid rgba(143,193,238,.2);font-size:11px;line-height:1.6;color:rgba(255,255,255,.78)}'+
'.st-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}.st-sum div{padding:12px 6px;border-radius:14px;background:rgba(255,255,255,.04);text-align:center}.st-sum b{display:block;font-family:"Cormorant Garamond",serif;font-size:21px;color:#fff;font-weight:500}.st-sum small{font-size:8.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5)}'+
'.st-row{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:9px 2px;border-bottom:1px solid rgba(255,255,255,.06);font-size:11.5px;color:rgba(255,255,255,.85)}.st-row b{text-align:right;color:#f3dfa6;font-weight:600}.st-row small{grid-column:1/3;font-size:9.5px;color:rgba(255,255,255,.45)}';
var stl=document.createElement('style');stl.textContent=css;document.head.appendChild(stl);

function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function M(){return (Q&&Q.methods)||[{id:'cash',name:'Cash',kind:'cash'}]}
var IC={bank:'🏦',credit:'💳'};

/* ── the view ── */
var view=document.getElementById('v-import');if(!view)return;
var head=view.querySelector('.sec-lbl');if(head){head.textContent='STATEMENTS';var t=view.querySelector('.sec-title');if(t)t.textContent='Import your statements';var s=view.querySelector('.subtext');if(s)s.textContent='Bank statements and credit card statements · as many as you like · CSV or PDF'}
var drop=document.getElementById('importDrop'),fileIn=document.getElementById('importFile');
fileIn.setAttribute('multiple','');
var pick=document.createElement('div');pick.id='stPick';drop.parentNode.insertBefore(pick,drop);
var list=document.createElement('div');list.id='stList';drop.parentNode.insertBefore(list,drop.nextSibling);
drop.querySelector('.id-title').textContent='Tap to choose statements';drop.querySelector('.id-sub').textContent='You can pick several files at once';

var cur={type:'credit',pm:null},batch=[],queue=[],busy=null;
function credits(){return M().filter(function(m){return m.kind==='credit'})}
function banks(){return M().filter(function(m){return m.kind==='debit'})}
function srcOptions(type){return type==='credit'?credits():banks()}
function drawPick(){var opts=srcOptions(cur.type);if(cur.pm&&!opts.some(function(o){return o.id===cur.pm}))cur.pm=null;if(!cur.pm&&opts[0])cur.pm=opts[0].id;
  pick.innerHTML='<div class="st-k">1 · What kind of statement?</div><div class="st-type"><button data-t="credit" class="'+(cur.type==='credit'?'on':'')+'"><i>💳</i>Credit card</button><button data-t="bank" class="'+(cur.type==='bank'?'on':'')+'"><i>🏦</i>Bank account</button></div>'+
    '<div class="st-k">2 · '+(cur.type==='credit'?'Which card?':'Which account?')+'</div><div class="st-src">'+opts.map(function(o){return '<button data-id="'+o.id+'" class="'+(o.id===cur.pm?'on':'')+'">'+(cur.type==='credit'?'💳 ':'🏧 ')+E(o.name)+'</button>'}).join('')+
    (cur.type==='bank'?'<button data-id="" class="'+(!cur.pm?'on':'')+'">🏦 My bank account</button>':'')+'<button class="add" data-add="1">＋ '+(cur.type==='credit'?'Add a card':'Add an account')+'</button></div>'+
    '<div class="st-k">3 · Choose the file'+(batch.length?' (you can add more)':'')+'</div>';
  pick.querySelectorAll('.st-type button').forEach(function(b){b.onclick=function(){cur.type=b.getAttribute('data-t');cur.pm=null;drawPick()}});
  pick.querySelectorAll('.st-src button').forEach(function(b){b.onclick=function(){if(b.getAttribute('data-add')){if(window.openPm){openPm(null,function(id){cur.pm=id;drawPick()});setTimeout(function(){var k=document.querySelector('#pmBg .seg button[data-k="'+(cur.type==='credit'?'credit':'debit')+'"]');if(k)k.click()},60)}return}cur.pm=b.getAttribute('data-id')||null;drawPick()}})}

/* ── reading several files, one after the other ── */
window.handleImportFile=function(input){var fs=[].slice.call(input.files||[]);input.value='';if(!fs.length)return;
  fs.forEach(function(f){var seen=(Q.stmts||[]).filter(function(x){return x.name===f.name&&x.size===f.size})[0];
    if(seen){batch.push({name:f.name,type:cur.type,pm:cur.pm,rows:[],err:'already imported on '+seen.on+' ('+seen.n+' purchases)',size:f.size});drawList();return}
    queue.push({file:f,type:cur.type,pm:cur.pm})});next()};
function next(){window._pdfMeta=null;if(busy||!queue.length){if(!busy)window._stCard=false;return}busy=queue.shift();window._stCard=busy.type==='credit';importedExpenses=[];processImportFile(busy.file)}
var _status=window.setImportStatus;window.setImportStatus=function(msg,cls){_status(msg,cls);if(busy&&cls==='is-err'){batch.push({name:busy.file.name,type:busy.type,pm:busy.pm,rows:[],err:msg});busy=null;drawList();next()}};
window.renderImportPreview=function(){if(busy){batch.push({name:busy.file.name,size:busy.file.size,type:busy.type,pm:busy.pm,rows:(importedExpenses||[]).slice(),meta:/\.pdf$/i.test(busy.file.name)?window._pdfMeta:null});window._pdfMeta=null;busy=null}
  _status('','');drawList();next()};

/* what to leave out so nothing counts twice */
var CARD_SKIP=/(payment (received|thank)|thank you|paid by|autopay|auto pay|direct debit received|refund|reversal|cashback|cash back|credit adjust|card payment|payment - thank)/i;
var BANK_SKIP=/(credit ?card|cc payment|card payment|visa payment|mastercard payment|card bill|transfer to card|own account|own acct|between accounts|to savings|salary|payroll|interest credit|atm deposit|cheque deposit)/i;
function classify(st){var keep=[],skip=[];st.rows.forEach(function(r){var d=String(r.desc||'');
  if(st.type==='credit'&&CARD_SKIP.test(d))skip.push({r:r,why:'card payment or refund'});
  else if(st.type==='bank'&&BANK_SKIP.test(d))skip.push({r:r,why:/credit|card|visa|master/i.test(d)?'credit card bill (its purchases come from the card statement)':'transfer or income'});
  else keep.push(r)});return {keep:keep,skip:skip}}

/* dates: day/month first unless it can only be month/day, or she uses US dollars */
/* day/month or month/day: decided from the statement itself (a 13+ in either place settles it); day/month when it can't tell */
function fmtOf(st){if(st.fmt)return st.fmt;var dm=0,md=0;st.rows.forEach(function(r){var m=String(r.dt||'').match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-]\d{2,4}/);if(m){if(+m[1]>12)dm++;if(+m[2]>12)md++}});st.fmt=md>dm?'md':'dm';return st.fmt}
function sDate(s,fmt){s=String(s||'').trim();var m=s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+'-'+pad(m[2])+'-'+pad(m[3]);
  m=s.match(/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/);if(m){var a=+m[1],b=+m[2],y=+m[3];if(y<100)y+=2000;var d,mo;
    if(a>12){d=a;mo=b}else if(b>12){d=b;mo=a}else if(fmt==='md'){mo=a;d=b}else{d=a;mo=b}return y+'-'+pad(mo)+'-'+pad(d)}
  return walletDate(s)}

function stName(st){if(!st.pm)return st.type==='credit'?'Credit card':'My bank account';var m=M().filter(function(x){return x.id===st.pm})[0];return m?m.name:'Card'}
function drawList(){var all=[],skipN=0,skipAmt=0,reasons={};
  var h='';if(batch.length)h+='<div class="st-k">Your statements</div><div class="st-list">'+batch.map(function(st,i){var c=classify(st),tot=c.keep.reduce(function(s,r){return s+r.amt},0);
    c.keep.forEach(function(r){all.push({r:r,st:st})});c.skip.forEach(function(x){skipN++;skipAmt+=x.r.amt;reasons[x.why]=1});
    var opts=srcOptions(st.type);
    return '<div class="st-it"><div class="ic">'+IC[st.type]+'</div><div class="n">'+E(st.name)+'<small>'+(st.err?(/already imported/.test(st.err)?'✓ '+st.err+' · nothing to add':'⚠️ couldn\u2019t read this file'):c.keep.length+' purchases'+(c.skip.length?' · '+c.skip.length+' left out':''))+'</small>'+
      '<select data-i="'+i+'">'+(st.type==='bank'?'<option value="">🏦 My bank account</option>':'')+opts.map(function(o){return '<option value="'+o.id+'"'+(o.id===st.pm?' selected':'')+'>'+(st.type==='credit'?'💳 ':'🏧 ')+E(o.name)+'</option>'}).join('')+(st.type==='credit'&&!opts.length?'<option value="">💳 Credit card</option>':'')+'</select></div>'+
      '<div class="r">'+money(tot)+'<button data-x="'+i+'" aria-label="Remove">✕</button></div></div>'}).join('')+'</div>';
  if(all.length){var tot=all.reduce(function(s,x){return s+x.r.amt},0),cards=batch.filter(function(b){return b.type==='credit'}).length;
    h+='<div class="st-sum"><div><b>'+batch.length+'</b><small>statements</small></div><div><b>'+all.length+'</b><small>purchases</small></div><div><b>'+money(tot)+'</b><small>total</small></div></div>';
    if(skipN)h+='<div class="st-skip">✦ '+skipN+' line'+(skipN>1?'s':'')+' left out ('+money(skipAmt)+'): '+Object.keys(reasons).join(', ')+'. That way nothing is counted twice.</div>';
    h+='<div class="st-k">Preview</div>'+all.slice(0,25).map(function(x){return '<div class="st-row"><span>'+E(x.r.desc)+'</span><b>'+money(x.r.amt)+'</b><small>'+sDate(x.r.dt,fmtOf(x.st))+' · '+IC[x.st.type]+' '+E(stName(x.st))+'</small></div>'}).join('')+
      (all.length>25?'<div class="subtext" style="text-align:center;font-size:10px;margin-top:6px">+'+(all.length-25)+' more</div>':'');
    if(cards&&!batch.some(function(b){return b.type==='bank'}))h+='<div class="subtext" style="font-size:10.5px;margin-top:10px">Tip: add your bank statement too, for debit card and cash spending.</div>'}
  else if(batch.length)h+=batch.every(function(b){return /already imported/.test(b.err||'')})?'<div class="st-skip">✓ Already in your plan. Nothing new to add: only add a statement when a new month arrives.</div>':'<div class="st-skip">No purchases found yet. Try the CSV version of the statement if the PDF can\u2019t be read.</div>';
  list.innerHTML=h;document.getElementById('importPreview').innerHTML='';
  document.getElementById('importActions').style.display=all.length?'block':'none';
  var btn=document.querySelector('#importActions .btn');if(btn)btn.textContent='Add '+all.length+' purchases to my sort ✦';
  list.querySelectorAll('select').forEach(function(s){s.onchange=function(){batch[+s.getAttribute('data-i')].pm=s.value||null;drawList()}});
  list.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){batch.splice(+b.getAttribute('data-x'),1);drawList()}})}

/* ── adding them: tied to the card, and not duplicating purchases already caught ── */
window.importToSort=function(){var start=window.trackStart?trackStart():'',have={},seen={},n=0,dup=0;
  /* lines already brought in from a statement are skipped when the same statement comes back */
  Q.tx.forEach(function(t){if(t.src!=='bank'&&t.src!=='card')return;var k=t.date+'|'+String(t.desc).toLowerCase()+'|'+t.amt;have[k]=(have[k]||0)+1});
  /* what she logged herself, waiting to be matched */
  var logged=Q.tx.filter(function(t){return (!t.src||t.src==='manual'||t.src==='wallet'||t.src==='ritual')&&!t.matched}).map(function(t){return {t:t,used:false}});
  var matched=[],missed=[],baseline=[],from='',to='',pms={},names=[];
  batch.forEach(function(st){if(st.err)return;var fm=fmtOf(st),m=st.pm?M().filter(function(x){return x.id===st.pm})[0]:null;if(m)pms[m.id]=1;var cnt=0,ds=[];
    classify(st).keep.forEach(function(r){var d=sDate(r.dt,fm),k=d+'|'+String(r.desc).toLowerCase()+'|'+r.amt;seen[k]=(seen[k]||0)+1;if(seen[k]<=(have[k]||0)){dup++;return}
      ds.push(d);if(!from||d<from)from=d;if(!to||d>to)to=d;cnt++;
      var tracking=start&&d>=start;
      if(tracking){var c=logged.filter(function(x){return !x.used&&Math.abs(x.t.amt-r.amt)<=Math.max(.01,r.amt*.005)&&Math.abs(new Date(x.t.date)-new Date(d))<=3*864e5&&(!x.t.pm||!m||x.t.pm===m.id)})[0];
        if(c){c.used=true;c.t.matched=st.name;if(!c.t.pm&&m){c.t.pm=m.id;c.t.method=m.kind==='cash'?'cash':'card'}matched.push(c.t);return}}
      var t={id:uid(),date:d,desc:r.desc,amt:r.amt,src:st.type==='credit'?'card':'bank',type:null,pm:m?m.id:undefined,method:'card',stmt:st.name,fx:r.fx||undefined};
      if(tracking){t.missed=true;missed.push(t)}else{t.baseline=true;baseline.push(t)}Q.tx.push(t);n++});
    if(cnt){ds.sort();names.push(st.name);Q.stmts=Q.stmts||[];Q.stmts.push({name:st.name,size:st.size,pm:st.pm,type:st.type,on:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),n:cnt,from:ds[0],to:ds[ds.length-1]})}});
  Q.stmts=(Q.stmts||[]).slice(-60);
  /* each card statement updates its card: total due, minimum, statement and payment dates (the newest wins) */
  var bills=[];batch.forEach(function(st){if(st.type!=='credit'||!st.pm||!st.meta||!window.setBill)return;var m=M().filter(function(x){return x.id===st.pm})[0];if(m&&setBill(m,st.meta))bills.push({name:m.name,b:m.lastBill})});
  /* logged in the same period on the same cards, but not on any statement: cash, another card, or not posted yet */
  var notOn=start&&to>=start?logged.filter(function(x){var t=x.t;return !x.used&&t.date>=from&&t.date<=to&&t.date>=start&&(!t.pm||pms[t.pm])}).map(function(x){return x.t}):[];
  sv();batch=[];queue=[];drawList();
  if(window.qlMatchReport&&from)qlMatchReport({bills:bills,from:from,to:to,start:start,matched:matched,missed:missed,baseline:baseline,notOn:notOn,dup:dup,names:names});
  else{goHome();setTimeout(function(){if(window.apJump)apJump('spend','freeBar');toast(n+' purchases added ✦ Your plan and month are updated')},200)}};
/* from the card form: open with this card's statements already loading */
window.stImportFiles=function(fs,type,pm){showView('v-import');cur.type=type;cur.pm=pm;drawPick();fs.forEach(function(f){queue.push({file:f,type:type,pm:pm})});next();
  try{document.getElementById('stList').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}};
/* every time the view opens, start fresh */
var _show=window.showView;window.showView=function(id){_show.apply(this,arguments);if(id==='v-import'){drawPick();drawList()}};
drawPick();
})();
