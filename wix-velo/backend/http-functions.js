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
