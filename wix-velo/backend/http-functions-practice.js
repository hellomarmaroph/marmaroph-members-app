// Paste into backend/http-functions.js. If ok / badRequest / response are already imported
// at the top of that file, add only the names that are missing to that import line.
import { ok, badRequest, response } from 'wix-http-functions';
import { saveSubscription, notifySister } from 'backend/practice-push';

const PRACTICE_CORS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': 'https://app.marmaroph.com',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

export function options_pushSubscribe() { return response({ status: 200, headers: PRACTICE_CORS }); }
export async function post_pushSubscribe(request) {
  try {
    const { memberId, subscription } = await request.body.json();
    if (!memberId || !subscription || !subscription.endpoint) return badRequest({ headers: PRACTICE_CORS, body: { error: 'missing' } });
    await saveSubscription(memberId, subscription);
    return ok({ headers: PRACTICE_CORS, body: { ok: true } });
  } catch (e) { return badRequest({ headers: PRACTICE_CORS, body: { error: e.message } }); }
}

export function options_practicePing() { return response({ status: 200, headers: PRACTICE_CORS }); }
export async function post_practicePing(request) {
  try {
    const { pairId, memberId, body } = await request.body.json();
    const sent = await notifySister(pairId, memberId, body);
    return ok({ headers: PRACTICE_CORS, body: { sent } });
  } catch (e) { return badRequest({ headers: PRACTICE_CORS, body: { error: e.message } }); }
}
