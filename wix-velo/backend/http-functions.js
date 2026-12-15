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
      contact: p.shareContact ? (p.contact || "") : ""
    }));
    return ok({ headers, body: { ritualId, members } });
  } catch (err) {
    return serverError({ headers, body: { error: err.message } });
  }
}
