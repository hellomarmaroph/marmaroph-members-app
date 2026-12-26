/* Marmaroph · The Abundance Plan cover: a living tree that grows with you.
   Roots = Level 1 (debt-free ground) · trunk = Level 2 (breathing room) ·
   branches = Level 3 (dreams) · leaves and golden fruit = Level 4 (wealth).
   It grows with your level and your progress, sways in the wind, follows your finger,
   and drops golden leaves when you touch it. Tap a part to see what it means. */
(function(){
if(!window.QLCover)return;
var PARTS=[{n:1,t:'Roots',l:'Clear the Weight',s:'debt-free ground'},{n:2,t:'Trunk',l:'Breathing Room',s:'6 months safe'},{n:3,t:'Branches',l:'Dream & Build',s:'your dreams grow'},{n:4,t:'Leaves & fruit',l:'Make It Grow',s:'wealth for life'}];
var css='.qlt{position:absolute;inset:0;z-index:1;border-radius:inherit;overflow:hidden;touch-action:pan-y}.qlt canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
 '.qlt-tip{position:absolute;left:50%;transform:translate(-50%,8px);opacity:0;transition:opacity .35s,transform .35s;pointer-events:none;padding:8px 14px;border-radius:16px;background:rgba(10,14,40,.78);border:1px solid rgba(246,227,173,.4);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);text-align:center;white-space:nowrap;z-index:3}'+
 '.qlt-tip.on{opacity:1;transform:translate(-50%,0)}.qlt-tip b{display:block;font:700 8.5px Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#f3dfa6}.qlt-tip span{display:block;font:italic 15px "Cormorant Garamond",serif;color:#fff;margin-top:2px}.qlt-tip small{display:block;font:600 9px Montserrat,sans-serif;color:#7ee0a0;letter-spacing:.12em;margin-top:3px}'+
 '.qlt-hint{position:absolute;left:0;right:0;bottom:62px;text-align:center;font:600 8.5px Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:rgba(246,227,173,.45);z-index:2;pointer-events:none;animation:qltH 3.5s ease-in-out infinite}@keyframes qltH{50%{opacity:.35}}'+
 '.ql-cover.qlc-tree{height:430px}.ql-cover.qlc-tree .qc-foot{z-index:3}.ql-cover.qlc-tree .qc-text{z-index:3;pointer-events:none}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* a stable tree shape (same tree every visit) */
function rng(seed){return function(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}}
function build(){var R=rng(20261226),B=[];
  function br(d,a,len,par){var b={d:d,a:a,len:len,par:par,kids:[],ph:R()*6.28,leaf:[]};B.push(b);
    if(d<6){var n=d<2?2:(R()<.35?3:2);for(var i=0;i<n;i++){var sp=(n===2?(i?1:-1)*(.32+R()*.22):(i-1)*(.48+R()*.1));b.kids.push(br(d+1,a+sp+(R()-.5)*.18,len*(.70+R()*.12),b))}}
    else for(var j=0;j<5;j++)b.leaf.push({dx:(R()-.5)*16,dy:(R()-.5)*14,r:2.2+R()*2.6,ph:R()*6.28,hue:R()});
    b.kids.forEach(function(k){});return b}
  var root=br(0,0,1,null);var roots=[];for(var i=0;i<7;i++)roots.push({a:(i/6-.5)*2.4+(R()-.5)*.25,len:.5+R()*.55,bend:(R()-.5)*.9,ph:R()*6.28,sub:R()});
  var fruit=[];B.forEach(function(b){if(b.d===5&&R()<.45)fruit.push({b:b,ph:R()*6.28})});
  return{B:B,root:root,roots:roots,fruit:fruit}}
var T=build();
function make(el,o){var host=el.querySelector('.qlt');if(!host){host=document.createElement('div');host.className='qlt';host.innerHTML='<canvas></canvas><div class="qlt-tip"></div><div class="qlt-hint">touch the tree</div>';el.insertBefore(host,el.firstChild)}
  el.classList.add('qlc-tree');var cv=host.querySelector('canvas'),ctx=cv.getContext('2d'),tip=host.querySelector('.qlt-tip'),hint=host.querySelector('.qlt-hint');
  var lvl=Math.max(1,Math.min(4,o.level||1)),pct=Math.max(0,Math.min(1,o.pct||0)),g=(lvl-1)+Math.max(.08,pct)*.999; /* growth 0..4 */
  var W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1),wind=0,windT=0,touchX=null,parts=[],motes=[],t0=performance.now(),run=true,still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(var i=0;i<26;i++)motes.push({x:Math.random(),y:Math.random(),s:.3+Math.random()*.7,ph:Math.random()*6.28});
  function size(){var r=host.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  size();
  var ground=function(){return H*.775},baseX=function(){return W*.5};
  var grow={roots:Math.min(1,.35+g*.65),trunk:Math.max(.5,Math.min(1,.5+(g-.8)*.5)),depth:Math.min(6.999,1.2+Math.max(0,g-1)*2.6),leaves:Math.max(.3,Math.min(1,(g-1.5)/2.2)),fruit:Math.max(0,Math.min(1,(g-3)/1))};
  function done(n){return n<lvl}
  function draw(now){var tt=(now-t0)/1000;ctx.clearRect(0,0,W,H);
    wind+=((touchX==null?Math.sin(tt*.6)*.25:(touchX-baseX())/W*1.6)-wind)*.04;windT+=.016;
    var gy=ground(),bx=baseX(),unit=Math.min(H*.215,W*.27);
    /* soft ground glow */
    var gg=ctx.createRadialGradient(bx,gy,4,bx,gy,W*.55);gg.addColorStop(0,'rgba(246,227,173,.22)');gg.addColorStop(1,'rgba(246,227,173,0)');ctx.fillStyle=gg;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(246,227,173,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(W*.12,gy);ctx.quadraticCurveTo(bx,gy-5,W*.88,gy);ctx.stroke();
    /* roots, with light rising when level 1 is done or current */
    T.roots.forEach(function(r){var L=unit*(lvl===1?.95:.6)*r.len*grow.roots,a=Math.PI/2+r.a*.5,ex=bx+Math.cos(a)*L*.9+r.bend*20,ey=gy+Math.sin(a)*L*.45;
      ctx.strokeStyle=done(1)||lvl===1?'rgba(231,200,119,.55)':'rgba(231,200,119,.28)';ctx.lineWidth=(lvl===1?2.8:2.2)*(1-r.sub*.4);ctx.shadowColor='rgba(246,227,173,.5)';ctx.shadowBlur=lvl===1?8:0;ctx.beginPath();ctx.moveTo(bx,gy);ctx.quadraticCurveTo(bx+(ex-bx)*.4+r.bend*30,gy+(ey-gy)*.2,ex,ey);ctx.stroke();
      var k=(tt*.35+r.ph)%1;ctx.shadowBlur=0;ctx.fillStyle='rgba(255,240,200,'+(.8*(1-k))+')';ctx.beginPath();ctx.arc(ex+(bx-ex)*k,ey+(gy-ey)*k,1.6,0,6.28);ctx.fill()});
    /* branches */
    var tips=[];
    (function walk(b,x,y,ang,depthLeft){var full=b.d<Math.floor(grow.depth),part=b.d===Math.floor(grow.depth)?grow.depth%1:full?1:0;if(part<=0)return;
      var sway=still?0:(Math.sin(tt*1.3+b.ph)*.025*(b.d+1)+wind*.06*(b.d+1));var a=ang+b.a+sway,len=unit*(b.d===0?.8*grow.trunk:.66*Math.pow(.88,b.d))*b.len*part;
      var x2=x+Math.sin(a)*len,y2=y-Math.cos(a)*len,w=Math.max(.8,(b.d===0?11:9*Math.pow(.62,b.d))*(b.d===0?.6+grow.trunk*.4:1));
      var grd=ctx.createLinearGradient(x,y,x2,y2);grd.addColorStop(0,b.d<2?'#8a6a2e':'#b8913d');grd.addColorStop(1,b.d<2?'#c9a24c':'#e7c877');
      ctx.strokeStyle=grd;ctx.lineWidth=w;ctx.lineCap='round';ctx.shadowColor='rgba(246,227,173,.35)';ctx.shadowBlur=b.d<3?8:4;ctx.beginPath();ctx.moveTo(x,y);
      var mx=(x+x2)/2+Math.cos(a)*len*.08,my=(y+y2)/2+Math.sin(a)*len*.08;ctx.quadraticCurveTo(mx,my,x2,y2);ctx.stroke();ctx.shadowBlur=0;
      var kidsOn=part>=1&&b.kids.length&&b.d+1<=grow.depth;if(kidsOn)b.kids.forEach(function(k){walk(k,x2,y2,a)});
      if(!kidsOn&&b.d>=1)tips.push({b:b,x:x2,y:y2});else if(b.d>=3&&part>=1)tips.push({b:b,x:x2,y:y2,small:1})})(T.root,bx,gy,0);
    /* leaves */
    if(grow.leaves>0)tips.forEach(function(p,i){var L=p.b.leaf.length?p.b.leaf:[0,1,2,3,4].map(function(j){var an=p.b.ph+j*1.26,d=3+j*2.6;return{dx:Math.cos(an)*d,dy:Math.sin(an)*d*.8,r:2.4+((p.b.ph*(j+1))%1)*2.2,ph:p.b.ph+j,hue:((p.b.ph*3+j)%1)}});L.forEach(function(f,j){if(j>=Math.ceil(grow.leaves*5)||(p.small&&j>1))return;
      var tw=still?1:.65+.35*Math.sin(tt*2+f.ph),x=p.x+f.dx*(p.small?.5:1),y=p.y+f.dy*(p.small?.5:1);ctx.fillStyle=f.hue<.6?'rgba(126,224,160,'+(.55*tw)+')':'rgba(246,227,173,'+(.7*tw)+')';
      ctx.beginPath();ctx.ellipse(x,y,f.r*(p.small?.7:1),f.r*.62*(p.small?.7:1),f.ph,0,6.28);ctx.fill()})});
    /* golden fruit */
    if(grow.fruit>0)T.fruit.forEach(function(f,i){if(i/T.fruit.length>grow.fruit)return;var tip=tips.filter(function(p){return p.b===f.b})[0];if(!tip)return;var y=tip.y+6+Math.sin(tt*1.4+f.ph)*1.5,r=3.4;
      var fg=ctx.createRadialGradient(tip.x,y,0,tip.x,y,r*3.4);fg.addColorStop(0,'rgba(255,236,180,.95)');fg.addColorStop(.35,'rgba(231,200,119,.7)');fg.addColorStop(1,'rgba(231,200,119,0)');ctx.fillStyle=fg;ctx.beginPath();ctx.arc(tip.x,y,r*3.4,0,6.28);ctx.fill()});
    /* buds where the next growth will come (your level, still growing) */
    if(lvl<4&&!still)tips.filter(function(p,i){return !p.small&&i%3===0}).slice(0,10).forEach(function(p,i){var k=.5+.5*Math.sin(tt*2.2+i);ctx.fillStyle='rgba(255,243,207,'+(.25+.5*k)+')';ctx.beginPath();ctx.arc(p.x,p.y,1.6+k*1.4,0,6.28);ctx.fill()});
    /* fireflies */
    motes.forEach(function(m){var x=(m.x*W+Math.sin(tt*.3*m.s+m.ph)*30+wind*20)%W,y=(m.y*H*.85+Math.cos(tt*.4*m.s+m.ph)*18);var a=.25+.35*Math.sin(tt*1.7+m.ph);ctx.fillStyle='rgba(255,236,180,'+a+')';ctx.beginPath();ctx.arc(x,y,1.1+m.s,0,6.28);ctx.fill()});
    /* falling golden leaves from touches */
    parts=parts.filter(function(p){p.vy+=.02;p.x+=p.vx+Math.sin(tt*3+p.ph)*.6+wind*.5;p.y+=p.vy;p.life-=.008;if(p.life<=0||p.y>H)return false;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(tt*2+p.ph);ctx.fillStyle=p.c.replace('A',(Math.min(1,p.life*1.4)).toFixed(2));ctx.beginPath();ctx.ellipse(0,0,p.r,p.r*.55,0,0,6.28);ctx.fill();ctx.restore();return true});
    T._tips=tips;
    if(run&&!still)requestAnimationFrame(draw)}
  function tipAt(x,y){var gy=ground(),u=Math.min(H*.215,W*.27),n;if(y>gy)n=1;else if(y>gy-u*.95*grow.trunk)n=2;else if(y>gy-u*1.7)n=3;else n=4;var P=PARTS[n-1];
    tip.innerHTML='<b>'+P.t+' · Level '+P.n+'</b><span>'+P.l+' · '+P.s+'</span><small>'+(n<lvl?'✓ GROWN':n===lvl?'YOU ARE HERE · '+Math.round(pct*100)+'%':'STILL TO GROW')+'</small>';
    tip.style.top=Math.max(110,Math.min(H-120,y-80))+'px';tip.classList.add('on');clearTimeout(tip._t);tip._t=setTimeout(function(){tip.classList.remove('on')},2600)}
  function burst(x,y){for(var i=0;i<14;i++)parts.push({x:x+(Math.random()-.5)*30,y:y+(Math.random()-.5)*20,vx:(Math.random()-.5)*1.6,vy:-Math.random()*1.4,r:2.5+Math.random()*2.5,ph:Math.random()*6,life:1,c:Math.random()<.6?'rgba(246,227,173,A)':'rgba(126,224,160,A)'})}
  function pos(e){var r=cv.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return{x:p.clientX-r.left,y:p.clientY-r.top}}
  cv.onpointerdown=function(e){var p=pos(e);touchX=p.x;burst(p.x,p.y);tipAt(p.x,p.y);hint.style.display='none';if(still)draw(performance.now())};
  cv.onpointermove=function(e){if(touchX!=null)touchX=pos(e).x};
  cv.onpointerup=cv.onpointerleave=cv.onpointercancel=function(){touchX=null};
  if(host._ro)host._ro.disconnect();host._ro=new ResizeObserver(function(){size();if(still)draw(performance.now())});host._ro.observe(host);
  if(host._stop)host._stop();var vis=true;
  var io=new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis&&!run&&!document.hidden){run=true;requestAnimationFrame(draw)}else if(!vis)run=false});io.observe(host);
  var onVis=function(){if(document.hidden)run=false;else if(vis&&!run){run=true;requestAnimationFrame(draw)}};document.addEventListener('visibilitychange',onVis);
  host._stop=function(){run=false;io.disconnect();document.removeEventListener('visibilitychange',onVis)};
  requestAnimationFrame(draw)}
var _lp=window.levelPct;if(_lp)window.levelPct=function(){try{if(window.lhGoal&&window.Q&&Q.level){var g=lhGoal();if(g&&g.p!=null)return g.p}}catch(e){}return _lp.apply(this,arguments)};
var _r=QLCover.render;QLCover.render=function(el,o){if(el&&el.id==='qlCover'){el.querySelectorAll(':scope > .qlc-img, :scope > .qlc-veil, :scope > svg.qlc-art').forEach(function(n){n.remove()});
    var p=o&&o.pct;try{if(window.lhGoal){var gi=lhGoal();if(gi&&gi.p!=null)p=gi.p}}catch(e){}
    var k=JSON.stringify([o&&o.level,Math.round((p||0)*100)]);if(el._qlt===k&&el.querySelector('.qlt'))return;el._qlt=k;
    make(el,{level:o&&o.level,pct:p});return}
  return _r.apply(this,arguments)};
})();
