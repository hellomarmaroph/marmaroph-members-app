/* Marmaroph · The Abundance Plan · investments
   - Each investment has a type, and can be a joint account: only her share counts.
   - Scan a portfolio statement (PDF or CSV): holdings are read on the phone and sorted by type.
   - Her mix today next to an example mix for the goal she chose, by how many years away it is.
   Education only: not financial advice. */
(function(){
if(typeof Q==='undefined'||!Q)return;
var T={etf:['🧺','Index fund / ETF','#e7c877'],stock:['🏛️','Single shares','#e88b8b'],bond:['📜','Bonds / sukuk','#8fc1ee'],cash:['💧','Cash / money market','#7ee0a0'],
  gold:['🥇','Gold & commodities','#f6e3ad'],property:['🏘️','Property / REIT','#c9a3e8'],crypto:['🪙','Crypto','#f0965a'],pension:['🕰️','Retirement / pension','#9fd6eb'],business:['💼','Business','#b8a07a'],other:['✦','Other','#888']};
var OLD={'Index fund / ETF':'etf','Retirement account':'pension','Bonds':'bond','Property':'property','Business':'business','Other':'other'};
function typeOf(v){return v.type||OLD[v.kind]||'other'}
function share(v){return v.joint?Math.max(0,Math.min(100,+v.share||50))/100:1}
function mine(v){return (+v.amount||0)*share(v)}
window.investedTotal=function(){return (Q.investments||[]).reduce(function(s,v){return s+mine(v)},0)};
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function guessType(n){n=String(n||'');
  if(/\b(btc|bitcoin|eth|ethereum|crypto|solana|usdt|binance)\b/i.test(n))return 'crypto';
  if(/gold|silver|commodit|\bgld\b|\biau\b|sgln|phau|igln|platinum/i.test(n))return 'gold';
  if(/reit|real estate|property|\bvnq\b/i.test(n))return 'property';
  if(/bond|treasur|sukuk|gilt|aggregate|fixed income|\bagg\b|\bbnd\b|\btlt\b|\bigla\b|\bvagf\b/i.test(n))return 'bond';
  if(/money market|cash|deposit|mmf|liquidity|\bsgov\b/i.test(n))return 'cash';
  if(/pension|retirement|401k|\bira\b|rrsp|tfsa|gratuity|daman|savings plan|end of service/i.test(n))return 'pension';
  if(/etf|ucits|index|vanguard|ishares|spdr|msci|s&p ?500|ftse|all[- ]world|total (world|market)|\bvwr[al]\b|\bvt\b|\bvoo\b|\bspy\b|\bivv\b|\biwda\b|\bcspx\b|\bswda\b|\bvusa\b|\bqqq\b/i.test(n))return 'etf';
  return 'stock'}

var css=''+
'.iv-row{display:grid;grid-template-columns:30px 1fr auto;gap:10px;align-items:center;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.06)}'+
'.iv-row .i{width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06);font-size:15px}'+
'.iv-row .n{font-size:12.5px;color:#fff}.iv-row .n small{display:block;font-size:10px;color:rgba(255,255,255,.5);margin-top:2px}.iv-row .a{text-align:right;font-family:"Cormorant Garamond",serif;font-size:18px;color:#f3dfa6}.iv-row .a small{display:block;font:600 9px Montserrat,sans-serif;color:rgba(255,255,255,.45)}'+
'.iv-row .a button{background:none;border:none;color:rgba(255,255,255,.35);font-size:13px;cursor:pointer;padding:0 0 0 6px}'+
'.iv-j{display:inline-block;padding:2px 7px;border-radius:10px;background:rgba(159,214,235,.14);color:#bfe3f3;font:700 8.5px Montserrat,sans-serif;letter-spacing:.08em;margin-left:4px}'+
'.iv-f{margin-top:12px;padding:14px;border-radius:16px;background:rgba(0,0,0,.2);border:1px dashed rgba(246,227,173,.3)}.iv-f .two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}'+
'.iv-tg{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12px;color:rgba(255,255,255,.85);cursor:pointer}.iv-tg input{width:18px;height:18px;accent-color:#d4ae5e}'+
'.iv-mix{margin-top:14px;padding:16px;border-radius:20px;background:rgba(6,10,34,.5);border:1px solid rgba(246,227,173,.18)}'+
'.iv-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.iv-two>div{text-align:center}.iv-two svg{width:100%;max-width:130px;height:auto}.iv-two small{display:block;font:700 8.5px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-top:6px}'+
'.iv-leg{margin-top:12px;display:flex;flex-direction:column;gap:6px}.iv-leg div{display:grid;grid-template-columns:14px 1fr 54px 54px;gap:8px;align-items:center;font-size:11px;color:rgba(255,255,255,.8)}.iv-leg i{width:10px;height:10px;border-radius:3px}.iv-leg b{text-align:right;font-weight:600}.iv-leg .h{color:rgba(255,255,255,.45);font:700 8.5px Montserrat,sans-serif;letter-spacing:.12em}'+
'.iv-tip{margin-top:10px;padding:11px 13px;border-radius:14px;font-size:11.5px;line-height:1.6;background:rgba(255,255,255,.04);border-left:3px solid #d4ae5e;color:rgba(255,255,255,.85)}'+
'.iv-dis{margin-top:14px;padding:12px 14px;border-radius:14px;background:rgba(240,150,90,.08);border:1px solid rgba(240,150,90,.3);font-size:11px;line-height:1.6;color:rgba(255,255,255,.85)}'+
'.iv-goal{width:100%;margin-top:6px;padding:9px 10px;border-radius:12px;background:rgba(0,0,0,.3);color:#fff;border:1px solid rgba(255,255,255,.15);font:500 12px Montserrat,sans-serif}'+
'.iv-scan{margin-top:10px}.iv-hold{display:grid;grid-template-columns:1fr 92px 70px;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:11px;color:#fff}.iv-hold select{padding:5px;border-radius:8px;background:rgba(0,0,0,.3);color:#fff;border:1px solid rgba(255,255,255,.15);font:500 10px Montserrat,sans-serif}.iv-hold b{text-align:right;color:#f3dfa6}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ── example mixes by time to the goal ── */
var MIX=[
 {max:3,label:'under 3 years',mix:{cash:60,bond:35,etf:5},why:'Money you need soon shouldn\u2019t swing. Keep it safe: cash, term deposits, short bond funds or sukuk.',types:['💧 High-yield savings, term deposits or a money market fund','📜 A short-term bond or sukuk fund']},
 {max:7,label:'3 to 7 years',mix:{etf:50,bond:35,cash:10,gold:5},why:'A middle road: growth from a wide index fund, steadiness from bonds, a little cash for calm.',types:['🧺 A low-cost global index fund (all-world or similar)','📜 A bond or sukuk fund','🥇 A small slice of gold through a fund']},
 {max:15,label:'7 to 15 years',mix:{etf:70,bond:20,gold:5,property:5},why:'Time can carry ups and downs, so most of it can grow in shares, with bonds to soften the falls.',types:['🧺 A global index fund as the core','📜 A bond fund for steadiness','🏘️ A property fund (REIT) for variety','🥇 A little gold']},
 {max:99,label:'15+ years',mix:{etf:85,bond:10,gold:5},why:'Long time = the most room to grow. A wide, low-fee index fund does the heavy lifting; add bonds as the date gets closer.',types:['🧺 A low-cost global index fund, every month','📜 Some bonds, more as the date nears','🥇 Up to 5\u201310% gold if you like']}];
function mixFor(y){for(var i=0;i<MIX.length;i++)if(y<MIX[i].max)return MIX[i];return MIX[3]}
function goalsList(){var g=(Q.goals||[]).filter(function(x){return +x.target>0}).map(function(x){return {id:x.id,name:x.name,years:+x.years||5,target:+x.target}});
  if(!g.length&&Q.goal&&Q.goal.target)g.push({id:'goal',name:Q.goal.name,years:3,target:+Q.goal.target});
  if(Q.longGoal&&Q.longGoal.target&&!g.some(function(x){return x.name===Q.longGoal.name}))g.push({id:'long',name:Q.longGoal.name,years:+Q.longGoal.years||20,target:+Q.longGoal.target});
  if(Q.level>=4)g.push({id:'freedom',name:'Freedom for life',years:20,target:0});return g}

function donut(parts){var a=0,R=58,r=36,C=64,s='<svg viewBox="0 0 128 128">',tot=parts.reduce(function(t,p){return t+p[1]},0)||1;
  if(parts.length===1)return s+'<circle cx="64" cy="64" r="47" fill="none" stroke="'+parts[0][2]+'" stroke-width="22"/></svg>';
  parts.forEach(function(p){var a1=a+p[1]/tot*Math.PI*2,lg=a1-a>Math.PI?1:0,x0=C+R*Math.sin(a),y0=C-R*Math.cos(a),x1=C+R*Math.sin(a1),y1=C-R*Math.cos(a1),x2=C+r*Math.sin(a1),y2=C-r*Math.cos(a1),x3=C+r*Math.sin(a),y3=C-r*Math.cos(a);
    s+='<path fill="'+p[2]+'" stroke="#0b1233" stroke-width="1.5" d="M'+x0+','+y0+'A'+R+','+R+' 0 '+lg+' 1 '+x1+','+y1+'L'+x2+','+y2+'A'+r+','+r+' 0 '+lg+' 0 '+x3+','+y3+'Z"/>';a=a1});return s+'</svg>'}

var gsel=null,form=false,scan=null;
function render(host){var V=Q.investments||[],tot=investedTotal(),h='<div class="heading">Your investments</div><div class="subtext">'+(Q.level===3?'your equity: log each investment, or scan your portfolio':'money that works while you rest')+'</div>';
  V.forEach(function(v,i){var t=T[typeOf(v)];h+='<div class="iv-row"><div class="i">'+t[0]+'</div><div class="n">'+E(v.name)+(v.joint?'<span class="iv-j">JOINT · '+Math.round(share(v)*100)+'%</span>':'')+'<small>'+t[1]+(v.joint?' · with '+E(v.with||'someone')+' · total '+money(v.amount):'')+'</small></div><div class="a">'+money(mine(v))+(v.joint?'<small>your share</small>':'')+'<button onclick="ivDel('+i+')" aria-label="Remove">✕</button></div></div>'});
  if(V.length)h+='<div class="iv-row" style="border:none"><div></div><div class="n" style="color:rgba(255,255,255,.6)">Yours in total</div><div class="a">'+money(tot)+'</div></div>';
  if(form)h+='<div class="iv-f"><input class="finp" id="ivN" placeholder="Name, e.g. Global index fund"><div class="two"><input class="finp" id="ivA" type="number" inputmode="decimal" placeholder="Value today"><select class="finp" id="ivT">'+Object.keys(T).map(function(k){return '<option value="'+k+'">'+T[k][0]+' '+T[k][1]+'</option>'}).join('')+'</select></div>'+
    '<label class="iv-tg"><input type="checkbox" id="ivJ" onchange="document.getElementById(\'ivJx\').style.display=this.checked?\'\':\'none\'"> It\u2019s a joint account with someone</label>'+
    '<div id="ivJx" style="display:none"><div class="two"><input class="finp" id="ivW" placeholder="With whom? e.g. my partner"><input class="finp" id="ivS" type="number" inputmode="decimal" placeholder="Your share % (e.g. 50)"></div><div class="subtext" style="font-size:10.5px;margin:6px 0 0">Only your share counts toward your goals and freedom number.</div></div>'+
    '<div class="row-btns" style="margin:10px 0 0"><button class="btn btn-ghost" onclick="ivForm(0)">Cancel</button><button class="btn btn-primary" onclick="ivAdd()">Add investment</button></div></div>';
  else h+='<div class="row-btns" style="margin:10px 0 0"><button class="btn btn-ghost" onclick="ivForm(1)">＋ Add an investment</button><button class="btn btn-ghost" onclick="document.getElementById(\'ivFile\').click()">📄 Scan my portfolio</button></div><input type="file" id="ivFile" accept=".pdf,.csv" multiple style="display:none" onchange="ivScan(this)">';
  if(scan)h+=scanHtml();
  h+=mixHtml();
  host.innerHTML=h;var gs=host.querySelector('#ivGoal');if(gs)gs.onchange=function(){gsel=gs.value;renderInv()};
  host.querySelectorAll('.iv-hold select').forEach(function(s){s.onchange=function(){scan.rows[+s.getAttribute('data-i')].type=s.value}})}

function mixHtml(){var G=goalsList(),V=Q.investments||[];if(!G.length&&!V.length)return '';
  var g=G.filter(function(x){return x.id===gsel})[0]||G.filter(function(x){return x.id===Q.northStar})[0]||G[G.length-1],M=g?mixFor(g.years):MIX[2];
  var have={},tot=investedTotal();V.forEach(function(v){var k=typeOf(v);have[k]=(have[k]||0)+mine(v)});
  var hp=Object.keys(have).map(function(k){return [k,have[k]/(tot||1)*100,T[k][2]]}),sp=Object.keys(M.mix).map(function(k){return [k,M.mix[k],T[k][2]]});
  var keys={};Object.keys(have).concat(Object.keys(M.mix)).forEach(function(k){keys[k]=1});
  var h='<div class="iv-mix"><div class="flbl" style="margin:0">Your mix and your goal</div>'+
    (G.length?'<select class="iv-goal" id="ivGoal">'+G.map(function(x){return '<option value="'+x.id+'"'+(g&&x.id===g.id?' selected':'')+'>'+E(x.name)+' · in '+x.years+' years</option>'}).join('')+'</select>':'<div class="subtext" style="font-size:11px">Add a goal with a date in the Goal tab and the example mix follows it.</div>')+
    '<div class="iv-two"><div>'+(tot?donut(hp):'<svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="47" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="22"/></svg>')+'<small>Your mix today</small></div><div>'+donut(sp)+'<small>Example for '+M.label+'</small></div></div>'+
    '<div class="iv-leg"><div><span></span><span class="h">TYPE</span><b class="h">YOU</b><b class="h">EXAMPLE</b></div>'+Object.keys(keys).map(function(k){return '<div><i style="background:'+T[k][2]+'"></i><span>'+T[k][0]+' '+T[k][1]+'</span><b>'+(tot?Math.round((have[k]||0)/tot*100):0)+'%</b><b>'+(M.mix[k]||0)+'%</b></div>'}).join('')+'</div>'+
    '<div class="iv-tip"><b>'+(g?E(g.name)+', in '+g.years+' years: ':'')+'</b>'+M.why+'</div>'+
    '<div class="iv-tip" style="border-left-color:#8fc1ee"><b>Types of investments to look at:</b><br>'+M.types.join('<br>')+'</div>'+tips(have,tot,M)+
    '<div class="iv-dis">⚠️ <b>I\u2019m not a financial advisor.</b> This is education to help you think and give you an idea, not a recommendation to buy or sell anything. Examples are general and don\u2019t know your full situation, taxes or risk comfort. Before investing, check with a licensed financial adviser where you live.</div></div>';
  return h}
function tips(have,tot,M){if(!tot)return '';var p=function(k){return (have[k]||0)/tot*100},out=[];
  if(p('stock')>30)out.push('About '+Math.round(p('stock'))+'% is in single companies. A wide index fund spreads that risk across thousands of companies.');
  if(p('crypto')>5)out.push('Crypto is '+Math.round(p('crypto'))+'% of your mix. Most plans keep anything this wild to 5% or less, money you could afford to lose.');
  if(p('cash')>(M.mix.cash||0)+20)out.push('Much more cash than the example. Safe, but it may grow slower than your goal needs.');
  if((M.mix.cash||0)>=50&&p('etf')+p('stock')+p('crypto')>40)out.push('Your goal is close, but most of your money can swing. A fall right before you need it is hard to recover from.');
  if(!out.length)return '';return '<div class="iv-tip" style="border-left-color:#f0965a"><b>Worth a look:</b><br>'+out.join('<br>')+'</div>'}

/* ── portfolio scan: holdings from a broker PDF or CSV, read on the phone ── */
function holdingsFromRows(rows){var out=[],SKIP=/^(total|subtotal|cash balance total|portfolio value|account value|grand total|page \d)/i;
  rows.forEach(function(r){var t=r.t||[];var money=[];t.forEach(function(x){var s=x.s.replace(/[^\d.,\-]/g,'');if(/^-?[\d,]+\.\d{2}$/.test(s))money.push({x:x.x,v:parseFloat(s.replace(/,/g,''))})});
    if(!money.length)return;var name=t.filter(function(x){return /[a-z]{2,}/i.test(x.s)&&!/^[\d.,\-%$€£]+$/.test(x.s)}).map(function(x){return x.s}).join(' ').replace(/\s+/g,' ').trim();
    if(!name||name.length<2||SKIP.test(name)||/date|price|quantity|units|description|symbol|market value|cost/i.test(name)&&money.length<1)return;
    var val=money.sort(function(a,b){return b.x-a.x})[0].v;if(val<=0)return;out.push({name:name.slice(0,40),value:val,type:guessType(name)})});
  return out}
function csvHoldings(text){var L=text.split(/\r?\n/).filter(Boolean);if(L.length<2)return [];var sep=L[0].indexOf(';')>-1&&L[0].indexOf(',')<0?';':',';
  var hd=L[0].split(sep).map(function(x){return x.replace(/"/g,'').trim().toLowerCase()}),ni=hd.findIndex(function(h){return /name|description|security|instrument|holding|asset/.test(h)}),si=hd.findIndex(function(h){return /symbol|ticker/.test(h)}),
    vi=hd.findIndex(function(h){return /market value|value|current value|balance|amount|total/.test(h)});if(vi<0)return [];
  return L.slice(1).map(function(l){var c=l.split(sep).map(function(x){return x.replace(/"/g,'').trim()});var n=(c[ni]||'')+(si>-1&&c[si]?' ('+c[si]+')':'');var v=parseFloat(String(c[vi]||'').replace(/[^\d.\-]/g,''));
    return n&&v>0&&!/total/i.test(n)?{name:n.slice(0,40),value:v,type:guessType(n)}:null}).filter(Boolean)}
function pdfRows(file){return new Promise(function(res){if(typeof pdfjsLib==='undefined')return res([]);try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}catch(e){}
  var rd=new FileReader();rd.onload=function(e){pdfjsLib.getDocument({data:new Uint8Array(e.target.result)}).promise.then(function(pdf){var rows=[],i=0;
    (function nx(){i++;if(i>pdf.numPages)return res(rows);pdf.getPage(i).then(function(p){return p.getTextContent()}).then(function(tc){var R=[];tc.items.forEach(function(it){var s=(it.str||'').trim();if(!s)return;var y=it.transform[5],r=R.filter(function(q){return Math.abs(q.y-y)<=2.5})[0];if(!r){r={y:y,t:[]};R.push(r)}r.t.push({s:s,x:it.transform[4]})});
      R.sort(function(a,b){return b.y-a.y}).forEach(function(r){r.t.sort(function(a,b){return a.x-b.x});rows.push(r)});nx()}).catch(function(){nx()})})()}).catch(function(){res([])})};rd.readAsArrayBuffer(file)})}
var PEG={USD:{AED:3.6725,SAR:3.75,QAR:3.64,OMR:0.3845,BHD:0.376},AED:{USD:0.2723}};
function curCode(){var c=String(Q.cur||'').trim();return /AED/.test(c)?'AED':/US\$|^\$/.test(c)?'USD':/C\$/.test(c)?'CAD':/A\$/.test(c)?'AUD':c==='€'?'EUR':c==='£'?'GBP':c.replace(/[^A-Z]/g,'')||'AED'}
function detectCur(txt){var m=String(txt).match(/\b(USD|EUR|GBP|AED|CAD|AUD|CHF|SAR|INR)\b|US\$|€|£/);if(!m)return '';return m[1]||(m[0]==='US$'?'USD':m[0]==='€'?'EUR':'GBP')}
window.ivScan=function(input){var fs=[].slice.call(input.files||[]);input.value='';if(!fs.length)return;toast('Reading your portfolio…');var txt='';
  Promise.all(fs.map(function(f){return /\.csv$/i.test(f.name)?f.text().then(function(t){txt+=t.slice(0,4000);return csvHoldings(t)}):pdfRows(f).then(function(r){txt+=r.map(function(x){return x.t.map(function(y){return y.s}).join(' ')}).join(' ').slice(0,4000);return holdingsFromRows(r)})})).then(function(all){var rows=[].concat.apply([],all);
    var fc=detectCur(txt),mc=curCode(),rate=fc&&fc!==mc?((PEG[fc]&&PEG[fc][mc])||''):1;
    scan={rows:rows,files:fs.map(function(f){return f.name}),fc:fc&&fc!==mc?fc:'',rate:rate};renderInv();if(!rows.length)toast('No holdings found. Try the CSV export from your broker, or add them by hand.')})};
function scanHtml(){var R=scan.rows;if(!R.length)return '<div class="iv-tip" style="border-left-color:#f0965a">No holdings found in '+E(scan.files.join(', '))+'. Try your broker\u2019s CSV export, or add them by hand. <button class="link" onclick="ivScanClose()">Close</button></div>';
  var tot=R.reduce(function(s,r){return s+r.value},0),fc=scan.fc,fmt=function(v){return fc?fc+' '+Math.round(v).toLocaleString('en-US'):money(v)};
  return '<div class="iv-mix iv-scan"><div class="flbl" style="margin:0">Found in your portfolio · '+fmt(tot)+'</div><div class="subtext" style="font-size:10.5px;margin:4px 0 8px">Check the type of each one, then add them.</div>'+
    (fc?'<div class="iv-tip" style="border-left-color:#8fc1ee;margin-bottom:8px">This portfolio is in <b>'+fc+'</b>. It will be added in your currency: 1 '+fc+' = <input id="ivRate" type="number" step="0.0001" inputmode="decimal" value="'+(scan.rate||'')+'" placeholder="rate" style="width:80px;padding:4px 6px;border-radius:8px;background:rgba(0,0,0,.3);color:#fff;border:1px solid rgba(255,255,255,.2)"> '+curCode()+(scan.rate?' <span style="color:rgba(255,255,255,.5)">(≈ '+money(tot*scan.rate)+')</span>':'')+'</div>':'')+
    R.map(function(r,i){return '<div class="iv-hold"><span>'+E(r.name)+'</span><select data-i="'+i+'">'+Object.keys(T).map(function(k){return '<option value="'+k+'"'+(k===r.type?' selected':'')+'>'+T[k][0]+' '+T[k][1]+'</option>'}).join('')+'</select><b>'+fmt(r.value)+'</b></div>'}).join('')+
    '<label class="iv-tg"><input type="checkbox" id="ivSJ" onchange="document.getElementById(\'ivSJx\').style.display=this.checked?\'\':\'none\'"> This portfolio is a joint account</label><div id="ivSJx" style="display:none" class="two"><div class="iv-f" style="padding:0;border:none;background:none;margin:0"><div class="two"><input class="finp" id="ivSW" placeholder="With whom?"><input class="finp" id="ivSS" type="number" placeholder="Your share %"></div></div></div>'+
    '<label class="iv-tg"><input type="checkbox" id="ivSR" checked> Replace what I added from earlier scans</label>'+
    '<div class="row-btns" style="margin:10px 0 0"><button class="btn btn-ghost" onclick="ivScanClose()">Cancel</button><button class="btn btn-primary" onclick="ivScanAdd()">Add '+R.length+' holdings</button></div></div>'}
window.ivScanClose=function(){scan=null;renderInv()};
window.ivScanAdd=function(){var rate=1;if(scan.fc){rate=parseFloat((document.getElementById('ivRate')||{}).value);if(!(rate>0)){toast('Add the exchange rate to '+curCode()+' first');return}}var j=document.getElementById('ivSJ').checked,w=document.getElementById('ivSW').value.trim(),sh=parseFloat(document.getElementById('ivSS').value)||50;
  if(document.getElementById('ivSR').checked)Q.investments=(Q.investments||[]).filter(function(v){return !v.scan});
  scan.rows.forEach(function(r){Q.investments.push({name:r.name,amount:Math.round(r.value*rate*100)/100,orig:scan.fc?scan.fc+' '+r.value:undefined,type:r.type,kind:T[r.type][1],scan:true,joint:j||undefined,with:j?w:undefined,share:j?sh:undefined})});
  var n=scan.rows.length;scan=null;sv();try{checkLevelUp()}catch(e){}renderHome();toast(n+' holdings added ✦')};
window.ivForm=function(o){form=!!o;renderInv();if(form)setTimeout(function(){var n=document.getElementById('ivN');if(n)n.focus()},50)};
window.ivAdd=function(){var n=document.getElementById('ivN').value.trim(),a=parseFloat(document.getElementById('ivA').value);if(!n||!(a>0)){toast('Add a name and the value');return}
  var t=document.getElementById('ivT').value,j=document.getElementById('ivJ').checked;
  Q.investments.push({name:n,amount:a,type:t,kind:T[t][1],joint:j||undefined,with:j?document.getElementById('ivW').value.trim():undefined,share:j?(parseFloat(document.getElementById('ivS').value)||50):undefined});
  form=false;sv();try{checkLevelUp()}catch(e){}renderHome();toast('Investment added')};
window.ivDel=function(i){if(!confirm('Remove '+Q.investments[i].name+'?'))return;Q.investments.splice(i,1);sv();renderHome()};
/* type guess as she types a name */
document.addEventListener('input',function(e){if(e.target&&e.target.id==='ivN'){var s=document.getElementById('ivT');if(s)s.value=guessType(e.target.value)}});

function renderInv(){var host=document.getElementById('invBox');if(host)render(host)}
window.renderInv=renderInv;
var _lt=window.renderLevelTools;window.renderLevelTools=function(){_lt.apply(this,arguments);if(Q.level<3)return;var el=document.getElementById('levelTools');if(!el)return;
  var hs=[].slice.call(el.querySelectorAll('.heading')).filter(function(x){return /Your investments/.test(x.textContent)})[0];if(!hs)return;
  while(hs.nextSibling)hs.parentNode.removeChild(hs.nextSibling);var box=document.createElement('div');box.id='invBox';hs.parentNode.replaceChild(box,hs);render(box)};
try{renderHome()}catch(e){}
})();
