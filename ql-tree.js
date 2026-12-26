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
var IMG=new Image();IMG.src='img/ql/tree-of-abundance.jpg';
/* where things are in the painting, as fractions of its height */
var P={top:.25,canopyTop:.275,canopyMid:.36,split:.47,dripTop:.5,dripBottom:.63,ground:.678,rootsEnd:.9,cx:.5,cy:.42,rx:.42,ry:.15};
var BAND={1:[P.rootsEnd,P.ground],2:[P.ground,P.split],3:[P.split,P.canopyMid],4:[P.canopyMid,P.canopyTop-.01]};
function make(el,o){var host=el.querySelector('.qlt');if(!host){host=document.createElement('div');host.className='qlt';host.innerHTML='<canvas></canvas><div class="qlt-tip"></div><div class="qlt-hint">touch the tree</div>';el.insertBefore(host,el.firstChild)}
  el.classList.add('qlc-tree');var cv=host.querySelector('canvas'),ctx=cv.getContext('2d'),tip=host.querySelector('.qlt-tip'),hint=host.querySelector('.qlt-hint');
  var lvl=Math.max(1,Math.min(4,o.level||1)),pct=Math.max(0,Math.min(1,o.pct||0));
  var bd=BAND[lvl],front=bd[0]-(bd[0]-bd[1])*Math.max(.12,pct); /* lit below this line of the painting */
  var W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1),S=1,ox=0,oy=0,iw=756,ih=1344,parts=[],drops=[],tw=[],run=true,t0=performance.now(),touch=null,
    still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,off=document.createElement('canvas'),octx=off.getContext('2d');
  function size(){var r=host.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    iw=IMG.naturalWidth||756;ih=IMG.naturalHeight||1344;S=(H*.7)/(ih*(P.rootsEnd-P.top));ox=(W-iw*S)/2;oy=H*.165-ih*P.top*S;
    off.width=Math.ceil(iw*S*dpr);off.height=Math.ceil(ih*S*dpr);paintOff()}
  function Y(f){return oy+ih*S*f}function X(f){return ox+iw*S*f}
  /* the painting, softly faded into the night at its edges */
  function paintOff(){if(!IMG.complete||!IMG.naturalWidth)return;var w=off.width,h=off.height;octx.setTransform(1,0,0,1,0,0);octx.clearRect(0,0,w,h);octx.globalCompositeOperation='source-over';octx.drawImage(IMG,0,0,w,h);
    octx.globalCompositeOperation='destination-in';var m=octx.createRadialGradient(w*.5,h*.55,w*.18,w*.5,h*.55,w*.62);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.75,'rgba(0,0,0,.9)');m.addColorStop(1,'rgba(0,0,0,0)');octx.fillStyle=m;octx.fillRect(0,0,w,h);octx.globalCompositeOperation='source-over'}
  size();if(!IMG.complete)IMG.onload=function(){size()};
  for(var i=0;i<70;i++){var a=Math.random()*6.28,r=Math.sqrt(Math.random());tw.push({x:P.cx+Math.cos(a)*r*P.rx*.95,y:P.cy+Math.sin(a)*r*P.ry*1.15,ph:Math.random()*6.28,s:.6+Math.random()*1.2})}
  function draw(now){var t=(now-t0)/1000;ctx.clearRect(0,0,W,H);var breathe=still?1:.92+.08*Math.sin(t*1.1);
    ctx.globalAlpha=breathe;ctx.globalCompositeOperation='screen';ctx.drawImage(off,ox,oy,iw*S,ih*S);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    /* what is still to grow rests in shadow; the light rises to where you are */
    var fy=Y(front),soft=26,sh=ctx.createLinearGradient(0,fy-soft,0,fy+soft);sh.addColorStop(0,'rgba(8,12,38,.46)');sh.addColorStop(1,'rgba(8,12,38,0)');
    ctx.fillStyle='rgba(8,12,38,.46)';ctx.fillRect(0,0,W,Math.max(0,fy-soft));ctx.fillStyle=sh;ctx.fillRect(0,fy-soft,W,soft*2);
    /* the light front, shimmering */
    if(lvl<4||pct<1){var lg=ctx.createLinearGradient(X(.15),0,X(.85),0),k=.5+.5*Math.sin(t*1.6);lg.addColorStop(0,'rgba(246,227,173,0)');lg.addColorStop(.5,'rgba(255,240,200,'+(.35+.3*k)+')');lg.addColorStop(1,'rgba(246,227,173,0)');
      ctx.fillStyle=lg;ctx.fillRect(X(.15),fy-1,X(.85)-X(.15),2)}
    /* light rising from the roots up to your level */
    if(!still&&Math.random()<.35)parts.push({x:X(.5+(Math.random()-.5)*.18),y:Y(P.rootsEnd-.04),vy:-(0.5+Math.random()*.8),life:.8,r:.6+Math.random()*.9,rise:1});
    /* gold drops falling from the lit canopy */
    if(!still&&front<=P.dripBottom&&Math.random()<.3)drops.push({x:X(.2+Math.random()*.6),y:Y(Math.max(front,P.dripTop)),v:.4+Math.random()*.6,l:6+Math.random()*10});
    drops=drops.filter(function(d){d.y+=d.v;d.v+=.015;var a=Math.max(0,1-(d.y-Y(P.dripTop))/(Y(P.ground)-Y(P.dripTop)));if(a<=0)return false;var g=ctx.createLinearGradient(d.x,d.y-d.l,d.x,d.y);g.addColorStop(0,'rgba(246,227,173,0)');g.addColorStop(1,'rgba(255,240,200,'+(.8*a)+')');ctx.strokeStyle=g;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(d.x,d.y-d.l);ctx.lineTo(d.x,d.y);ctx.stroke();return true});
    /* the canopy twinkles where it is lit */
    tw.forEach(function(p){if(p.y<front-.005)return;var a=still?.6:Math.max(0,Math.sin(t*1.8*p.s+p.ph));if(a<.2)return;var x=X(p.x),y=Y(p.y),r=1.2*p.s*a;
      ctx.fillStyle='rgba(255,246,220,'+a+')';ctx.beginPath();ctx.arc(x,y,r,0,6.28);ctx.fill();ctx.strokeStyle='rgba(255,240,200,'+(a*.5)+')';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x-r*3,y);ctx.lineTo(x+r*3,y);ctx.moveTo(x,y-r*3);ctx.lineTo(x,y+r*3);ctx.stroke()});
    /* sparkles: rising light and your touches */
    parts=parts.filter(function(p){if(p.rise){p.y+=p.vy;p.x+=Math.sin(t*3+p.y*.05)*.3;if(p.y<Y(front)){p.life-=.06}}else{p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.life-=.012}
      if(p.life<=0)return false;ctx.fillStyle='rgba(255,240,200,'+(p.life*.9)+')';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fill();return true});
    if(run&&!still)requestAnimationFrame(draw)}
  function tipAt(x,y){var f=(y-oy)/(ih*S),n=f>P.ground?1:f>P.split?2:f>P.canopyMid?3:4,Pp=PARTS[n-1];
    tip.innerHTML='<b>'+Pp.t+' · Level '+Pp.n+'</b><span>'+Pp.l+' · '+Pp.s+'</span><small>'+(n<lvl?'✓ GROWN':n===lvl?'YOU ARE HERE · '+Math.round(pct*100)+'%':'STILL TO GROW')+'</small>';
    tip.style.top=Math.max(110,Math.min(H-120,y-84))+'px';tip.classList.add('on');clearTimeout(tip._t);tip._t=setTimeout(function(){tip.classList.remove('on')},2600)}
  function burst(x,y){for(var i=0;i<22;i++){var a=Math.random()*6.28,v=.6+Math.random()*2.2;parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,r:.8+Math.random()*1.8,life:1})}}
  function pos(e){var r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
  cv.onpointerdown=function(e){var p=pos(e);burst(p.x,p.y);tipAt(p.x,p.y);hint.style.display='none';if(still)draw(performance.now())};
  if(host._ro)host._ro.disconnect();host._ro=new ResizeObserver(function(){size();if(still)draw(performance.now())});host._ro.observe(host);
  if(host._stop)host._stop();var vis=true;
  var io=new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis&&!run&&!document.hidden){run=true;requestAnimationFrame(draw)}else if(!vis)run=false});io.observe(host);
  var onVis=function(){if(document.hidden)run=false;else if(vis&&!run){run=true;requestAnimationFrame(draw)}};document.addEventListener('visibilitychange',onVis);
  host._stop=function(){run=false;io.disconnect();document.removeEventListener('visibilitychange',onVis)};
  requestAnimationFrame(draw)}
var _lp=window.levelPct;if(_lp)window.levelPct=function(){try{if(window.lhGoal&&window.Q&&Q.level){var g=lhGoal();if(g&&g.p!=null)return g.p}}catch(e){}return _lp.apply(this,arguments)};
var _r=QLCover.render;QLCover.render=function(el,o){if(el&&el.id==='qlCover'){el.querySelectorAll(':scope > .qlc-img, :scope > .qlc-veil, :scope > svg.qlc-art').forEach(function(n){n.remove()});
    var p=o&&o.pct;try{if(window.lhGoal){var gi=lhGoal();if(gi&&gi.p!=null)p=gi.p}}catch(e){}
    var k=JSON.stringify([o&&o.level,Math.round((p||0)*100),2]);if(el._qlt===k&&el.querySelector('.qlt'))return;el._qlt=k;
    make(el,{level:o&&o.level,pct:p});return}
  return _r.apply(this,arguments)};
})();
