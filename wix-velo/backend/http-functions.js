import { ok, forbidden, notFound, serverError } from 'wix-http-functions';
import wixData from 'wix-data';
import { getSecret } from 'wix-secrets-backend';

export async function get_memberBadges(request) {
  try {
    const secret = await getSecret("APP_BADGES_SECRET");
    const authHeader = request.headers["authorization"];
    if (!authHeader || authHeader !== `Bearer ${secret}`) {
      return forbidden({ body: { error: "Unauthorized" } });
    }

    const memberId = request.query["memberId"];
    if (!memberId) {
      return notFound({ body: { error: "memberId required" } });
    }

    const badges = await wixData.query("MemberBadges")
      .eq("memberId", memberId)
      .ascending("earnedAt")
      .find({ suppressAuth: true });

    const badgeDefs = await wixData.query("BadgeDefinitions")
      .limit(100)
      .find({ suppressAuth: true });

    const defMap = {};
    for (const def of badgeDefs.items) {
      defMap[def.badgeId] = def;
    }

    const enriched = badges.items.map(b => ({
      badgeId: b.badgeId,
      name: defMap[b.badgeId]?.name || b.badgeId,
      description: defMap[b.badgeId]?.description || "",
      category: defMap[b.badgeId]?.category || "",
      tier: defMap[b.badgeId]?.tier || 0,
      ritualId: b.ritualId,
      cycleId: b.cycleId,
      earnedAt: b.earnedAt,
      seen: b.seen
    }));

    return ok({ body: { memberId, badges: enriched } });
  } catch (err) {
    return serverError({ body: { error: err.message } });
  }
}

// Sisters page → Circles: the women in a ritual's circle, read-only.
// Returns only what each woman chose to share on her Ritual Sister profile
// (name, photo, city, country, and an optional contact such as Instagram).
// GET /_functions/circleMembers?ritualId=quiet-abundance&memberId=...
export async function get_circleMembers(request) {
  const headers = { "Access-Control-Allow-Origin": "https://app.marmaroph.com", "Content-Type": "application/json" };
  try {
    const ritualId = request.query["ritualId"];
    const memberId = request.query["memberId"];
    if (!ritualId || !memberId) return notFound({ headers, body: { error: "ritualId and memberId required" } });

    // Only members of this ritual may see its circle
    const mine = await wixData.query("BuddyRequests").eq("memberId", memberId).eq("ritualId", ritualId).find({ suppressAuth: true });
    if (!mine.items.length) return ok({ headers, body: { members: [] } });

    const reqs = await wixData.query("BuddyRequests").eq("ritualId", ritualId).ne("status", "cancelled").limit(200).find({ suppressAuth: true });
    const ids = [...new Set(reqs.items.map(r => r.memberId).filter(id => id && id !== memberId))];
    if (!ids.length) return ok({ headers, body: { members: [] } });

    const profiles = await wixData.query("BuddyProfiles").hasSome("memberId", ids).eq("active", true).limit(200).find({ suppressAuth: true });
    const members = profiles.items.map(p => ({
      displayName: p.displayName || "Sister",
      photo: p.photo || "",
      city: p.city || "",
      country: p.country || "",
      bio: p.bio || "",
      interestTags: p.interestTags || [],
      contact: p.shareContact ? (p.contact || "") : ""
    }));
    return ok({ headers, body: { ritualId, members } });
  } catch (err) {
    return serverError({ headers, body: { error: err.message } });
  }
}

// Circle wall: posts shared with everyone in a ritual's circle.
// GET /_functions/circlePosts?ritualId=...&memberId=...   (members of the ritual only)
export async function get_circlePosts(request) {
  const headers = { "Access-Control-Allow-Origin": "https://app.marmaroph.com", "Content-Type": "application/json" };
  try {
    const { ritualId, memberId } = request.query;
    if (!ritualId || !memberId) return notFound({ headers, body: { error: "ritualId and memberId required" } });
    const mine = await wixData.query("BuddyRequests").eq("memberId", memberId).eq("ritualId", ritualId).find({ suppressAuth: true });
    if (!mine.items.length) return ok({ headers, body: { posts: [] } });
    const res = await wixData.query("CirclePosts").eq("ritualId", ritualId).eq("hidden", false).descending("_createdDate").limit(50).find({ suppressAuth: true });
    const posts = res.items.map(p => ({ displayName: p.displayName, text: p.text, _createdDate: p._createdDate }));
    return ok({ headers, body: { posts } });
  } catch (err) {
    return serverError({ headers, body: { error: err.message } });
  }
}

// POST /_functions/circlePost  { ritualId, memberId, displayName, text }
// Only the member's CURRENT ritual circle accepts posts (past circles are read-only).
export async function post_circlePost(request) {
  const headers = { "Access-Control-Allow-Origin": "https://app.marmaroph.com", "Content-Type": "application/json" };
  try {
    const { ritualId, memberId, displayName, text } = await request.body.json();
    const clean = String(text || "").trim().slice(0, 500);
    if (!ritualId || !memberId || !clean) return notFound({ headers, body: { error: "ritualId, memberId and text required" } });
    const cur = await wixData.query("BuddyRequests").eq("memberId", memberId).eq("ritualId", ritualId).ne("status", "cancelled").descending("createdAt").limit(1).find({ suppressAuth: true });
    if (!cur.items.length) return forbidden({ headers, body: { error: "Not in this circle" } });
    await wixData.insert("CirclePosts", { ritualId, memberId, displayName: String(displayName || "Sister").slice(0, 40), text: clean, hidden: false }, { suppressAuth: true });
    return ok({ headers, body: { ok: true } });
  } catch (err) {
    return serverError({ headers, body: { error: err.message } });
  }
}

export function options_circlePost(request) {
  return ok({ headers: { "Access-Control-Allow-Origin": "https://app.marmaroph.com", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" }, body: {} });
}

// ═══ Deployed to the live site's backend/http-functions.js on 15 Dec 2026 (appended at the end) ═══
// Also changed on live: createCheckoutSession success URL -> app.marmaroph.com/welcome.html, MARMA- promo codes go
// through validReferral, and the stripeWebhook calls ensureSisterCode() on checkout.session.completed.

// ─── SANCTUARY CLUB APP: Sister codes, rituals on the account, circles (added Dec 2026) ───
// A member's Sister code is MARMA-XXXXXX, made from her subscription email (same formula as the app's sister-code.js).
// It lives in Referrals (kind 'code', so validReferral / onReferralJoined / referralRewardSweep reward the inviter)
// and in Stripe as a promotion code on the SISTERINVITE coupon (first month free), so it also works on Stripe's own page.
function sisterCodeFromEmail(email) {
  const s = String(email || '').trim().toLowerCase();
  if (!s) return '';
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return 'MARMA-' + ('000000' + h.toString(36).toUpperCase()).slice(-6);
}
async function ensureSisterCode(memberId, email, customerId) {
  const code = sisterCodeFromEmail(email);
  if (!code) return null;
  let row = (await wixData.query('Referrals').eq('kind', 'code').eq('code', code).limit(1).find({ suppressAuth: true })).items[0];
  if (!row) {
    let first = '';
    if (memberId) {
      const pm = await wixData.query('Members/PrivateMembersData').eq('_id', memberId).limit(1).find({ suppressAuth: true });
      first = (pm.items[0] && pm.items[0].firstName) || '';
    }
    row = await wixData.insert('Referrals', { kind: 'code', code, referrerId: memberId || '', referrerName: first, referrerEmail: String(email).toLowerCase(), createdAt: new Date() }, { suppressAuth: true });
  } else if (memberId && !row.referrerId) {
    row.referrerId = memberId;
    row = await wixData.update('Referrals', row, { suppressAuth: true });
  }
  try {
    const found = await stripeRequest('/promotion_codes?limit=1&code=' + encodeURIComponent(code), undefined, 'GET');
    if (!(found && found.data && found.data[0])) {
      const p = new URLSearchParams();
      p.append('code', code);
      p.append('promotion[type]', 'coupon');
      p.append('promotion[coupon]', 'SISTERINVITE');
      p.append('restrictions[first_time_transaction]', 'true');
      p.append('metadata[owner_email]', String(email).toLowerCase());
      p.append('metadata[owner_member]', memberId || '');
      p.append('metadata[owner_customer]', customerId || '');
      p.append('metadata[kind]', 'sister_invite');
      await stripeRequest('/promotion_codes', p.toString());
    }
  } catch (e) { console.error('[sister code] stripe', e.message); }
  return row;
}
async function findProgressRow(memberId, email) {
  if (memberId) {
    const a = await wixData.query('MemberProgress').eq('memberId', memberId).limit(1).find({ suppressAuth: true });
    if (a.items[0]) return a.items[0];
  }
  if (email) {
    const e = String(email).toLowerCase();
    const b = await wixData.query('MemberProgress').eq('email', e).limit(1).find({ suppressAuth: true });
    if (b.items[0]) return b.items[0];
    const c = await wixData.query('MemberProgress').eq('memberId', e).limit(1).find({ suppressAuth: true });
    if (c.items[0]) return c.items[0];
  }
  return null;
}

// GET /_functions/sisterCode?email=...&memberId=...  → { code, joined, monthsEarned }
export async function get_sisterCode(request) {
  try {
    const email = String(request.query.email || '').toLowerCase();
    const memberId = String(request.query.memberId || '');
    if (!email) return corsError({ error: 'email required' }, 400);
    const row = await ensureSisterCode(memberId, email, '');
    const uses = await wixData.query('Referrals').eq('kind', 'use').eq('code', row.code).limit(500).find({ suppressAuth: true });
    return corsOk({ code: row.code, joined: uses.items.length, monthsEarned: uses.items.filter(u => u.status === 'rewarded').length });
  } catch (e) { return corsError({ error: e.message }, 500); }
}

// Rituals on the account (subscription email), so every device and the installed app agree
// GET  /_functions/memberProgress?memberId=...&email=...
// POST /_functions/memberProgress { memberId, email, completedRituals, currentRitual, currentDay }
const APP_RITUALS = ['mindful-eating', 'energised-mornings', 'quiet-abundance', 'sacred-connection', 'sanctuary-protection', 'im-enough', 'kindred-bonds', 'bloom-in-gratitude', 'new-beginnings', 'nurtured-mother', 'healing-heart'];
export function options_memberProgress(request) { return response({ status: 200, headers: CORS_HEADERS }); }
export async function get_memberProgress(request) {
  try {
    const row = await findProgressRow(request.query.memberId, request.query.email);
    if (!row) return corsOk({ progress: null });
    return corsOk({ progress: { completedRituals: row.completedRituals || [], currentRitual: row.currentRitual || '', currentDay: row.currentDay || 0, subscriptionActive: !!row.subscriptionActive } });
  } catch (e) { return corsError({ error: e.message }, 500); }
}
export function post_memberProgress(request) {
  return request.body.json().then(async (b) => {
    try {
      const row = await findProgressRow(b.memberId, b.email);
      if (!row) return corsOk({ ok: false, reason: 'no-member' });
      const clean = (b.completedRituals || []).filter(s => APP_RITUALS.includes(s));
      const merged = Array.from(new Set([...(row.completedRituals || []), ...clean]));
      let cur = APP_RITUALS.includes(b.currentRitual) ? b.currentRitual : (row.currentRitual || '');
      if (merged.includes(cur)) cur = '';
      row.completedRituals = merged;
      row.currentRitual = cur;
      row.currentDay = cur ? (Number(b.currentDay) || row.currentDay || 0) : 0;
      if (b.email && !row.email) row.email = String(b.email).toLowerCase();
      await wixData.update('MemberProgress', row, { suppressAuth: true });
      return corsOk({ ok: true });
    } catch (e) { return corsError({ error: e.message }, 500); }
  });
}

// Circles: the women of a ritual (current walkers and those who completed it), read by members of that ritual
async function inRitual(memberId, ritualId) {
  const row = await findProgressRow(memberId, '');
  return !!row && (row.currentRitual === ritualId || (row.completedRituals || []).includes(ritualId));
}
// GET /_functions/circleMembers?ritualId=...&memberId=...
export async function get_circleMembers(request) {
  try {
    const { ritualId, memberId } = request.query;
    if (!ritualId || !memberId || !(await inRitual(memberId, ritualId))) return corsOk({ members: [] });
    const all = await wixData.query('MemberProgress').limit(1000).find({ suppressAuth: true });
    const ids = all.items.filter(r => r.memberId !== memberId && (r.currentRitual === ritualId || (r.completedRituals || []).includes(ritualId))).map(r => r.memberId).filter(Boolean);
    if (!ids.length) return corsOk({ members: [] });
    const profiles = await wixData.query('BuddyProfiles').hasSome('memberId', ids).limit(1000).find({ suppressAuth: true });
    const pub = await wixData.query('Members/PublicData').hasSome('_id', ids).limit(1000).find({ suppressAuth: true });
    const P = {}; profiles.items.forEach(p => { P[p.memberId] = p; });
    const U = {}; pub.items.forEach(m => { U[m._id] = m; });
    const members = ids.map(id => {
      const p = P[id] || {}, u = U[id] || {};
      return {
        displayName: p.displayName || p.title || u.nickname || 'Sister',
        photo: (typeof p.photo === 'string' && p.photo) || (typeof u.profilePhoto === 'string' ? u.profilePhoto : '') || '',
        city: p.city || '', country: p.country || '', bio: p.bio || p.description || '',
        interestTags: p.interestTags || [],
        contact: p.shareContact ? (p.contact || '') : ''
      };
    });
    return corsOk({ ritualId, members });
  } catch (e) { return corsError({ error: e.message }, 500); }
}
// GET /_functions/circlePosts?ritualId=...&memberId=...
export async function get_circlePosts(request) {
  try {
    const { ritualId, memberId } = request.query;
    if (!ritualId || !memberId || !(await inRitual(memberId, ritualId))) return corsOk({ posts: [] });
    const res = await wixData.query('CirclePosts').eq('ritualId', ritualId).ne('hidden', true).descending('_createdDate').limit(50).find({ suppressAuth: true });
    return corsOk({ posts: res.items.map(p => ({ displayName: p.displayName, text: p.text, _createdDate: p._createdDate })) });
  } catch (e) { return corsError({ error: e.message }, 500); }
}
// POST /_functions/circlePost { ritualId, memberId, displayName, text } — only her current ritual's circle takes posts
export function options_circlePost(request) { return response({ status: 200, headers: CORS_HEADERS }); }
export function post_circlePost(request) {
  return request.body.json().then(async (b) => {
    try {
      const text = String(b.text || '').trim().slice(0, 500);
      if (!b.ritualId || !b.memberId || !text) return corsError({ error: 'ritualId, memberId and text required' }, 400);
      const row = await findProgressRow(b.memberId, '');
      if (!row || row.currentRitual !== b.ritualId) return corsError({ error: 'This circle is read only' }, 403);
      await wixData.insert('CirclePosts', { ritualId: b.ritualId, memberId: b.memberId, displayName: String(b.displayName || 'Sister').slice(0, 40), text, hidden: false }, { suppressAuth: true });
      return corsOk({ ok: true });
    } catch (e) { return corsError({ error: e.message }, 500); }
  });
}

// ═══ Also deployed 15 Dec 2026: checkout email = sign-in email, subscription status from Stripe, next ritual unlock ═══
// Live changes: webhook insert skips _owner when memberId is an email and stores email; customer.subscription.updated/deleted
// call syncSubscriptionStatus(); get_memberDashboard renamed memberDashboardBase and wrapped; post_memberProgress accepts startRitual.

// ─── Checkout email = sign-in email (added Dec 2026) ───
// Someone who pays before having an account is saved under her checkout email. The first time she signs in
// (Google, or a new account with that same email) her ritual and subscription are claimed by her member ID.
async function claimProgressByEmail(memberId) {
  if (!memberId) return;
  const mine = await wixData.query('MemberProgress').eq('memberId', memberId).limit(1).find({ suppressAuth: true });
  const pm = await wixData.query('Members/PrivateMembersData').eq('_id', memberId).limit(1).find({ suppressAuth: true });
  const loginEmail = String((pm.items[0] && pm.items[0].loginEmail) || '').toLowerCase();
  if (mine.items[0]) {
    if (loginEmail && !mine.items[0].email) { mine.items[0].email = loginEmail; await wixData.update('MemberProgress', mine.items[0], { suppressAuth: true }); }
    return;
  }
  if (!loginEmail) return;
  let row = (await wixData.query('MemberProgress').eq('email', loginEmail).limit(1).find({ suppressAuth: true })).items[0];
  if (!row) row = (await wixData.query('MemberProgress').eq('memberId', loginEmail).limit(1).find({ suppressAuth: true })).items[0];
  if (!row) return;
  row.memberId = memberId;
  row.email = loginEmail;
  await wixData.update('MemberProgress', row, { suppressAuth: true });
  try {
    const codes = await wixData.query('Referrals').eq('kind', 'code').eq('referrerEmail', loginEmail).find({ suppressAuth: true });
    for (const c of codes.items) if (!c.referrerId) { c.referrerId = memberId; await wixData.update('Referrals', c, { suppressAuth: true }); }
  } catch (e) { }
}
export async function get_memberDashboard(request) {
  try { await claimProgressByEmail(request.query && request.query.memberId); } catch (e) { console.error('[claim]', e.message); }
  return memberDashboardBase(request);
}

// Subscription status follows Stripe: active or trialing unlocks rituals; unpaid, past due or canceled does not
async function syncSubscriptionStatus(sub) {
  if (!sub || !sub.id) return;
  let row = (await wixData.query('MemberProgress').eq('stripeSubscriptionId', sub.id).limit(1).find({ suppressAuth: true })).items[0];
  if (!row && sub.metadata && sub.metadata.memberId) row = await findProgressRow(sub.metadata.memberId, sub.metadata.memberId.indexOf('@') > -1 ? sub.metadata.memberId : '');
  if (!row) return;
  const active = ['active', 'trialing'].includes(sub.status);
  if (row.subscriptionActive !== active) { row.subscriptionActive = active; await wixData.update('MemberProgress', row, { suppressAuth: true }); }
}
