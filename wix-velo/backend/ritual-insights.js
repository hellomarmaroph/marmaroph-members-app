// ─────────────────────────────────────────────────────────────
// Ritual insights: what women tell us in a ritual's opening quiz, without knowing who they are.
// Paste at the END of backend/http-functions.js, after couple-http.js (it uses the same
// ok, badRequest, serverError, wixData, Q, reply, readBody and clean).
//
//   POST ritualInsight {ritual, lang, a:{answer codes}, other:{question: her own words}} -> {ok}
//
// Sent only when she taps "Yes, share them anonymously".
// No name, member id, email, IP or exact time is stored. Emails, links, @handles and phone
// numbers are removed from her words. There is no public way to read this back.
// Data lives in the CMS collection "RitualInsights". Every permission, reading included, must be Admin only.
// ─────────────────────────────────────────────────────────────
const RI = 'RitualInsights';
const RI_KEYS = ['age', 'ch', 'pil', 'gap', 'wait', 'worth', 'know', 'last'];
const RI_OTHER = ['pil', 'gap', 'wait', 'worth'];
function riCodes(v) {
  return (Array.isArray(v) ? v : v ? [v] : []).slice(0, 8).map(String).filter(x => /^[a-z0-9]{1,12}$/.test(x));
}
function riScrub(t) {
  return clean(t, 300)
    .replace(/\S+@\S+/g, '[removed]')
    .replace(/(https?:\/\/|www\.)\S+/gi, '[removed]')
    .replace(/@[\w.]{2,}/g, '[removed]')
    .replace(/\+?\d[\d\s().-]{6,}\d/g, '[removed]').trim();
}
export async function post_ritualInsight(request) {
  try {
    const b = await readBody(request);
    if (!b || !b.a || typeof b.a !== 'object') return reply(badRequest, { error: 'bad body' });
    const ritual = clean(b.ritual, 40);
    if (!/^[a-z-]{3,40}$/.test(ritual)) return reply(badRequest, { error: 'bad ritual' });
    const item = { ritual, lang: /^es/i.test(String(b.lang || '')) ? 'es' : 'en', day: new Date().toISOString().slice(0, 10) };
    RI_KEYS.forEach(k => { item[k] = riCodes(b.a[k]).join(','); });
    if (!item.age && !item.pil) return reply(badRequest, { error: 'empty' });
    RI_OTHER.forEach(k => { item['other_' + k] = b.other && typeof b.other === 'object' ? riScrub(b.other[k]) : ''; });
    await wixData.insert(RI, item, Q);
    return reply(ok, { ok: true });
  } catch (e) { return reply(serverError, { error: 'not saved' }); }
}
