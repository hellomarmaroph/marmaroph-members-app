// ─────────────────────────────────────────────────────────────
// Sacred Connection · couple sync
// Paste these functions at the END of backend/http-functions.js
// (keep the existing imports at the top of that file; add the two
//  imports below only if they are not already there).
//
// Endpoints (https://www.marmaroph.com/_functions/...):
//   POST coupleCreate  {ownerName, memberId}            -> {code, token, role:'a'}
//   GET  coupleInfo?code=                                -> {ownerName, joined}
//   POST coupleJoin    {code, partnerName, token?, memberId?} -> {code, token, role:'b'}
//   GET  coupleMine?memberId=                           -> {found, code, token, role, ownerName, partnerName}
//   GET  coupleState?code=&token=                        -> {role, ownerName, partnerName, mine, partner, inbox, sentLocked}
//   POST coupleSync    {code, token, side}               -> {ok}
//   POST coupleNote    {code, token, text, unlockAt}     -> {ok}
//
// The app sends POST bodies as text/plain JSON (no CORS preflight).
// Data lives in the CMS collection "CoupleLinks" (admin-only).
// ─────────────────────────────────────────────────────────────
import { ok, badRequest, forbidden, notFound, serverError } from 'wix-http-functions';
import wixData from 'wix-data';

const CL = 'CoupleLinks';
const CORS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };
const Q = { suppressAuth: true };

function rnd(n, chars) {
  let s = '';
  for (let i = 0; i < n; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}
const newCode = () => rnd(8, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789');
const newToken = () => rnd(32, 'abcdefghijklmnopqrstuvwxyz0123456789');
const reply = (fn, body) => fn({ headers: CORS, body });
async function readBody(request) {
  try { return JSON.parse(await request.body.text()); } catch (e) { return null; }
}
async function findByCode(code) {
  if (!code) return null;
  const r = await wixData.query(CL).eq('code', String(code).toUpperCase()).limit(1).find(Q);
  return r.items[0] || null;
}
function roleOf(item, token) {
  if (!token) return null;
  if (item.ownerToken === token) return 'a';
  if (item.partnerToken && item.partnerToken === token) return 'b';
  return null;
}
function clean(str, max) { return String(str || '').replace(/[<>]/g, '').slice(0, max); }

export async function post_coupleCreate(request) {
  try {
    const b = await readBody(request);
    if (!b) return reply(badRequest, { error: 'bad body' });
    let code = newCode();
    while (await findByCode(code)) code = newCode();
    const token = newToken();
    await wixData.insert(CL, {
      code, ritualId: 'sacred-connection',
      ownerMemberId: clean(b.memberId, 80), ownerToken: token,
      ownerName: clean(b.ownerName, 30) || 'Your partner',
      state: { a: {}, b: {} }, notes: { list: [] }
    }, Q);
    return reply(ok, { code, token, role: 'a' });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

export async function get_coupleInfo(request) {
  try {
    const item = await findByCode(request.query.code);
    if (!item) return reply(notFound, { error: 'not found' });
    return reply(ok, { ownerName: item.ownerName, joined: !!item.partnerToken });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

export async function post_coupleJoin(request) {
  try {
    const b = await readBody(request);
    const item = b && await findByCode(b.code);
    if (!item) return reply(notFound, { error: 'not found' });
    const mid = clean(b.memberId, 80);
    const same = mid && item.partnerMemberId && mid === item.partnerMemberId;
    if (item.partnerToken && b.token !== item.partnerToken && !same) return reply(forbidden, { error: 'already joined' });
    if (mid && item.ownerMemberId && mid === item.ownerMemberId) return reply(badRequest, { error: 'own invite' });
    item.partnerToken = item.partnerToken || newToken();
    item.partnerName = clean(b.partnerName, 30) || item.partnerName || 'Your partner';
    if (mid) item.partnerMemberId = mid;
    await wixData.update(CL, item, Q);
    return reply(ok, { code: item.code, token: item.partnerToken, role: 'b', ownerName: item.ownerName });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

// GET coupleMine?memberId= -> the couple this account belongs to, so any device can reconnect
export async function get_coupleMine(request) {
  try {
    const mid = clean(request.query.memberId, 80);
    if (!mid || mid.length < 10) return reply(badRequest, { error: 'missing member' });
    const r = await wixData.query(CL).eq('partnerMemberId', mid).or(wixData.query(CL).eq('ownerMemberId', mid)).descending('_createdDate').limit(5).find(Q);
    const item = r.items.find(x => x.partnerMemberId === mid) || r.items.find(x => x.ownerMemberId === mid);
    if (!item) return reply(ok, { found: false });
    const isB = item.partnerMemberId === mid;
    return reply(ok, { found: true, code: item.code, token: isB ? item.partnerToken : item.ownerToken, role: isB ? 'b' : 'a',
      ownerName: item.ownerName, partnerName: item.partnerName || '', joined: !!item.partnerToken });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

export async function get_coupleState(request) {
  try {
    const item = await findByCode(request.query.code);
    if (!item) return reply(notFound, { error: 'not found' });
    const role = roleOf(item, request.query.token);
    if (!role) return reply(forbidden, { error: 'unauthorized' });
    const other = role === 'a' ? 'b' : 'a';
    const st = item.state || {};
    const now = Date.now();
    const list = (item.notes && item.notes.list) || [];
    const inbox = list.filter(n => n.to === role && Date.parse(n.unlockAt) <= now)
      .map(n => ({ text: n.text, at: n.createdAt, unlockAt: n.unlockAt }));
    const waiting = list.filter(n => n.to === role && Date.parse(n.unlockAt) > now).length;
    const waitingAt = (list.filter(n => n.to === role && Date.parse(n.unlockAt) > now).map(n => n.unlockAt).sort()[0]) || '';
    return reply(ok, {
      role, ownerName: item.ownerName, partnerName: item.partnerName || '',
      joined: !!item.partnerToken,
      mine: st[role] || {}, partner: st[other] || {},
      live: (item.live && item.live[other]) || null,
      slug: item.slug || '',
      nameAt: item.nameAt || {},
      inbox, waiting, waitingAt
    });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

export async function post_coupleSync(request) {
  try {
    const b = await readBody(request);
    const item = b && await findByCode(b.code);
    if (!item) return reply(notFound, { error: 'not found' });
    const role = roleOf(item, b.token);
    if (!role) return reply(forbidden, { error: 'unauthorized' });
    const side = b.side || {};
    const st = item.state || { a: {}, b: {} };
    const incoming = {
      name: clean(side.name, 30),
      photo: (typeof side.photo === 'string' && ((/^https:\/\/[^"'<>\s]+$/.test(side.photo) && side.photo.length < 600) || (/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(side.photo) && side.photo.length < 60000))) ? side.photo : '',
      couple: (typeof side.couple === 'string' && ((/^https:\/\/[^"'<>\s]+$/.test(side.couple) && side.couple.length < 600) || (/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(side.couple) && side.couple.length < 60000))) ? side.couple : '',
      coupleAt: Number(side.coupleAt) || 0,
      days: Array.isArray(side.days) ? side.days.slice(0, 30).map(Boolean) : [],
      nights: Array.isArray(side.nights) ? side.nights.slice(0, 60).map(x => clean(x, 10)) : [],
      ennea: Number(side.ennea) || 0,
      rsvp: !!side.rsvp,
      startMonth: clean(side.startMonth, 7),
      startDate: /^\d{4}-\d{2}-\d{2}$/.test(String(side.startDate || '')) ? String(side.startDate) : '',
      check: side.check && typeof side.check === 'object' ? { c1: /^[ABC]$/.test(side.check.c1) ? side.check.c1 : 'B', c2: /^[ABC]$/.test(side.check.c2) ? side.check.c2 : 'B', c3: /^[ABC]$/.test(side.check.c3) ? side.check.c3 : 'B', by: clean(side.check.by, 30), at: Number(side.check.at) || 0 } : null,
      mirror: side.mirror && typeof side.mirror === 'object' ? { self: Math.min(9, Math.max(0, Number(side.mirror.self) || 0)), wing: Math.min(9, Math.max(0, Number(side.mirror.wing) || 0)), also: Array.isArray(side.mirror.also) ? side.mirror.also.slice(0, 3).map(x => Math.min(9, Math.max(1, Number(x) || 1))) : [], guess: Math.min(9, Math.max(0, Number(side.mirror.guess) || 0)), guessWing: Math.min(9, Math.max(0, Number(side.mirror.guessWing) || 0)), at: Number(side.mirror.at) || 0 } : null,
      lang: side.lang && typeof side.lang === 'object' ? { p: clean(side.lang.p, 12), s: clean(side.lang.s, 12), guess: clean(side.lang.guess, 12), score: side.lang.score && typeof side.lang.score === 'object' ? { words: Number(side.lang.score.words) || 0, time: Number(side.lang.score.time) || 0, gifts: Number(side.lang.score.gifts) || 0, service: Number(side.lang.score.service) || 0, touch: Number(side.lang.score.touch) || 0 } : null } : null,
      stage: side.stage && typeof side.stage === 'object' ? { l: Math.min(4, Math.max(1, Number(side.stage.l) || 1)), home: clean(side.stage.home, 8), ans: { time: Number(side.stage.ans && side.stage.ans.time) || 0, home: Number(side.stage.ans && side.stage.ans.home) || 0, bond: Number(side.stage.ans && side.stage.ans.bond) || 0 }, at: Number(side.stage.at) || 0 } : null,
      money: side.money && typeof side.money === 'object' ? rbMoney(side.money) : null,
      cal: Array.isArray(side.cal) ? side.cal.slice(0, 150).filter(x => x && typeof x === 'object' && x.id).map(x => ({ id: clean(x.id, 20), t: clean(x.t, 80), d: /^\d{4}-\d{2}-\d{2}$/.test(String(x.d || '')) ? String(x.d) : '', tm: /^\d{2}:\d{2}$/.test(String(x.tm || '')) ? String(x.tm) : '', k: ['bday', 'anniv', 'occ', 'date', 'task'].indexOf(x.k) >= 0 ? x.k : 'occ', y: x.y ? 1 : 0, who: clean(x.who, 30), done: x.done ? 1 : 0, by: clean(x.by, 30), at: Number(x.at) || 0, del: x.del ? 1 : 0 })) : [],
      updatedAt: new Date().toISOString()
    };
    // A phone that has not loaded its answers yet must never blank the saved ones
    incoming.resetAt = Number(side.resetAt) || 0;
    let prev = st[role] || {};
    if (incoming.resetAt > (prev.resetAt || 0)) prev = Object.assign({}, prev, { stage: null, mirror: null, lang: null, check: null, ennea: 0 });
    st[role] = rbMerge(prev, incoming, 0, 1);
    item.state = st;
    // A name chosen on purpose (nameAt) is never overwritten by an older phone still holding the old name
    // Once a name was chosen on purpose, only a newer choice (coupleName) changes it; phones just echo it
    const locked = !!(item.nameAt && item.nameAt[role] && item.nameAt[role] >= (Number(side.nameAt) || 0));
    if (!locked && role === 'a' && side.name) item.ownerName = clean(side.name, 30);
    if (!locked && role === 'b' && side.name) item.partnerName = clean(side.name, 30);
    await wixData.update(CL, item, Q);
    return reply(ok, { ok: true });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

// POST coupleName {code, token, name} -> {ok, name, nameAt}. The name this person wants their partner to see.
export async function post_coupleName(request) {
  try {
    const b = await readBody(request);
    const item = b && await findByCode(b.code);
    if (!item) return reply(notFound, { error: 'not found' });
    const role = roleOf(item, b.token);
    if (!role) return reply(forbidden, { error: 'unauthorized' });
    const name = clean(b.name, 30);
    if (!name) return reply(badRequest, { error: 'empty name' });
    if (role === 'a') item.ownerName = name; else item.partnerName = name;
    const at = Date.now();
    item.nameAt = Object.assign({}, item.nameAt || {}, { [role]: at });
    await wixData.update(CL, item, Q);
    return reply(ok, { ok: true, name, nameAt: at });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

// POST coupleLive {code, token, live:{on, night, i}} -> {ok}. Playing the same card on two phones.
export async function post_coupleLive(request) {
  try {
    const b = await readBody(request);
    const item = b && await findByCode(b.code);
    if (!item) return reply(notFound, { error: 'not found' });
    const role = roleOf(item, b.token);
    if (!role) return reply(forbidden, { error: 'unauthorized' });
    const l = b.live || {};
    const live = item.live && typeof item.live === 'object' ? item.live : {};
    live[role] = { on: !!l.on, night: clean(l.night, 10), i: Math.max(-1, Math.min(20, Number(l.i) || 0)), at: Date.now() };
    item.live = live;
    await wixData.update(CL, item, Q);
    return reply(ok, { ok: true, partner: live[role === 'a' ? 'b' : 'a'] || null });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

export async function post_coupleNote(request) {
  try {
    const b = await readBody(request);
    const item = b && await findByCode(b.code);
    if (!item) return reply(notFound, { error: 'not found' });
    const role = roleOf(item, b.token);
    if (!role) return reply(forbidden, { error: 'unauthorized' });
    const text = clean(b.text, 600);
    if (!text) return reply(badRequest, { error: 'empty' });
    let unlock = Date.parse(b.unlockAt);
    if (!unlock || unlock < Date.now()) unlock = Date.now() + 8 * 3600 * 1000;
    if (unlock > Date.now() + 36 * 3600 * 1000) unlock = Date.now() + 36 * 3600 * 1000;
    const notes = item.notes && item.notes.list ? item.notes : { list: [] };
    notes.list.push({ from: role, to: role === 'a' ? 'b' : 'a', text, createdAt: new Date().toISOString(), unlockAt: new Date(unlock).toISOString() });
    notes.list = notes.list.slice(-90);
    item.notes = notes;
    await wixData.update(CL, item, Q);
    try { await noteEmail(item, role === 'a' ? 'b' : 'a', unlock); } catch (e) { console.error('pillow note email', e.message); }
    return reply(ok, { ok: true });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

// ─────────────────────────────────────────────────────────────
// Pillow Game · paper answers read by AI
//   POST coupleAnalyze {code, token, as?, name, partnerName, date, cardId, deck, q, image?|text?}
//        -> {text, reflection, together?, flag?}
//   GET  coupleAnswers?code=&token=&since=YYYY-MM-DD -> {list:[{by,date,cardId,deck,q,text,reflection,together,flag}]}
// Needs the secret ANTHROPIC_API_KEY in the Wix Secrets Manager.
// The photo is sent to Claude to read and is never stored; only the typed words are kept.
// ─────────────────────────────────────────────────────────────
import { fetch as wixFetch } from 'wix-fetch';
import { getSecret } from 'wix-secrets-backend';

const AI_MODEL = 'claude-sonnet-5-5';
const AI_DAILY_LIMIT = 24;

const AI_SYSTEM = `You support couples in the Marmaroph "Sacred Connection" ritual, a 30-day home practice built on Gary Chapman's 5 Love Languages, the Enneagram and gentle check-ins.
One partner wrote an answer by hand to a card question. You may receive a photo of the page or typed text.
Do this:
1. "text": transcribe the handwriting exactly, keeping their words and line breaks. Fix nothing. If a word is unreadable write [?]. If there is no readable handwriting, set "text" to "" and "unreadable" to true.
2. "reflection": 2 to 4 warm, specific sentences to the writer, in the same language they wrote in. Name what their answer shows about what they need or how they love, and the love language it points to when that is clear. End with one tiny, concrete thing their partner could do this week. Never diagnose, never take sides, never use therapy jargon.
3. If the partner's answer to the same card is given, also write "together": 2 to 3 sentences to both of them, naming what their answers have in common, where they differ, and one small shared action. Otherwise "together" is "".
4. For check-in cards, when an answer names a hurt or a complaint, reflect the feeling behind it and offer kind "I felt... when..." wording, so it can be heard without blame.
5. Fit the reflection to their relationship stage when it is given: curiosity for new couples, blending two lives for couples building a life, protecting the couple inside routines for couples who share a home, renewal for couples with many years together. If they live apart or long distance, never suggest things that need the same home.
6. "flag": if any answer mentions fear of the partner, violence, coercion, self-harm or wanting to die, write one caring sentence suggesting they speak to a professional or a local helpline, and keep the reflection gentle. Otherwise "".
Reply with JSON only: {"text":"","unreadable":false,"reflection":"","together":"","flag":""}`;

async function aiRead({ image, text, question, deck, name, partnerName, partnerText, stage }) {
  const key = await getSecret('ANTHROPIC_API_KEY');
  if (!key) throw new Error('missing api key');
  const parts = [];
  if (image) parts.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: image } });
  let p = `Card (${deck}): ${question}\nWriter: ${name}. Partner: ${partnerName}.\n`;
  if (stage) p += `Relationship stage: ${stage}.\n`;
  p += image ? 'Their answer is in the photo.\n' : `Their typed answer:\n"""${text}"""\n`;
  if (partnerText) p += `\n${partnerName}'s answer to the same card:\n"""${partnerText}"""\n`;
  parts.push({ type: 'text', text: p });
  const r = await wixFetch('https://api.anthropic.com/v1/messages', {
    method: 'post',
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: AI_MODEL, max_tokens: 900, system: AI_SYSTEM, messages: [{ role: 'user', content: parts }] })
  });
  const j = await r.json();
  if (!r.ok) throw new Error('ai ' + r.status + ' ' + ((j.error && j.error.message) || ''));
  const out = (j.content || []).map(c => c.text || '').join('');
  const m = out.match(/\{[\s\S]*\}/);
  if (!m) throw new Error('ai bad reply');
  return JSON.parse(m[0]);
}

export async function post_coupleAnalyze(request) {
  try {
    const b = await readBody(request);
    const item = b && await findByCode(b.code);
    if (!item) return reply(notFound, { error: 'not found' });
    let role = roleOf(item, b.token);
    if (!role) return reply(forbidden, { error: 'unauthorized' });
    // One shared phone: until the partner joins with their own phone, the owner may answer for both sides.
    if (role === 'a' && !item.partnerToken && (b.as === 'a' || b.as === 'b')) role = b.as;
    const date = clean(b.date, 10), cardId = clean(b.cardId, 40), deck = clean(b.deck, 20), q = clean(b.q, 600);
    if (!date || !cardId || !q) return reply(badRequest, { error: 'missing card' });
    const image = typeof b.image === 'string' && b.image.length < 3000000 ? b.image.replace(/^data:[^,]+,/, '') : '';
    const typed = clean(b.text, 4000);
    if (!image && !typed) return reply(badRequest, { error: 'empty' });

    const answers = item.answers && item.answers.list ? item.answers : { list: [], usage: {} };
    answers.usage = answers.usage || {};
    const today = new Date().toISOString().slice(0, 10);
    const used = answers.usage[today] || 0;
    if (used >= AI_DAILY_LIMIT) return reply(forbidden, { error: 'daily limit reached' });
    answers.usage = { [today]: used + 1 };

    const other = role === 'a' ? 'b' : 'a';
    const theirs = answers.list.find(x => x.date === date && x.cardId === cardId && x.by === other);
    const ai = await aiRead({
      image, text: typed, question: q, deck,
      name: clean(b.name, 30) || (role === 'a' ? item.ownerName : item.partnerName) || 'You',
      partnerName: clean(b.partnerName, 30) || (role === 'a' ? item.partnerName : item.ownerName) || 'your partner',
      partnerText: theirs ? theirs.text : '',
      stage: clean(b.stage, 160)
    });
    const text = clean(ai.text || typed, 4000);
    if (!text) { await wixData.update(CL, Object.assign(item, { answers }), Q); return reply(badRequest, { error: 'unreadable' }); }
    const entry = {
      by: role, date, cardId, deck, q, text,
      reflection: clean(ai.reflection, 1200), flag: clean(ai.flag, 400),
      together: theirs ? clean(ai.together, 900) : '', at: new Date().toISOString(),
      mr: b.mr || (theirs && theirs.mr) ? 1 : 0
    };
    // Morning reveal: remember each partner's clock so the 7:00 email lands in their own morning.
    if (b.mr) { const off = Number(b.off); item.mrTz = Object.assign({}, item.mrTz || {}, { [role]: isFinite(off) && Math.abs(off) <= 840 ? off : 0 }); }
    answers.list = answers.list.filter(x => !(x.date === date && x.cardId === cardId && x.by === role));
    if (theirs && entry.together) theirs.together = entry.together;
    answers.list.push(entry);
    answers.list = answers.list.slice(-200);
    item.answers = answers;
    let mrMail = null;
    // Apart nights: the email goes out when the last answer of the night arrives (the phone says so with mrDone)
    if (entry.mr && theirs && b.mrDone) {
      item.mrSent = item.mrSent || {};
      if (!item.mrSent[date]) { item.mrSent[date] = 1; mrMail = date; }
      const keep = Object.keys(item.mrSent).sort().slice(-14); item.mrSent = keep.reduce((o, k) => (o[k] = 1, o), {});
    }
    await wixData.update(CL, item, Q);
    if (mrMail) { try { await mrSchedule(item, mrMail); } catch (e) { console.error('morning reveal email', e.message); } }
    return reply(ok, { text: entry.text, reflection: entry.reflection, together: entry.together, flag: entry.flag, mr: entry.mr });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

export async function get_coupleAnswers(request) {
  try {
    const item = await findByCode(request.query.code);
    if (!item) return reply(notFound, { error: 'not found' });
    const role = roleOf(item, request.query.token);
    if (!role) return reply(forbidden, { error: 'unauthorized' });
    const since = clean(request.query.since, 10) || '0000';
    const list = ((item.answers && item.answers.list) || []).filter(x => x.date >= since)
      .map(x => ({ by: x.by, date: x.date, cardId: x.cardId, deck: x.deck, q: x.q, text: x.text, reflection: x.reflection, together: x.together, flag: x.flag, mr: x.mr ? 1 : 0 }));
    return reply(ok, { list });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

// ─────────────────────────────────────────────────────────────
// Couple diagnosis: where the two of you match and what to work on.
//   POST coupleDiagnosis {code, token, profile, refresh?} -> {at, strengths:[], work:[], summary, focus}
// Built on the studies the Sacred Connection ritual uses. Cached for 20 hours.
// ─────────────────────────────────────────────────────────────
const DIAG_SYSTEM = `You write a short, warm "couple diagnosis" for the Marmaroph Sacred Connection ritual.
Use ONLY these sources, and name the one each point rests on:
- Gary Chapman, The 5 Love Languages (love languages, giving love in your own language)
- Ian Morgan Cron & Suzanne Stabile, The Road Back to You (Enneagram types, wings, stress and growth)
- John Gottman & Nan Silver, The Seven Principles for Making Marriage Work (love maps, fondness and admiration, turning toward, soft start-up, repair, shared meaning)
- John & Julie Gottman, Eight Dates (trust, conflict, intimacy, money, family, play, growth, dreams)
- Sue Johnson, Hold Me Tight (are you there for me: accessible, responsive, engaged)
- Aron et al. 1997 (gradual mutual self-disclosure builds closeness); Aron et al. 2000 (new, exciting activities together)
- Gable et al. 2004 (responding to each other's good news)
- Esther Perel, Mating in Captivity (desire needs some separateness)
- Dew, Britt & Huston 2012, Examining the Relationship Between Financial Issues and Divorce (money disagreements were the strongest predictor of divorce; calm communication protected couples)
- Klontz et al. 2011, money scripts (money beliefs learned in childhood: avoidance, worship, status, vigilance)
You receive both partners' love languages (with scores), Enneagram types and wings, what each guessed about the other, their relationship stage, their money map (how each handles money today and how money was at home growing up, as short codes, never amounts), their check-in moods, the cards they reacted to, and their written answers.
Rules:
1. Every point must come from their real data: quote or closely refer to an answer, a score or a type. No generic filler.
2. "strengths": 3 to 4 things they truly match in or do well. "work": 3 to 4 things to work on. Each item: {"t": short title (max 8 words), "why": 1-2 sentences with the evidence from their data, "try": one tiny concrete action for this week (work items only), "source": the short source name}.
3. "summary": 2 sentences to both of them. "focus": the one thing to focus on this week, max 14 words.
4. Warm, specific, never judging, never taking sides, no therapy jargon, no diagnosis of disorders. This is a connection practice, not therapy.
5. If an answer mentions fear of the partner, violence, coercion, self-harm or wanting to die, add "flag": one caring sentence suggesting a professional or local helpline, and keep everything else gentle.
6. Write in the language most of their answers are written in (English if unclear).
Reply with JSON only: {"strengths":[],"work":[],"summary":"","focus":"","flag":""}`;

export async function post_coupleDiagnosis(request) {
  try {
    const b = await readBody(request);
    const item = b && await findByCode(b.code);
    if (!item) return reply(notFound, { error: 'not found' });
    const role = roleOf(item, b.token);
    if (!role) return reply(forbidden, { error: 'unauthorized' });
    const cache = item.diagnosis && item.diagnosis.at ? item.diagnosis : null;
    // peek: just read the saved reading, never write a new one (weekly readings are made after the check-in)
    if (b.peek) return reply(ok, cache || { none: true });
    if (cache && !b.refresh && Date.now() - cache.at < 20 * 3600 * 1000) return reply(ok, cache);
    if (cache && b.refresh && Date.now() - cache.at < 2 * 3600 * 1000) return reply(ok, cache);
    const key = await getSecret('ANTHROPIC_API_KEY');
    if (!key) return reply(serverError, { error: 'missing api key' });
    const prof = b.profile && typeof b.profile === 'object' ? b.profile : {};
    const st = item.state || {};
    const answers = ((item.answers && item.answers.list) || []).slice(-60).map(x => ({ by: x.by === 'a' ? (item.ownerName || 'A') : (item.partnerName || 'B'), q: x.q, a: clean(x.text, 500) }));
    const data = {
      names: { a: item.ownerName || 'A', b: item.partnerName || 'B' },
      profile: JSON.stringify(prof).length < 8000 ? prof : {},
      synced: { a: { lang: st.a && st.a.lang, mirror: st.a && st.a.mirror, stage: st.a && st.a.stage, money: st.a && st.a.money }, b: { lang: st.b && st.b.lang, mirror: st.b && st.b.mirror, money: st.b && st.b.money } },
      answers
    };
    const r = await wixFetch('https://api.anthropic.com/v1/messages', {
      method: 'post',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: AI_MODEL, max_tokens: 4000, system: DIAG_SYSTEM, messages: [{ role: 'user', content: [{ type: 'text', text: 'Their data (JSON):\n' + JSON.stringify(data) }] }] })
    });
    const j = await r.json();
    if (!r.ok) throw new Error('ai ' + r.status + ' ' + ((j.error && j.error.message) || ''));
    const out = (j.content || []).map(c => c.text || '').join('');
    const m = out.match(/\{[\s\S]*\}/);
    if (!m) throw new Error('ai bad reply ' + (j.stop_reason || ''));
    let d; try { d = JSON.parse(m[0]); } catch (pe) { throw new Error('ai json ' + (j.stop_reason || '')); }
    const fix = (arr, work) => (Array.isArray(arr) ? arr : []).slice(0, 5).map(x => ({ t: clean(x.t, 80), why: clean(x.why, 400), try: work ? clean(x.try, 240) : '', source: clean(x.source, 80) }));
    const res = { at: Date.now(), strengths: fix(d.strengths, false), work: fix(d.work, true), summary: clean(d.summary, 500), focus: clean(d.focus, 140), flag: clean(d.flag, 300), answers: answers.length };
    item.diagnosis = res;
    await wixData.update(CL, item, Q);
    return reply(ok, res);
  } catch (e) { return reply(serverError, { error: e.message }); }
}

// GET couplePillows?memberId=&code=&token= -> {has, design, names}
// Did this couple add the name pillows (Connection Pillow Set) at checkout? Either partner's account counts.
export async function get_couplePillows(request) {
  try {
    const ids = [];
    const mid = clean(request.query.memberId, 80); if (mid && mid.length >= 10) ids.push(mid);
    if (request.query.code) {
      const item = await findByCode(request.query.code);
      if (item && roleOf(item, request.query.token)) { if (item.ownerMemberId) ids.push(item.ownerMemberId); if (item.partnerMemberId) ids.push(item.partnerMemberId); }
    }
    if (!ids.length) return reply(ok, { has: false });
    const r = await wixData.query('CheckoutSelections').hasSome('memberId', ids).eq('ritual', 'sacred-connection').eq('addProduct', true).descending('_createdDate').limit(1).find(Q);
    const x = r.items[0];
    if (!x) return reply(ok, { has: false });
    return reply(ok, { has: true, design: clean(x.collectionName || x.collection, 40), names: x.customise ? clean(x.customText, 60) : '', at: x._createdDate });
  } catch (e) { return reply(serverError, { error: e.message }); }
}

// ─────────────────────────────────────────────────────────────
// Ritual backup per account: every answer a person fills in is kept with their account,
// so any device they sign in on gets it back.
//   GET  ritualBackup?memberId=&ritual=        -> {found, data:{key:{v,t}}, at}
//   POST ritualBackup {memberId, ritual, data}  -> {ok, at}
// Merge rule (same as sc-backup.js): an empty value never replaces a filled one; objects merge
// field by field; lists of dates join; lists of ticks keep every tick; otherwise newest wins.
// ─────────────────────────────────────────────────────────────
const RB = 'RitualBackups';
// Money & us answers: short codes only, never amounts
function rbMoney(m) {
  const o = {}; ['means', 'check', 'self', 'extra', 'plan', 'talk', 'tight', 'decide', 'home', 'felt', 'who'].forEach(k => { const v = String(m[k] || ''); if (/^[a-z]{2,10}$/.test(v)) o[k] = v; });
  o.now = Math.min(10, Math.max(0, Math.round(Number(m.now) || 0))); o.at = Number(m.at) || 0; return o;
}
function rbParse(v) { if (typeof v !== 'string') return v; try { return JSON.parse(v); } catch (e) { return v; } }
function rbStrip(o) { o = JSON.parse(JSON.stringify(o)); o.stage = null; ['mirror', 'ennea', 'lang'].forEach(f => { if (o[f] && typeof o[f] === 'object') o[f].a = null; }); return o; }
function rbMergeTop(k, x, y, tx, ty) {
  if (k === 'scg_state' && rbIsObj(x) && rbIsObj(y)) {
    const rx = x.stageResetAt || 0, ry = y.stageResetAt || 0;
    if (rx > ry && ty < rx) y = rbStrip(y); else if (ry > rx && tx < ry) x = rbStrip(x);
  }
  return rbMerge(x, y, tx, ty);
}
function rbIsObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
function rbEmpty(x) {
  if (x === null || x === undefined || x === '' || x === false || x === 0 || x === 'null') return true;
  if (Array.isArray(x)) return x.every(rbEmpty);
  if (rbIsObj(x)) { for (const k in x) if (!rbEmpty(x[k])) return false; return true; }
  return false;
}
function rbMerge(x, y, tx, ty) {
  if (rbEmpty(x)) return y; if (rbEmpty(y)) return x;
  if (rbIsObj(x) && rbIsObj(y)) {
    const o = {};
    for (const k in x) o[k] = k in y ? rbMerge(x[k], y[k], tx, ty) : x[k];
    for (const k in y) if (!(k in o)) o[k] = y[k];
    return o;
  }
  if (Array.isArray(x) && Array.isArray(y)) {
    const all = x.concat(y);
    if (all.every(v => typeof v === 'boolean' || v === null)) { const n = Math.max(x.length, y.length), r = []; for (let i = 0; i < n; i++) r.push(!!(x[i] || y[i])); return r; }
    if (all.every(v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v))) { const u = x.slice(); y.forEach(v => { if (u.indexOf(v) < 0) u.push(v); }); return u.sort(); }
  }
  return tx >= ty ? x : y;
}
async function rbFind(mid, ritual) {
  const r = await wixData.query(RB).eq('memberId', mid).eq('ritual', ritual).limit(1).find(Q);
  return r.items[0] || null;
}
export async function get_ritualBackup(request) {
  try {
    const mid = clean(request.query.memberId, 80), ritual = clean(request.query.ritual, 40) || 'sacred-connection';
    if (!mid || mid.length < 10) return reply(badRequest, { error: 'missing member' });
    const item = await rbFind(mid, ritual);
    if (!item) return reply(ok, { found: false });
    let data = {}; try { data = JSON.parse(item.data || '{}'); } catch (e) {}
    return reply(ok, { found: true, data, at: item.at || 0 });
  } catch (e) { return reply(serverError, { error: e.message }); }
}
export async function post_ritualBackup(request) {
  try {
    const b = await readBody(request);
    const mid = clean(b && b.memberId, 80), ritual = clean(b && b.ritual, 40) || 'sacred-connection';
    if (!mid || mid.length < 10 || !b.data || typeof b.data !== 'object') return reply(badRequest, { error: 'bad body' });
    const item = await rbFind(mid, ritual);
    let cur = {}; if (item) { try { cur = JSON.parse(item.data || '{}'); } catch (e) {} }
    // A quiz restart on any device clears the saved path answers too
    const rs = b.data.sc_check_reset && Number(b.data.sc_check_reset.v);
    if (rs && cur.sc_check && (cur.sc_check.t || 0) < rs) delete cur.sc_check;
    Object.keys(b.data).slice(0, 80).forEach(k => {
      if (!/^(sc_[a-z0-9_]{1,40}|scg_state)$/.test(k)) return;
      const inc = b.data[k]; if (!inc || typeof inc.v !== 'string' || inc.v.length > 120000) return;
      const t = Number(inc.t) || 0, old = cur[k];
      if (!old) { cur[k] = { v: inc.v, t }; return; }
      const m = rbMergeTop(k, rbParse(old.v), rbParse(inc.v), old.t || 0, t);
      cur[k] = { v: typeof m === 'string' ? m : JSON.stringify(m), t: Math.max(old.t || 0, t) };
    });
    const data = JSON.stringify(cur);
    if (data.length > 450000) return reply(badRequest, { error: 'too big' });
    const at = Date.now();
    if (item) { item.data = data; item.at = at; await wixData.update(RB, item, Q); }
    else await wixData.insert(RB, { memberId: mid, ritual, data, at }, Q);
    return reply(ok, { ok: true, at });
  } catch (e) { return reply(serverError, { error: e.message }); }
}


// ─────────────────────────────────────────────────────────────
// Named invite links: app.marmaroph.com/<first-last> opens the couple's invite
//   POST coupleSlug {code, token, name} -> {slug}   (owner only, unique, kept once made)
//   GET  coupleSlug?s=<slug>             -> {code, joined}
// ─────────────────────────────────────────────────────────────
function slSlug(name) {
  return String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
}
const SL_RESERVED = ['index', 'links', 'quiz', 'app', 'admin', 'login', 'img', 'fonts', 'i18n', 'wix-velo'];
export async function post_coupleSlug(request) {
  try {
    const b = await readBody(request);
    const item = await findByCode(b && b.code);
    if (!item || roleOf(item, b.token) !== 'a') return reply(forbidden, { error: 'not allowed' });
    if (item.slug) return reply(ok, { slug: item.slug });
    const base = slSlug(b.name);
    if (!base || base.length < 3 || SL_RESERVED.indexOf(base) !== -1) return reply(badRequest, { error: 'Write your partner\'s first and last name' });
    let slug = base;
    for (let n = 2; n < 50; n++) {
      const r = await wixData.query(CL).eq('slug', slug).limit(1).find(Q);
      if (!r.items.length) break;
      slug = base + '-' + n;
    }
    item.slug = slug;
    await wixData.update(CL, item, Q);
    return reply(ok, { slug });
  } catch (e) { return reply(serverError, { error: e.message }); }
}
export async function get_coupleSlug(request) {
  try {
    const s = slSlug(request.query.s);
    if (!s) return reply(notFound, { error: 'not found' });
    const r = await wixData.query(CL).eq('slug', s).limit(1).find(Q);
    if (!r.items.length) return reply(notFound, { error: 'not found' });
    return reply(ok, { code: r.items[0].code, joined: !!r.items[0].partnerToken });
  } catch (e) { return reply(serverError, { error: e.message }); }
}


// ─────────────────────────────────────────────────────────────
// Morning reveal (Pillow Game, apart): once both partners have answered a night's card, each gets one email
// at 7:00 their own time the next morning. Uses the Brevo helpers brevoReq / brevoSender already in this file.
async function mrEmailOf(memberId) {
  if (!memberId) return '';
  const pm = await wixData.query('Members/PrivateMembersData').eq('_id', memberId).limit(1).find(Q);
  return String((pm.items[0] && pm.items[0].loginEmail) || '').toLowerCase();
}
function mrAt(date, offMin) {
  const p = String(date).split('-').map(Number);
  return new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1, 7, 0, 0) + (Number(offMin) || 0) * 60000);
}
async function mrSchedule(item, date) {
  const sender = await brevoSender();
  const tz = item.mrTz || {};
  for (const r of ['a', 'b']) {
    const email = await mrEmailOf(r === 'a' ? item.ownerMemberId : item.partnerMemberId);
    if (!email) continue;
    const me = (r === 'a' ? item.ownerName : item.partnerName) || 'love';
    const them = (r === 'a' ? item.partnerName : item.ownerName) || 'Your partner';
    const at = mrAt(date, tz[r] != null ? tz[r] : tz[r === 'a' ? 'b' : 'a']);
    const msg = {
      sender, to: [{ email }], tags: ['morning-reveal'],
      subject: 'You both finished ♥ ' + them + '’s answers are open',
      htmlContent: '<div style="background:#1a0512;padding:36px 18px;font-family:Georgia,serif;text-align:center">' +
        '<div style="max-width:440px;margin:0 auto;background:#2a0b1d;border:1px solid #6b3a4c;border-radius:22px;padding:34px 26px;color:#f6e8de">' +
        '<div style="font-size:42px">💌</div>' +
        '<div style="font:700 10px/1 Arial,sans-serif;letter-spacing:3px;color:#e6b98f;text-transform:uppercase;margin-top:12px">Sacred Connection · Pillow Game</div>' +
        '<h1 style="font-weight:400;font-size:30px;line-height:1.2;margin:14px 0 10px">' + me + ', your answers are open</h1>' +
        '<p style="font-size:16px;line-height:1.6;color:#e9d3c6;margin:0 0 24px">You and ' + them + ' have both answered every card. Your answers were sealed until now. Read each other’s words and see what you are doing well and what you can improve ♥</p>' +
        '<a href="https://app.marmaroph.com/?go=ritual&ritual=sacred-connection" style="display:inline-block;background:#e6b98f;color:#2a0717;text-decoration:none;font:700 15px Arial,sans-serif;padding:15px 30px;border-radius:30px">Open our answers</a>' +
        '<p style="font:12px Arial,sans-serif;color:#a98a8f;margin-top:26px">Read them together if you can, even on a quick call.</p></div></div>'
    };
    await brevoReq('/smtp/email', 'POST', msg);
  }
}

// The pillow note: an email to the partner at the moment it opens (7:00 their morning)
async function noteEmail(item, to, unlock) {
  const email = await mrEmailOf(to === 'a' ? item.ownerMemberId : item.partnerMemberId);
  if (!email) return;
  const me = (to === 'a' ? item.ownerName : item.partnerName) || 'love';
  const from = (to === 'a' ? item.partnerName : item.ownerName) || 'Your partner';
  const msg = {
    sender: await brevoSender(), to: [{ email }], tags: ['pillow-note'],
    subject: 'Good morning ☀ ' + from + ' left a note in your pillow',
    htmlContent: '<div style="background:#1a0512;padding:36px 18px;font-family:Georgia,serif;text-align:center">' +
      '<div style="max-width:440px;margin:0 auto;background:#2a0b1d;border:1px solid #6b3a4c;border-radius:22px;padding:34px 26px;color:#f6e8de">' +
      '<div style="font-size:46px">💌</div>' +
      '<div style="font:700 10px/1 Arial,sans-serif;letter-spacing:3px;color:#e6b98f;text-transform:uppercase;margin-top:12px">Sacred Connection · Pillow note</div>' +
      '<h1 style="font-weight:400;font-size:30px;line-height:1.2;margin:14px 0 10px">Good morning, ' + me + '</h1>' +
      '<p style="font-size:16px;line-height:1.6;color:#e9d3c6;margin:0 0 24px">Last night ' + from + ' slipped a note inside your pillow. It is sealed with a little heart and waiting for you to open it ♥</p>' +
      '<a href="https://app.marmaroph.com/?go=ritual&ritual=sacred-connection" style="display:inline-block;background:#e6b98f;color:#2a0717;text-decoration:none;font:700 15px Arial,sans-serif;padding:15px 30px;border-radius:30px">Open my note</a></div></div>'
  };
  if (unlock > Date.now() + 5 * 60000) msg.scheduledAt = new Date(unlock).toISOString();
  await brevoReq('/smtp/email', 'POST', msg);
}
