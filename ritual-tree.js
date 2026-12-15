/* Marmaroph · Quiet Abundance living cover: the Tree of Abundance.
   The painted golden tree (img/ql/tree-of-abundance.jpg) blends into the page
   from the top. Each part is a level: 1 roots · 2 trunk · 3 branches · 4 canopy.
   The light grows through all four parts in a loop; her own part is marked YOU ARE HERE.
   Alive: the light breathes, the canopy twinkles, gold drops fall, light rises
   from the roots, the ground glitters.
   Usage: <div class="rtree" data-level="2" aria-hidden="true"></div> first in #s-welcome.
   window.rtreeSetLevel(n) updates the level (0 = not known: the parts light in turn). */
(function(){
  var IMG='img/ql/tree-of-abundance.jpg';
  /* where things are in the picture, as fractions of its height / width */
  var P={canopyTop:.275,split:.47,ground:.678,rootsEnd:.88,dripTop:.5,dripBottom:.63,canopyCx:.5,canopyCy:.42,canopyRx:.42,canopyRy:.15};
  var THR=[1,.665,.47,.345,0]; // bright below this line for level 0..4
  var css='.rtree{position:absolute;left:0;right:0;top:0;height:calc(min(100vh,900px) + 110px);min-height:810px;z-index:-1;pointer-events:none}'+
    '.rtree canvas{position:absolute;inset:0;width:100%;height:100%}'+
    '.rt-lb{position:absolute;display:flex;align-items:center;gap:7px;opacity:0;transform:translateY(6px);transition:opacity .9s ease,transform .9s ease;white-space:nowrap}'+
    '.rt-lb.on{opacity:1;transform:none}.rt-lb.r{flex-direction:row-reverse;text-align:right}'+
    '.rt-n{flex:0 0 22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 13px "Cormorant Garamond",serif;color:#f6e3ac;border:1px solid rgba(246,227,172,.45);background:rgba(10,14,39,.6)}'+
    '.rt-t{font:700 7.5px Montserrat,sans-serif;letter-spacing:.2em;color:rgba(246,227,172,.8);text-transform:uppercase;line-height:1.5;text-shadow:0 1px 8px rgba(10,14,39,.9)}'+
    '.rt-t small{display:block;font:400 10.5px "Cormorant Garamond",serif;font-style:italic;letter-spacing:0;text-transform:none;color:rgba(255,255,255,.65)}'+
    '.rt-lb.dim .rt-n{color:rgba(246,227,172,.4);border-color:rgba(246,227,172,.18)}.rt-lb.dim .rt-t{color:rgba(246,227,172,.36)}.rt-lb.dim .rt-t small{color:rgba(255,255,255,.32)}'+
    '.rt-lb.me .rt-n{background:#d4b366;color:#1a1430;border-color:#fff3cf;animation:rtPulse 2.4s ease-in-out infinite}'+
    '.rt-lb.me .rt-t{color:#f6e3ac}.rt-lb.me .rt-t:after{content:"YOU ARE HERE";display:block;font:700 6.5px Montserrat,sans-serif;letter-spacing:.26em;color:#7ee0a0;margin-top:2px}'+
    '@keyframes rtPulse{0%,100%{box-shadow:0 0 8px rgba(212,179,102,.6)}50%{box-shadow:0 0 22px rgba(246,227,172,1)}}';
  var LABELS=[
    {n:1,t:'Clear the Weight',s:'roots · debt-free ground',y:.79,side:'l'},
    {n:2,t:'Breathing Room',s:'trunk · 6 months safe',y:.585,side:'r'},
    {n:3,t:'Dream & Build',s:'branches · your 5-year dreams',y:.43,side:'l'},
    {n:4,t:'Make It Grow',s:'canopy · freedom for life',y:.29,side:'r'}
  ];

  function mount(el){
    if(el._rt)return;el._rt=1;
    var host=el.parentNode;if(getComputedStyle(host).position==='static')host.style.position='relative';host.style.isolation='isolate';
    var cv=document.createElement('canvas');el.appendChild(cv);
    var lbs=LABELS.map(function(L){var d=document.createElement('div');d.className='rt-lb'+(L.side==='r'?' r':'');d.innerHTML='<div class="rt-n">'+L.n+'</div><div class="rt-t">'+L.t+'<small>'+L.s+'</small></div>';el.appendChild(d);return d});
    var ctx=cv.getContext('2d'),dpr=Math.min(3,window.devicePixelRatio||1),W=0,H=0,G=null,start=performance.now(),vis=true,raf=null,img=new Image(),ready=false;
    var level=+el.getAttribute('data-level')||0,thr=1,dust=[],drops=[],rise=[],tw=[];
    img.onload=function(){ready=true;size();if(!raf)raf=requestAnimationFrame(frame)};img.src=IMG;

    function size(){
      var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h||!ready)return;W=w;H=h;
      cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
      var iw=Math.min(W*1.06,560),ih=iw*img.height/img.width,ix=(W-iw)/2;
      // the crown starts just under the title's ✦ ✦ ✦ (the space holder that follows it), on every screen size
      var sp=host.querySelector('.rtree-space'),anchor=sp?(sp.getBoundingClientRect().top-host.getBoundingClientRect().top+host.scrollTop):H*.45;
      var iy=anchor+14-ih*P.canopyTop,need=Math.ceil(iy+ih*(P.rootsEnd+.04));
      if(Math.abs(need-h)>2){el.style.height=need+'px'}
      if(sp)sp.style.height=Math.max(200,Math.ceil(iy+ih*P.rootsEnd+26-anchor))+'px';
      if(Math.abs(need-h)>2){h=need;H=h;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
      G={x:ix,y:iy,w:iw,h:ih};
      var c=document.createElement('canvas');c.width=Math.round(iw*dpr);c.height=Math.round(ih*dpr);var x=c.getContext('2d');x.scale(dpr,dpr);
      x.drawImage(img,0,0,iw,ih);x.globalCompositeOperation='destination-in';
      var gv=x.createLinearGradient(0,0,0,ih);gv.addColorStop(0,'rgba(0,0,0,0)');gv.addColorStop(.18,'rgba(0,0,0,1)');gv.addColorStop(.86,'rgba(0,0,0,1)');gv.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gv;x.fillRect(0,0,iw,ih);
      var gh=x.createLinearGradient(0,0,iw,0);gh.addColorStop(0,'rgba(0,0,0,0)');gh.addColorStop(.1,'rgba(0,0,0,1)');gh.addColorStop(.9,'rgba(0,0,0,1)');gh.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gh;x.fillRect(0,0,iw,ih);
      G.pic=c;
      var R=Math.random;
      tw=[];for(var i=0;i<70;i++){var a=R()*6.283,r=Math.sqrt(R());tw.push({x:P.canopyCx+Math.cos(a)*r*P.canopyRx,y:P.canopyCy+Math.sin(a)*r*P.canopyRy,s:.8+R()*1.8,ph:R()*6.3,sp:.8+R()*1.8})}
      drops=[];for(var j=0;j<34;j++)drops.push({x:.16+R()*.68,y0:P.dripTop+R()*(P.dripBottom-P.dripTop),len:.03+R()*.06,t:R(),sp:.12+R()*.18});
      rise=[];for(var k=0;k<18;k++)rise.push({t:R(),sp:.06+R()*.06,dx:(R()-.5)*.36,cx:(R()-.5)*.5});
      dust=[];for(var d=0;d<40;d++)dust.push({x:R()*W,y:R()*H,r:R()*1.1+.25,vy:-(R()*.12+.03),ph:R()*6.3});
      place();
    }
    function place(){if(!G)return;var pad=Math.max(10,W*.04);
      lbs.forEach(function(d,i){var L=LABELS[i];d.style.top=(G.y+G.h*L.y-14)+'px';if(L.side==='l'){d.style.left=pad+'px';d.style.right='auto'}else{d.style.right=pad+'px';d.style.left='auto'}})}
    function px(fx){return G.x+G.w*fx}function py(fy){return G.y+G.h*fy}
    function glow(x,y,r,a){var g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,246,220,'+a+')');g.addColorStop(.3,'rgba(255,214,140,'+(a*.45)+')');g.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill()}
    /* the light grows through every stage in a loop: roots, trunk, branches, canopy, rest, again.
       Her own stage pauses a little longer, and its label always says YOU ARE HERE. */
    function target(t){var steps=[],k;for(k=1;k<=4;k++)steps.push({lv:k,d:(level===k?4.2:2.6)});steps.push({lv:4,d:3});
      var tot=steps.reduce(function(s,x){return s+x.d},0),m=t%tot;for(k=0;k<steps.length;k++){if(m<steps[k].d)return THR[steps[k].lv];m-=steps[k].d}return THR[4]}
    function frame(now){
      if(!G){size();if(!G){raf=null;return}}
      var t=Math.max(0,(now-start)/1000);
      var tg=target(t);thr+=(tg-thr)*.035;
      ctx.clearRect(0,0,W,H);
      dust.forEach(function(d){d.y+=d.vy;d.ph+=.03;if(d.y<-4){d.y=H+4;d.x=Math.random()*W}ctx.fillStyle='rgba(246,227,172,'+(.15+.4*(Math.sin(d.ph)+1)/2)+')';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,6.283);ctx.fill()});
      var br=1+.012*Math.sin(t*.6),cxp=px(.5),cyp=py(P.ground);
      ctx.save();ctx.translate(cxp,cyp);ctx.scale(br,br);ctx.translate(-cxp,-cyp);
      ctx.drawImage(G.pic,G.x,G.y,G.w,G.h);
      var ly=py(thr),band=G.h*.05;
      if(thr>0.001){ctx.globalCompositeOperation='source-atop';var sh=ctx.createLinearGradient(0,ly-band,0,ly+band);sh.addColorStop(0,'rgba(8,11,32,.8)');sh.addColorStop(1,'rgba(8,11,32,0)');
        ctx.fillStyle='rgba(8,11,32,.8)';ctx.fillRect(G.x,G.y,G.w,Math.max(0,ly-band-G.y));ctx.fillStyle=sh;ctx.fillRect(G.x,ly-band,G.w,band*2);ctx.globalCompositeOperation='source-over'}
      ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.06+.06*Math.sin(t*1.1);
      ctx.save();ctx.beginPath();ctx.rect(G.x,ly,G.w,Math.max(0,G.y+G.h-ly));ctx.clip();ctx.drawImage(G.pic,G.x,G.y,G.w,G.h);ctx.restore();
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.restore();
      var lit=function(fy){return fy>=thr?1:.15};
      tw.forEach(function(s){var a=(.5+.5*Math.sin(t*s.sp+s.ph));a=a*a*lit(s.y);if(a<.03)return;glow(px(s.x),py(s.y),s.s*5,a*.9)});
      drops.forEach(function(d){d.t=(d.t+d.sp/60)%1;var a=lit(d.y0)*(1-d.t)*.9;if(a<.03)return;var x=px(d.x),y0=py(d.y0),y=y0+G.h*d.len*d.t*2.2;
        var g=ctx.createLinearGradient(x,y0,x,y);g.addColorStop(0,'rgba(255,226,170,0)');g.addColorStop(1,'rgba(255,226,170,'+(a*.5)+')');ctx.strokeStyle=g;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x,y);ctx.stroke();glow(x,y,3.2,a)});
      rise.forEach(function(r){r.t=(r.t+r.sp/60)%1;var p=r.t,fx,fy;
        if(p<.35){var q=p/.35;fx=.5+r.dx*(1-q);fy=P.rootsEnd-(P.rootsEnd-P.ground)*q}
        else if(p<.65){var q2=(p-.35)/.3;fx=.5+Math.sin(q2*3)*.012;fy=P.ground-(P.ground-P.split)*q2}
        else{var q3=(p-.65)/.35;fx=.5+r.cx*q3;fy=P.split-(P.split-P.canopyCy)*q3}
        var a=lit(fy)*(p>.9?(1-p)/.1:1);if(a<.05)return;glow(px(fx),py(fy),5,a*.85)});
      for(var g=0;g<14;g++){var gx=.18+((g*.0618+t*.01)%1)*.64,a2=.5+.5*Math.sin(t*2+g*1.7);glow(px(gx),py(P.ground+.004*Math.sin(g)),2.6,a2*.7*lit(P.ground+.01))}
      lbs.forEach(function(d,i){var fy=[P.ground+.01,P.split+.01,.36,P.canopyTop][i];d.classList.toggle('on',t>i*.6+.4);d.classList.toggle('dim',fy<thr-.005);d.classList.toggle('me',level===i+1)});
      raf=vis?requestAnimationFrame(frame):null;
    }
    window.addEventListener('resize',function(){size()});
    if('ResizeObserver' in window)new ResizeObserver(function(){if(cv.clientWidth&&(cv.clientWidth!==W||cv.clientHeight!==H)){size();if(!raf)raf=requestAnimationFrame(frame)}}).observe(cv);
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)}).observe(cv);
    el._rtSeek=function(sec){start=performance.now()-sec*1000};
    el._rtLevel=function(n){n=+n||0;if(n!==level){level=n}};
  }
  window.rtreeSetLevel=function(n){document.querySelectorAll('.rtree').forEach(function(el){el.setAttribute('data-level',n||0);if(el._rtLevel)el._rtLevel(n)})};
  function init(){
    if(!document.getElementById('rtCss')){var s=document.createElement('style');s.id='rtCss';s.textContent=css;document.head.appendChild(s)}
    document.querySelectorAll('.rtree').forEach(mount);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
