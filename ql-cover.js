/* The Abundance Plan animated cover — shared by finance-tracker.html (inside) and the Quiet Abundance ritual (outside card).
   QLCover.render(el, {level, pct, compact})  ·  QLCover.summary()  reads the ledger saved on this phone. */
(function(){
  var LV={1:'Clear the Weight',2:'Breathing Room',3:'Dream & Build',4:'Make It Grow'};
  var SHORT={1:'Debt',2:'Paycheck',3:'Savings',4:'Wealth'};
  var injected=false;
  function css(){
    if(injected)return;injected=true;
    var s=document.createElement('style');
    s.textContent=
    '.qlc{position:relative;overflow:hidden;isolation:isolate}'+
    '.qlc svg.qlc-art{position:absolute;inset:0;width:100%;height:100%;display:block}'+
    '.qlc .tw{animation:qlcTw var(--d,4s) ease-in-out infinite;animation-delay:var(--dl,0s)}'+
    '@keyframes qlcTw{0%,100%{opacity:.15}50%{opacity:.95}}'+
    '.qlc .aur1{animation:qlcA1 16s ease-in-out infinite alternate}'+
    '.qlc .aur2{animation:qlcA2 21s ease-in-out infinite alternate}'+
    '@keyframes qlcA1{from{transform:translate(-30px,0) scale(1)}to{transform:translate(40px,14px) scale(1.15)}}'+
    '@keyframes qlcA2{from{transform:translate(30px,6px) scale(1.1)}to{transform:translate(-40px,-10px) scale(.95)}}'+
    '.qlc .wave{animation:qlcWave 6s linear infinite}.qlc .wave2{animation:qlcWave 9s linear infinite reverse}'+
    '@keyframes qlcWave{from{transform:translateX(0)}to{transform:translateX(-120px)}}'+
    '.qlc .fill{transition:transform 2.2s cubic-bezier(.2,.8,.2,1)}'+
    '.qlc .pt{animation:qlcRise var(--d,5s) ease-in infinite;animation-delay:var(--dl,0s);opacity:0}'+
    '@keyframes qlcRise{0%{transform:translate(0,0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translate(var(--x,0px),-150px) scale(1.1);opacity:0}}'+
    '.qlc .seg{stroke-dasharray:200;stroke-dashoffset:200;animation:qlcDraw 1.6s ease-out forwards;animation-delay:var(--dl,0s)}'+
    '@keyframes qlcDraw{to{stroke-dashoffset:0}}'+
    '.qlc .halo{transform-box:fill-box;transform-origin:center;animation:qlcHalo 2.8s ease-in-out infinite}'+
    '@keyframes qlcHalo{0%,100%{transform:scale(.8);opacity:.35}50%{transform:scale(1.35);opacity:.9}}'+
    '.qlc .spark{transform-box:fill-box;transform-origin:center;animation:qlcSpin 14s linear infinite}'+
    '@keyframes qlcSpin{to{transform:rotate(360deg)}}'+
    '.qlc .branch{transform-origin:0 300px;animation:qlcSway 7s ease-in-out infinite alternate}'+
    '@keyframes qlcSway{from{transform:rotate(-1.5deg)}to{transform:rotate(1.8deg)}}'+
    '.qlc .shoot{animation:qlcShoot 11s ease-in infinite;opacity:0}'+
    '@keyframes qlcShoot{0%,82%{transform:translate(0,0);opacity:0}84%{opacity:1}92%{transform:translate(-170px,70px);opacity:0}100%{opacity:0}}'+
    '.qlc .moonglow{animation:qlcGlow 5s ease-in-out infinite}'+
    '@keyframes qlcGlow{0%,100%{opacity:.55}50%{opacity:.9}}'+
    '.qlc .shine{animation:qlcShine 5.5s ease-in-out infinite}'+
    '@keyframes qlcShine{0%,100%{opacity:.25}50%{opacity:.55}}'+
    '.qlc .qlc-img{position:absolute;inset:-6%;background-size:cover;background-position:center;animation:qlcKen 26s ease-in-out infinite alternate;filter:saturate(1.08) contrast(1.04)}'+
    '@keyframes qlcKen{0%{transform:scale(1) translate(0,0)}50%{transform:scale(1.08) translate(-1.5%,1%)}100%{transform:scale(1.14) translate(1.5%,-1.5%)}}'+
    '.qlc .qlc-veil{position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 20%,transparent 40%,rgba(6,12,30,.55)),linear-gradient(180deg,rgba(6,12,30,.35),transparent 35%,transparent 60%,rgba(11,16,38,.92))}'+
    '@media (prefers-reduced-motion:reduce){.qlc .qlc-img{animation:none!important}.qlc *{animation:none!important;transition:none!important}.qlc .seg{stroke-dashoffset:0}.qlc .pt{opacity:.5}}';
    document.head.appendChild(s);
  }
  function rnd(seed){return function(){seed=(seed*9301+49297)%233280;return seed/233280}}
  function sparkle(x,y,r){ /* four-pointed brand star ✦ */
    return 'M'+x+' '+(y-r)+' Q'+(x+r*.18)+' '+(y-r*.18)+' '+(x+r)+' '+y+' Q'+(x+r*.18)+' '+(y+r*.18)+' '+x+' '+(y+r)+' Q'+(x-r*.18)+' '+(y+r*.18)+' '+(x-r)+' '+y+' Q'+(x-r*.18)+' '+(y-r*.18)+' '+x+' '+(y-r)+'Z';
  }
  var uid=0;
  function overlay(o){
    uid++;var r=rnd(11+(o.level||0)),h='<svg class="qlc-art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="qo'+uid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4dba0"/><stop offset="1" stop-color="#c99a45"/></linearGradient></defs>';
    for(var i=0;i<34;i++){h+='<circle class="tw" cx="'+(r()*400).toFixed(1)+'" cy="'+(r()*220).toFixed(1)+'" r="'+(r()*1+.4).toFixed(2)+'" fill="#fff8e6" style="--d:'+(2.5+r()*4).toFixed(1)+'s;--dl:'+(r()*4).toFixed(1)+'s"/>'}
    for(i=0;i<6;i++){h+='<path class="tw" d="'+sparkle(20+r()*360,15+r()*190,2+r()*2.5)+'" fill="url(#qo'+uid+')" style="--d:'+(3+r()*3).toFixed(1)+'s;--dl:'+(r()*3).toFixed(1)+'s"/>'}
    for(i=0;i<18;i++){var px=r()*400,py=230+r()*60;h+='<circle class="pt" cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="'+(.8+r()*1.5).toFixed(1)+'" fill="url(#qo'+uid+')" style="--d:'+(5+r()*5).toFixed(1)+'s;--dl:'+(r()*7).toFixed(1)+'s;--x:'+((r()-.5)*60).toFixed(0)+'px"/>'}
    h+='<line class="shoot" x1="380" y1="18" x2="352" y2="30" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>';
    return h+'</svg>';
  }
  function svg(o){
    uid++;var id='qlc'+uid,level=Math.max(0,Math.min(4,o.level||0)),pct=Math.max(0,Math.min(1,o.pct||0)),compact=!!o.compact,r=rnd(7);
    var h='<svg class="qlc-art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+
      '<linearGradient id="'+id+'sky" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#06333a"/><stop offset=".55" stop-color="#0a1a33"/><stop offset="1" stop-color="#0b1026"/></linearGradient>'+
      '<filter id="'+id+'blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>'+
      '<filter id="'+id+'soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>'+
      '<radialGradient id="'+id+'moon" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f6e6c0" stop-opacity=".55"/><stop offset="1" stop-color="#f6e6c0" stop-opacity="0"/></radialGradient>'+
      '<linearGradient id="'+id+'gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0cf7e"/><stop offset=".45" stop-color="#d4a94e"/><stop offset="1" stop-color="#8f5c26"/></linearGradient>'+
      '<linearGradient id="'+id+'glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".22"/><stop offset=".5" stop-color="#9fd6eb" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity=".14"/></linearGradient>'+
      '<clipPath id="'+id+'bowl"><path d="M128 206 Q128 270 200 270 Q272 270 272 206 Z"/></clipPath>'+
      '<linearGradient id="'+id+'fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#0b1026" stop-opacity="0"/><stop offset="1" stop-color="#0b1026" stop-opacity="'+(compact?.55:.85)+'"/></linearGradient>'+
      '</defs>';
    h+='<rect width="400" height="300" fill="url(#'+id+'sky)"/>';
    h+='<g filter="url(#'+id+'blur)"><ellipse class="aur1" cx="110" cy="90" rx="150" ry="42" fill="#2fa69a" opacity=".34"/><ellipse class="aur2" cx="300" cy="140" rx="130" ry="36" fill="#c98458" opacity=".2"/><ellipse class="aur1" cx="230" cy="40" rx="110" ry="26" fill="#9fd6eb" opacity=".16"/></g>';
    for(var i=0;i<46;i++){var x=r()*400,y=r()*190,s=r()*1.1+.35;h+='<circle class="tw" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+s.toFixed(2)+'" fill="#fff" style="--d:'+(2.5+r()*4).toFixed(1)+'s;--dl:'+(r()*4).toFixed(1)+'s"/>'}
    h+='<line class="shoot" x1="380" y1="18" x2="352" y2="30" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>';
    /* crescent moon */
    h+='<circle class="moonglow" cx="346" cy="52" r="44" fill="url(#'+id+'moon)"/><path d="M356 30 A24 24 0 1 0 356 76 A19 19 0 1 1 356 30 Z" fill="#f3e3bd" opacity=".92"/>';
    /* the four levels as a rising constellation */
    var P=[[48,226],[100,192],[150,166],[206,142]];
    for(var k=0;k<3;k++){
      var a=P[k],b=P[k+1],done=level>k+1;
      h+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(done?'#d4b366':'rgba(255,255,255,.22)')+'" stroke-width="'+(done?1.3:.9)+'" '+(done?'class="seg" style="--dl:'+(k*.5)+'s"':'stroke-dasharray="3 4"')+'/>';
    }
    P.forEach(function(p,n){
      var lv=n+1,now=lv===level,done=lv<level;
      if(now)h+='<circle class="halo" cx="'+p[0]+'" cy="'+p[1]+'" r="15" fill="#d4b366" opacity=".5" filter="url(#'+id+'soft)"/>';
      h+='<path class="'+(now?'spark':'')+'" d="'+sparkle(p[0],p[1],now?11:done?7.5:6)+'" fill="'+(now||done?'url(#'+id+'gold)':'none')+'" stroke="'+(now||done?'#f4dba0':'rgba(255,255,255,.4)')+'" stroke-width=".8"/>';
      if(!compact)h+='<text x="'+(p[0]+(now?15:11))+'" y="'+(p[1]+3)+'" text-anchor="start" font-family="Montserrat,sans-serif" font-size="7" letter-spacing="1.4" fill="'+(now?'#d4b366':'rgba(255,255,255,.4)')+'">'+lv+' · '+SHORT[lv].toUpperCase()+'</text>';
    });
    /* leafy branch, like the logo */
    h+='<g transform="translate(400 0) scale(-1 1)"><g class="branch" opacity=".75"><path d="M-6 300 C40 262 62 236 96 214" stroke="#1d6a5f" stroke-width="2.2" fill="none"/>';
    [[18,282,-40],[34,268,30],[50,254,-35],[64,242,28],[80,226,-30],[92,216,20]].forEach(function(l){h+='<ellipse cx="'+l[0]+'" cy="'+l[1]+'" rx="11" ry="4.2" fill="#2fa69a" opacity=".55" transform="rotate('+l[2]+' '+l[0]+' '+l[1]+')"/>'});
    h+='</g></g>';
    /* abundance bowl filling with gold */
    var top=270-Math.max(.06,pct)*62;
    h+='<ellipse cx="200" cy="274" rx="88" ry="10" fill="#d4b366" opacity=".25" filter="url(#'+id+'blur)"/>';
    h+='<g clip-path="url(#'+id+'bowl)"><g class="fill" style="transform:translateY('+(top-206).toFixed(1)+'px)">'+
       '<g class="wave2"><path d="M80 202 q20 -5 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V300 H80Z" fill="#f4dba0" opacity=".6"/></g>'+
       '<g class="wave"><path d="M100 206 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V300 H100Z" fill="url(#'+id+'gold)"/></g></g></g>';
    h+='<path d="M128 206 Q128 270 200 270 Q272 270 272 206 Z" fill="url(#'+id+'glass)" stroke="rgba(255,255,255,.35)" stroke-width="1"/>';
    h+='<ellipse cx="200" cy="206" rx="72" ry="8" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.45)" stroke-width="1"/>';
    h+='<path class="shine" d="M140 214 Q142 248 168 262" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/>';
    for(var j=0;j<16;j++){var px=146+r()*108,py=214+r()*20,big=r()>.7;
      h+=big?'<path class="pt" d="'+sparkle(px,py,3.2)+'" fill="#f4dba0" style="--d:'+(4+r()*4).toFixed(1)+'s;--dl:'+(r()*6).toFixed(1)+'s;--x:'+((r()-.5)*40).toFixed(0)+'px"/>':
        '<circle class="pt" cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="'+(1+r()*1.4).toFixed(1)+'" fill="#d4b366" style="--d:'+(4+r()*4).toFixed(1)+'s;--dl:'+(r()*6).toFixed(1)+'s;--x:'+((r()-.5)*40).toFixed(0)+'px"/>'}
    h+='<rect width="400" height="300" fill="url(#'+id+'fade)"/>';
    return h+'</svg>';
  }
  function render(el,o){
    css();o=o||{};el.classList.add('qlc');
    el.querySelectorAll(':scope > .qlc-img, :scope > .qlc-veil, :scope > svg.qlc-art').forEach(function(n){n.remove()});
    /* crisp animated vector art by default; a photo only when a sharp one is given */
    var img=o.image&&!/level-\d|ledger-/.test(o.image)?o.image:'';
    var tmp=document.createElement('div');
    if(img){tmp.innerHTML='<div class="qlc-img" style="background-image:url(\''+img+'\')"></div><div class="qlc-veil"></div>'+overlay(o)}
    else tmp.innerHTML=svg(o);
    var kids=Array.prototype.slice.call(tmp.childNodes).reverse();
    kids.forEach(function(k){el.insertBefore(k,el.firstChild)});
  }
  function summary(){
    var Q=null;try{Q=JSON.parse(localStorage.getItem('ql_v2')||'null')}catch(e){}
    var lvl=(Q&&Q.level)||+(localStorage.getItem('qa_lvl')||0)||0;
    if(!Q)return{level:lvl,name:LV[lvl]||'',pct:0,started:false};
    var sum=function(a,f){return (a||[]).reduce(function(s,x){return s+(+x[f]||0)},0)};
    var pct=0,inc=+Q.baseIncome||0,rate=Math.max(10,+Q.saveRate||10);
    if(lvl===1){var bal=(Q.debts||[]).reduce(function(s,d){return s+Math.max(0,d.balance)},0),org=(Q.debts||[]).reduce(function(s,d){return s+(d.original||d.balance)},0);pct=org?1-bal/org:0}
    if(lvl===2){var t=inc*(Q.cushionMonths||6);pct=t?sum(Q.deposits,'amount')/t:0}
    if(lvl===3&&Q.goal&&Q.goal.target){var g=Math.max(0,sum(Q.deposits,'amount')-inc*(Q.cushionMonths||6))+sum(Q.investments,'amount');pct=g/Q.goal.target}
    if(lvl===4&&Q.longGoal&&Q.longGoal.target)pct=sum(Q.investments,'amount')/Q.longGoal.target;
    return{level:lvl,name:LV[lvl]||'',pct:Math.max(0,Math.min(1,pct)),started:!!inc,cur:Q.cur||'$',live:inc*(1-rate/100),rate:rate,
      unsorted:(Q.tx||[]).filter(function(t){return !t.type}).length};
  }
  var PHRASES=['Quiet money is still money. Watch it grow.','You are not behind. You are beginning.','What you track, you can transform.','Pay yourself first. Then live beautifully on the rest.','Real wealth is often invisible.','Every expense is a choice, not a verdict.','Calm is a financial strategy.','Your future self is watching. Make her proud.','Enough is a feeling you can practice.','Small, steady, quiet. That is how abundance builds.'];
  function phrase(){var d=new Date(),s=new Date(d.getFullYear(),0,0),n=Math.floor((d-s)/864e5);return PHRASES[n%PHRASES.length]}
  function greeting(){var h=new Date().getHours();return h<5?'Good night':h<12?'Good morning':h<18?'Good afternoon':'Good evening'}
  window.QLCover={render:render,summary:summary,phrase:phrase,greeting:greeting,LEVELS:LV};
})();
