/* Marmaroph · Quiet Abundance living cover.
   An engraved golden tree grows from fine roots: tapered trunk and branches,
   almond gold leaves and a few coins bloom and shimmer, star glints sparkle,
   leaves drift down, then it fades and a new tree grows. Drawn on a
   transparent canvas from the top of the page, so it blends seamlessly.
   Usage: <div class="rtree" aria-hidden="true"></div> first in #s-welcome. */
(function(){
  var css='.rtree{position:absolute;left:0;right:0;top:0;height:min(100vh,900px);min-height:700px;z-index:-1;pointer-events:none}'+
    '.rtree canvas{position:absolute;inset:0;width:100%;height:100%}';
  var CYCLE=24;
  function rnd(seed){seed=Math.abs(Math.round(seed))%2147483646+1;return function(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}}
  function ease(x){x=Math.max(0,Math.min(1,x));return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
  function outBack(x){x=Math.max(0,Math.min(1,x));var c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
  function qp(a,b,c,t){var u=1-t;return u*u*a+2*u*t*b+t*t*c}
  function qd(a,b,c,t){return 2*(1-t)*(b-a)+2*t*(c-b)}

  function build(W,H,seed){
    var R=rnd(seed),T={segs:[],leaves:[],roots:[],glints:[]};
    var bx=W/2,by=H*.935,half=Math.min(W*.4,200),maxD=7;
    T.bx=bx;T.by=by;
    for(var i=0;i<9;i++){var side=i%2?1:-1,a=side*(.15+R()*1.25),l=W*(.12+R()*.22);
      T.roots.push({x:bx+side*R()*6,y:by,cx:bx+side*l*.35,cy:by+6+R()*10,x2:bx+Math.sin(a)*l,y2:by+10+R()*22,w:1.4+R()*1.6,t0:.3+R()*.9})}
    function grow(x,y,ang,len,w,d,t0){
      var x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len,bend=(R()-.5)*len*.42;
      var cx=(x+x2)/2+Math.cos(ang+Math.PI/2)*bend,cy=(y+y2)/2+Math.sin(ang+Math.PI/2)*bend;
      var w2=w*(d<1?.62:.7),dur=.45+len/H*2.6;
      T.segs.push({x:x,y:y,cx:cx,cy:cy,x2:x2,y2:y2,w:w,w2:w2,t0:t0,t1:t0+dur,d:d});
      if(d>=maxD||len<H*.012){
        for(var k=0;k<2;k++){var la=ang+(R()-.5)*2.2;T.leaves.push({x:x2+(R()-.5)*6,y:y2+(R()-.5)*6,a:la,s:4+R()*4.5,t:t0+dur+R()*1.1,coin:R()<.16,ph:R()*6.3})}
        return}
      if(d>=4&&R()<.6)for(var j=0;j<1;j++){var tt=.3+R()*.6;T.leaves.push({x:qp(x,cx,x2,tt),y:qp(y,cy,y2,tt),a:ang+(R()<.5?1:-1)*(.6+R()*.7),s:3.5+R()*3.5,t:t0+dur*tt+.8+R()*.8,coin:R()<.1,ph:R()*6.3})}
      var n=d<2?2:(R()<.12?3:2);
      for(var k2=0;k2<n;k2++){
        var spread=n===3?(k2-1)*.5:(k2?1:-1)*(.24+R()*.26);
        var na=ang+spread+(R()-.5)*.2,nl=len*(.72+R()*.1),nx=x2+Math.cos(na)*nl*2.2;
        if(Math.abs(nx-bx)>half)na=-Math.PI/2+(na+Math.PI/2)*.35;if(Math.abs(x2-bx)>half*.8&&(x2-bx)*Math.cos(na)>0)na=-Math.PI/2+(na+Math.PI/2)*.2;
        if(na>-.25)na=-.25;if(na<-Math.PI+.25)na=-Math.PI+.25;
        grow(x2,y2,na,nl,w2,d+1,t0+dur*.82);
      }
    }
    grow(bx,by,-Math.PI/2+(R()-.5)*.08,H*.108,Math.max(6,W*.022),0,1.2);
    T.full=Math.max.apply(null,T.segs.map(function(s){return s.t1}));
    T.bloom=Math.max.apply(null,T.leaves.map(function(l){return l.t}))+.6;
    T.leaves.forEach(function(l){l.fall=R()<.13?T.bloom+.5+R()*(CYCLE-T.bloom-4.5):0;l.sway=(R()-.5)*60;l.spin=(R()-.5)*4});
    for(var g=0;g<14;g++){var lf=T.leaves[Math.floor(R()*T.leaves.length)];T.glints.push({x:lf.x,y:lf.y,t:T.full+R()*(CYCLE-T.full-3),s:5+R()*7})}
    return T;
  }

  function mount(el){
    if(el._rt)return;el._rt=1;
    var host=el.parentNode;if(getComputedStyle(host).position==='static')host.style.position='relative';host.style.isolation='isolate';
    var cv=document.createElement('canvas');el.appendChild(cv);
    var ctx=cv.getContext('2d'),dpr=Math.min(3,window.devicePixelRatio||1),W,H,tree,start=performance.now(),vis=true,raf=null,dust=[],grad,cache=null;
    function mkGrad(c){var g=c.createLinearGradient(0,H*.935,0,H*.35);g.addColorStop(0,'#8a6a2e');g.addColorStop(.35,'#c9a24e');g.addColorStop(.7,'#e6c983');g.addColorStop(1,'#f6e3ac');return g}
    function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
      tree=build(W,H,7+(frame.loop||0)*131);cache=null;grad=mkGrad(ctx);
      dust=[];for(var i=0;i<55;i++)dust.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.2+.25,vy:-(Math.random()*.14+.03),ph:Math.random()*6.3})}

    function branch(c,s,p,fill){
      var N=Math.max(4,Math.round(12*p)),L=[],Rr=[],C=[];
      for(var i=0;i<=N;i++){var t=p*i/N,x=qp(s.x,s.cx,s.x2,t),y=qp(s.y,s.cy,s.y2,t),dx=qd(s.x,s.cx,s.x2,t),dy=qd(s.y,s.cy,s.y2,t),m=Math.hypot(dx,dy)||1;
        var w=(s.w+(s.w2-s.w)*t)/2*(i===N&&p<1?.6:1);L.push([x-dy/m*w,y+dx/m*w]);Rr.push([x+dy/m*w,y-dx/m*w]);C.push([x,y])}
      c.beginPath();c.moveTo(L[0][0],L[0][1]);for(var a=1;a<L.length;a++)c.lineTo(L[a][0],L[a][1]);
      for(var b=Rr.length-1;b>=0;b--)c.lineTo(Rr[b][0],Rr[b][1]);c.closePath();c.fillStyle=fill;c.fill();
      if(s.w>1.2){c.beginPath();for(var h=0;h<=N;h++){var hx=(L[h][0]*2+C[h][0])/3,hy=(L[h][1]*2+C[h][1])/3;h?c.lineTo(hx,hy):c.moveTo(hx,hy)}
        c.lineWidth=Math.max(.45,s.w*.12);c.strokeStyle='rgba(255,246,222,.6)';c.stroke()}
      if(s.w>3){c.beginPath();for(var q=0;q<=N;q++){var rx=(Rr[q][0]*3+C[q][0])/4,ry=(Rr[q][1]*3+C[q][1])/4;q?c.lineTo(rx,ry):c.moveTo(rx,ry)}
        c.lineWidth=.6;c.strokeStyle='rgba(90,64,24,.45)';c.stroke()}
    }
    function root(r,p){
      var N=10,prev=null;ctx.lineCap='round';
      for(var i=0;i<=N;i++){var t=p*i/N,pt=[qp(r.x,r.cx,r.x2,t),qp(r.y,r.cy,r.y2,t)];
        if(prev){ctx.beginPath();ctx.moveTo(prev[0],prev[1]);ctx.lineTo(pt[0],pt[1]);ctx.lineWidth=Math.max(.35,r.w*(1-t));ctx.strokeStyle='rgba(212,179,102,'+(.7-.55*i/N)+')';ctx.stroke()}
        prev=pt}
    }
    function leaf(x,y,a,s,al,t,ph,coin){
      var sh=.8+.2*Math.sin(t*2+ph);
      ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);
      if(coin){
        var g0=ctx.createRadialGradient(0,0,0,0,0,s*2.2);g0.addColorStop(0,'rgba(255,240,200,'+(.5*sh)+')');g0.addColorStop(1,'rgba(212,179,102,0)');
        ctx.fillStyle=g0;ctx.beginPath();ctx.arc(0,0,s*2.2,0,6.283);ctx.fill();
        var cg=ctx.createLinearGradient(-s,-s,s,s);cg.addColorStop(0,'#fff6d6');cg.addColorStop(.45,'#e3c27a');cg.addColorStop(1,'#9c7634');
        ctx.fillStyle=cg;ctx.beginPath();ctx.arc(0,0,s*.75,0,6.283);ctx.fill();
        ctx.strokeStyle='rgba(255,248,226,.85)';ctx.lineWidth=.5;ctx.beginPath();ctx.arc(0,0,s*.5,0,6.283);ctx.stroke();
      }else{
        ctx.rotate(a);
        var lg=ctx.createLinearGradient(0,-s*.35,0,s*.35);lg.addColorStop(0,'rgba(255,240,196,'+(.95*sh)+')');lg.addColorStop(1,'rgba(184,145,63,'+(.9*sh)+')');
        ctx.fillStyle=lg;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.5,-s*.42,s*1.25,0);ctx.quadraticCurveTo(s*.5,s*.42,0,0);ctx.fill();
        ctx.strokeStyle='rgba(120,86,30,.55)';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(s*.1,0);ctx.lineTo(s*1.1,0);ctx.stroke();
      }
      ctx.restore();
    }
    function glint(x,y,s,a){
      ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.fillStyle='#fff8e2';
      ctx.beginPath();ctx.moveTo(0,-s);ctx.quadraticCurveTo(0,0,s*.22,0);ctx.quadraticCurveTo(0,0,0,s);ctx.quadraticCurveTo(0,0,-s*.22,0);ctx.quadraticCurveTo(0,0,0,-s);ctx.fill();
      ctx.beginPath();ctx.moveTo(-s*.6,0);ctx.quadraticCurveTo(0,0,0,s*.14);ctx.quadraticCurveTo(0,0,s*.6,0);ctx.quadraticCurveTo(0,0,0,-s*.14);ctx.quadraticCurveTo(0,0,-s*.6,0);ctx.fill();
      var g=ctx.createRadialGradient(0,0,0,0,0,s*1.4);g.addColorStop(0,'rgba(255,240,200,.45)');g.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,s*1.4,0,6.283);ctx.fill();
      ctx.restore();
    }
    function frame(now){
      if(!W||!H){if(cv.clientWidth)size();else{raf=null;return}}
      var el2=Math.max(0,(now-start)/1000),t=el2%CYCLE,loop=Math.floor(el2/CYCLE);
      if(loop!==frame.loop){frame.loop=loop;tree=build(W,H,7+loop*131);cache=null}
      ctx.clearRect(0,0,W,H);
      var fade=t>CYCLE-3?1-ease((t-(CYCLE-3))/2.6):Math.min(1,t/.6+.2);
      var bl=ease((t-tree.full)/3);
      var au=ctx.createRadialGradient(W/2,H*.5,10,W/2,H*.5,H*.42);au.addColorStop(0,'rgba(212,179,102,'+(.03+.10*bl)*fade+')');au.addColorStop(1,'rgba(212,179,102,0)');
      ctx.fillStyle=au;ctx.fillRect(0,0,W,H);
      dust.forEach(function(d){d.y+=d.vy;d.ph+=.03;if(d.y<-4){d.y=H+4;d.x=Math.random()*W}
        ctx.fillStyle='rgba(246,227,172,'+(.2+.45*(Math.sin(d.ph)+1)/2)+')';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,6.283);ctx.fill()});
      ctx.save();ctx.globalAlpha=fade;
      // ground: a fine glowing line and a soft pool of light
      var gl=ctx.createLinearGradient(W*.08,0,W*.92,0);gl.addColorStop(0,'rgba(212,179,102,0)');gl.addColorStop(.5,'rgba(246,227,172,'+(.4+.25*bl)+')');gl.addColorStop(1,'rgba(212,179,102,0)');
      ctx.fillStyle=gl;ctx.fillRect(W*.08,tree.by+1,W*.84,.8);
      var gg=ctx.createRadialGradient(tree.bx,tree.by,0,tree.bx,tree.by,W*.45);gg.addColorStop(0,'rgba(212,179,102,'+(.16+.12*bl)+')');gg.addColorStop(1,'rgba(212,179,102,0)');
      ctx.save();ctx.translate(tree.bx,tree.by);ctx.scale(1,.18);ctx.translate(-tree.bx,-tree.by);ctx.fillStyle=gg;ctx.beginPath();ctx.arc(tree.bx,tree.by,W*.45,0,6.283);ctx.fill();ctx.restore();
      if(t<2.6){var sp=Math.sin(Math.min(1,t/2.6)*Math.PI),sg=ctx.createRadialGradient(tree.bx,tree.by,0,tree.bx,tree.by,34);sg.addColorStop(0,'rgba(255,246,220,'+(.9*sp)+')');sg.addColorStop(1,'rgba(212,179,102,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(tree.bx,tree.by,34,0,6.283);ctx.fill()}
      tree.roots.forEach(function(r){var p=ease((t-r.t0)/1.6);if(p>0)root(r,p)});
      var tt=el2,k=.028*Math.sin(tt*.85)+.012*Math.sin(tt*2.1+1);
      ctx.save();ctx.transform(1,0,k,1,-k*tree.by,0);
      if(t>=tree.full){
        if(!cache){cache=document.createElement('canvas');cache.width=cv.width;cache.height=cv.height;var cc=cache.getContext('2d');cc.setTransform(dpr,0,0,dpr,0,0);var g2=mkGrad(cc);tree.segs.forEach(function(s){branch(cc,s,1,g2)})}
        ctx.drawImage(cache,0,0,W,H);
      }else tree.segs.forEach(function(s){var p=ease((t-s.t0)/(s.t1-s.t0));if(p>0)branch(ctx,s,p,grad)});
      tree.leaves.forEach(function(l){
        var p=outBack((t-l.t)/.8);if(p<=0)return;
        if(l.fall&&t>l.fall){var f=(t-l.fall)/4.5;if(f>1)return;
          var x=l.x+Math.sin(f*7)*l.sway*.4+l.sway*f*.3,y=l.y+(tree.by-l.y)*f*f;leaf(x,y,l.a+f*l.spin*3,l.s,1-f*f,t,l.ph,l.coin);return}
        leaf(l.x+Math.sin(tt*1.7+l.ph)*1.2,l.y+Math.cos(tt*1.3+l.ph)*.8,l.a+.28*Math.sin(tt*2.6+l.ph),l.s*Math.min(1,p),Math.min(1,p),t,l.ph,l.coin)});
      tree.glints.forEach(function(g){var q=(t-g.t)/1.4;if(q>0&&q<1)glint(g.x,g.y,g.s,Math.sin(q*Math.PI))});
      ctx.restore();
      ctx.restore();
      raf=vis?requestAnimationFrame(frame):null;
    }
    size();window.addEventListener('resize',size);
    // the welcome page can be hidden when this runs: size again when it appears
    if('ResizeObserver' in window)new ResizeObserver(function(){if(cv.clientWidth&&(cv.clientWidth!==W||cv.clientHeight!==H)){size();if(!raf)raf=requestAnimationFrame(frame)}}).observe(cv);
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
