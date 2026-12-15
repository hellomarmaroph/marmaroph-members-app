/* Marmaroph · Quiet Abundance living cover: the Tree of Abundance.
   A luminous tree drawn on a transparent canvas from the top of the page.
   Each part is a level:  1 roots (Clear the Weight) · 2 trunk (Breathing Room)
   · 3 branches (Dream & Build) · 4 canopy with dripping gold light (Make It Grow).
   Parts up to the member's level shine; the ones ahead glow softly.
   Light flows up from the roots, the canopy twinkles and drips, it sways.
   Usage: <div class="rtree" data-level="2" aria-hidden="true"></div> first in #s-welcome.
   window.rtreeSetLevel(n) updates the level (0 = not known: the parts light in turn). */
(function(){
  var css='.rtree{position:absolute;left:0;right:0;top:0;height:calc(min(100vh,900px) + 40px);min-height:740px;z-index:-1;pointer-events:none}'+
    '.rtree canvas{position:absolute;inset:0;width:100%;height:100%}'+
    '.rt-lb{position:absolute;display:flex;align-items:center;gap:7px;opacity:0;transform:translateY(6px);transition:opacity .9s ease,transform .9s ease;white-space:nowrap}'+
    '.rt-lb.on{opacity:1;transform:none}'+
    '.rt-lb.r{flex-direction:row-reverse;text-align:right}'+
    '.rt-n{flex:0 0 22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 13px "Cormorant Garamond",serif;color:#f6e3ac;border:1px solid rgba(246,227,172,.45);background:rgba(10,14,39,.55)}'+
    '.rt-t{font:700 7.5px Montserrat,sans-serif;letter-spacing:.2em;color:rgba(246,227,172,.75);text-transform:uppercase;line-height:1.5}'+
    '.rt-t small{display:block;font:400 10.5px "Cormorant Garamond",serif;font-style:italic;letter-spacing:0;text-transform:none;color:rgba(255,255,255,.62)}'+
    '.rt-lb.dim .rt-n{color:rgba(246,227,172,.45);border-color:rgba(246,227,172,.2)}.rt-lb.dim .rt-t{color:rgba(246,227,172,.38)}.rt-lb.dim .rt-t small{color:rgba(255,255,255,.35)}'+
    '.rt-lb.me .rt-n{background:#d4b366;color:#1a1430;border-color:#fff3cf;box-shadow:0 0 14px rgba(212,179,102,.8);animation:rtPulse 2.4s ease-in-out infinite}'+
    '.rt-lb.me .rt-t{color:#f6e3ac}.rt-lb.me .rt-t:after{content:"YOU ARE HERE";display:block;font:700 6.5px Montserrat,sans-serif;letter-spacing:.26em;color:#7ee0a0;margin-top:2px}'+
    '@keyframes rtPulse{0%,100%{box-shadow:0 0 8px rgba(212,179,102,.6)}50%{box-shadow:0 0 22px rgba(246,227,172,1)}}'+
    '@media (prefers-reduced-motion:reduce){.rt-lb{transition:none}}';
  var LABELS=[
    {n:1,t:'Clear the Weight',s:'roots · debt-free ground'},
    {n:2,t:'Breathing Room',s:'trunk · 6 months safe'},
    {n:3,t:'Dream & Build',s:'branches · your 5-year dreams'},
    {n:4,t:'Make It Grow',s:'canopy · freedom for life'}
  ];
  function rnd(seed){seed=Math.abs(Math.round(seed))%2147483646+1;return function(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}}
  function gauss(R){return (R()+R()+R()-1.5)/1.5}
  function ease(x){x=Math.max(0,Math.min(1,x));return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}

  function build(W,H){
    var R=rnd(11),T={W:W,H:H};
    var gx=W/2,gy=H*.82;T.gx=gx;T.gy=gy;
    var th=H*.095,tw=Math.max(16,W*.075);T.trunkTop=gy-th;
    T.trunk={x0:gx,y0:gy,x1:gx+W*.012,y1:gy-th,w0:tw,w1:tw*.42};
    T.br=[];T.tips=[];
    function grow(x,y,a,len,w,d){
      var x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len,bend=(R()-.5)*len*.5;
      var cx=(x+x2)/2+Math.cos(a+Math.PI/2)*bend,cy=(y+y2)/2+Math.sin(a+Math.PI/2)*bend;
      T.br.push({x:x,y:y,cx:cx,cy:cy,x2:x2,y2:y2,w:w,d:d});
      if(d>=4){T.tips.push({x:x2,y:y2,d:d});return}
      if(d>=2)T.tips.push({x:x2,y:y2,d:d});
      var n=d===0?3:2;
      for(var k=0;k<n;k++){
        var sp=n===3?(k-1)*.78:(k?1:-1)*(.42+R()*.32);
        var na=a+sp+(R()-.5)*.25;if(na>-.12)na=-.12;if(na<-Math.PI+.12)na=-Math.PI+.12;
        var nl=len*(.74+R()*.12),ex=x2+Math.cos(na)*nl;
        if(Math.abs(ex-gx)>W*.44)na=-Math.PI/2+(na+Math.PI/2)*.5;
        grow(x2,y2,na,nl,w*.6,d+1);
      }
    }
    grow(T.trunk.x1,T.trunk.y1,-Math.PI/2,H*.066,tw*.42,0);
    T.cloud=[];T.bulbs=[];T.drips=[];
    var minY=1e9;
    T.tips.forEach(function(t){
      var r=(t.d>=4?28:21)*(W/390),n=t.d>=4?150:80;
      for(var i=0;i<n;i++){var px=t.x+gauss(R)*r*1.3,py=t.y+gauss(R)*r*.85-r*.25;minY=Math.min(minY,py);
        T.cloud.push({x:px,y:py,r:.45+R()*1.15,a:.25+R()*.6,warm:R()})}
      if(R()<.9){var b=3+Math.floor(R()*3);for(var j=0;j<b;j++)T.bulbs.push({x:t.x+gauss(R)*r,y:t.y+gauss(R)*r*.7,r:1.4+R()*2.2,ph:R()*6.3,sp:.6+R()*1.4})}
    });
    T.canopyTop=minY;
    var low=T.cloud.filter(function(c){return c.y>T.canopyTop+(T.trunkTop-T.canopyTop)*.45});
    for(var d=0;d<60;d++){var c=low[Math.floor(R()*low.length)];if(!c)break;
      T.drips.push({x:c.x,y:c.y,len:18+R()*80,sp:.25+R()*.5,ph:R(),w:.5+R()*.6})}
    T.roots=[];
    function root(x,y,a,len,w,d){
      var pts=[[x,y]],cx=x,cy=y,steps=6+Math.floor(R()*4);
      for(var i=0;i<steps;i++){a+=(R()-.5)*.6;var l=len/steps;cx+=Math.cos(a)*l;cy+=Math.sin(a)*l;pts.push([cx,cy])}
      T.roots.push({p:pts,w:w,d:d});
      if(d<3){var m=1+(R()<.6?1:0);for(var k=0;k<m;k++){var idx=2+Math.floor(R()*(pts.length-3));var q=pts[idx];root(q[0],q[1],a+(R()<.5?-1:1)*(.4+R()*.5),len*.62,w*.6,d+1)}}
    }
    for(var r=0;r<7;r++){var ang=Math.PI/2+(r-3)*.32+(R()-.5)*.15;root(gx+(r-3)*tw*.12,gy+2,ang,H*(.07+R()*.05),2.2+R()*1.2,0)}
    T.rootBottom=Math.max.apply(null,T.roots.map(function(rt){return Math.max.apply(null,rt.p.map(function(p){return p[1]}))}));
    T.ground=[];for(var g=0;g<420;g++){var dy=Math.pow(R(),2.2)*H*.07,spread=W*(.18+dy/(H*.07)*.45);
      T.ground.push({x:gx+gauss(R)*spread*1.4,y:gy-2+dy,r:.35+R()*1.1,a:.2+R()*.7,ph:R()*6.3})}
    T.flow=[];for(var f=0;f<26;f++)T.flow.push({t:R(),sp:.05+R()*.06,tip:T.tips[Math.floor(R()*T.tips.length)],root:T.roots[Math.floor(R()*7)]});
    return T;
  }

  function mount(el){
    if(el._rt)return;el._rt=1;
    var host=el.parentNode;if(getComputedStyle(host).position==='static')host.style.position='relative';host.style.isolation='isolate';
    var cv=document.createElement('canvas');el.appendChild(cv);
    var lbs=LABELS.map(function(L){var d=document.createElement('div');d.className='rt-lb';d.innerHTML='<div class="rt-n">'+L.n+'</div><div class="rt-t">'+L.t+'<small>'+L.s+'</small></div>';el.appendChild(d);return d});
    var ctx=cv.getContext('2d'),dpr=Math.min(3,window.devicePixelRatio||1),W=0,H=0,T,layers,start=performance.now(),vis=true,raf=null;
    var level=+el.getAttribute('data-level')||0;

    function layer(draw){var c=document.createElement('canvas');c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);var x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);draw(x);return c}
    function glowStroke(x,path,w){
      x.lineCap='round';x.lineJoin='round';
      path(x);x.strokeStyle='rgba(255,196,110,.10)';x.lineWidth=w*4;x.stroke();
      path(x);x.strokeStyle='rgba(255,214,150,.28)';x.lineWidth=w*1.9;x.stroke();
      path(x);x.strokeStyle='rgba(255,242,214,.95)';x.lineWidth=Math.max(.5,w*.75);x.stroke();
    }
    function size(){
      var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;W=w;H=h;
      cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
      T=build(W,H);
      layers={
        roots:layer(function(x){T.roots.forEach(function(r){glowStroke(x,function(c){c.beginPath();c.moveTo(r.p[0][0],r.p[0][1]);for(var i=1;i<r.p.length;i++)c.lineTo(r.p[i][0],r.p[i][1])},r.w*(1-r.d*.12))})}),
        trunk:layer(function(x){var t=T.trunk;
          x.beginPath();x.moveTo(t.x0-t.w0*1.25,t.y0);x.bezierCurveTo(t.x0-t.w0*.45,t.y0-6,t.x0-t.w0*.55,t.y0-(t.y0-t.y1)*.35,t.x1-t.w1/2,t.y1);
          x.lineTo(t.x1+t.w1/2,t.y1);x.bezierCurveTo(t.x0+t.w0*.55,t.y0-(t.y0-t.y1)*.35,t.x0+t.w0*.45,t.y0-6,t.x0+t.w0*1.25,t.y0);x.closePath();
          x.fillStyle='rgba(255,190,110,.12)';x.fill();
          for(var i=0;i<9;i++){var f=(i/8-.5);glowStroke(x,function(c){c.beginPath();c.moveTo(t.x0+f*t.w0*2.1,t.y0);c.bezierCurveTo(t.x0+f*t.w0*.7,t.y0-12,t.x0+f*t.w0*.9+Math.sin(i)*3,t.y0-(t.y0-t.y1)*.5,t.x1+f*t.w1,t.y1)},i%3===0?1.6:1)}
        }),
        branches:layer(function(x){T.br.forEach(function(b){var n=4;for(var k=0;k<(b.d<2?n:2);k++){var o=(k/(n-1)-.5)*b.w*.6;
          glowStroke(x,function(c){c.beginPath();c.moveTo(b.x+o,b.y);c.quadraticCurveTo(b.cx+o*.6,b.cy,b.x2,b.y2)},Math.max(.6,b.w*.32))}})}),
        canopy:layer(function(x){
          var cy=(T.canopyTop+T.trunkTop)/2,g=x.createRadialGradient(T.gx,cy,10,T.gx,cy,W*.55);g.addColorStop(0,'rgba(255,200,120,.10)');g.addColorStop(1,'rgba(255,200,120,0)');
          x.fillStyle=g;x.fillRect(0,0,W,H);
          T.cloud.forEach(function(c){x.fillStyle=c.warm>.5?'rgba(255,226,170,'+c.a+')':'rgba(255,246,226,'+(c.a*.8)+')';x.beginPath();x.arc(c.x,c.y,c.r,0,6.283);x.fill()});
        })
      };
      place();
    }
    function place(){
      var pad=Math.max(10,W*.04);
      var pos=[
        {y:T.gy+(T.rootBottom-T.gy)*.55,side:'l'},
        {y:T.gy-(T.gy-T.trunkTop)*.55,side:'r'},
        {y:T.trunkTop-(T.trunkTop-T.canopyTop)*.38,side:'l'},
        {y:T.canopyTop-6,side:'r'}
      ];
      lbs.forEach(function(d,i){var p=pos[i];d.style.top=(p.y-14)+'px';d.classList.toggle('r',p.side==='r');
        if(p.side==='l'){d.style.left=pad+'px';d.style.right='auto'}else{d.style.right=pad+'px';d.style.left='auto'}});
    }
    function stageAlpha(i,t){
      if(level>=1){var on=i<=level?1:.22;var rv=ease((t-(i-1)*.9)/1.2);return on*rv+(1-rv)*.05}
      var k=Math.floor((t*.25)%4)+1;
      return i<=k?1:.25;
    }
    function frame(now){
      if(!W||!H){size();if(!W){raf=null;return}}
      var t=Math.max(0,(now-start)/1000);
      ctx.clearRect(0,0,W,H);
      var A=[stageAlpha(1,t),stageAlpha(2,t),stageAlpha(3,t),stageAlpha(4,t)],a1=A[0],a2=A[1],a3=A[2],a4=A[3];
      lbs.forEach(function(d,i){d.classList.toggle('on',t>i*.9+.3);d.classList.toggle('dim',A[i]<.5);d.classList.toggle('me',level===i+1)});
      var hg=ctx.createLinearGradient(W*.04,0,W*.96,0);hg.addColorStop(0,'rgba(255,214,150,0)');hg.addColorStop(.5,'rgba(255,236,196,'+(.35+.3*a1)+')');hg.addColorStop(1,'rgba(255,214,150,0)');
      ctx.fillStyle=hg;ctx.fillRect(W*.04,T.gy-.5,W*.92,1);
      T.ground.forEach(function(g){var tw=.55+.45*Math.sin(t*1.6+g.ph);ctx.fillStyle='rgba(255,226,170,'+(g.a*tw*(.45+.55*a1))+')';ctx.beginPath();ctx.arc(g.x,g.y,g.r,0,6.283);ctx.fill()});
      ctx.save();ctx.globalAlpha=a1*(.75+.25*Math.sin(t*1.3));ctx.drawImage(layers.roots,0,0,W,H);ctx.restore();
      var k=.016*Math.sin(t*.7)+.007*Math.sin(t*1.9+1);
      ctx.save();ctx.transform(1,0,k,1,-k*T.gy,0);
      ctx.globalAlpha=a2;ctx.drawImage(layers.trunk,0,0,W,H);
      ctx.globalAlpha=a3;ctx.drawImage(layers.branches,0,0,W,H);
      ctx.globalAlpha=a4*.95+.05;ctx.drawImage(layers.canopy,0,0,W,H);
      ctx.globalAlpha=1;
      T.bulbs.forEach(function(b){var s=.5+.5*Math.sin(t*b.sp+b.ph),al=(.35+.65*s)*a4;if(al<.03)return;
        var g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r*5);g.addColorStop(0,'rgba(255,240,205,'+al+')');g.addColorStop(.25,'rgba(255,205,120,'+(al*.5)+')');g.addColorStop(1,'rgba(255,190,100,0)');
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,b.r*5,0,6.283);ctx.fill()});
      T.drips.forEach(function(d){var p=(t*d.sp+d.ph)%1,len=d.len*Math.min(1,p*2.2),al=a4*(1-p);if(al<.02)return;
        var g=ctx.createLinearGradient(d.x,d.y,d.x,d.y+len);g.addColorStop(0,'rgba(255,226,170,'+(al*.55)+')');g.addColorStop(1,'rgba(255,226,170,0)');
        ctx.strokeStyle=g;ctx.lineWidth=d.w;ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x,d.y+len);ctx.stroke();
        ctx.fillStyle='rgba(255,244,215,'+(al*.95)+')';ctx.beginPath();ctx.arc(d.x,d.y+len,1.3,0,6.283);ctx.fill()});
      ctx.restore();
      T.flow.forEach(function(f){f.t=(f.t+f.sp/60)%1;var x,y,p=f.t,al;
        if(p<.3){var q=1-p/.3,pts=f.root.p,i=Math.min(pts.length-1,Math.floor(q*(pts.length-1)));x=pts[i][0];y=pts[i][1];al=a1}
        else if(p<.55){var q2=(p-.3)/.25;x=T.trunk.x0+(T.trunk.x1-T.trunk.x0)*q2;y=T.gy-(T.gy-T.trunkTop)*q2;al=a2}
        else{var q3=(p-.55)/.45;x=T.trunk.x1+(f.tip.x-T.trunk.x1)*q3;y=T.trunkTop+(f.tip.y-T.trunkTop)*q3-Math.sin(q3*Math.PI)*12;al=Math.max(a3,.2)*(1-Math.max(0,(q3-.85)/.15))}
        if(y<T.gy)x+=k*(y-T.gy);
        var g=ctx.createRadialGradient(x,y,0,x,y,5);g.addColorStop(0,'rgba(255,248,226,'+al+')');g.addColorStop(1,'rgba(255,214,150,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,5,0,6.283);ctx.fill()});
      raf=vis?requestAnimationFrame(frame):null;
    }
    size();
    window.addEventListener('resize',function(){size()});
    if('ResizeObserver' in window)new ResizeObserver(function(){if(cv.clientWidth&&(cv.clientWidth!==W||cv.clientHeight!==H)){size();if(!raf)raf=requestAnimationFrame(frame)}}).observe(cv);
    raf=requestAnimationFrame(frame);
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)}).observe(cv);
    el._rtSeek=function(sec){start=performance.now()-sec*1000};
    el._rtLevel=function(n){n=+n||0;if(n!==level){level=n;start=performance.now()}};
  }
  window.rtreeSetLevel=function(n){document.querySelectorAll('.rtree').forEach(function(el){el.setAttribute('data-level',n||0);if(el._rtLevel)el._rtLevel(n)})};
  function init(){
    if(!document.getElementById('rtCss')){var s=document.createElement('style');s.id='rtCss';s.textContent=css;document.head.appendChild(s)}
    document.querySelectorAll('.rtree').forEach(mount);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
