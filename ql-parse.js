/* Marmaroph · reading payment notifications anywhere in the world (loaded first, before a payment link is read)
   Amounts in every common format: 4.50 €, €4.50, 4,50 €, 1 234,56 €, 1.234,56 EUR, AED 1,234.50 ·
   the shop from "at / chez / à / bei / en" or the notification title · French/Spanish refund words. */
(function(){
var CODE={'AED':'AED','DH':'AED','DHS':'AED','USD':'USD','US$':'USD','$':'USD','CAD':'CAD','C$':'CAD','CA$':'CAD','EUR':'EUR','€':'EUR','GBP':'GBP','£':'GBP','CHF':'CHF','COP':'COP','MXN':'MXN','AUD':'AUD','A$':'AUD','SAR':'SAR','QAR':'QAR','OMR':'OMR','BHD':'BHD','KWD':'KWD','INR':'INR','₹':'INR','JPY':'JPY','¥':'JPY','TRY':'TRY','HUF':'HUF','THB':'THB'};
var SHOW={AED:'AED ',USD:'US$ ',CAD:'C$ ',EUR:'€',GBP:'£',AUD:'A$ ',INR:'₹',COP:'COP ',MXN:'MXN ',SAR:'SAR ',CHF:'CHF ',JPY:'¥'};
window.homeCode=function(){var c=String(window.Q&&Q.cur||'').trim();return /AED/.test(c)?'AED':/US\$|^\$/.test(c)?'USD':/C\$/.test(c)?'CAD':/A\$/.test(c)?'AUD':/€/.test(c)?'EUR':/£/.test(c)?'GBP':/₹/.test(c)?'INR':(c.replace(/[^A-Z]/g,'')||'USD')};
var CUR='(US\\$|CA\\$|C\\$|A\\$|AED|DHS?|USD|CAD|EUR|GBP|CHF|COP|MXN|AUD|SAR|QAR|OMR|BHD|KWD|INR|JPY|TRY|HUF|THB|[$€£₹¥])';
var NUM='([0-9]{1,3}(?:[ \\u00a0\\u202f\'.,][0-9]{3})+(?:[.,][0-9]{1,2})?|[0-9]+(?:[.,][0-9]{1,2})?)';
function num(s){s=String(s).replace(/[\s\u00a0\u202f']/g,'');
  if(/,\d{1,2}$/.test(s))s=s.replace(/\./g,'').replace(',','.');         /* 1.234,56 or 4,50 */
  else if(/\.\d{3}$/.test(s)&&!/,/.test(s)&&s.split('.').length>1&&s.length>4)s=s.replace(/\./g,''); /* 1.234 */
  else s=s.replace(/,/g,'');return parseFloat(s)}
var WALLET=/\b(google ?wallet|google ?pay|g ?pay|apple ?pay|samsung ?pay|wallet|paid|payment( of)?|paiement( de)?|achat|purchase|transaction|vous avez pay[ée]|you (just )?(paid|spent)|spent|d[ée]pense|compra|pago|card|carte|visa|mastercard|amex|debit|cr[ée]dit|credit|contactless|sans contact|approved|approuv[ée]e?|hsbc|enbd|emirates nbd|adcb|mashreq|fab|dib|rakbank|cbd|revolut|wise|n26|bnp( paribas)?|soci[ée]t[ée] g[ée]n[ée]rale|cr[ée]dit agricole|lcl|boursorama|caisse d.[ée]pargne|chase|amex|american express|barclays|lloyds|monzo|td|rbc|scotiabank|bancolombia|davivienda)\b/gi;
function cleanMer(s){s=String(s||'').replace(/[•·*]+\s*\d{2,4}/g,'').replace(/\b\d{4}\b/g,'').replace(WALLET,' ').replace(/\b(with|avec|con|on|le|du|de|à|at|chez|en|a)\s*$/i,'').replace(/^[\s\-–:,.]+|[\s\-–:,.]+$/g,'').replace(/\s{2,}/g,' ').trim();
  return s.length>=2&&/[a-z]/i.test(s)?s.slice(0,40):''}
var INCOME=/(credited|received|refund|deposit|salary|re[çc]u|rembours|virement re[çc]u|cr[ée]dit[ée]|reembolso|abono|recibido)/i,SPEND=/(purchase|spent|debited|paid|payment of|transaction|paiement|achat|pay[ée]|d[ée]bit|compra|pago)/i;
window.qlParseSpend=function(txt){var t=String(txt||'').replace(/[\u00a0\u202f]/g,' ').replace(/[•·*xX]{1,6}\s?\d{3,4}\b/g,' ').replace(/\b(ending( in)?|terminant par|se termine par|fin)\s+\d{3,4}\b/gi,' ').trim();if(!t)return null;var one=t.replace(/\s+/g,' ');
  if(INCOME.test(one)&&!SPEND.test(one))return {income:true};
  var a=new RegExp(CUR+'\\s?'+NUM,'i').exec(one),b=new RegExp(NUM+'\\s?'+CUR,'i').exec(one),m=null,amt=0,cur='';
  if(a&&(!b||a.index<=b.index)){m=a;cur=a[1];amt=num(a[2])}else if(b){m=b;cur=b[2];amt=num(b[1])}
  else{var n=/([0-9]+[.,][0-9]{2})\b/.exec(one);if(n){m=n;amt=num(n[1])}}
  if(!(amt>0))return null;
  /* the shop: after at/chez/à…, else before the amount (often the notification title), else after it */
  var mer='',k=one.match(/\b(?:at|chez|à|a|bei|en|@|to|merchant:?)\s+([^\d€$£₹,;|]{2,40}?)(?=\s+(?:on|le|using|with|avec|via|card|carte|ref|for|pour|avl|available|bal)\b|[.,;:|]|$)/i);
  if(k)mer=cleanMer(k[1]);
  if(!mer){var lines=t.split(/\n|\|/).map(function(x){return x.trim()}).filter(Boolean);if(lines.length>1){for(var i=0;i<lines.length&&!mer;i++)if(!/[0-9]/.test(lines[i]))mer=cleanMer(lines[i])}}
  if(!mer&&m)mer=cleanMer(one.slice(0,m.index));
  if(!mer&&m)mer=cleanMer(one.slice(m.index+m[0].length));
  var r={amt:amt,cur:SHOW[CODE[(cur||'').toUpperCase()]||CODE[cur]]||cur||'',code:CODE[(cur||'').toUpperCase()]||CODE[cur]||'',desc:mer||'Purchase'};
  if(/\b(ATM|cash withdrawal|withdrawn|retrait|DAB|distributeur)\b/i.test(one))r.atm=true;return r};

window.QL_SHOW=SHOW;
})();
