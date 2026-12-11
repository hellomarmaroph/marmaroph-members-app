/* Marmaroph ritual scene: a painted relief that loops through the day,
   like the wedding covers: daylight, golden hour, sunset, dusk, starry night, dawn.
   Usage: <div class="rscene" data-img="img/home-cover-garden.jpg" data-bg="#0a0e27"></div> */
(function(){
  var D=32; // seconds per full day
  var css=''+
  '.rscene{position:relative;height:min(118vw,520px);margin:-6px auto 0;max-width:520px;pointer-events:none;'+
    '-webkit-mask-image:radial-gradient(ellipse 76% 50% at 50% 54%,#000 34%,rgba(0,0,0,.75) 58%,rgba(0,0,0,.3) 80%,transparent 100%);mask-image:radial-gradient(ellipse 76% 50% at 50% 54%,#000 34%,rgba(0,0,0,.75) 58%,rgba(0,0,0,.3) 80%,transparent 100%)}'+
  '.rs-in{position:absolute;inset:0;overflow:hidden}'+
  '.rs-img{position:absolute;inset:-4%;background-size:cover;background-position:center 62%;animation:rsKB 48s ease-in-out infinite alternate;filter:brightness(.88) saturate(1.05)}'+
  '.rs-l{position:absolute;inset:0;opacity:0;animation-duration:'+D+'s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}'+
  '.rs-gold{background:linear-gradient(180deg,rgba(255,176,90,.75),rgba(255,206,140,.45) 45%,rgba(255,190,120,.25));mix-blend-mode:multiply;animation-name:rsGold}'+
  '.rs-pink{background:linear-gradient(180deg,rgba(214,92,132,.85),rgba(242,128,110,.65) 38%,rgba(250,170,140,.35) 60%,rgba(120,80,140,.35));mix-blend-mode:multiply;animation-name:rsPink}'+
  '.rs-night{background:linear-gradient(180deg,#0b1240,#141a4a 45%,#0d1236);mix-blend-mode:multiply;animation-name:rsNight}'+
  '.rs-glow{background:radial-gradient(60% 40% at 50% 46%,rgba(255,214,150,.55),transparent 70%);mix-blend-mode:screen;animation-name:rsGlow}'+
  '.rs-sun{position:absolute;left:62%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;'+
    'background:radial-gradient(circle,#fffbe8 0 30%,rgba(255,236,180,.9) 40%,rgba(255,214,140,.35) 62%,transparent 72%);mix-blend-mode:screen;'+
    'animation:rsSun '+D+'s ease-in-out infinite}'+
  '.rs-sun2{position:absolute;left:58%;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;opacity:0;'+
    'background:radial-gradient(circle,#ffe2b0 0 26%,#ff9a72 38%,rgba(255,120,110,.45) 55%,transparent 72%);filter:drop-shadow(0 0 24px rgba(255,140,110,.7));animation:rsSun2 '+D+'s ease-in-out infinite}'+
  '.rs-moon{position:absolute;left:28%;top:16%;width:34px;height:34px;border-radius:50%;box-shadow:-9px 4px 0 0 #f6e7bf;transform:rotate(-20deg);'+
    'filter:drop-shadow(0 0 10px rgba(246,231,191,.8));opacity:0;animation:rsMoon '+D+'s ease-in-out infinite}'+
  '.rs-stars{opacity:0;animation:rsStars '+D+'s ease-in-out infinite}'+
  '.rs-stars,.rs-stars canvas{position:absolute;inset:0;width:100%;height:100%}'+
  '.rs-water{position:absolute;left:18%;right:18%;top:74%;height:8%;background:repeating-linear-gradient(90deg,transparent 0 14px,rgba(255,240,200,.5) 16px,transparent 22px);'+
    'mix-blend-mode:screen;filter:blur(1.5px);opacity:.35;animation:rsWater 6s linear infinite;-webkit-mask-image:radial-gradient(ellipse,#000,transparent 70%);mask-image:radial-gradient(ellipse,#000,transparent 70%)}'+
  '@keyframes rsKB{from{transform:scale(1)}to{transform:scale(1.07) translate(-1%,-1%)}}'+
  /* phases: 0 day · 30 golden · 45 sunset · 58 dusk · 70-86 night · 94 dawn · 100 day */
  '@keyframes rsGold{0%,16%{opacity:0}30%{opacity:.8}40%{opacity:.45}50%{opacity:.2}62%,90%{opacity:0}95%{opacity:.4}100%{opacity:0}}'+
  '@keyframes rsPink{0%,30%{opacity:0}42%{opacity:.7}52%{opacity:.75}64%{opacity:.25}72%,88%{opacity:0}94%{opacity:.45}100%{opacity:0}}'+
  '@keyframes rsNight{0%,52%{opacity:0}62%{opacity:.55}70%,86%{opacity:.88}94%{opacity:.4}100%{opacity:0}}'+
  '@keyframes rsGlow{0%,26%{opacity:0}38%{opacity:.6}50%{opacity:.45}60%,100%{opacity:0}}'+
  '@keyframes rsSun{0%{top:12%;opacity:.95;transform:scale(.8)}22%{top:20%;opacity:1;transform:scale(.85)}36%{top:34%;opacity:1;transform:scale(1)}'+
    '40%{top:40%;opacity:0;transform:scale(1.1)}92%{top:54%;opacity:0}93%{top:8%;opacity:0}100%{top:12%;opacity:.95;transform:scale(.8)}}'+
  '@keyframes rsSun2{0%,32%{top:36%;opacity:0}40%{top:40%;opacity:1}50%{top:48%;opacity:1}58%{top:56%;opacity:0}100%{top:56%;opacity:0}}'+
  '@keyframes rsMoon{0%,58%{opacity:0;transform:translateY(10px) rotate(-20deg)}70%,86%{opacity:1;transform:translateY(0) rotate(-20deg)}94%,100%{opacity:0}}'+
  '@keyframes rsStars{0%,54%{opacity:0}68%,86%{opacity:1}94%,100%{opacity:0}}'+
  '@keyframes rsWater{from{background-position:0 0}to{background-position:44px 0}}'+
  '@media (prefers-reduced-motion:reduce){.rscene *{animation-play-state:paused!important}}';

  function stars(cv){
    var ctx=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),S=[],W,H,raf=null,vis=true;
    function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
      S=[];for(var i=0;i<60;i++)S.push({x:Math.random()*W,y:Math.random()*H*.5,r:Math.random()*1.3+.3,p:Math.random()*6.3,s:Math.random()*.04+.01})}
    function f(){ctx.clearRect(0,0,W,H);S.forEach(function(s){s.p+=s.s;var a=.35+.65*(Math.sin(s.p)+1)/2;
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.283);ctx.fillStyle='rgba(255,246,220,'+a+')';ctx.fill()});
      raf=vis?requestAnimationFrame(f):null}
    size();f();window.addEventListener('resize',size);
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf)f()}).observe(cv);
  }
  function mount(el){
    if(el._rs)return;el._rs=1;
    var img=el.getAttribute('data-img');
    el.innerHTML='<div class="rs-in"><div class="rs-img" style="background-image:url('+img+')"></div>'+
      '<div class="rs-water"></div>'+
      '<div class="rs-l rs-gold"></div><div class="rs-l rs-pink"></div><div class="rs-l rs-glow"></div>'+
      '<div class="rs-sun"></div><div class="rs-sun2"></div><div class="rs-l rs-night"></div>'+
      '<div class="rs-stars"><canvas></canvas></div><div class="rs-moon"></div></div>';
    stars(el.querySelector('canvas'));
  }
  function init(){
    if(!document.getElementById('rsCss')){var s=document.createElement('style');s.id='rsCss';s.textContent=css;document.head.appendChild(s)}
    document.querySelectorAll('.rscene').forEach(mount);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
