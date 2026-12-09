// ─────────────────────────────────────────────────────────────
// Sacred Connection · couple sync
// Paste these functions at the END of backend/http-functions.js
// (keep the existing imports at the top of that file; add the two
//  imports below only if they are not already there).
//
// Endpoints (https://www.marmaroph.com/_functions/...):
//   POST coupleCreate  {ownerName, memberId}            -> {code, token, role:'a'}
//   GET  coupleInfo?code=                                -> {ownerName, joined}
//   POST coupleJoin    {code, partnerName, token?}       -> {code, token, role:'b'}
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
    if (item.partnerToken && b.token !== item.partnerToken) return reply(forbidden, { error: 'already joined' });
    item.partnerToken = item.partnerToken || newToken();
    item.partnerName = clean(b.partnerName, 30) || item.partnerName || 'Your partner';
    await wixData.update(CL, item, Q);
    return reply(ok, { code: item.code, token: item.partnerToken, role: 'b', ownerName: item.ownerName });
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
    return reply(ok, {
      role, ownerName: item.ownerName, partnerName: item.partnerName || '',
      joined: !!item.partnerToken,
      mine: st[role] || {}, partner: st[other] || {},
      inbox, waiting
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
    st[role] = {
      name: clean(side.name, 30),
      days: Array.isArray(side.days) ? side.days.slice(0, 30).map(Boolean) : [],
      nights: Array.isArray(side.nights) ? side.nights.slice(0, 60).map(x => clean(x, 10)) : [],
      lang: side.lang && typeof side.lang === 'object' ? { p: clean(side.lang.p, 12), s: clean(side.lang.s, 12) } : null,
      ennea: Number(side.ennea) || 0,
      rsvp: !!side.rsvp,
      startMonth: clean(side.startMonth, 7),
      updatedAt: new Date().toISOString()
    };
    item.state = st;
    if (role === 'a' && side.name) item.ownerName = clean(side.name, 30);
    if (role === 'b' && side.name) item.partnerName = clean(side.name, 30);
    await wixData.update(CL, item, Q);
    return reply(ok, { ok: true });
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
    return reply(ok, { ok: true });
  } catch (e) { return reply(serverError, { error: e.message }); }
}
