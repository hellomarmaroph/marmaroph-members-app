/* Marmaroph · The Abundance Plan · what it was spent on
   Every purchase has a feeling (need, joy, show-off, autopilot) and a category
   (groceries, transport, travel…). The category is guessed from the merchant
   and can always be changed with one tap. */
(function(){
if(typeof Q==='undefined')return;
var SUBS=[
 ['groceries','🛒','Groceries',/monoprix|franprix|lidl|aldi|auchan|intermarch|leclerc|picard|casino|g20|naturalia|biocoop|mercadona|tesco|sainsbury|whole foods|trader joe|carrefour|lulu|spinneys|waitrose|choithram|union ?coop|co-?op|mini ?mart|supermarket|grocer|hypermarket|kibsons|instashop|noon minutes|quik|al maya|west zone|viva|nesto|baqala/i],
 ['dining','🍽️','Food & dining',/boulangerie|brasserie|bistrot|p[aâ]tisserie|cr[eê]perie|paul\b|pret a manger|uber ?eats|just eat|glovo|talabat|deliveroo|careem food|noon food|keeta|zomato|restaura|cafe|caf[eé]|coffee|starbucks|costa|tim hortons|mcdonald|kfc|burger|pizza|bakery|eatery|bistro|grill|sushi|shawarma|kitchen|diner|brunch|tea|juice/i],
 ['transport','🚕','Transport',/sncf|ratp|navigo|bolt|\bg7\b|v[ée]lib|blablacar|ouigo|eurostar|cabify|freenow|yango|uber|careem(?! food)|taxi|\brta\b|salik|\bnol\b|enoc|adnoc|eppco|emarat|petrol|fuel|parking|metro|tram|bus |car rental|ekar|udrive|hala/i],
 ['travel','✈️','Travel',/hotel|marriott|hilton|renaissance|intercontinental|hyatt|sheraton|westin|novotel|ibis|accor|airbnb|booking\.com|expedia|agoda|emirates|flydubai|airline|airways|air arabia|etihad|airport|aeropuer|\bvfs\b|visa fee|tourism|travel|resort|hostel|duty free/i],
 ['clothes','👗','Clothes & shoes',/zara|h&m|\bh & m\b|mango|massimo|bershka|pull ?& ?bear|stradivarius|uniqlo|shein|namshi|ounass|farfetch|nike|adidas|puma|clothing|fashion|boutique|shoes|footwear|lululemon|max fashion|splash|r&b/i],
 ['shopping','🛍️','Shopping & home',/amazon|\bnoon\b|temu|aliexpress|ikea|home ?centre|pan emirates|daiso|sharaf|jumbo|virgin megastore|ace hardware|homes r us|west elm|crate|zara home|h&m home|centrepoint/i],
 ['beauty','💄','Personal care',/sephora|faces|bath ?& ?body|salon|spa\b|nails?|barber|beauty|kiko|mac cosmetic|huda|tips ?& ?toes|wax|lash|brow|hair/i],
 ['health','🧘','Fitness & health',/gym|fitness|yoga|pilates|padel|crossfit|barre|pharmacy|aster|life pharmacy|boots|clinic|hospital|medical|dental|doctor|optic|physio|wellness|supplement|vitamin/i],
 ['fun','🎬','Entertainment',/netflix|spotify|\bosn\b|shahid|disney|apple\.com|itunes|youtube|anghami|cinema|\bvox\b|reel cinema|novo|concert|platinumlist|ticket|game|playstation|steam|xbox|bowling|theme park|museum|club|bar\b|lounge/i],
 ['education','📚','Education',/course|udemy|coursera|skillshare|masterclass|school|university|college|academy|books?|kinokuniya|magrudy|tuition|exam|certif|duolingo/i],
 ['bills','💡','Bills & housing',/dewa|\bdu\b|etisalat|\be&|addc|sewa|fewa|empower|internet|telecom|insurance|\brent\b|ejari|service charge|landlord|maintenance|subscription fee/i],
 ['gifts','🎁','Gifts & giving',/gift|flowers|florist|donation|charity|wedding/i],
 ['kids','🧸','Kids & pets',/toys|kids|baby|mothercare|nursery|\bpets?\b|\bvet\b|petzone/i],
 ['other','✦','Other',/$^/]
];
var BY={};SUBS.forEach(function(s){BY[s[0]]=s});
/* groceries and bills & housing (rent included) are always needs; everything else she sorts freely */
var NEED_SUBS={groceries:1,bills:1};window.QL_NEED_SUBS=NEED_SUBS;
window.QL_SUBS=SUBS;
function guess(desc){desc=String(desc||'');for(var i=0;i<SUBS.length-1;i++)if(SUBS[i][3].test(desc))return SUBS[i][0];return 'other'}
window.subGuess=guess;
function subOf(t){return t.sub&&BY[t.sub]?t.sub:guess(t.desc)}
window.subOf=subOf;
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}

var css=''+
'.sc-row{display:flex;gap:6px;overflow-x:auto;padding:2px 0 4px;margin:4px 0 12px;scrollbar-width:none}.sc-row::-webkit-scrollbar{display:none}'+
'.sc-row button{flex:0 0 auto;padding:8px 11px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:rgba(255,255,255,.8);font:600 11px Montserrat,sans-serif;cursor:pointer;white-space:nowrap}'+
'.sc-row button.on{border-color:#d4ae5e;background:rgba(212,174,94,.16);color:#fff}'+
'.sc-pick{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px}.sc-pick button{padding:12px 8px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#fff;font:600 11.5px Montserrat,sans-serif;cursor:pointer;text-align:left}'+
'.sc-pick button.on{border-color:#d4ae5e;background:rgba(212,174,94,.16)}.sc-pick button span{font-size:16px;margin-right:6px}'+
'.tx-sub{background:none;border:none;padding:0;margin-right:4px;color:#f3dfa6;font:inherit;cursor:pointer}'+
'.cb{padding:14px 16px;margin-top:12px}.cb-row{display:grid;grid-template-columns:26px 1fr auto;gap:8px 10px;align-items:center;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer}.cb-row:last-child{border-bottom:none}'+
'.cb-row .i{font-size:17px;text-align:center}.cb-row .n{font-size:12.5px;color:#fff}.cb-row .n small{display:block;font-size:10px;color:rgba(255,255,255,.5);margin-top:2px}.cb-row .a{font-family:"Cormorant Garamond",serif;font-size:18px;color:#f3dfa6;text-align:right}.cb-row .a small{display:block;font:600 9.5px Montserrat,sans-serif;color:rgba(255,255,255,.45)}'+
'.cb-bar{grid-column:2/4;display:flex;height:7px;border-radius:5px;overflow:hidden;background:rgba(255,255,255,.06);margin-top:-2px}.cb-bar i{height:100%;transition:width .9s cubic-bezier(.2,.8,.2,1)}'+
'.cb-list{grid-column:1/4;display:none;padding:4px 0 2px 36px}.cb-row.open .cb-list{display:block}.cb-list div{display:flex;justify-content:space-between;font-size:11px;color:rgba(255,255,255,.7);padding:3px 0}'+
'.cb-leg{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 2px;font-size:9.5px;color:rgba(255,255,255,.55)}.cb-leg i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* 1 · in the quick-add sheet: category chips, guessed from the shop name */
var chosen=null,touched=false;
function lockSheet(){var bt=document.querySelector('#csBg .cs-btns');if(!bt)return;var lock=!!NEED_SUBS[chosen];
  bt.querySelectorAll('button').forEach(function(b){if(!b.classList.contains('n'))b.style.display=lock?'none':''});bt.style.gridTemplateColumns=lock?'1fr':'';
  var note=document.getElementById('csNeedNote');if(!note){note=document.createElement('div');note.id='csNeedNote';note.className='subtext';note.style.cssText='text-align:center;font-size:11px;margin:-4px 0 8px';bt.parentNode.insertBefore(note,bt)}
  note.textContent=lock?BY[chosen][1]+' '+BY[chosen][2]+' are always a need ✦':'';var q=document.querySelector('#csBg .cs-q');if(q)q.style.display=lock?'none':''}
function paintSheet(){var row=document.getElementById('csSub');if(!row)return;lockSheet();row.innerHTML=SUBS.map(function(s){return '<button type="button" data-s="'+s[0]+'" class="'+(s[0]===chosen?'on':'')+'">'+s[1]+' '+s[2]+'</button>'}).join('');
  row.querySelectorAll('button').forEach(function(b){b.onclick=function(){chosen=b.getAttribute('data-s');touched=true;paintSheet()}});
  var on=row.querySelector('.on');if(on)try{on.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}
var _cs=window.catchSpend;window.catchSpend=function(){_cs.apply(this,arguments);var box=document.querySelector('#csBg .cs');if(!box)return;var mer=document.getElementById('csMer');
  var row=document.getElementById('csSub');if(!row){row=document.createElement('div');row.id='csSub';row.className='sc-row';mer.parentNode.insertBefore(row,mer.nextSibling)}
  touched=false;chosen=guess(mer.value);paintSheet();mer.oninput=function(){if(!touched){chosen=guess(mer.value);paintSheet()}}};
var _save=window.csSave;window.csSave=function(type){if(NEED_SUBS[chosen])type='need';var n=Q.tx.length;_save.call(this,type);var t=Q.tx[Q.tx.length-1];if(Q.tx.length>n&&t){t.sub=chosen||guess(t.desc);if(NEED_SUBS[t.sub])t.type='need';sv();try{renderHome()}catch(e){}}};
var _cyc=window.cycleType;window.cycleType=function(id){var t=Q.tx.filter(function(x){return x.id===id})[0];if(t&&NEED_SUBS[subOf(t)]){if(t.type!=='need'){t.type='need';sv();renderHome()}toast(BY[subOf(t)][2]+' are always a need. Change the category if this wasn\u2019t one.');return}_cyc.apply(this,arguments)};

/* 2 · in the daily list: the category, tap to change */
window.pickSub=function(id){var t=Q.tx.filter(function(x){return x.id===id})[0];if(!t)return;var cur=subOf(t),bg=document.getElementById('scBg');
  if(!bg){bg=document.createElement('div');bg.id='scBg';bg.className='cs-bg';document.body.appendChild(bg)}
  bg.innerHTML='<div class="cs" role="dialog" aria-label="Category"><div class="cs-k">✦ What was it?</div><div class="subtext" style="text-align:center;margin:0">'+E(t.desc)+' · '+money(t.amt,true)+'</div>'+
    '<div class="sc-pick">'+SUBS.map(function(s){return '<button type="button" data-s="'+s[0]+'" class="'+(s[0]===cur?'on':'')+'"><span>'+s[1]+'</span>'+s[2]+'</button>'}).join('')+'</div>'+
    '<label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-size:11px;color:rgba(255,255,255,.7)"><input type="checkbox" id="scAll" checked> Use it for every purchase at '+E(t.desc)+'</label><button class="cs-later" id="scNo">Cancel</button></div>';
  bg.querySelectorAll('.sc-pick button').forEach(function(b){b.onclick=function(){var s=b.getAttribute('data-s'),all=document.getElementById('scAll').checked;
    Q.tx.forEach(function(x){if(x===t||all&&x.desc===t.desc){x.sub=s;if(NEED_SUBS[s])x.type='need'}});if(all){Q.subRules=Q.subRules||{};Q.subRules[t.desc.toLowerCase()]=s}sv();bg.classList.remove('on');renderHome()}});
  bg.querySelector('#scNo').onclick=function(){bg.classList.remove('on')};bg.classList.add('on')};
/* her own choices win over the guess next time */
var _g=guess;guess=function(d){var r=Q&&Q.subRules&&Q.subRules[String(d||'').toLowerCase()];return r||_g(d)};window.subGuess=guess;

var _tx=window.renderTxList;window.renderTxList=function(){_tx.apply(this,arguments);var box=document.getElementById('txList');if(!box)return;
  box.querySelectorAll('.tx-row').forEach(function(r){var btn=r.querySelector('[onclick^="cycleType"]');if(!btn)return;var id=(btn.getAttribute('onclick').match(/'([^']+)'/)||[])[1],t=Q.tx.filter(function(x){return x.id===id})[0];if(!t)return;
    var s=BY[subOf(t)],meta=r.querySelector('.tx-meta');if(meta)meta.insertAdjacentHTML('afterbegin','<button class="tx-sub" onclick="pickSub(\''+id+'\')">'+s[1]+' '+s[2]+'</button>· ');
    if(t.fx&&meta)meta.insertAdjacentHTML('beforeend',' · 🌍 '+E(t.fx)+' incl. fees')})};

/* 3 · This month: where it went, by category, coloured by feeling */
var COL={need:'#2fa69a',happy:'#c98458',show:'#b07ad6',auto:'#6f8fc4',none:'rgba(255,255,255,.25)'};
var catMk=null;window.catMove=function(d){var p=(catMk||monthKey()).split('-'),dt=new Date(+p[0],+p[1]-1+d,1);catMk=monthKey(dt);if(catMk>monthKey())catMk=monthKey();renderCats()};
function renderCats(){var el=document.getElementById('catBreak');if(!el)return;var mk=catMk||monthKey(),list=txFor(mk),g={},tot=0;
  var nav='<div class="flbl" style="margin:0;display:flex;justify-content:space-between;align-items:center"><span>By category</span><span style="display:flex;align-items:center;gap:10px"><button class="cd-x" style="color:#f3dfa6;font-size:18px" onclick="catMove(-1)" aria-label="Previous month">‹</button>'+monthName(mk,true)+' '+mk.slice(0,4)+'<button class="cd-x" style="color:#f3dfa6;font-size:18px;'+(mk>=monthKey()?'opacity:.25':'')+'" onclick="catMove(1)" aria-label="Next month">›</button></span></div>';
  list.forEach(function(t){var k=subOf(t);g[k]=g[k]||{amt:0,n:0,ty:{},items:[]};g[k].amt+=t.amt;g[k].n++;var ty=t.type||'none';g[k].ty[ty]=(g[k].ty[ty]||0)+t.amt;g[k].items.push(t);tot+=t.amt});
  var keys=Object.keys(g).sort(function(a,b){return g[b].amt-g[a].amt});
  if(!keys.length){el.innerHTML=nav+'<div class="subtext" style="margin:6px 0 0">Nothing logged in '+monthName(mk)+'. Your purchases appear here by category: groceries, transport, travel and more.</div>';return}
  var mx=g[keys[0]].amt;
  el.innerHTML=nav+'<div class="subtext" style="margin:4px 0 0;font-size:11px">'+money(tot)+' in '+list.length+' purchases</div><div class="cb-leg"><span><i style="background:'+COL.need+'"></i>Need</span><span><i style="background:'+COL.happy+'"></i>Joy</span><span><i style="background:'+COL.show+'"></i>Show-off</span><span><i style="background:'+COL.auto+'"></i>Autopilot</span></div>'+
    keys.map(function(k){var s=BY[k],x=g[k],w=x.amt/mx*100;
      var bar=['need','happy','show','auto','none'].filter(function(ty){return x.ty[ty]}).map(function(ty){return '<i style="width:'+(x.ty[ty]/x.amt*w)+'%;background:'+COL[ty]+'"></i>'}).join('');
      var top=x.items.slice().sort(function(a,b){return b.amt-a.amt}).slice(0,5).map(function(t){return '<div><span>'+E(t.desc)+'</span><span>'+money(t.amt)+'</span></div>'}).join('');
      return '<div class="cb-row" onclick="this.classList.toggle(\'open\')"><div class="i">'+s[1]+'</div><div class="n">'+s[2]+'<small>'+x.n+' purchase'+(x.n>1?'s':'')+'</small></div><div class="a">'+money(x.amt)+'<small>'+Math.round(x.amt/tot*100)+'%</small></div><div class="cb-bar">'+bar+'</div><div class="cb-list">'+top+'</div></div>'}).join('')}
/* inside "Where it went so far": each feeling opens into its categories */
var TN={need:['Need','◆'],happy:['Joy','✦'],show:['Show-off','◇'],auto:['Autopilot','○'],none:['Not sorted yet','·']};
function renderInside(){var el=document.getElementById('monthShare');if(!el)return;var old=document.getElementById('subInside');if(old)old.remove();var list=txFor(monthKey());if(!list.length)return;
  var by={};list.forEach(function(t){var ty=t.type||'none',k=subOf(t);by[ty]=by[ty]||{tot:0,s:{}};by[ty].tot+=t.amt;by[ty].s[k]=(by[ty].s[k]||0)+t.amt});
  var h='<div id="subInside" style="margin-top:14px"><div class="flbl" style="margin:0 0 8px">Inside each one</div>';
  ['need','happy','show','auto','none'].forEach(function(ty){var g=by[ty];if(!g)return;var ks=Object.keys(g.s).sort(function(a,b){return g.s[b]-g.s[a]});
    h+='<div style="padding:10px 12px;border-radius:14px;margin-bottom:8px;background:rgba(255,255,255,.035);border-left:3px solid '+COL[ty]+'"><div style="display:flex;justify-content:space-between;font-size:12.5px;color:#fff;font-weight:600"><span>'+TN[ty][1]+' '+TN[ty][0]+'</span><span style="color:#f3dfa6">'+money(g.tot)+'</span></div>'+
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+ks.map(function(k){return '<span style="padding:5px 9px;border-radius:12px;background:rgba(255,255,255,.06);font-size:10.5px;color:rgba(255,255,255,.85)">'+BY[k][1]+' '+BY[k][2]+' · <b style="color:#fff">'+money(g.s[k])+'</b></span>'}).join('')+'</div></div>'});
  el.insertAdjacentHTML('beforeend',h+'</div>')}
var _home=window.renderHome;window.renderHome=function(){_home.apply(this,arguments);try{renderCats();renderInside()}catch(e){console.error(e)}};

/* statements: imported purchases get their category too */
var _imp=window.importToSort;window.importToSort=function(){var n=Q.tx.length;_imp.apply(this,arguments);for(var i=n;i<Q.tx.length;i++){var t=Q.tx[i];if(!t.sub)t.sub=guess(t.desc);if(NEED_SUBS[t.sub])t.type='need'}sv();try{renderHome()}catch(e){}};
/* purchases already logged: groceries and bills become needs */
(function(){if(!Q)return;var ch=0;(Q.tx||[]).forEach(function(t){if(NEED_SUBS[subOf(t)]&&t.type!=='need'){t.type='need';ch++}});if(ch)sv()})();
try{renderHome()}catch(e){}
})();
