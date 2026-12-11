import { ok, forbidden, notFound, serverError, badRequest, response } from 'wix-http-functions';
import { fetch } from 'wix-fetch';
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


// ─────────────────────────────────────────────────────────────────
// Gemini proxy for the Sanctuary Analyzers (app.marmaroph.com)
// The API key lives in the Wix Secrets Manager as GEMINI_API_KEY and
// never reaches the browser. Only Marmaroph pages may call it, and only
// the two models the analyzers use.
//   POST https://www.marmaroph.com/_functions/gemini
//   body: { task: 'vision' | 'image', body: { contents: [...] } }
// ─────────────────────────────────────────────────────────────────
const GEMINI_MODELS = {
  vision: 'gemini-3.8-flash',
  image: 'gemini-3.1-flash-image'
};
const GEMINI_ORIGINS = [
  'https://app.marmaroph.com',
  'https://www.marmaroph.com',
  'https://marmaroph.com'
];

function geminiCors(request) {
  const origin = request.headers.origin || request.headers.Origin || '';
  return {
    'Access-Control-Allow-Origin': GEMINI_ORIGINS.includes(origin) ? origin : GEMINI_ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
    'Content-Type': 'application/json'
  };
}

export function options_gemini(request) {
  return response({ status: 204, headers: geminiCors(request) });
}

export async function post_gemini(request) {
  const headers = geminiCors(request);
  const origin = request.headers.origin || request.headers.Origin || '';
  if (!GEMINI_ORIGINS.includes(origin)) {
    return forbidden({ headers, body: { error: { message: 'Not allowed' } } });
  }

  let payload;
  try {
    payload = await request.body.json();
  } catch (e) {
    return badRequest({ headers, body: { error: { message: 'Invalid request' } } });
  }

  const task = payload && payload.task;
  const model = GEMINI_MODELS[task];
  const contents = payload && payload.body && payload.body.contents;
  if (!model || !Array.isArray(contents) || contents.length === 0 || contents.length > 4) {
    return badRequest({ headers, body: { error: { message: 'Invalid request' } } });
  }

  // Only the prompt and photos are passed on; settings are fixed here
  const geminiBody = { contents };
  if (task === 'image') geminiBody.generationConfig = { responseModalities: ['IMAGE', 'TEXT'] };

  try {
    const key = await getSecret('GEMINI_API_KEY');
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent',
      {
        method: 'post',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(geminiBody)
      }
    );
    const data = await res.json();
    if (!res.ok || data.error) {
      const message = (data.error && data.error.message) || 'The analyser could not finish. Please try again.';
      return response({ status: res.ok ? 502 : res.status, headers, body: { error: { message } } });
    }
    return ok({ headers, body: data });
  } catch (err) {
    return serverError({ headers, body: { error: { message: 'The analyser could not finish. Please try again.' } } });
  }
}
