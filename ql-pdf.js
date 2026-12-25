/* Marmaroph · The Abundance Plan · reading real statement PDFs
   Rebuilds the statement table from where each word sits on the page
   (rows by height, columns by position), then reads every transaction:
   its date, the merchant, and the amount in the last column (the total in
   your currency, with foreign-card fees already included).
   Works on every page of the PDF. Nothing leaves the phone. */
(function(){
var MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
var DATE=/^(\d{1,2})[\-\/\. ](jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|\d{1,2})[a-z]*[\-\/\. ](\d{2,4})\b/i;
var AMT=/^-?\(?[\d]{1,3}(,\d{3})*\.\d{2}\)?-?$/;
var STOP=/(page \d+ of|total (amount|balance|due)|closing balance|opening balance|previous balance|minimum (amount|payment)|statement summary|transaction date|posting date|credit limit|available (credit|limit)|reward|points|important|terms)/i;
function pad(n){return String(n).padStart(2,'0')}
function toIso(m){var d=+m[1],mo=isNaN(+m[2])?MON[m[2].slice(0,3).toLowerCase()]:+m[2],y=+m[3];if(y<100)y+=2000;
  if(!isNaN(+m[2])&&d<=12&&mo>12){var t=d;d=mo;mo=t}
  if(!(mo>=1&&mo<=12&&d>=1&&d<=31))return '';return y+'-'+pad(mo)+'-'+pad(d)}
function title(s){return s.toLowerCase().replace(/\b([a-z])/g,function(c){return c.toUpperCase()}).replace(/\b(Llc|Co|Ae|Uae|Dmcc|Fze|Fzco)\b/g,function(w){return w.toUpperCase()})}
function clean(d){d=String(d)
  .replace(/\b(NFC|IAP|POS|ECOM|E-COM|CNP|CONTACTLESS)\s*-\s*/gi,'')
  .replace(/\((G-PAY|GPAY|A-PAY|APPLE ?PAY|S-PAY|SAMSUNG ?PAY)\)/gi,'')
  .replace(/\b[A-Z]{3}\s+[\d,]+\.\d{2,}\b/g,'')      /* foreign amount like MXN 365.00 */
  .replace(/\b\d{6,}\b/g,'').replace(/\*+\d{2,}/g,'')
  .replace(/\s+(DUBAI|ABU DHABI|SHARJAH|AJMAN)?\s*(AE|ARE|UAE)\s*$/i,'')
  .replace(/\s+(DUBAI|ABU DHABI|SHARJAH)\s*$/i,'')
  .replace(/\s+(MXN|EUR|USD|GBP|HUF|CAD|AUD|SAR|INR|COP|CHF|JPY|TRY|THB|EGP|QAR|OMR|BHD|KWD|[A-Z]{3})\s*$/,'').replace(/\s{2,}/g,' ').trim();
  if(d.length>38)d=d.slice(0,36).trim()+'…';return d?title(d):'Purchase'}

function lines(pages){var out=[];pages.forEach(function(p){var rows=[];
  p.items.forEach(function(it){var s=(it.str||'').trim();if(!s)return;var x=it.transform[4],y=it.transform[5],r=null;
    for(var i=0;i<rows.length;i++)if(Math.abs(rows[i].y-y)<=2.5){r=rows[i];break}
    if(!r){r={y:y,t:[]};rows.push(r)}r.t.push({s:s,x:x})});
  rows.sort(function(a,b){return b.y-a.y});rows.forEach(function(r){r.t.sort(function(a,b){return a.x-b.x});r.text=r.t.map(function(t){return t.s}).join(' ');r.w=p.w;out.push(r)})});return out}

function parse(pages){var L=lines(pages),tx=[],i=0;
  while(i<L.length){var m=L[i].text.match(DATE);if(!m){i++;continue}
    var iso=toIso(m);if(!iso){i++;continue}
    var block=[L[i]],j=i+1;while(j<L.length&&j-i<9&&!DATE.test(L[j].text)&&!STOP.test(L[j].text))block.push(L[j++]);
    /* the amount: the right-most money figure in the block (the total column) */
    var best=null,cr=false,fx=false,toks=[];
    block.forEach(function(r){r.t.forEach(function(t,k){var s=t.s.replace(/\s/g,'');if(AMT.test(s)){toks.push(t);var nx=r.t[k+1];if(!best||t.x>best.x-1){best={x:t.x,s:s,cr:/CR$/i.test((nx&&nx.s)||'')||/-$|^-|\(/.test(s)}}}})});
    var all=block.map(function(r){return r.text}).join(' ');
    if(/FOREIGN CURRENCY|CURRENCY PROCESSING|FX FEE|MARKUP/i.test(all))fx=true;
    if(best){var amt=parseFloat(best.s.replace(/[(),\-]/g,''));cr=best.cr||/\bCR\b/.test(block[block.length-1].text);
      /* description: the first line without dates and figures; add the next line if it is short */
      var desc=block[0].text.replace(DATE,'').replace(DATE,'').replace(/\s-?[\d,]+\.\d{2}\b.*$/,'');
      desc=desc.replace(/^\s*\d{1,2}[\-\/\. ][a-z0-9]{2,3}[a-z]*[\-\/\. ]\d{2,4}\s*/i,'');
      if(desc.replace(/[^a-z]/gi,'').length<4&&block[1])desc+=' '+block[1].text.replace(/\s-?[\d,]+\.\d{2}.*$/,'');
      var fxm=all.match(/\b([A-Z]{3})\s+([\d,]+\.\d{2})\b/);
      if(amt>0)tx.push({desc:clean(desc),amt:amt,dt:iso,credit:cr,fx:fx?(fxm?fxm[1]+' '+fxm[2]:'foreign'):'',raw:all.slice(0,160)})}
    i=j}
  return tx}

function readPdf(file){return new Promise(function(res,rej){if(typeof pdfjsLib==='undefined')return rej(new Error('PDF reader not loaded'));
  try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}catch(e){}
  var rd=new FileReader();rd.onload=function(e){pdfjsLib.getDocument({data:new Uint8Array(e.target.result)}).promise.then(function(pdf){var pages=[],n=pdf.numPages,i=0;
    (function nx(){i++;if(i>n)return res(pages);pdf.getPage(i).then(function(pg){var vw=pg.getViewport({scale:1}).width;return pg.getTextContent().then(function(tc){pages.push({items:tc.items,w:vw});nx()})}).catch(function(){nx()})})()}).catch(rej)};
  rd.onerror=function(){rej(new Error('Could not open the file'))};rd.readAsArrayBuffer(file)})}
window.qlParsePdfPages=parse;

window.parsePdfFile=function(file){setImportStatus('Reading every page of '+file.name+'…','');
  readPdf(file).then(function(pages){var tx=parse(pages);try{var all=pages.map(function(p){return lines([p]).map(function(r){return r.text}).join(' ')}).join(' ');window._pdfMeta=window._qlScan?_qlScan(all):null}catch(e){window._pdfMeta=null}
    var spend=tx.filter(function(t){return !t.credit});
    if(!spend.length){var text=pages.map(function(p){return lines([p]).map(function(r){return r.text}).join('\n')}).join('\n');if(window.processPdfText)return processPdfText(text);return setImportStatus('Could not find transactions in this PDF. Try the CSV version.','is-err')}
    importedExpenses=spend.map(function(t){return {desc:t.desc,amt:t.amt,dt:t.dt,fx:t.fx,cat:typeof guessCategory==='function'?guessCategory(t.desc):''}});
    window._pdfCredits=tx.length-spend.length;renderImportPreview()})
  .catch(function(err){setImportStatus('Could not read this PDF: '+err.message,'is-err')})};
})();
