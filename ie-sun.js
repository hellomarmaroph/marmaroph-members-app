/* Marmaroph · I'm Enough living cover: her sun over the water.
   The four chapters of life orbit the same sun, all at the same distance: none is ahead of another.
   Usage: <div class="ie-cover"></div>  ·  window.ieSunSet(n) marks her chapter (1-4, or a list of them). */
(function(){
  var NAMES=['Becoming','The Timeline','Holding Everyone','The New Morning'],COL=['255,190,220','255,214,150','190,170,255','160,220,255'];
  var me=[],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  window.ieSunSet=function(n){me=[].concat(n||[]).map(Number)};
  function heart(x,cx,cy,s){x.beginPath();x.moveTo(cx,cy+s*.9);x.bezierCurveTo(cx-s*1.5,cy-s*.1,cx-s*.8,cy-s*1.2,cx,cy-s*.35);x.bezierCurveTo(cx+s*.8,cy-s*1.2,cx+s*1.5,cy-s*.1,cx,cy+s*.9);x.closePath()}
  function mount(el){
    var c=document.createElement('canvas');el.appendChild(c);var x=c.getContext('2d'),W=0,H=0,d=1,mo=[],t0=performance.now();
    function size(){d=Math.min(2,window.devicePixelRatio||1);W=el.clientWidth;H=el.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
    size();window.addEventListener('resize',size);
    for(var i=0;i<46;i++)mo.push({x:Math.random(),y:Math.random(),v:.02+Math.random()*.05,s:.6+Math.random()*1.7,p:Math.random()*7});
    function glow(cx,cy,r,rgb,a){var g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
    function planet(i,t,cx,cy,rx,ry,back){var a=t*.13+i*Math.PI/2+.5,s=Math.sin(a);if((s<0)!==back)return;
      var px=cx+Math.cos(a)*rx,py=cy+s*ry,k=.8+.2*(s+1)/2,on=me.indexOf(i+1)>=0,r=(on?13:10)*k;
      glow(px,py,r*(on?4.2:2.8),COL[i],on?.5+.15*Math.sin(t*2.4):.3);
      var g=x.createLinearGradient(px,py-r,px,py+r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba('+COL[i]+',1)');x.fillStyle=g;heart(x,px,py,r);x.fill();
      x.textAlign='center';x.font='italic 500 13px "Cormorant Garamond",serif';x.fillStyle='rgba(255,255,255,'+(.55+.4*k*(s+1)/2)+')';
      var tx=Math.max(48,Math.min(W-48,px));x.fillText(NAMES[i],tx,py+r+15);
      if(on){x.font='700 7px Montserrat,sans-serif';x.fillStyle='#ffe3a6';x.fillText('Y O U  A R E  H E R E',tx,py+r+26)}}
    function fr(n){
      var scr=el.closest('.screen');if(scr&&!scr.classList.contains('active')){setTimeout(function(){requestAnimationFrame(fr)},400);return}
      if(!W)size();var t=still?6:(n-t0)/1000,cx=W/2,hz=H*.795,cy=H*.575,R=Math.min(56,W*.145);x.clearRect(0,0,W,H);
      /* sky: violet to rose at the horizon, fading into the page */
      var g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,'rgba(60,20,120,0)');g.addColorStop(.45,'rgba(96,44,172,.32)');g.addColorStop(.8,'rgba(190,84,190,.42)');g.addColorStop(1,'rgba(255,158,170,.55)');x.fillStyle=g;x.fillRect(0,0,W,hz);
      glow(cx,cy,W*.62,'255,176,150',.26+.03*Math.sin(t*.8));glow(cx,cy,R*2.7,'255,214,150',.5);
      /* rays */
      x.save();x.translate(cx,cy);x.rotate(t*.03);for(var i=0;i<48;i++){x.rotate(Math.PI/24);var l=R*(i%4===0?1.95:i%2?1.42:1.62)+Math.sin(t*1.4+i)*3;x.strokeStyle='rgba(255,224,170,'+(i%4===0?.6:.3)+')';x.lineWidth=i%4===0?1.1:.7;x.beginPath();x.moveTo(0,-R*1.18);x.lineTo(0,-l);x.stroke()}x.restore();
      var rx=Math.min(W*.4,170),ry=R*1.5;
      x.save();x.translate(cx,cy);x.rotate(-.1);x.strokeStyle='rgba(255,235,255,.3)';x.lineWidth=.8;x.setLineDash([2,6]);x.beginPath();x.ellipse(0,0,rx,ry,0,0,7);x.stroke();x.restore();x.setLineDash([]);
      for(i=0;i<4;i++)planet(i,t,cx,cy,rx,ry,true);
      g=x.createRadialGradient(cx-R*.25,cy-R*.3,R*.1,cx,cy,R);g.addColorStop(0,'#fffbe9');g.addColorStop(.45,'#ffe0a0');g.addColorStop(1,'#ff9f86');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R*(1+.012*Math.sin(t*1.2)),0,7);x.fill();
      for(i=0;i<4;i++)planet(i,t,cx,cy,rx,ry,false);
      /* water: the sun's path, always moving */
      g=x.createLinearGradient(0,hz,0,H);g.addColorStop(0,'rgba(214,110,186,.5)');g.addColorStop(.35,'rgba(108,52,176,.42)');g.addColorStop(1,'rgba(60,20,120,0)');x.fillStyle=g;x.fillRect(0,hz,W,H-hz);
      x.fillStyle='rgba(255,226,200,.55)';x.fillRect(0,hz-.5,W,1);
      for(i=0;i<20;i++){var p=i/20,y=hz+5+Math.pow(p,1.35)*(H-hz-8),w=(R*.8+p*R*1.5)*(.6+.4*Math.sin(t*1.7+i*1.9)),ox=Math.sin(t*.9+i*1.3)*(3+p*9);x.fillStyle='rgba(255,222,176,'+(.62*(1-p))+')';x.beginPath();x.ellipse(cx+ox,y,Math.max(4,w),1+p*1.3,0,0,7);x.fill()}
      /* drifting light */
      for(i=0;i<mo.length;i++){var q=mo[i],yy=((q.y-t*q.v*.35)%1+1)%1,al=(.35+.35*Math.sin(t*1.5+q.p))*Math.min(1,yy*4)*Math.min(1,(1-yy)*5);x.fillStyle='rgba(255,236,214,'+al+')';x.beginPath();x.arc((q.x+Math.sin(t*.25+q.p)*.02)*W,(.3+yy*.62)*H,q.s,0,7);x.fill()}
      if(!still)requestAnimationFrame(fr);else setTimeout(function(){requestAnimationFrame(fr)},1500)}
    requestAnimationFrame(fr)}
  document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.ie-cover').forEach(mount)});
})();
