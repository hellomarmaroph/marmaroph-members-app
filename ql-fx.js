/* Marmaroph · a purchase in another currency is converted into the plan's currency with a rate she sets once */
(function(){
if(typeof Q==='undefined')return;var SHOW=window.QL_SHOW||{};
/* ── another currency: convert with a remembered rate ── */
var PEG={'USD>AED':3.6725,'AED>USD':0.2723,'USD>SAR':3.75,'SAR>USD':0.2667};
function rateFor(from,to){Q.fxRates=Q.fxRates||{};return Q.fxRates[from+'>'+to]||PEG[from+'>'+to]||''}
var cur=null;
/* the same purchase often arrives twice (wallet + bank app): within 5 minutes and the same amount, it is caught once */
var _last=null;var _cs0=window.catchSpend;window.catchSpend=function(p,src){if(p&&p.amt&&src&&src!=='manual'){var now=Date.now(),same=_last&&Math.abs(_last.amt-p.amt)<.01&&now-_last.at<300000,
    saved=(Q.tx||[]).some(function(t){return t.caughtAt&&now-t.caughtAt<300000&&(Math.abs(t.amt-p.amt)<.01||t.fx&&Math.abs(parseFloat(String(t.fx).split(' ')[1])-p.amt)<.01)});
    if(same||saved){try{toast('Already caught ✦ ('+(p.cur||'')+p.amt+')')}catch(e){}return}_last={amt:p.amt,at:now}}return _cs0.apply(this,arguments)};
var _cs=window.catchSpend;window.catchSpend=function(p){_cs.apply(this,arguments);var box=document.getElementById('fxRow');if(box)box.remove();cur=null;
  var home=homeCode();if(!p||!p.code||p.code===home)return;var rate=rateFor(p.code,home),amtEl=document.getElementById('csAmt');
  cur={code:p.code,orig:p.amt,rate:rate};
  var row=document.createElement('div');row.id='fxRow';row.style.cssText='text-align:center;font-size:11.5px;color:rgba(255,255,255,.75);margin:-6px 0 10px';
  row.innerHTML='🌍 Paid <b style="color:#fff">'+(SHOW[p.code]||p.code+' ')+p.amt.toFixed(2)+'</b> · 1 '+p.code+' = <input id="fxRate" type="number" step="0.0001" inputmode="decimal" value="'+rate+'" placeholder="rate" style="width:74px;padding:4px 6px;border-radius:8px;background:rgba(0,0,0,.3);color:#fff;border:1px solid rgba(255,255,255,.25);font:600 12px Montserrat,sans-serif"> '+home+
    '<div style="font-size:10px;color:rgba(255,255,255,.45);margin-top:3px">'+(rate?'Your plan is in '+home+', so it\u2019s added as the amount above.':'Add today\u2019s rate once: I\u2019ll remember it.')+'</div>';
  amtEl.closest('.cs-amt').insertAdjacentElement('afterend',row);
  function apply(){var r=parseFloat(document.getElementById('fxRate').value);cur.rate=r;if(r>0)amtEl.value=(Math.round(p.amt*r*100)/100).toFixed(2)}
  document.getElementById('fxRate').oninput=apply;if(rate)apply();else amtEl.value=''};
var _save=window.csSave;window.csSave=function(){var n=Q.tx.length,c=cur;if(c&&!(c.rate>0)){var f=document.getElementById('fxRate');if(f)f.focus();toast('Add the exchange rate first');return}
  _save.apply(this,arguments);var t=Q.tx[Q.tx.length-1];
  if(c&&Q.tx.length>n&&t){t.fx=c.code+' '+c.orig.toFixed(2);Q.fxRates=Q.fxRates||{};Q.fxRates[c.code+'>'+homeCode()]=c.rate;sv()}cur=null};
})();
