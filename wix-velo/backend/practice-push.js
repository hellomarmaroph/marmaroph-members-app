// Practise together: phone notifications for Ritual Sister invites, even when the app is closed.
// Setup (once, in the Wix editor):
//   1. Packages: install the npm package "web-push".
//   2. Secrets Manager: add VAPID_PUBLIC and VAPID_PRIVATE (generate the pair with `npx web-push generate-vapid-keys`).
//   3. CMS: create collection PushSubs (memberId: Text, subscription: Text, updatedAt: Date), admin-only.
//   4. Paste the two routes from http-functions-practice.js into backend/http-functions.js.
//   5. Put the VAPID_PUBLIC value in PUSH_KEY in marmaroph-ritual-quiet-abundance.html.
import webpush from 'web-push';
import wixData from 'wix-data';
import { getSecret } from 'wix-secrets-backend';

let ready = false;
async function init() {
  if (ready) return;
  webpush.setVapidDetails('mailto:hello@marmaroph.com', await getSecret('VAPID_PUBLIC'), await getSecret('VAPID_PRIVATE'));
  ready = true;
}

export async function saveSubscription(memberId, subscription) {
  const found = await wixData.query('PushSubs').eq('memberId', memberId).find({ suppressAuth: true });
  const text = JSON.stringify(subscription);
  const same = found.items.find(i => i.subscription === text);
  if (same) return same;
  return wixData.insert('PushSubs', { memberId, subscription: text, updatedAt: new Date() }, { suppressAuth: true });
}

export async function notifySister(pairId, fromMemberId, body) {
  await init();
  const pair = await wixData.get('BuddyPairs', pairId, { suppressAuth: true });
  if (!pair) throw new Error('Pair not found');
  const members = [pair.memberA, pair.memberB, pair.memberC].filter(Boolean);
  if (!members.includes(fromMemberId)) throw new Error('Not a member of this pair');
  const others = members.filter(m => m !== fromMemberId);
  const subs = await wixData.query('PushSubs').hasSome('memberId', others).find({ suppressAuth: true });
  const payload = JSON.stringify({
    title: 'Your Ritual Sister is starting',
    body: String(body || 'Practise together now?').slice(0, 140),
    url: 'https://app.marmaroph.com/marmaroph-ritual-quiet-abundance.html?join=1',
    tag: 'qa-invite'
  });
  let sent = 0;
  for (const s of subs.items) {
    try { await webpush.sendNotification(JSON.parse(s.subscription), payload, { TTL: 120 }); sent++; }
    catch (e) { if (e.statusCode === 404 || e.statusCode === 410) await wixData.remove('PushSubs', s._id, { suppressAuth: true }); }
  }
  return sent;
}
