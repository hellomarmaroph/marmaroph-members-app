// ─────────────────────────────────────────────────────────────
// Quiz answers: one database for every quiz, without knowing who answered.
// Paste at the END of backend/http-functions.js, after couple-http.js (it uses the same
// ok, badRequest, serverError, wixData, Q, reply, readBody and clean).
//
//   POST quizAnswers {quiz, lang, again, result, items:[{k, q, c:[codes], a:[labels], o}]} -> {ok}
//
// No name, member id, email, IP or exact time is stored here. Emails, links, @handles and phone
// numbers are removed from her words. There is no public way to read the answers back.
// Data lives in the CMS collection "QuizAnswers". Every permission, reading included, is Admin only.
// ─────────────────────────────────────────────────────────────
const QA_QUIZZES = ['public', 'next-ritual', 'im-enough', 'quiet-abundance', 'mindful-eating', 'mindful-eating-end', 'energised-mornings'];
function qaScrub(t) {
  return clean(t, 300)
    .replace(/\S+@\S+/g, '[removed]')
    .replace(/(https?:\/\/|www\.)\S+/gi, '[removed]')
    .replace(/@[\w.]{2,}/g, '[removed]')
    .replace(/\+?\d[\d\s().-]{6,}\d/g, '[removed]').trim();
}
const qaList = (v, n) => (Array.isArray(v) ? v : []).slice(0, 8).map(x => clean(x, n)).filter(Boolean);
export async function post_quizAnswers(request) {
  try {
    const b = await readBody(request);
    if (!b || QA_QUIZZES.indexOf(b.quiz) < 0 || !Array.isArray(b.items) || !b.items.length) return reply(badRequest, { error: 'bad body' });
    const codes = {}, lines = [], own = [];
    b.items.slice(0, 20).forEach(i => {
      if (!i || !/^[a-z0-9]{1,12}$/i.test(String(i.k || ''))) return;
      const c = qaList(i.c, 24).filter(x => /^[\w-]+$/.test(x)), a = qaList(i.a, 140), o = qaScrub(i.o), q = clean(i.q, 160);
      if (!c.length && !o) return;
      codes[i.k] = c;
      lines.push(q + ' → ' + (a.join(' + ') || c.join(' + ')));
      if (o) own.push(q + ' → ' + o);
    });
    if (!lines.length) return reply(badRequest, { error: 'empty' });
    await wixData.insert('QuizAnswers', {
      quiz: b.quiz, day: new Date().toISOString().slice(0, 10), lang: b.lang === 'es' ? 'es' : 'en', again: !!b.again,
      result: clean(b.result, 80), otherWords: own.join('\n'), answers: lines.join('\n'), codes: JSON.stringify(codes)
    }, Q);
    return reply(ok, { ok: true });
  } catch (e) { return reply(serverError, { error: 'not saved' }); }
}
