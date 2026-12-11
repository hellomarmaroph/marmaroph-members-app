/* Marmaroph ritual cover: an animated image at the top of each ritual's
   first page that fades into the page background and loops its light.
   Usage: <div class="rcov" data-theme="abundance"></div> as the first child
   of #s-welcome, then <script src="ritual-cover.js"></script>. */
(function(){
  var THEMES={
    abundance:{img:'img/ql/quiz-galaxy.jpg',bg:'#0a0e27',
      lights:['rgba(212,179,102,.38)','rgba(150,110,220,.30)','rgba(90,140,230,.26)'],dust:'246,227,172'},
    connection:{koi:'img/deco-koi-gold.png',mandala:'img/deco-sacred-gold.png',bg:'#1a0714',
      lights:['rgba(232,150,120,.34)','rgba(200,90,160,.30)','rgba(212,179,102,.30)'],dust:'246,214,180'},
    mornings:{img:'img/home-cover.jpg',bg:'#044147',
      lights:['rgba(255,196,120,.40)','rgba(255,150,110,.28)','rgba(159,214,235,.26)'],dust:'255,232,190',sunrise:true},
    eating:{img:'img/home-cover-garden.jpg',bg:'#044147',tone:true,
      lights:['rgba(255,214,160,.36)','rgba(159,214,235,.30)','rgba(233,220,184,.32)'],dust:'247,236,205'}
  };
  var css=''+
  '.rcov{position:absolute;left:0;right:0;top:0;height:min(112vh,940px);z-index:-1;pointer-events:none;overflow:hidden;'+
    '-webkit-mask-image:linear-gradient(180deg,#000 0%,#000 52%,rgba(0,0,0,.55) 74%,transparent 100%);mask-image:linear-gradient(180deg,#000 0%,#000 52%,rgba(0,0,0,.55) 74%,transparent 100%)}'+
  '.rcov-in{position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 14%,#000 86%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 14%,#000 86%,transparent 100%)}'+
  '.rcov-img{position:absolute;inset:-6%;background-size:cover;background-position:center 30%;animation:rcovKB 46s ease-in-out infinite alternate;will-change:transform}'+
  '.rcov.tone .rcov-img{filter:sepia(.1) saturate(.9) brightness(.66) contrast(1.15)}'+
  '.rcov-tint{position:absolute;inset:0;mix-blend-mode:multiply;opacity:.0}'+
  '.rcov.tone .rcov-tint{opacity:.6}'+
  '.rcov-light{position:absolute;inset:-20%;opacity:0;mix-blend-mode:screen;animation:rcovLight 24s ease-in-out infinite}'+
  '.rcov-light.l2{animation-delay:-8s}.rcov-light.l3{animation-delay:-16s}'+
  '.rcov-sun{position:absolute;left:50%;width:120%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;mix-blend-mode:screen;animation:rcovSun 24s ease-in-out infinite;'+
    'background:radial-gradient(circle,rgba(255,226,170,.55),rgba(255,180,120,.18) 35%,transparent 62%)}'+
  '.rcov-veil{position:absolute;inset:0}'+
  '.rcov canvas{position:absolute;inset:0;width:100%;height:100%}'+
  '.rcov-koi{position:absolute;left:50%;top:430px;width:280px;height:280px;margin:-140px 0 0 -140px}'+
  '.rcov-mandala{position:absolute;inset:0;background-size:contain;background-repeat:no-repeat;background-position:center;mix-blend-mode:screen;opacity:.32;animation:rcovSpin 120s linear infinite}'+
  '.rcov-ring{position:absolute;inset:0;animation:rcovSpin 26s linear infinite}'+
  '.rcov-ring img{position:absolute;width:140px;filter:brightness(1.25) drop-shadow(0 0 14px rgba(232,170,110,.6))}'+
  '.rcov-ring img.a{left:50%;top:-4px;margin-left:-70px;transform:rotate(90deg)}'+
  '.rcov-ring img.b{left:50%;bottom:-4px;margin-left:-70px;transform:rotate(-90deg) scaleX(-1)}'+
  '.rcov-ripple{position:absolute;left:50%;top:50%;width:80px;height:80px;margin:-40px 0 0 -40px;border-radius:50%;border:1px solid rgba(246,214,180,.45);opacity:0;animation:rcovRipple 6s ease-out infinite}'+
  '.rcov-ripple.r2{animation-delay:-2s}.rcov-ripple.r3{animation-delay:-4s}'+
  '@keyframes rcovKB{0%{transform:scale(1) translate(0,0)}50%{transform:scale(1.08) translate(-1.5%,1%)}100%{transform:scale(1.12) translate(1.5%,-1%)}}'+
  '@keyframes rcovLight{0%,100%{opacity:0;transform:translate(-6%,4%) scale(.9)}35%{opacity:1}50%{opacity:.85;transform:translate(6%,-4%) scale(1.1)}70%{opacity:0}}'+
  '@keyframes rcovSun{0%{top:70%;opacity:0}25%{opacity:1}50%{top:-10%;opacity:.95}75%{opacity:.6}100%{top:70%;opacity:0}}'+
  '@keyframes rcovSpin{to{transform:rotate(360deg)}}'+
  '@keyframes rcovRipple{0%{opacity:.7;transform:scale(.4)}100%{opacity:0;transform:scale(4)}}'+
  '@media (prefers-reduced-motion:reduce){.rcov *{animation:none!important}}';

  function hexA(hex,a){var h=hex.replace('#','');return 'rgba('+parseInt(h.substr(0,2),16)+','+parseInt(h.substr(2,2),16)+','+parseInt(h.substr(4,2),16)+','+a+')'}

  function dust(cv,rgb){
    var ctx=cv.getContext('2d'),W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1),P=[],raf=null,vis=true;
    function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
    function mk(){return {x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.3,vx:(Math.random()-.5)*.12,vy:-(Math.random()*.18+.04),ph:Math.random()*6.28,sp:Math.random()*.025+.008}}
    size();for(var i=0;i<70;i++)P.push(mk());
    function frame(){
      if(!W){raf=null;return}
      ctx.clearRect(0,0,W,H);
      for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;p.ph+=p.sp;
        if(p.y<-5||p.x<-5||p.x>W+5){P[i]=mk();P[i].y=H+4;continue}
        var a=(Math.sin(p.ph)+1)/2*.85+.1;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fillStyle='rgba('+rgb+','+a+')';ctx.fill();
        if(p.r>1.4){ctx.beginPath();ctx.arc(p.x,p.y,p.r*3.2,0,6.283);ctx.fillStyle='rgba('+rgb+','+(a*.12)+')';ctx.fill()}}
      raf=vis?requestAnimationFrame(frame):null;
    }
    frame();
    window.addEventListener('resize',size);
    if('ResizeObserver' in window)new ResizeObserver(function(){if(cv.clientWidth&&cv.clientWidth!==W){size();P=[];for(var i=0;i<70;i++)P.push(mk());if(!raf)frame()}}).observe(cv);
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf)frame()}).observe(cv);
  }

  function mount(el){
    var t=THEMES[el.getAttribute('data-theme')];if(!t||el._rcov)return;el._rcov=1;
    var host=el.parentNode;if(getComputedStyle(host).position==='static')host.style.position='relative';
    host.style.isolation='isolate';
    if(t.tone)el.classList.add('tone');
    var h='<div class="rcov-in">';
    if(t.img)h+='<div class="rcov-img" style="background-image:url('+t.img+')"></div>';
    if(t.koi)h+='<div class="rcov-mandala" style="background-image:url('+t.mandala+');top:140px;height:580px;bottom:auto"></div>'+
      '<div class="rcov-koi"><div class="rcov-ripple"></div><div class="rcov-ripple r2"></div><div class="rcov-ripple r3"></div>'+
      '<div class="rcov-ring"><img class="a" src="'+t.koi+'" alt=""><img class="b" src="'+t.koi+'" alt=""></div></div>';
    h+='<div class="rcov-tint" style="background:'+t.bg+'"></div>';
    if(t.sunrise)h+='<div class="rcov-sun"></div>';
    t.lights.forEach(function(c,i){var pos=['30% 30%','72% 24%','50% 55%'][i];
      h+='<div class="rcov-light l'+(i+1)+'" style="background:radial-gradient(45% 35% at '+pos+','+c+',transparent 70%)"></div>'});
    h+='<canvas></canvas>';
    h+='<div class="rcov-veil" style="background:radial-gradient(70% 22% at 50% 30%,'+hexA(t.bg,.55)+',transparent 75%),linear-gradient(180deg,'+hexA(t.bg,.35)+' 0%,transparent 18%,transparent 60%,'+hexA(t.bg,.5)+' 100%)"></div>';
    h+='</div>';
    el.innerHTML=h;
    dust(el.querySelector('canvas'),t.dust);
  }
  function init(){
    if(!document.getElementById('rcovCss')){var s=document.createElement('style');s.id='rcovCss';s.textContent=css;document.head.appendChild(s)}
    document.querySelectorAll('.rcov').forEach(mount);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.RitualCover={init:init};
})();
