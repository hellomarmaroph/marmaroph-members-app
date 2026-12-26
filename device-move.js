/* Marmaroph · Move to another phone.
   Everything lives on the phone (private by design). This moves it all — quiz answers, level,
   every ritual, the plan — to another phone, without any server:
   the sending phone packs it into one link, locked with a 6-letter code shown only on that phone.
   On the new phone: open the link (or paste it in the app), type the code, done. */
(function(){
var SKIP=/token|session|auth|wix|^_|firebase|^ally|^gsi/i,ALPH='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
var css='.dm-bg{position:fixed;inset:0;z-index:9999;background:rgba(5,8,28,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:none;align-items:flex-end;justify-content:center}.dm-bg.on{display:flex}'+
 '.dm{width:100%;max-width:480px;max-height:92vh;overflow:auto;padding:26px 22px calc(26px + env(safe-area-inset-bottom));border-radius:28px 28px 0 0;color:#fff;font-family:Montserrat,sans-serif;text-align:center;background:radial-gradient(120% 70% at 50% 0,#22306b,#0b1233 70%);border-top:1px solid rgba(246,227,173,.35);animation:dmUp .45s cubic-bezier(.2,.8,.2,1)}'+
 '@keyframes dmUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}.dm-k{font:700 9px Montserrat,sans-serif;letter-spacing:.28em;color:#d9c389;text-transform:uppercase}'+
 '.dm-t{font:400 30px/1.1 "Cormorant Garamond",serif;margin:8px 0 6px}.dm-s{font-size:12.5px;line-height:1.6;color:rgba(255,255,255,.7);margin:0 0 18px}.dm-s b{color:#f3dfa6;font-weight:600}'+
 '.dm-ic{width:64px;height:64px;margin:0 auto 12px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;color:#f3dfa6;background:radial-gradient(circle at 30% 30%,rgba(246,227,173,.3),rgba(246,227,173,.05));box-shadow:0 0 30px rgba(246,227,173,.25),inset 0 0 0 1px rgba(246,227,173,.35)}'+
 '.dm-b{display:block;width:100%;margin-top:10px;padding:15px;border-radius:18px;border:1px solid rgba(246,227,173,.35);background:rgba(255,255,255,.04);color:#fff;font:600 13px Montserrat,sans-serif;cursor:pointer;text-align:left}.dm-b small{display:block;font-weight:400;font-size:11px;color:rgba(255,255,255,.55);margin-top:3px}'+
 '.dm-b.p{background:linear-gradient(135deg,#f6e3ad,#c9a24c);color:#0b1233;border:none;text-align:center;box-shadow:0 14px 30px -14px rgba(246,227,173,.7)}.dm-b.p small{color:rgba(11,18,51,.65)}'+
 '.dm-code{font:500 40px "Cormorant Garamond",serif;letter-spacing:.3em;color:#f6e3ad;margin:6px 0 4px;padding-left:.3em;text-shadow:0 0 20px rgba(246,227,173,.4)}'+
 '.dm-in{width:100%;box-sizing:border-box;margin-top:10px;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#fff;font:500 14px Montserrat,sans-serif;text-align:center}.dm-in.code{font-size:22px;letter-spacing:.3em;text-transform:uppercase}'+
 '.dm-x{background:none;border:none;color:rgba(255,255,255,.5);font:500 12px Montserrat,sans-serif;margin-top:14px;cursor:pointer}.dm-err{min-height:18px;font-size:12px;color:#f5b07a;margin-top:8px}.dm-list{font-size:11.5px;color:rgba(255,255,255,.6);margin-top:8px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var bg=null;function box(h){if(!bg){bg=document.createElement('div');bg.className='dm-bg';bg.addEventListener('click',function(e){if(e.target===bg)dmClose()});document.body.appendChild(bg)}bg.innerHTML='<div class="dm" role="dialog" aria-label="Move to another phone">'+h+'</div>';bg.classList.add('on')}
window.dmClose=function(){if(bg)bg.classList.remove('on')};
function b64(u8){var s='';for(var i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function unb64(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
async function zip(u8,mode){if(!window.CompressionStream)return null;var s=new Blob([u8]).stream().pipeThrough(new (mode?CompressionStream:DecompressionStream)('gzip'));return new Uint8Array(await new Response(s).arrayBuffer())}
async function key(code,salt){var k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:150000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
function snapshot(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(!SKIP.test(k))o[k]=localStorage.getItem(k)}return o}
async function pack(code){var raw=new TextEncoder().encode(JSON.stringify({v:1,at:Date.now(),d:snapshot()})),z=await zip(raw,1),body=z||raw,flag=z?1:0;
  var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},await key(code,salt),body));
  var out=new Uint8Array(1+16+12+ct.length);out[0]=flag;out.set(salt,1);out.set(iv,17);out.set(ct,29);return b64(out)}
async function unpack(s,code){var u=unb64(s),flag=u[0],salt=u.slice(1,17),iv=u.slice(17,29),ct=u.slice(29);
  var pt=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:iv},await key(code,salt),ct));if(flag)pt=await zip(pt,0);return JSON.parse(new TextDecoder().decode(pt))}
function summary(d){var L=[];try{var q=JSON.parse(d.ql_v2||'null');if(q&&q.level)L.push('Abundance Plan · Level '+q.level+' · '+((q.tx||[]).length)+' expenses')}catch(e){}
  var n=Object.keys(d).length;L.push(n+' saved items: quiz answers, rituals, progress');return L.join('<br>')}
/* 1. the phone that has everything */
window.dmSend=async function(){var code='';var r=crypto.getRandomValues(new Uint8Array(6));for(var i=0;i<6;i++)code+=ALPH[r[i]%ALPH.length];
  box('<div class="dm-ic">✦</div><div class="dm-k">Step 1 of 2</div><div class="dm-t">Packing your sanctuary…</div>');
  try{var s=await pack(code),link=location.origin+'/index.html#restore='+s;window._dmLink=link;
    box('<div class="dm-ic">⇢</div><div class="dm-k">Step 1 of 2 · this phone</div><div class="dm-t">Send it to yourself</div><div class="dm-s">Send this link to your other phone (WhatsApp to yourself, email or Notes). It\u2019s locked: it only opens with this code.</div>'+
      '<div class="dm-k">Your code</div><div class="dm-code">'+code+'</div><div class="dm-s" style="margin-bottom:6px">Keep this screen open, or write the code down.</div><div class="dm-list">'+summary(snapshot())+'</div>'+
      '<button class="dm-b p" onclick="dmShare()">Send the link<small>opens WhatsApp, email…</small></button><button class="dm-b" onclick="dmCopy()">Copy the link<small>to paste it anywhere</small></button><button class="dm-x" onclick="dmClose()">Done</button>')}
  catch(e){box('<div class="dm-t">That didn\u2019t work</div><div class="dm-s">'+(e&&e.message||e)+'</div><button class="dm-x" onclick="dmClose()">Close</button>')}};
window.dmShare=function(){var l=window._dmLink;if(navigator.share)navigator.share({title:'My Marmaroph sanctuary',text:'Open on my other phone',url:l}).catch(function(){});else dmCopy()};
window.dmCopy=function(){var l=window._dmLink;(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(function(){dmToast('Link copied ✦')}).catch(function(){prompt('Copy this link',l)})};
function dmToast(t){var e=document.createElement('div');e.textContent=t;e.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:10000;padding:10px 16px;border-radius:14px;background:#0b1233;border:1px solid rgba(246,227,173,.4);color:#fff;font:600 12px Montserrat,sans-serif';document.body.appendChild(e);setTimeout(function(){e.remove()},2200)}
/* 2. the new phone */
window.dmReceive=function(pre){box('<div class="dm-ic">⇠</div><div class="dm-k">Step 2 of 2 · this phone</div><div class="dm-t">Bring your sanctuary here</div>'+
  (pre?'<div class="dm-s">Your link is here. Type the 6-letter code shown on your other phone.</div>':'<div class="dm-s">Paste the link you sent yourself, then type the 6-letter code shown on your other phone.</div><input class="dm-in" id="dmLink" placeholder="Paste the link here" autocomplete="off">')+
  '<input class="dm-in code" id="dmCode" maxlength="6" placeholder="CODE" autocomplete="off" autocapitalize="characters"><div class="dm-err" id="dmErr"></div>'+
  '<button class="dm-b p" onclick="dmOpen()">Restore everything</button><button class="dm-x" onclick="dmClose()">Cancel</button>');window._dmPre=pre||''};
window.dmOpen=async function(){var err=document.getElementById('dmErr'),raw=window._dmPre||((document.getElementById('dmLink')||{}).value||''),code=((document.getElementById('dmCode')||{}).value||'').trim().toUpperCase();
  var m=/restore=([A-Za-z0-9_-]+)/.exec(raw);var s=m?m[1]:raw.trim();if(!s){err.textContent='Paste the link first';return}if(code.length!==6){err.textContent='Type the 6-letter code';return}
  err.textContent='Opening…';var data;try{data=await unpack(s,code)}catch(e){err.textContent='That code doesn\u2019t match this link. Check it on your other phone.';return}
  var d=data.d||{},when=new Date(data.at||Date.now()).toLocaleString();
  box('<div class="dm-ic">✓</div><div class="dm-k">Ready</div><div class="dm-t">Your sanctuary is here</div><div class="dm-s">Saved on your other phone on '+when+'.</div><div class="dm-list">'+summary(d)+'</div>'+
    '<div class="dm-s" style="margin-top:14px">This replaces what\u2019s on <b>this</b> phone. Your other phone keeps its copy.</div><button class="dm-b p" id="dmGo">Restore now</button><button class="dm-x" onclick="dmClose()">Cancel</button>');
  document.getElementById('dmGo').onclick=function(){try{Object.keys(d).forEach(function(k){if(!SKIP.test(k))localStorage.setItem(k,d[k])})}catch(e){alert('This phone is out of space: '+e.message);return}
    try{history.replaceState(null,'',location.pathname)}catch(e){}box('<div class="dm-ic">✦</div><div class="dm-t">Welcome back</div><div class="dm-s">Everything is restored: your path, rituals and plan.</div>');setTimeout(function(){location.reload()},1400)}};
window.openMove=function(){box('<div class="dm-ic">⇄</div><div class="dm-k">Your data stays private</div><div class="dm-t">Move to another phone</div><div class="dm-s">Your quiz answers, your path, every ritual and your plan live on this phone only. Move them to a new phone in two steps.</div>'+
  '<button class="dm-b p" onclick="dmSend()">Send from this phone<small>the phone that has everything</small></button><button class="dm-b" onclick="dmReceive()">Receive on this phone<small>the new phone: paste the link and type the code</small></button><button class="dm-x" onclick="dmClose()">Close</button>')};
/* opened from the link */
function fromHash(){var m=/#restore=([A-Za-z0-9_-]+)/.exec(location.hash);if(m)setTimeout(function(){dmReceive(m[1])},700)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fromHash);else fromHash();
})();
