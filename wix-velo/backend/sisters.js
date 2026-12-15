// ─── Ritual Sister invite codes, kept in Stripe ───
// Every member has one code, MARMA-XXXXXX, made from her subscription email (same formula as the app,
// sister-code.js). Each code is a Stripe promotion code on the SISTERINVITE coupon (100% off the first
// month), with metadata.owner_email / owner_customer so we know who invited whom.
// When a friend pays with it, the inviter gets the SISTERREWARD coupon (100% off one invoice) on her subscription.
import { getSecret } from 'wix-secrets-backend';
import wixData from 'wix-data';

export function sisterCode(email) {
  const s = String(email || '').trim().toLowerCase();
  if (!s) return '';
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return 'MARMA-' + ('000000' + h.toString(36).toUpperCase()).slice(-6);
}

async function stripe(method, path, params) {
  const key = await getSecret('STRIPE_SECRET_KEY');
  const body = params ? new URLSearchParams(flatten(params)).toString() : undefined;
  const url = 'https://api.stripe.com/v1' + path + (method === 'GET' && body ? '?' + body : '');
  const res = await fetch(url, {
    method,
    headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: method === 'GET' ? undefined : body
  });
  return res.json();
}
function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v === null || v === undefined) continue;
    if (typeof v === 'object') flatten(v, key, out); else out[key] = String(v);
  }
  return out;
}

export async function findPromotionCode(code) {
  const r = await stripe('GET', '/promotion_codes', { code, limit: 1 });
  return (r.data && r.data[0]) || null;
}

// Creates the member's code in Stripe if it is not there yet. Returns { code, promo }.
export async function ensureSisterCode(email, customerId) {
  const code = sisterCode(email);
  if (!code) return { code: '', promo: null };
  let promo = await findPromotionCode(code);
  if (!promo) {
    promo = await stripe('POST', '/promotion_codes', {
      code,
      promotion: { type: 'coupon', coupon: 'SISTERINVITE' },
      restrictions: { first_time_transaction: true },
      metadata: { owner_email: String(email).toLowerCase(), owner_customer: customerId || '', kind: 'sister_invite' }
    });
  }
  return { code, promo };
}

// Call from the stripeWebhook on checkout.session.completed
export async function onCheckoutCompleted(session) {
  const email = (session.customer_details && session.customer_details.email) || session.customer_email || '';
  // 1. The new member gets her own code
  try { await ensureSisterCode(email, session.customer); } catch (e) { console.error('sister code', e); }
  // 2. If she joined with a Sister's code, the inviter gets a month free
  const used = (session.metadata && session.metadata.referralCode) || '';
  if (!used) return;
  try {
    const promo = await findPromotionCode(used);
    const owner = promo && promo.metadata && promo.metadata.owner_customer;
    if (!owner || owner === session.customer) return;
    const subs = await stripe('GET', '/subscriptions', { customer: owner, status: 'active', limit: 1 });
    const sub = subs.data && subs.data[0];
    if (sub) await stripe('POST', `/subscriptions/${sub.id}`, { discounts: [{ coupon: 'SISTERREWARD' }] });
    const now = new Date();
    await wixData.insert('Referrals', {
      kind: 'sister_invite', code: used, referrerEmail: promo.metadata.owner_email || '',
      friendEmail: email, friendSubscriptionId: session.subscription || '',
      status: sub ? 'rewarded' : 'joined', note: sub ? 'SISTERREWARD applied to ' + sub.id : 'inviter has no active subscription',
      createdAt: now, joinedAt: now, rewardedAt: sub ? now : null
    }, { suppressAuth: true });
  } catch (e) { console.error('sister reward', e); }
}

// Numbers for the app's "Invite a Sister" card
export async function sisterStats(email) {
  const { code, promo } = await ensureSisterCode(email, '');
  const rows = await wixData.query('Referrals').eq('referrerEmail', String(email).toLowerCase()).limit(500).find({ suppressAuth: true });
  return {
    code,
    joined: Math.max(promo ? promo.times_redeemed || 0 : 0, rows.items.length),
    monthsEarned: rows.items.filter(r => r.status === 'rewarded').length
  };
}
