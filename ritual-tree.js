/* Marmaroph · Quiet Abundance living cover.
   A golden tree grows out of the abundance bowl: roots, trunk, branches,
   gold-coin leaves bloom, a few coins fall back into the bowl, then it
   fades and grows again (a new tree each time). Drawn on a transparent
   canvas, so it blends into the page from the very top.
   Usage: <div class="rtree" aria-hidden="true"></div> first in #s-welcome. */
(function(){
  var css='.rtree{position:absolute;left:0;right:0;top:0;height:min(100vh,900px);min-height:700px;z-index:-1;pointer-events:none}'+
    '.rtree canvas{position:absolute;inset:0;width:100%;height:100%}';
  var CYCLE=22; // seconds
  var GOLD='212,179,102',LIGHT='246,227,172';
  function rnd(seed){return function(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}}
  function ease(x){x=Math.max(0,Math.min(1,x));return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
  function clamp(x){return Math.max(0,Math.min(1,x))}

  function build(W,H,seed){
    var R=rnd(seed),T={segs:[],coins:[],roots:[]};
    var bx=W/2,by=H*.9,trunkH=H*.25,maxD=6,half=Math.min(W*.42,190);
    // roots
    for(var i=0;i<5;i++){var a=Math.PI/2+(i-2)*.38+(R()-.5)*.2,l=H*(.035+R()*.03);
      T.roots.push({x:bx+(i-2)*4,y:by,x2:bx+(i-2)*4+Math.cos(a)*l*1.3,y2:by+Math.sin(a)*l,cx:bx+(i-2)*10,cy:by+l*.6})}
    function grow(x,y,ang,len,w,d,t0){
      var x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len,bend=(R()-.5)*len*.35;
      var cx=(x+x2)/2+Math.cos(ang+Math.PI/2)*bend,cy=(y+y2)/2+Math.sin(ang+Math.PI/2)*bend;
      var dur=.55+len/H*2.2;
      T.segs.push({x:x,y:y,cx:cx,cy:cy,x2:x2,y2:y2,w:w,t0:t0,t1:t0+dur,d:d});
      if(d>=maxD||len<H*.018){T.coins.push({x:x2,y:y2,t:t0+dur+R()*.6,r:2.6+R()*2.4,ph:R()*6.3});return}
      var n=d<2?2:(R()<.35?3:2);
      for(var k=0;k<n;k++){
        var spread=n===3?(k-1)*.42:(k?1:-1)*(.22+R()*.2);
        var na=ang+spread+(R()-.5)*.16,nl=len*(.64+R()*.08),nx=x2+Math.cos(na)*nl;if(Math.abs(nx-bx)>half)na=ang+(na-ang)*.3;grow(x2,y2,na,nl,w*.68,d+1,t0+dur*.85);
      }
      if(d>=4&&R()<.25)T.coins.push({x:(x+x2)/2+(R()-.5)*8,y:(y+y2)/2+(R()-.5)*8,t:t0+dur+R()*.8,r:2+R()*1.8,ph:R()*6.3});
    }
    grow(bx,by-H*.012,-Math.PI/2+(R()-.5)*.06,trunkH*.56,Math.max(2.6,W*.009),0,1.6);
    T.end=Math.max.apply(null,T.coins.map(function(c){return c.t}))+.6;
    // a few coins will fall into the bowl
    T.fall=T.coins.filter(function(){return R()<.14}).slice(0,9).map(function(c,i){return {c:c,t:T.end+1.2+i*.35,sway:(R()-.5)*40}});
    T.bx=bx;T.by=by;
    return T;
  }

  function mount(el){
    if(el._rt)return;el._rt=1;
    var host=el.parentNode;if(getComputedStyle(host).position==='static')host.style.position='relative';host.style.isolation='isolate';
    var cv=document.createElement('canvas');el.appendChild(cv);
    var ctx=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),W,H,tree,seed=7,start=performance.now(),vis=true,raf=null;
    var dust=[];
    function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);tree=build(W,H,seed);
      dust=[];for(var i=0;i<46;i++)dust.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.3,vy:-(Math.random()*.15+.03),ph:Math.random()*6.3})}
    size();window.addEventListener('resize',size);

    function bowl(t,glow){
      var x=tree.bx,y=tree.by,w=Math.min(W*.34,150),h=w*.34;
      ctx.save();ctx.lineCap='round';
      // glow
      var g=ctx.createRadialGradient(x,y,4,x,y,w*1.1);g.addColorStop(0,'rgba('+LIGHT+','+(.22+glow*.35)+')');g.addColorStop(1,'rgba('+GOLD+',0)');
      ctx.save();ctx.translate(x,y);ctx.scale(1,.45);ctx.translate(-x,-y);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,w*1.1,0,6.283);ctx.fill();ctx.restore();
      ctx.strokeStyle='rgba('+GOLD+',.85)';ctx.lineWidth=1.6;
      ctx.beginPath();ctx.ellipse(x,y,w/2,h*.28,0,0,6.283);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.bezierCurveTo(x-w*.46,y+h*.95,x+w*.46,y+h*.95,x+w/2,y);ctx.stroke();
      ctx.strokeStyle='rgba('+GOLD+',.45)';ctx.lineWidth=1;
      ctx.beginPath();ctx.ellipse(x,y+h*.8,w*.16,h*.07,0,0,6.283);ctx.stroke();
      ctx.restore();
    }
    function seg(s,p){
      // quadratic bezier partial draw
      var x0=s.x,y0=s.y,cx=s.cx,cy=s.cy,x1=s.x2,y1=s.y2;
      var ax=x0+(cx-x0)*p,ay=y0+(cy-y0)*p,bx=cx+(x1-cx)*p,by=cy+(y1-cy)*p,ex=ax+(bx-ax)*p,ey=ay+(by-ay)*p;
      ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(ax,ay,ex,ey);
      ctx.lineWidth=s.w*2.6;ctx.strokeStyle='rgba('+GOLD+',.10)';ctx.stroke();
      ctx.lineWidth=s.w;ctx.strokeStyle='rgba('+LIGHT+',.85)';ctx.stroke();
      return [ex,ey];
    }
    function coin(x,y,r,a,ph,t){
      var sh=.75+.25*Math.sin(t*2.2+ph);
      ctx.save();ctx.globalAlpha=a;
      var g=ctx.createRadialGradient(x,y,0,x,y,r*3.2);g.addColorStop(0,'rgba('+LIGHT+','+(.45*sh)+')');g.addColorStop(1,'rgba('+GOLD+',0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3.2,0,6.283);ctx.fill();
      var c=ctx.createLinearGradient(x-r,y-r,x+r,y+r);c.addColorStop(0,'#fff3cf');c.addColorStop(.5,'#e3c27a');c.addColorStop(1,'#a8823d');
      ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();
      ctx.strokeStyle='rgba(255,246,220,.8)';ctx.lineWidth=.6;ctx.beginPath();ctx.arc(x,y,r*.62,0,6.283);ctx.stroke();
      ctx.restore();
    }
    function frame(now){
      var t=((now-start)/1000)%CYCLE,loop=Math.floor((now-start)/1000/CYCLE);
      if(loop!==frame.loop){frame.loop=loop;seed=7+loop*131;tree=build(W,H,seed)}
      ctx.clearRect(0,0,W,H);
      // soft aura that breathes with the tree
      var fade=t>CYCLE-3.2?1-ease((t-(CYCLE-3.2))/3):1;
      var bloom=ease((t-tree.end+1.5)/3);
      var au=ctx.createRadialGradient(W/2,H*.62,10,W/2,H*.62,H*.45);
      au.addColorStop(0,'rgba('+GOLD+','+(.05+.11*bloom)*fade+')');au.addColorStop(1,'rgba('+GOLD+',0)');
      ctx.fillStyle=au;ctx.fillRect(0,0,W,H);
      // floating dust
      dust.forEach(function(d){d.y+=d.vy;d.ph+=.03;if(d.y<-4){d.y=H+4;d.x=Math.random()*W}
        ctx.fillStyle='rgba('+LIGHT+','+(.25+.5*(Math.sin(d.ph)+1)/2)*.8+')';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,6.283);ctx.fill()});
      ctx.save();ctx.globalAlpha=fade;ctx.lineCap='round';
      // seed light
      var sp=clamp(t/1.4);
      if(t<2.4){var sg=ctx.createRadialGradient(tree.bx,tree.by-6,0,tree.bx,tree.by-6,26);sg.addColorStop(0,'rgba(255,246,220,'+(.9*Math.sin(sp*Math.PI))+')');sg.addColorStop(1,'rgba('+GOLD+',0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(tree.bx,tree.by-6,26,0,6.283);ctx.fill()}
      // bowl
      var landed=tree.fall.filter(function(f){return t>f.t+1.6}).length;
      bowl(t,Math.min(1,landed/5)+bloom*.3);
      // roots
      var rp=ease((t-.6)/1.6);
      if(false)tree.roots.forEach(function(r){ctx.strokeStyle='rgba('+GOLD+',.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(r.x,r.y);
        var mx=r.x+(r.cx-r.x)*rp,my=r.y+(r.cy-r.y)*rp,ex=mx+(r.x2-mx)*rp,ey=my+(r.y2-my)*rp;ctx.quadraticCurveTo(mx,my,ex,ey);ctx.stroke()});
      // branches
      tree.segs.forEach(function(s){var p=ease((t-s.t0)/(s.t1-s.t0));if(p>0)seg(s,p)});
      // coin leaves
      var fallen={};tree.fall.forEach(function(f){if(t>f.t)fallen[tree.coins.indexOf(f.c)]=1});
      tree.coins.forEach(function(c,i){if(fallen[i])return;var p=ease((t-c.t)/.7);if(p>0)coin(c.x,c.y,c.r*(p<1?(.4+.8*p):1),p,c.ph,t)});
      // falling coins
      tree.fall.forEach(function(f){var p=(t-f.t)/1.6;if(p<=0||p>1)return;var e=p*p,c=f.c;
        var x=c.x+(tree.bx+(f.sway*.25)-c.x)*e+Math.sin(p*6.3)*f.sway*(1-p)*.3,y=c.y+(tree.by-4-c.y)*e;
        coin(x,y,c.r,1-Math.max(0,(p-.85)/.15),c.ph,t)});
      ctx.restore();
      raf=vis?requestAnimationFrame(frame):null;
    }
    raf=requestAnimationFrame(frame);
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)}).observe(cv);
    el._rtSeek=function(sec){start=performance.now()-sec*1000};
  }
  function init(){
    if(!document.getElementById('rtCss')){var s=document.createElement('style');s.id='rtCss';s.textContent=css;document.head.appendChild(s)}
    document.querySelectorAll('.rtree').forEach(mount);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
