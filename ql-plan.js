/* Marmaroph · Quiet Abundance "Build my plan".
   Turns the member's level and numbers into a plan with an end date, and the
   ritual lasts as long as the plan: Level 1 debt-free date, Level 2 cushion
   date, Level 3 dream date (5 years at most), Level 4 a year of practice
   toward her freedom number. Saves the numbers to The Abundance Plan (ql_v2), so
   wallet sync and bank statements keep tracking them.
   QLPlan.render(el, level, plan, onSave) · QLPlan.sim(...) · QLPlan.recalc(level) */
(function(){
  var css=''+
  '.qp-f{text-align:left}.qp-f .pf-k{font:700 8.5px Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--gold-soft,#d9c389);margin:16px 0 8px}'+
  '.pf-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
  '.pf-in{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:400 14px Montserrat,sans-serif}'+
  '.pf-in::placeholder{color:rgba(255,255,255,.35)}.pf-lb{font-size:10px;color:rgba(255,255,255,.55);margin:0 0 5px 2px;display:block}'+
  'select.pf-in{appearance:none;-webkit-appearance:none}'+
  '.pf-hint{font-size:10.5px;color:rgba(255,255,255,.45);line-height:1.5;margin-top:6px}'+
  '.pf-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}'+
  '.pf-b{padding:10px 8px;border-radius:12px;border:1px solid rgba(212,179,102,.4);background:rgba(212,179,102,.08);color:#f3dfa6;font:600 10.5px Montserrat,sans-serif;cursor:pointer}'+
  '.pf-debt{display:grid;grid-template-columns:1.3fr 1fr;gap:6px;padding:10px;border-radius:14px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);margin-bottom:8px;position:relative}'+
  '.pf-debt .x{position:absolute;top:-8px;right:-6px;width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:#141a40;color:rgba(255,255,255,.6);font-size:12px;cursor:pointer;line-height:1}'+
  '.pf-add{width:100%;padding:10px;border-radius:12px;border:1px dashed rgba(212,179,102,.45);background:none;color:#f3dfa6;font:600 11px Montserrat,sans-serif;cursor:pointer}'+
  '.pf-seg{display:flex;gap:6px}.pf-seg button{flex:1;padding:10px 6px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:rgba(255,255,255,.7);font:600 10.5px Montserrat,sans-serif;cursor:pointer;line-height:1.3}'+
  '.pf-seg button small{display:block;font-weight:400;font-size:9px;color:rgba(255,255,255,.45)}.pf-seg button.on{border-color:#d4b366;background:rgba(212,179,102,.15);color:#fff}'+
  '.pf-sl{display:flex;justify-content:space-between;font-size:11px;color:rgba(255,255,255,.6);margin:12px 0 2px}.pf-sl b{color:#fff;font-size:13px}'+
  '.qp-f input[type=range]{width:100%;accent-color:#d4b366}'+
  '.pf-res{margin-top:16px;padding:16px 14px;border-radius:18px;text-align:center;background:linear-gradient(160deg,rgba(212,179,102,.16),rgba(9,14,42,.6));border:1px solid rgba(212,179,102,.45)}'+
  '.pf-res .k{font:700 8.5px Montserrat,sans-serif;letter-spacing:.24em;color:var(--gold-soft,#d9c389)}'+
  '.pf-res .big{font-family:"Cormorant Garamond",serif;font-size:34px;color:#f3dfa6;line-height:1.05;margin:6px 0 2px}'+
  '.pf-res .sub{font-size:11.5px;color:rgba(255,255,255,.7);line-height:1.5}'+
  '.pf-res .warn{margin-top:8px;font-size:11px;color:#e59a6e;line-height:1.5}'+
  '.pf-chart{width:100%;height:90px;margin:12px 0 4px}'+
  '.pf-order{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}.pf-order span{font-size:9.5px;padding:5px 9px;border-radius:12px;background:rgba(255,255,255,.06);color:rgba(255,255,255,.75)}.pf-order span b{color:#7ee0a0}'+
  '.pf-len{margin-top:12px;padding:10px;border-radius:12px;background:rgba(126,224,160,.07);border:1px solid rgba(126,224,160,.25);font-size:11.5px;color:rgba(255,255,255,.82);line-height:1.5}'+
  '.pf-len b{color:#7ee0a0}'+
  '.pf-save{width:100%;margin-top:14px}'+
  '.pf-sc{margin-top:14px;text-align:left}.pf-sc .pf-k{margin-top:0}'+
  '.sc-i{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:11px 12px;border-radius:14px;background:rgba(126,224,160,.06);border:1px solid rgba(126,224,160,.22);margin-bottom:7px}'+
  '.sc-i .ic{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;background:rgba(126,224,160,.12)}'+
  '.sc-i .tx{font-size:11.5px;color:#fff;line-height:1.4}.sc-i .tx small{display:block;font-size:10px;color:rgba(255,255,255,.55)}.sc-i .tx b{color:#7ee0a0}'+
  '.sc-i button{padding:7px 11px;border-radius:14px;border:1px solid rgba(126,224,160,.5);background:rgba(126,224,160,.12);color:#c9f5d9;font:600 10px Montserrat,sans-serif;cursor:pointer;white-space:nowrap}'+
  '.sc-i.on{background:rgba(212,179,102,.1);border-color:rgba(212,179,102,.45)}.sc-i.on button{border-color:rgba(255,255,255,.25);background:none;color:rgba(255,255,255,.6)}'+
  '.pf-sum{text-align:center}.pf-sum .big{font-family:"Cormorant Garamond",serif;font-size:30px;color:#f3dfa6;line-height:1.1;margin:4px 0}'+
  '.pf-sum .sub{font-size:11.5px;color:rgba(255,255,255,.65);line-height:1.6}'+
  '.pf-edit{margin-top:10px;background:none;border:none;color:rgba(255,255,255,.5);font-size:11px;text-decoration:underline;cursor:pointer;font-family:inherit}';

  var CURS=['US$ ','C$ ','AED ','€','£','A$ ','COP ','MXN ','SAR ','₹'];
  function ql(){try{return JSON.parse(localStorage.getItem('ql_v2')||'null')}catch(e){return null}}
  function blank(){return{v:2,level:0,cur:'$',baseIncome:0,income:{},tx:[],debts:[],paid:{},cushionMonths:6,deposits:[],saved:{},goal:null,longGoal:null,investments:[],walletSeen:{},reviewed:{},history:[],lastLevelUp:0,saveRate:10,autoSaved:{},autoStart:''}}
  function fmt(n,c){n=Math.round(n||0);return (c||'$')+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
  function addMonths(m){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()+m);return d.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}
  function ym(m){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()+m);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  /* spending the ledger already knows: last full month, else this month */
  /* inside The Abundance Plan: move to the right tab; from the ritual: open the plan at that tab */
  function goAct(a){if(window.apTab&&document.getElementById('v-home')&&typeof showView==='function'){if(a==='import')showView('v-import');else{showView('v-home');if(window.apJump)apJump('spend','freeBar');else apTab('spend')}return}
    if(window.openTool)openTool('finance','The Abundance Plan',a==='import'?'#import':'#wallet')}
  function ledgerSpend(q){if(!q||!q.tx||!q.tx.length)return 0;var by={};q.tx.forEach(function(t){var k=(t.date||'').slice(0,7);if(k)by[k]=(by[k]||0)+(+t.amt||0)});
    var ks=Object.keys(by).sort();if(!ks.length)return 0;var now=new Date(),cur=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');var k=ks.filter(function(x){return x<cur}).pop()||ks.pop();return Math.round(by[k])}

  function ledgerCat(q,type){if(!q||!q.tx||!q.tx.length)return 0;var by={};q.tx.forEach(function(t){if(t.type!==type)return;var k=(t.date||'').slice(0,7);if(k)by[k]=(by[k]||0)+(+t.amt||0)});
    var ks=Object.keys(by).sort();if(!ks.length)return 0;var now=new Date(),cur=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');var k=ks.filter(function(x){return x<cur}).pop()||ks.pop();return Math.round(by[k])}
  /* months to clear debts paying `monthly` in total; avalanche or snowball */
  function simDebts(debts,monthly,method,lump){
    var ds=debts.filter(function(d){return d.balance>0}).map(function(d){return{n:d.name,b:+d.balance,r:(+d.rate||0)/1200,m:+d.minPay||0,done:0}});
    if(lump>0){var lo=ds.slice().sort(function(a,b){return b.r-a.r});for(var li=0;li<lo.length&&lump>0;li++){var pl=Math.min(lo[li].b,lump);lo[li].b-=pl;lump-=pl}}
    var tot=[],interest=0,m=0,start=ds.reduce(function(s,d){return s+d.b},0);tot.push(start);
    if(!ds.length)return{months:0,interest:0,order:[],tot:tot,ok:true};
    while(m<600){
      var left=ds.filter(function(d){return d.b>0.005});if(!left.length)break;m++;
      left.forEach(function(d){var i=d.b*d.r;d.b+=i;interest+=i});
      var budget=monthly;
      left.forEach(function(d){var p=Math.min(d.b,d.m);d.b-=p;budget-=p});
      if(budget<0)budget=0;
      var ord=left.slice().sort(method==='snowball'?function(a,b){return a.b-b.b}:function(a,b){return b.r-a.r||a.b-b.b});
      for(var k=0;k<ord.length&&budget>0.005;k++){var p2=Math.min(ord[k].b,budget);ord[k].b-=p2;budget-=p2}
      ds.forEach(function(d){if(d.b<=0.005&&!d.done)d.done=m});
      tot.push(ds.reduce(function(s,d){return s+Math.max(0,d.b)},0));
      if(m>24&&tot[m]>=tot[m-12])return{months:Infinity,interest:interest,order:[],tot:tot,ok:false};
    }
    var order=ds.slice().sort(function(a,b){return (a.done||999)-(b.done||999)}).map(function(d){return{name:d.n,month:d.done}});
    return{months:m>=600?Infinity:m,interest:interest,order:order,tot:tot,ok:m<600};
  }
  function monthsToTarget(have,target,monthly,rate){if(have>=target)return 0;if(monthly<=0)return Infinity;var b=have,m=0,r=rate/12;while(b<target&&m<1200){b=b*(1+r)+monthly;m++}return m}
  function pmt(target,r,months){var i=r/12;return i?target*i/(Math.pow(1+i,months)-1):target/months}
  function chart(vals){if(!vals||vals.length<2)return '';var mx=Math.max.apply(null,vals)||1,n=vals.length-1,d='M0,90';
    vals.forEach(function(v,i){d+=' L'+(i/n*300).toFixed(1)+','+(90-v/mx*84).toFixed(1)});
    return '<svg class="pf-chart" viewBox="0 0 300 90" preserveAspectRatio="none"><defs><linearGradient id="pfG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgba(212,179,102,.55)"/><stop offset="1" stop-color="rgba(212,179,102,0)"/></linearGradient></defs><path d="'+d+' L300,90 Z" fill="url(#pfG)" stroke="#f3dfa6" stroke-width="1.5"/></svg>'}

  var st=null; // working state of the form

  function render(el,level,plan,onSave){
    if(!document.getElementById('qpfCss')){var s=document.createElement('style');s.id='qpfCss';s.textContent=css;document.head.appendChild(s)}
    level=+level||0;
    if(!level){el.innerHTML='<p class="pf-hint" style="text-align:center">Finish your Financial Diagnosis first. Your plan is built on your level.</p>';return}
    if(plan&&plan.level===level&&!el._editing){summary(el,plan,level,onSave);return}
    if(el._keep&&st&&st.level===level){var q0=ql();var sp=ledgerSpend(q0);if(sp){st.spend=sp;st.fromLedger=true;st.toDebt=0;st.toSave=0;st.toInvest=0}if(q0&&q0.debts&&q0.debts.length&&st.level===1)st.debts=q0.debts.filter(function(d){return d.balance>0}).map(function(d){return{name:d.name,balance:d.balance,rate:d.rate,minPay:d.minPay}});draw(el,onSave);return}
    var q=ql()||{};
    st={level:level,cur:q.cur||'$',income:q.baseIncome||'',fromSources:!!(q.incomes&&q.incomes.length),spend:ledgerSpend(q)||'',fromLedger:!!ledgerSpend(q),
      debts:(q.debts&&q.debts.length?q.debts.filter(function(d){return d.balance>0}).map(function(d){return{name:d.name,balance:d.balance,rate:d.rate,minPay:d.minPay}}):[{name:'',balance:'',rate:'',minPay:''}]),
      method:(plan&&plan.method)||'avalanche',toDebt:0,saved:(q.deposits||[]).reduce(function(s,d){return s+(+d.amount||0)},0)||'',months:q.cushionMonths||6,toSave:0,
      applied:{},lump:0,dream:(q.goal&&q.goal.name)||'',dreamCost:(q.goal&&q.goal.target)||'',years:5,dreamSaved:'',invested:(q.investments||[]).reduce(function(s,i){return s+(+i.amount||0)},0)||'',toInvest:0};
    draw(el,onSave);
  }
  function field(id,label,val,ph,type){return '<div><label class="pf-lb" for="pf_'+id+'">'+label+'</label><input class="pf-in" id="pf_'+id+'" data-k="'+id+'" type="'+(type||'number')+'" inputmode="'+(type==='text'?'text':'decimal')+'" value="'+esc(val)+'" placeholder="'+esc(ph||'')+'"></div>'}
  function draw(el,onSave){
    var L=st.level,h='<div class="qp-f">';
    h+='<div class="pf-k">Your month</div><div class="pf-row"><div><label class="pf-lb">Currency</label><select class="pf-in" data-k="cur">'+CURS.map(function(c){return '<option'+(c===st.cur?' selected':'')+'>'+c+'</option>'}).join('')+'</select></div>'+(st.fromSources?'<div><label class="pf-lb">Income / month</label><div class="pf-in" style="display:flex;align-items:center;opacity:.9">'+fmt(num(st.income),st.cur)+'</div><div class="pf-hint" style="margin-top:4px">From your income sources above</div></div>':field('income','Take-home income / month',st.income,'e.g. 12000'))+'</div>';
    h+='<div style="margin-top:8px">'+field('spend','What you spend / month (everything)',st.spend,'e.g. 8000')+'</div>';
    h+='<div class="pf-hint">'+(st.fromLedger?'Filled from your real spending. ':'Not sure? Let your real spending fill it in: ')+'every purchase you sync from your wallet or scan from a statement keeps your plan up to date.</div>';
    h+='<div class="pf-btns"><button type="button" class="pf-b" data-act="import">Scan a bank statement</button><button type="button" class="pf-b" data-act="wallet">Track my spending</button></div>';
    if(L===1){
      h+='<div class="pf-k">Your debts</div>';
      st.debts.forEach(function(d,i){h+='<div class="pf-debt">'+(st.debts.length>1?'<button type="button" class="x" data-rm="'+i+'" aria-label="Remove">×</button>':'')+
        '<div style="grid-column:1/3"><label class="pf-lb">Debt</label><input class="pf-in" data-d="'+i+'" data-f="name" type="text" value="'+esc(d.name)+'" placeholder="e.g. Visa card, car loan"></div>'+
        '<div><label class="pf-lb">Balance owed</label><input class="pf-in" data-d="'+i+'" data-f="balance" type="number" inputmode="decimal" value="'+esc(d.balance)+'" placeholder="9000"></div>'+
        '<div><label class="pf-lb">Interest % a year</label><input class="pf-in" data-d="'+i+'" data-f="rate" type="number" inputmode="decimal" value="'+esc(d.rate)+'" placeholder="24"></div>'+
        '<div style="grid-column:1/3"><label class="pf-lb">Minimum payment a month</label><input class="pf-in" data-d="'+i+'" data-f="minPay" type="number" inputmode="decimal" value="'+esc(d.minPay)+'" placeholder="300"></div></div>'});
      h+='<div class="pf-hint">All of these are on your statement or in your bank app. The interest is often called APR.</div>';
      h+='<button type="button" class="pf-add" data-act="add">+ Add another debt</button>';
      h+='<div class="pf-k">Your strategy</div><div class="pf-seg"><button type="button" data-m="avalanche" class="'+(st.method==='avalanche'?'on':'')+'">Avalanche<small>highest interest first · pay less</small></button><button type="button" data-m="snowball" class="'+(st.method==='snowball'?'on':'')+'">Snowball<small>smallest first · quick wins</small></button></div>';
      h+='<div class="pf-sl">To debt every month <b data-o="toDebt"></b></div><input type="range" data-r="toDebt">';
    }else if(L===2){
      h+='<div class="pf-k">Your cushion</div><div class="pf-row">'+field('saved','Saved today',st.saved,'0')+'<div><label class="pf-lb">Months of salary</label><select class="pf-in" data-k="months"><option'+(st.months==6?' selected':'')+'>6</option><option'+(st.months==12?' selected':'')+'>12</option></select></div></div>';
      h+='<div class="pf-sl">You save every month <b data-o="toSave"></b></div><input type="range" data-r="toSave">';
    }else if(L===3){
      h+='<div class="pf-k">Your 5-year dream</div>'+field('dream','Your dream',st.dream,'e.g. Home deposit, a big trip','text')+'<div class="pf-row" style="margin-top:8px">'+field('dreamCost','It costs',st.dreamCost,'e.g. 60000')+field('dreamSaved','Saved for it',st.dreamSaved,'0')+'</div>';
      h+='<div class="pf-sl">In <b data-o="years"></b></div><input type="range" data-r="years" min="1" max="5" step="1">';
    }else{
      h+='<div class="pf-k">Your freedom</div>'+field('invested','Invested today',st.invested,'0');
      h+='<div class="pf-sl">You invest every month <b data-o="toInvest"></b></div><input type="range" data-r="toInvest">';
    }
    h+='<div class="pf-res" data-o="res"></div><button type="button" class="btn btn-primary pf-save" data-act="save">Save my plan ✦</button><div class="pf-hint" style="text-align:center">Education, not financial advice. You can change your plan any time.</div></div>';
    el.innerHTML=h;
    wire(el,onSave);
  }
  function num(v){return parseFloat(v)||0}
  function avail(){return Math.max(0,num(st.income)*0.9-num(st.spend))} // 10% always pays you first
  function compute(){
    var L=st.level,c=st.cur,r={};
    if(L===1){
      var ds=st.debts.filter(function(d){return num(d.balance)>0}).map(function(d){return{name:d.name||'Debt',balance:num(d.balance),rate:num(d.rate),minPay:num(d.minPay)}});
      var mins=ds.reduce(function(s,d){return s+d.minPay},0);r.mins=mins;
      if(!st.toDebt)st.toDebt=Math.max(mins,Math.round(avail()));
      var pay=Math.max(st.toDebt,mins),sim=simDebts(ds,pay,st.method,st.lump);r.sim=sim;r.ds=ds;
      if(ds.length&&sim.ok)r.sc=shortcuts(ds,pay,sim);
      r.months=sim.ok?sim.months:0;r.ok=ds.length&&sim.ok;
      r.html=!ds.length?'<div class="sub">Add your debts with their balance, interest and minimum payment to see your debt-free date.</div>':
        sim.ok?'<div class="k">DEBT-FREE</div><div class="big">'+addMonths(sim.months)+'</div><div class="sub">in '+sim.months+' months · '+fmt(sim.interest,c)+' total interest</div>'+chart(sim.tot)+
          '<div class="pf-order">'+sim.order.map(function(o){return '<span>'+esc(o.name)+' · <b>month '+o.month+'</b></span>'}).join('')+'</div>'+
          (st.toDebt>avail()+1?'<div class="warn">This is more than your income minus spending and your 10% savings. Look at your show-off spending first.</div>':'')
        :'<div class="k">NOT YET</div><div class="warn">At this amount the interest grows faster than you pay. Raise the monthly amount or lower your spending.</div>';
    }else if(L===2){
      var tgt=num(st.income)*num(st.months);if(!st.toSave)st.toSave=Math.max(Math.round(num(st.income)*.1),Math.round(num(st.income)-num(st.spend)));
      var m=monthsToTarget(num(st.saved),tgt,st.toSave,.035);r.months=m===Infinity?0:m;r.ok=tgt>0&&m!==Infinity;
      r.html=!tgt?'<div class="sub">Add your income to see your cushion.</div>':m===Infinity?'<div class="warn">Set a monthly saving to see your date.</div>':
        '<div class="k">CUSHION FULL</div><div class="big">'+addMonths(m)+'</div><div class="sub">'+fmt(tgt,c)+' ('+st.months+' months of salary) in '+m+' months, earning about 3.5% in savings and term deposits</div>';
    }else if(L===3){
      var cost=num(st.dreamCost)-num(st.dreamSaved),mo=st.years*12,need=cost>0?pmt(cost,.05,mo):0;r.months=mo;r.ok=cost>0;r.need=need;
      r.html=cost<=0?'<div class="sub">Name your dream and its cost to see your monthly plan.</div>':
        '<div class="k">'+esc(st.dream||'YOUR DREAM').toUpperCase()+'</div><div class="big">'+fmt(need,c)+'<span style="font-size:15px;color:rgba(255,255,255,.6)"> / month</span></div><div class="sub">for '+st.years+' years with a balanced mix (about 5%) · ready '+addMonths(mo)+'</div>'+
        (need>avail()+1?'<div class="warn">That is more than you have free each month ('+fmt(avail(),c)+'). Ask: how can I afford it? Stretch the years, lower the cost, or turn show-off spending into this dream.</div>':'');
    }else{
      var yearly=num(st.spend)*12,fn=yearly*25;if(!st.toInvest)st.toInvest=Math.round(Math.max(num(st.income)*.15,avail()*.5));
      var m4=monthsToTarget(num(st.invested),fn,st.toInvest,.07);r.months=12;r.ok=fn>0;r.free=m4;
      r.html=!fn?'<div class="sub">Add your monthly spending to see your freedom number.</div>':
        '<div class="k">YOUR FREEDOM NUMBER</div><div class="big">'+fmt(fn,c)+'</div><div class="sub">25 × what you spend in a year'+(m4!==Infinity?' · reached in about <b style="color:#f3dfa6">'+Math.ceil(m4/12)+' years</b> at a 7% average':'')+'</div>';
    }
    var months=Math.max(1,Math.min(60,r.months||1));if(st.level===4)months=12;
    r.days=months*30;r.totalMonths=months;
    if(r.ok)r.html+='<div class="pf-len">Your ritual lasts <b>'+(months===1?'1 month':months+' months')+'</b> ('+r.days+' days), until '+addMonths(months)+'.'+(st.level===1&&r.months>60?' Your full plan is longer: we start with 5 years and update it as you go.':'')+(st.level===4?' A year of practice, then you renew.':'')+'</div>';
    return r;
  }
  /* shortcuts: each one re-runs the plan to show the months it saves */
  function shortcuts(ds,pay,base){
    var q=ql(),c=st.cur,sp=num(st.spend),out=[];
    var show=ledgerCat(q,'show'),happy=ledgerCat(q,'happy');
    function after(o){var d2=ds.map(function(d){return{name:d.name,balance:d.balance,rate:o.rate&&d===o.rateDebt?o.rate:d.rate,minPay:d.minPay}});return simDebts(d2,pay+(o.add||0),st.method,(st.lump||0)+(o.lump||0))}
    if(show>0)out.push({id:'show',ic:'\uD83D\uDC8E',t:'Cut your show-off spending',s:fmt(show,c)+' a month from your real spending',add:show,cut:show});
    else if(sp>0)out.push({id:'trim',ic:'\u2702\uFE0F',t:'Trim 10% of your spending',s:fmt(sp*.1,c)+' a month: one subscription, fewer deliveries',add:Math.round(sp*.1),cut:Math.round(sp*.1)});
    if(happy>0)out.push({id:'happy',ic:'\u2615',t:'Keep half of your joy spending',s:fmt(happy/2,c)+' a month to debt, the other half still yours',add:Math.round(happy/2),cut:Math.round(happy/2)});
    var hi=ds.slice().sort(function(a,b){return b.rate-a.rate})[0];
    var ar=st.applied.rate;
    if(ar)out.push({id:'rate',ic:'\u260E\uFE0F',t:'Ask '+((ar.debt&&ar.debt.name)||'your card')+' for a lower rate',s:'From '+ar.prevRate+'% to '+ar.rate+'%: one phone call, many people who ask get it'});
    else if(hi&&hi.rate>8)out.push({id:'rate',ic:'\u260E\uFE0F',t:'Ask '+(hi.name||'your card')+' for a lower rate',s:'From '+hi.rate+'% to '+Math.max(0,hi.rate-6)+'%: one phone call, many people who ask get it',rate:Math.max(0,hi.rate-6),rateDebt:hi});
    var inc=num(st.income);if(inc>0)out.push({id:'lump',ic:'\uD83C\uDF81',t:'Put one bonus or sale toward it',s:'A one-time '+fmt(inc*.5,c)+' (half a month of income: a bonus, selling something)',lump:Math.round(inc*.5)});
    var h='';
    out.forEach(function(o){var on=!!st.applied[o.id];
      var s2=on?null:after(o),saved=on?st.applied[o.id].saved:(s2&&s2.ok?base.months-s2.months:0),iSaved=on?st.applied[o.id].iSaved:(s2&&s2.ok?base.interest-s2.interest:0);
      if(!on&&saved<1&&iSaved<50)return;
      h+='<div class="sc-i'+(on?' on':'')+'"><div class="ic">'+o.ic+'</div><div class="tx">'+o.t+'<small>'+o.s+'</small><small>'+(saved>=1?'<b>'+saved+' month'+(saved>1?'s':'')+' sooner</b> · ':'')+fmt(iSaved,c)+' less interest</small></div><button type="button" data-sc="'+o.id+'">'+(on?'Undo':'Apply')+'</button></div>';
      o.saved=saved;o.iSaved=iSaved});
    shortcuts.last=out;
    return h?'<div class="pf-sc"><div class="pf-k">Shortcuts to debt-free</div>'+h+'</div>':'';
  }
  function wireSc(el){el.querySelectorAll('[data-sc]').forEach(function(b){b.onclick=function(){var id=b.dataset.sc,o=(shortcuts.last||[]).find(function(x){return x.id===id});
    if(st.applied[id]){var a=st.applied[id];if(a.add){st.toDebt-=a.add;st.spend=num(st.spend)+(a.cut||0)}if(a.lump)st.lump-=a.lump;if(a.rate!=null&&a.debt){a.debt.rate=a.prevRate}delete st.applied[id]}
    else if(o){var rec={saved:o.saved,iSaved:o.iSaved};if(o.add){st.toDebt=Math.max(st.toDebt,0)+o.add;st.spend=Math.max(0,num(st.spend)-(o.cut||0));rec.add=o.add;rec.cut=o.cut}
      if(o.lump){st.lump=(st.lump||0)+o.lump;rec.lump=o.lump}
      if(o.rate!=null){var d=st.debts.find(function(x){return (x.name||'Debt')===(o.rateDebt.name||'Debt')&&num(x.balance)===o.rateDebt.balance});if(d){rec.prevRate=d.rate;d.rate=o.rate;rec.rate=o.rate;rec.debt=d}}
      st.applied[id]=rec}
    draw(el,el._onSave)}})}
  function wire(el,onSave){el._onSave=onSave;
    function upd(){var r=compute();
      var sl=el.querySelector('[data-r]');
      if(sl){var k=sl.dataset.r;
        if(k==='toDebt'){var mins=r.mins||0,mx=Math.max(mins+100,Math.round(num(st.income)-num(st.spend)),Math.round(st.toDebt));sl.min=mins;sl.max=mx;sl.step=Math.max(10,Math.round(mx/100/10)*10);sl.value=st.toDebt;el.querySelector('[data-o=toDebt]').textContent=fmt(st.toDebt,st.cur)}
        else if(k==='toSave'||k==='toInvest'){var mx2=Math.max(100,Math.round(num(st.income)));sl.min=0;sl.max=mx2;sl.step=Math.max(10,Math.round(mx2/100/10)*10);sl.value=st[k];el.querySelector('[data-o='+k+']').textContent=fmt(st[k],st.cur)}
        else if(k==='years'){sl.value=st.years;el.querySelector('[data-o=years]').textContent=st.years+(st.years===1?' year':' years')}}
      el.querySelector('[data-o=res]').innerHTML=r.html+(r.sc||'');el._r=r;wireSc(el)}
    el.querySelectorAll('[data-k]').forEach(function(i){i.oninput=i.onchange=function(){st[i.dataset.k]=i.tagName==='SELECT'?(isNaN(+i.value)?i.value:+i.value):i.value;if(i.dataset.k==='income'||i.dataset.k==='spend'){st.toDebt=0;st.toSave=0;st.toInvest=0}upd()}});
    el.querySelectorAll('[data-d]').forEach(function(i){i.oninput=function(){st.debts[+i.dataset.d][i.dataset.f]=i.value;if(i.dataset.f==='minPay'||i.dataset.f==='balance')st.toDebt=0;upd()}});
    el.querySelectorAll('[data-rm]').forEach(function(b){b.onclick=function(){st.debts.splice(+b.dataset.rm,1);draw(el,onSave)}});
    el.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){st.method=b.dataset.m;el.querySelectorAll('[data-m]').forEach(function(x){x.classList.toggle('on',x===b)});upd()}});
    var sl=el.querySelector('[data-r]');if(sl)sl.oninput=function(){var k=sl.dataset.r;st[k]=+sl.value;upd()};
    el.querySelectorAll('[data-act]').forEach(function(b){b.onclick=function(){var a=b.dataset.act;
      if(a==='add'){st.debts.push({name:'',balance:'',rate:'',minPay:''});draw(el,onSave)}
      else if(a==='import'||a==='wallet'){save(el,null,true);el._keep=true;el._editing=true;goAct(a)}
      else if(a==='save'){var r=el._r||compute();if(!r.ok){var res=el.querySelector('[data-o=res]');res.scrollIntoView({behavior:'smooth',block:'center'});res.animate&&res.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:300});return}
        var p=save(el,r,false);el._editing=false;if(onSave)onSave(p);summary(el,p,st.level,onSave)}}});
    upd();
  }
  /* write the numbers into The Abundance Plan; return the plan */
  function save(el,r,draftOnly){
    var q=ql()||blank();q.cur=st.cur;if(num(st.income))q.baseIncome=num(st.income);if(!q.level)q.level=st.level;
    if(st.level===1){var ds=st.debts.filter(function(d){return num(d.balance)>0});if(ds.length){var old=q.debts||[];
      q.debts=ds.map(function(d){var o=old.find(function(x){return x.name===d.name})||{};return{name:d.name||'Debt',balance:num(d.balance),original:Math.max(num(d.balance),o.original||0),rate:num(d.rate),minPay:num(d.minPay)}}).concat(old.filter(function(x){return x.balance<=0}))}}
    if(st.level===2){q.cushionMonths=num(st.months)||6;if(num(st.saved)&&!(q.deposits||[]).length)q.deposits=[{name:'Savings today',amount:num(st.saved),rate:0,maturity:''}]}
    if(st.level===3&&num(st.dreamCost))q.goal={name:st.dream||'My dream',target:num(st.dreamCost),by:ym(st.years*12)};
    if(st.level===4){var yr=num(st.spend)*12;if(yr)q.longGoal={name:'Freedom number',target:yr*25,years:r&&r.free&&r.free!==Infinity?Math.ceil(r.free/12):25};if(num(st.invested)&&!(q.investments||[]).length)q.investments=[{name:'Invested today',amount:num(st.invested),kind:'etf'}]}
    if(num(st.spend))q.planSpend=num(st.spend);
    if(st.level===3&&num(st.dreamCost)){q.goals=q.goals||[];var gd=q.goals.find(function(g){return g.fromPlan});var gv={id:gd?gd.id:'p'+Date.now(),fromPlan:true,term:'medium',name:st.dream||'My dream',target:num(st.dreamCost),years:Math.max(1,Math.min(5,num(st.years)||3)),saved:gd?gd.saved||0:0};if(gd)Object.assign(gd,gv);else q.goals.push(gv)}
    try{localStorage.setItem('ql_v2',JSON.stringify(q))}catch(e){}
    if(draftOnly)return null;
    var head=st.level===1?'Debt-free':st.level===2?'Cushion full':st.level===3?(st.dream||'Your dream'):'A year toward freedom';
    return{level:st.level,method:st.method,applied:Object.keys(st.applied||{}),lump:st.lump||0,totalDays:r.days,months:r.totalMonths,planMonths:r.months,end:addMonths(r.totalMonths),head:head,
      detail:st.level===1?(r.sim.order.length+' debts · '+fmt(r.sim.interest,st.cur)+' interest · '+st.method):st.level===2?fmt(num(st.income)*num(st.months),st.cur)+' saved':st.level===3?fmt(r.need,st.cur)+' a month':'Freedom number '+fmt(num(st.spend)*300,st.cur),
      created:new Date().toISOString()};
  }
  function summary(el,p,level,onSave){
    el.innerHTML='<div class="pf-sum"><div class="pf-res" style="margin-top:0"><div class="k">'+esc(p.head).toUpperCase()+'</div><div class="big">'+esc(p.end)+'</div><div class="sub">'+esc(p.detail)+'</div>'+
      '<div class="pf-len">Your ritual: <b>'+p.months+' months</b> ('+p.totalDays+' days), every day, until '+esc(p.end)+'.</div></div>'+
      '<div class="pf-btns"><button type="button" class="pf-b" data-act="import">Scan a bank statement</button><button type="button" class="pf-b" data-act="wallet">Track my spending</button></div>'+
      '<button type="button" class="pf-edit" data-act="edit">Edit my plan</button></div>';
    el.querySelector('[data-act=edit]').onclick=function(){el._editing=true;render(el,level,p,onSave)};
    el.querySelectorAll('[data-act=import],[data-act=wallet]').forEach(function(b){b.onclick=function(){goAct(b.dataset.act)}});
  }
  /* monthly check-in: recompute the remaining months from the ledger's latest numbers */
  function remaining(level){var q=ql();if(!q)return null;
    if(level===1){var ds=(q.debts||[]).filter(function(d){return d.balance>0});if(!ds.length)return 0;var mins=ds.reduce(function(s,d){return s+(+d.minPay||0)},0);
      var spend=ledgerSpend(q),inc=q.baseIncome||0,pay=Math.max(mins,inc*.9-spend);var s=simDebts(ds,pay,'avalanche');return s.ok?s.months:null}
    if(level===2){var t=(q.baseIncome||0)*(q.cushionMonths||6),h=(q.deposits||[]).reduce(function(s,d){return s+(+d.amount||0)},0);return h>=t?0:null}
    return null}
  /* one-line shortcut for the home card, from the ledger's real show-off spending */
  function homeTip(level,plan){if(+level!==1)return '';var q=ql();if(!q)return '';var ds=(q.debts||[]).filter(function(d){return d.balance>0});if(!ds.length)return '';
    var show=ledgerCat(q,'show');if(!show)return '';
    if(plan&&plan.applied&&plan.applied.indexOf('show')>-1)return 'Your plan counts on cutting your show-off spending. Last month it was <b>'+fmt(show,q.cur||'$')+'</b>: keep it close to zero to stay on your date.';var mins=ds.reduce(function(s,d){return s+(+d.minPay||0)},0),pay=Math.max(mins,(q.baseIncome||0)*.9-ledgerSpend(q));
    var a=simDebts(ds,pay,'avalanche'),b=simDebts(ds,pay+show,'avalanche');if(!a.ok||!b.ok||a.months-b.months<1)return '';
    return 'Shortcut: your show-off spending was '+fmt(show,q.cur||'$')+' last month. Sending it to your debt makes you debt-free <b>'+(a.months-b.months)+' month'+(a.months-b.months>1?'s':'')+' sooner</b>.'}
  window.QLPlan={render:render,sim:simDebts,remaining:remaining,homeTip:homeTip};
})();
