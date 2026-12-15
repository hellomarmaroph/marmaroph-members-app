/* Marmaroph · Quiet Abundance interactive money lessons.
   QLW.html(key) returns the widget markup; QLW.init(root) wires it up.
   Education only, not financial advice. */
(function(){
  var css=''+
  '.lw{margin:14px 0 4px;padding:14px;border-radius:16px;background:rgba(9,14,42,.55);border:1px solid rgba(212,179,102,.25);text-align:left}'+
  '.lw-k{font:700 8.5px Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--gold-soft,#d9c389);margin-bottom:10px}'+
  '.lw-row{display:flex;justify-content:space-between;align-items:center;font-size:11px;color:rgba(255,255,255,.6);margin:10px 0 4px}'+
  '.lw-row b{color:#fff;font-weight:600;font-size:13px}'+
  '.lw input[type=range]{width:100%;accent-color:#d4b366;height:22px}'+
  '.lw-big{font-family:"Cormorant Garamond",serif;font-size:30px;color:#f3dfa6;line-height:1.1;margin-top:10px;text-align:center}'+
  '.lw-note{font-size:10.5px;color:rgba(255,255,255,.5);line-height:1.5;margin-top:8px;text-align:center}'+
  '.lw-seg{display:flex;gap:6px;margin-top:6px}.lw-seg button{flex:1;padding:8px 4px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:rgba(255,255,255,.7);font:600 10px Montserrat,sans-serif;cursor:pointer}'+
  '.lw-seg button.on{border-color:#d4b366;background:rgba(212,179,102,.16);color:#fff}'+
  /* risk ladder */
  '.lad{display:flex;flex-direction:column-reverse;gap:5px}'+
  '.lad-r{display:grid;grid-template-columns:26px 1fr 54px;align-items:center;gap:8px;padding:9px 10px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);cursor:pointer;transition:all .3s}'+
  '.lad-r .n{width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;background:rgba(212,179,102,.12)}'+
  '.lad-r .t{font-size:12px;color:#fff}.lad-r .t small{display:block;font-size:9.5px;color:rgba(255,255,255,.45);margin-top:1px}'+
  '.lad-r .rk{display:flex;gap:2px;justify-content:flex-end}.lad-r .rk i{width:6px;height:12px;border-radius:2px;background:rgba(255,255,255,.12)}.lad-r .rk i.on{background:var(--c)}'+
  '.lad-r.sel{border-color:#d4b366;background:rgba(212,179,102,.1);transform:translateX(4px)}'+
  '.lad-r.mine{box-shadow:inset 3px 0 0 #7ee0a0}'+
  '.lad-d{margin-top:10px;font-size:11.5px;color:rgba(255,255,255,.8);line-height:1.55;min-height:52px;padding:10px 12px;border-radius:12px;background:rgba(212,179,102,.07)}'+
  /* slices */
  '.slc{display:flex;align-items:center;gap:14px}.slc svg{flex:0 0 120px}'+
  '.slc path{fill:rgba(255,255,255,.08);stroke:#0b1233;stroke-width:1.5;transition:fill .4s,transform .4s;transform-origin:60px 60px;cursor:pointer}'+
  '.slc path.own{fill:#d4b366;transform:scale(1.06)}'+
  '.slc-t{font-size:11.5px;color:rgba(255,255,255,.78);line-height:1.55}'+
  /* basket */
  '.bsk{position:relative;height:150px;border-radius:14px;overflow:hidden;background:radial-gradient(ellipse at 50% 100%,rgba(212,179,102,.18),transparent 70%)}'+
  '.bsk-dot{position:absolute;width:9px;height:9px;border-radius:50%;transition:top .9s cubic-bezier(.2,.8,.2,1),left .9s cubic-bezier(.2,.8,.2,1),opacity .5s}'+
  '.bsk-rim{position:absolute;left:18%;right:18%;bottom:16px;height:46px;border:1.5px solid rgba(212,179,102,.7);border-top:none;border-radius:0 0 60px 60px}'+
  '.bsk-lbl{position:absolute;left:0;right:0;bottom:0;text-align:center;font:700 8px Montserrat,sans-serif;letter-spacing:.2em;color:#f3dfa6}'+
  /* bars */
  '.mixbar{display:flex;height:26px;border-radius:10px;overflow:hidden;margin-top:8px}.mixbar i{display:flex;align-items:center;justify-content:center;font-size:9px;font-style:normal;font-weight:700;color:#0b1233;transition:flex-basis .6s ease;min-width:0;overflow:hidden;white-space:nowrap}'+
  '.mixlg{display:flex;flex-wrap:wrap;gap:8px 12px;margin-top:8px;font-size:9.5px;color:rgba(255,255,255,.6)}.mixlg span:before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:5px;background:var(--c)}'+
  '.cg{width:100%;height:120px;margin-top:8px}'+
  '.lw-btn{display:block;margin:10px auto 0;padding:9px 16px;border-radius:20px;border:1px solid rgba(212,179,102,.45);background:rgba(212,179,102,.1);color:#f3dfa6;font:600 10.5px Montserrat,sans-serif;cursor:pointer}'+
  '.lw-afd{display:flex;flex-direction:column;gap:8px}.lw-afd input{width:100%;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:400 13px Montserrat,sans-serif}'+
  '.lw-afd .ans{font-size:11.5px;color:rgba(255,255,255,.82);line-height:1.6;padding:10px 12px;border-radius:12px;background:rgba(126,224,160,.07);border:1px solid rgba(126,224,160,.25);display:none}'+
  '.lw-afd .ans.on{display:block}';

  function cur(){try{var q=JSON.parse(localStorage.getItem('ql_v2')||'null');return (q&&q.cur)||'$'}catch(e){return '$'}}
  function fmt(n){var c=cur();n=Math.round(n);return c+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
  function fv(pm,r,yrs){var m=r/12,n=yrs*12;return m?pm*((Math.pow(1+m,n)-1)/m):pm*n}
  function pmt(target,r,yrs){var m=r/12,n=yrs*12;return m?target*m/(Math.pow(1+m,n)-1):target/n}

  var RUNGS=[
    {ic:'💵',t:'Cash in a current account',s:'Instant · no growth',r:0,d:'Safe and instant, but inflation slowly eats it. Keep only what you need for the month here.'},
    {ic:'🏦',t:'High-yield savings · money market',s:'Instant access · steady interest',r:1,d:'The home of your cushion. Easy to reach in an emergency and it still earns interest. This is fixed income at its simplest.'},
    {ic:'🔒',t:'Term deposits',s:'Locked for months · fixed rate',r:1,d:'A fixed rate for a fixed time (3, 6, 12 months). Part of your cushion can live here, in a ladder so one matures often.'},
    {ic:'📜',t:'Bonds · bond funds',s:'Lending money · fixed income',r:2,d:'You lend to a government or company and they pay you interest. Steadier than stocks: good for goals 2 to 5 years away.'},
    {ic:'🧺',t:'ETFs · index funds',s:'Hundreds of companies in one',r:3,d:'One purchase owns a tiny piece of many companies. They go up and down, but over 5 to 10+ years they have grown more than cash.'},
    {ic:'📈',t:'Individual stocks',s:'A slice of one company',r:4,d:'Owning part of one company. Bigger possible gains and bigger falls. If you choose a few, keep them a small part of the whole.'},
    {ic:'₿',t:'Bitcoin · crypto',s:'Digital · very volatile',r:5,d:'It can double or halve in a year. Big asset managers suggest 1 to 2% at most, and only money you can leave untouched for years.'}
  ];
  var W={};
  W.ladder={html:function(o){var h='<div class="lw-k">The risk ladder · tap a step</div><div class="lad">';
      RUNGS.forEach(function(r,i){var rk='';for(var k=1;k<=5;k++)rk+='<i class="'+(k<=r.r?'on':'')+'"></i>';
        var c=['#7ee0a0','#7ee0a0','#d4b366','#d4b366','#e59a6e','#e06a6a'][Math.max(0,r.r)];
        h+='<div class="lad-r'+(o.mine&&o.mine.indexOf(i)>-1?' mine':'')+'" data-i="'+i+'" style="--c:'+c+'"><div class="n">'+r.ic+'</div><div class="t">'+r.t+'<small>'+r.s+'</small></div><div class="rk">'+rk+'</div></div>'});
      return h+'</div><div class="lad-d">'+(o.note||'Tap a step to see what it is and when it fits.')+'</div>'},
    init:function(el){var d=el.querySelector('.lad-d');el.querySelectorAll('.lad-r').forEach(function(r){r.onclick=function(){el.querySelectorAll('.lad-r').forEach(function(x){x.classList.toggle('sel',x===r)});var R=RUNGS[+r.dataset.i];d.innerHTML='<b style="color:#f3dfa6">'+R.t+'.</b> '+R.d}})}};
  W.deposit={html:function(){return '<div class="lw-k">Term deposit calculator</div>'+
      '<div class="lw-row">Amount <b data-o="a"></b></div><input type="range" min="500" max="50000" step="500" value="10000" data-i="a">'+
      '<div class="lw-row">Yearly rate <b data-o="r"></b></div><input type="range" min="1" max="7" step="0.25" value="4" data-i="r">'+
      '<div class="lw-row">Months locked <b data-o="m"></b></div><input type="range" min="3" max="24" step="3" value="12" data-i="m">'+
      '<div class="lw-big" data-o="res"></div><div class="lw-note">Interest earned while your money sits safely. Rates change: compare banks before you lock in.</div>'},
    init:function(el){function u(){var a=+el.querySelector('[data-i=a]').value,r=+el.querySelector('[data-i=r]').value,m=+el.querySelector('[data-i=m]').value;
      el.querySelector('[data-o=a]').textContent=fmt(a);el.querySelector('[data-o=r]').textContent=r+'%';el.querySelector('[data-o=m]').textContent=m;
      el.querySelector('[data-o=res]').innerHTML='+'+fmt(a*Math.pow(1+r/100/12,m)-a)+'<div style="font:400 10px Montserrat;color:rgba(255,255,255,.5);margin-top:2px">interest after '+m+' months</div>'}
      el.querySelectorAll('input').forEach(function(i){i.oninput=u});u()}};
  W.slice={html:function(){var h='<div class="lw-k">What is a stock? Tap a slice</div><div class="slc"><svg viewBox="0 0 120 120">';
      for(var i=0;i<8;i++){var a0=i/8*6.283-1.571,a1=(i+1)/8*6.283-1.571;h+='<path d="M60,60 L'+(60+54*Math.cos(a0)).toFixed(1)+','+(60+54*Math.sin(a0)).toFixed(1)+' A54,54 0 0 1 '+(60+54*Math.cos(a1)).toFixed(1)+','+(60+54*Math.sin(a1)).toFixed(1)+' Z" data-i="'+i+'"/>'}
      return h+'</svg><div class="slc-t" data-o="t">Imagine a bakery split into slices. Each slice is a <b style="color:#f3dfa6">share</b>. Tap one to buy it.</div></div>'},
    init:function(el){var t=el.querySelector('[data-o=t]'),n=0;el.querySelectorAll('path').forEach(function(p){p.onclick=function(){p.classList.toggle('own');n=el.querySelectorAll('path.own').length;
      t.innerHTML=n?'You own <b style="color:#f3dfa6">'+n+' of 8 slices</b>. When the bakery earns more, your slices are worth more. If it struggles, they are worth less. The <b style="color:#f3dfa6">stock market</b> is simply where people buy and sell these slices.':'Imagine a bakery split into slices. Each slice is a <b style="color:#f3dfa6">share</b>. Tap one to buy it.'}})}};
  W.basket={html:function(){return '<div class="lw-k">What is an ETF?</div><div class="bsk"><div class="bsk-rim"></div><div class="bsk-lbl">1 ETF SHARE</div></div>'+
      '<button class="lw-btn" type="button" data-b="fill">Fill the basket ✦</button><div class="lw-note" data-o="t">An ETF is a basket. One share holds a tiny piece of hundreds of companies at once.</div>'},
    init:function(el){var b=el.querySelector('.bsk'),dots=[],cols=['#d4b366','#7ee0a0','#9fd6eb','#e59a6e','#b07ad6','#f3dfa6'];
      for(var i=0;i<60;i++){var d=document.createElement('i');d.className='bsk-dot';d.style.background=cols[i%6];d.style.left=(Math.random()*92+2)+'%';d.style.top=(Math.random()*30-40)+'px';d.style.opacity='0';b.appendChild(d);dots.push(d)}
      var full=false,btn=el.querySelector('[data-b=fill]'),t=el.querySelector('[data-o=t]');
      btn.onclick=function(){full=!full;dots.forEach(function(d,i){setTimeout(function(){if(full){d.style.opacity='1';d.style.left=(24+Math.random()*52)+'%';d.style.top=(84+Math.random()*32)+'px'}else{d.style.opacity='0';d.style.top='-30px'}},i*18)});
        btn.textContent=full?'Empty it':'Fill the basket ✦';
        t.innerHTML=full?'One share, <b style="color:#f3dfa6">hundreds of companies</b>. If one company falls, the others hold the basket steady. That is <b style="color:#f3dfa6">diversification</b>, and it comes with low fees.':'An ETF is a basket. One share holds a tiny piece of hundreds of companies at once.'}}};
  W.mix={html:function(){return '<div class="lw-k">Time decides the mix</div><div class="lw-row">Years until you need the money <b data-o="y"></b></div><input type="range" min="1" max="15" step="1" value="5" data-i="y">'+
      '<div class="mixbar" data-o="bar"></div><div class="mixlg"><span style="--c:#7ee0a0">Cash & deposits</span><span style="--c:#9fd6eb">Bonds</span><span style="--c:#d4b366">ETFs & stocks</span><span style="--c:#e06a6a">Crypto</span></div><div class="lw-note" data-o="t"></div>'},
    init:function(el){function u(){var y=+el.querySelector('[data-i=y]').value,c,b,s,x;
      if(y<=2){c=80;b=20;s=0;x=0}else if(y<=4){c=40;b=40;s=20;x=0}else if(y<=6){c=20;b=35;s=44;x=1}else if(y<=10){c=10;b=25;s=63;x=2}else{c=5;b=15;s=78;x=2}
      el.querySelector('[data-o=y]').textContent=y+(y===1?' year':' years');
      el.querySelector('[data-o=bar]').innerHTML='<i style="flex-basis:'+c+'%;background:#7ee0a0">'+(c>9?c+'%':'')+'</i><i style="flex-basis:'+b+'%;background:#9fd6eb">'+(b>9?b+'%':'')+'</i><i style="flex-basis:'+s+'%;background:#d4b366">'+(s>9?s+'%':'')+'</i><i style="flex-basis:'+x+'%;background:#e06a6a"></i>';
      el.querySelector('[data-o=t]').textContent=y<=2?'Money you need soon belongs in safety, not the market.':y<=4?'2 to 4 years: mostly safety, with a small slice of growth. A fall could come right when you need it.':y<=6?'Around 5 years, a balanced mix: stocks have been up in most 5-year windows, but not all, so bonds and cash cushion the falls.':'With 10+ years, stocks have time to recover from falls, so they can carry more of the weight.'}
      el.querySelector('input').oninput=u;u()}};
  W.goal={html:function(){return '<div class="lw-k">Your 5-year dream planner</div>'+
      '<div class="lw-row">Your dream costs <b data-o="a"></b></div><input type="range" min="2000" max="150000" step="1000" value="30000" data-i="a">'+
      '<div class="lw-row">In <b data-o="y"></b></div><input type="range" min="1" max="5" step="1" value="5" data-i="y">'+
      '<div class="lw-row" style="margin-top:12px">Your mix</div><div class="lw-seg"><button data-r="0.03">Safe · 3%</button><button data-r="0.05" class="on">Balanced · 5%</button><button data-r="0.07">Growth · 7%</button></div>'+
      '<div class="lw-big" data-o="res"></div><div class="lw-note" data-o="t"></div>'},
    init:function(el){var r=.05;function u(){var a=+el.querySelector('[data-i=a]').value,y=+el.querySelector('[data-i=y]').value,p=pmt(a,r,y),saved=p*y*12;
      el.querySelector('[data-o=a]').textContent=fmt(a);el.querySelector('[data-o=y]').textContent=y+(y===1?' year':' years');
      el.querySelector('[data-o=res]').innerHTML=fmt(p)+'<span style="font-size:15px;color:rgba(255,255,255,.6)"> / month</span>';
      el.querySelector('[data-o=t]').innerHTML='You put in '+fmt(saved)+', your money earns about '+fmt(a-saved)+'.'+(y<3&&r>.04?' <b style="color:#e59a6e">Under 3 years, growth is risky: a fall could land right when you need the money.</b>':' Returns are average examples, not promises.')}
      el.querySelectorAll('input').forEach(function(i){i.oninput=u});
      el.querySelectorAll('[data-r]').forEach(function(bt){bt.onclick=function(){r=+bt.dataset.r;el.querySelectorAll('[data-r]').forEach(function(x){x.classList.toggle('on',x===bt)});u()}});u()}};
  W.compound={html:function(){return '<div class="lw-k">The magic of compound interest</div>'+
      '<div class="lw-row">Every month <b data-o="m"></b></div><input type="range" min="50" max="2000" step="50" value="300" data-i="m">'+
      '<div class="lw-row">For <b data-o="y"></b></div><input type="range" min="5" max="40" step="1" value="30" data-i="y">'+
      '<svg class="cg" viewBox="0 0 300 120" preserveAspectRatio="none"><path data-o="g" fill="rgba(212,179,102,.35)" stroke="#f3dfa6" stroke-width="1.5"/><path data-o="c" fill="rgba(159,214,235,.25)" stroke="#9fd6eb" stroke-width="1"/></svg>'+
      '<div class="mixlg" style="justify-content:center"><span style="--c:#9fd6eb">What you put in</span><span style="--c:#d4b366">What it grew into (7% average)</span></div>'+
      '<div class="lw-big" data-o="res"></div>'},
    init:function(el){function u(){var m=+el.querySelector('[data-i=m]').value,y=+el.querySelector('[data-i=y]').value,tot=fv(m,.07,y),put=m*12*y;
      el.querySelector('[data-o=m]').textContent=fmt(m);el.querySelector('[data-o=y]').textContent=y+' years';
      var g='M0,120',c='M0,120';for(var i=0;i<=y;i++){var x=i/y*300;g+=' L'+x.toFixed(1)+','+(120-fv(m,.07,i)/tot*112).toFixed(1);c+=' L'+x.toFixed(1)+','+(120-m*12*i/tot*112).toFixed(1)}
      el.querySelector('[data-o=g]').setAttribute('d',g+' L300,120 Z');el.querySelector('[data-o=c]').setAttribute('d',c+' L300,120 Z');
      el.querySelector('[data-o=res]').innerHTML=fmt(tot)+'<div style="font:400 10.5px Montserrat;color:rgba(255,255,255,.55);margin-top:3px">you put in '+fmt(put)+' · time added '+fmt(tot-put)+'</div>'}
      el.querySelectorAll('input').forEach(function(i){i.oninput=u});u()}};
  W.freedom={html:function(){return '<div class="lw-k">Your freedom number</div>'+
      '<div class="lw-row">What you spend in a month <b data-o="m"></b></div><input type="range" min="500" max="15000" step="100" value="3000" data-i="m">'+
      '<div class="lw-big" data-o="res"></div><div class="lw-note">About 25 times your yearly spending. Research on past markets found that taking about 4% a year from a mixed portfolio usually lasted 30 years. A guide, not a guarantee.</div>'},
    init:function(el){function u(){var m=+el.querySelector('[data-i=m]').value;el.querySelector('[data-o=m]').textContent=fmt(m);
      el.querySelector('[data-o=res]').innerHTML=fmt(m*12*25)+'<div style="font:400 10.5px Montserrat;color:rgba(255,255,255,.55);margin-top:3px">'+fmt(m*12)+' a year × 25</div>'}
      el.querySelector('input').oninput=u;u()}};
  W.afford={html:function(){return '<div class="lw-k">From “I can’t” to “How can I?”</div><div class="lw-afd">'+
      '<input type="text" placeholder="Something you think is not for you… e.g. my own home" data-i="w">'+
      '<input type="number" inputmode="decimal" placeholder="What it costs" data-i="c">'+
      '<button class="lw-btn" type="button" data-b="go">How can I afford it? ✦</button><div class="ans" data-o="a"></div></div>'},
    init:function(el){el.querySelector('[data-b=go]').onclick=function(){var w=el.querySelector('[data-i=w]').value.trim()||'it',c=+el.querySelector('[data-i=c]').value||0,a=el.querySelector('[data-o=a]');
      var l=c?[[3,.03],[5,.05],[8,.06]].map(function(o){return '<b style="color:#f3dfa6">'+fmt(pmt(c,o[1],o[0]))+'/month</b> for '+o[0]+' years'}).join(' · '):'';
      a.innerHTML='“How can I afford '+w.replace(/</g,'')+'?”'+(l?'<br><br>'+l:'')+'<br><br>Then ask: what could I cut, earn on the side, or sell? Which show-off expense could become this dream instead?';a.classList.add('on')}}};

  window.QLW={html:function(k,o){return W[k]?'<div class="lw" data-w="'+k+'">'+W[k].html(o||{})+'</div>':''},
    init:function(root){(root||document).querySelectorAll('.lw[data-w]').forEach(function(el){if(el._w)return;el._w=1;W[el.dataset.w].init(el)})}};
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
})();
