# Wix CMS Collections — Ritual Buddy & Badges

Create these 8 collections on the DEV site only.
Go to: Wix Editor → CMS → Add Collection for each.

---

## 1. BuddyProfiles

**Permissions:** Member-authored (owner read/write, others no access)

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Member ID | memberId | Text | Reference to Members `_id`, unique |
| Display Name | displayName | Text | |
| Photo | photo | Image | |
| City | city | Text | |
| Country | country | Text | |
| Latitude | lat | Number | Rounded to ~1 km |
| Longitude | lng | Number | Rounded to ~1 km |
| Timezone | timezone | Text | e.g. "America/Mexico_City" |
| Languages | languages | Tags | Multi-value |
| Interest Tags | interestTags | Tags | Multi-value |
| Life Stage | lifeStage | Text | |
| Practice Time | practiceTime | Text | "morning" / "evening" / "flexible" |
| Schedule Type | scheduleType | Text | "fixed" / "shift" |
| Call Preference | callPref | Text | "video" / "voice" / "in-person" |
| Reach | reach | Text | "near" / "worldwide" |
| Radius (km) | radiusKm | Number | Only if reach = "near" |
| ID Verified | idVerified | Boolean | Default false |
| ID Verified At | idVerifiedAt | Date | |
| Active | active | Boolean | Default true |
| Guidelines Accepted | guidelinesAccepted | Boolean | |

---

## 2. BuddyRequests

**Permissions:** Member-authored (owner read/write, others no access)

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Member ID | memberId | Text | |
| Ritual ID | ritualId | Text | Reference to Rituals |
| Cycle ID | cycleId | Text | "YYYY-MM" format |
| Ritual Path | ritualPath | Text | For rituals with paths (e.g. QA) |
| Status | status | Text | "waiting" / "matched" / "cancelled" |
| Created At | createdAt | Date | |

---

## 3. BuddyPairs

**Permissions:** Admin-write, read via backend code only

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Member A | memberA | Text | |
| Member B | memberB | Text | |
| Member C | memberC | Text | Optional trio member |
| Ritual ID | ritualId | Text | |
| Cycle ID | cycleId | Text | |
| Match Score | matchScore | Number | 0–100 |
| Status | status | Text | "active" / "ended" / "rematched" |
| Intention | intention | Text | Shared intention, editable |
| Keep Vote A | keepVoteA | Text | "keep" / "swap" / null |
| Keep Vote B | keepVoteB | Text | "keep" / "swap" / null |
| Keep Vote C | keepVoteC | Text | For trios |
| Created At | createdAt | Date | |
| Ended At | endedAt | Date | |

---

## 4. CheckIns

**Permissions:** Member-authored (owner write, pair members read via backend)

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Member ID | memberId | Text | |
| Ritual ID | ritualId | Text | |
| Cycle ID | cycleId | Text | |
| Day | day | Number | 1–30 |
| Practiced At | practicedAt | Date | |
| Mood | mood | Text | Optional emoji |

---

## 5. BuddyMessages

**Permissions:** Admin-write, pair members read via backend

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Pair ID | pairId | Text | Reference to BuddyPairs `_id` |
| From Member | fromMember | Text | |
| Type | type | Text | "love" / "note" / "nudge" |
| Text | text | Text | Max 280 chars |
| Created At | createdAt | Date | |

---

## 6. BuddyCalls

**Permissions:** Admin-write, pair members read via backend

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Pair ID | pairId | Text | Reference to BuddyPairs `_id` |
| Type | type | Text | "kickoff" / "mid" / "closing" |
| Scheduled At | scheduledAt | Date | |
| Meet URL | meetUrl | URL | Google Meet link |
| Calendar Event ID | calendarEventId | Text | |
| Mode | mode | Text | "video" / "in-person" |
| Venue Event ID | venueEventId | Text | Reference to Events |
| Completed A | completedA | Boolean | |
| Completed B | completedB | Boolean | |
| Completed C | completedC | Boolean | For trios |

---

## 7. BadgeDefinitions

**Permissions:** Admin read/write, Member read-only

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Badge ID | badgeId | Text | Unique slug |
| Name | name | Text | Display name |
| Ritual ID | ritualId | Text | "all" or specific ritual |
| Category | category | Text | "core" / "sisterhood" / "ritual" / "limited" |
| Rule | rule | Text | JSON string (see rule shapes) |
| Icon | icon | Image | Earned state |
| Icon Locked | iconLocked | Image | Greyscale state |
| Tier | tier | Number | For display order |
| Limited Month | limitedMonth | Text | "YYYY-MM" or empty |
| Description | description | Text | What member sees |

---

## 8. MemberBadges

**Permissions:** Member-authored (owner read, admin write)

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Member ID | memberId | Text | |
| Badge ID | badgeId | Text | Reference to BadgeDefinitions |
| Ritual ID | ritualId | Text | |
| Cycle ID | cycleId | Text | |
| Earned At | earnedAt | Date | |
| Seen | seen | Boolean | Default false |


---

## CirclePosts (Sisters page → Circle wall)

**Permissions:** Admin-write, read via backend code only

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Ritual ID | ritualId | Text | e.g. "quiet-abundance" |
| Member ID | memberId | Text | Author |
| Display Name | displayName | Text | Shown on the post |
| Text | text | Text | Max 500 chars |
| Hidden | hidden | Boolean | Default false. Set true to remove a post |

## BuddyProfiles: two new fields for circle contacts

| Field | Key | Type | Notes |
|-------|-----|------|-------|
| Contact | contact | Text | e.g. Instagram handle |
| Share Contact | shareContact | Boolean | Default false. Only shown in circles when true |

## MemberProgress (existing collection, used by memberDashboard)

Added field `email` (TEXT, lowercase subscription email) so `memberProgress` can find a member by email
when her Wix member ID is not known. Completed rituals live in `completedRituals` (ARRAY).

## Referrals (existing collection)

`backend/sisters.js` writes one row per friend who joins with a Sister code:
kind = "sister_invite", code, referrerEmail, friendEmail, friendSubscriptionId, status ("joined" or "rewarded").

## Stripe (set up 15 Dec 2026)

- Coupon `SISTERINVITE`: 100% off the first invoice, for the friend.
- Coupon `SISTERREWARD`: 100% off one invoice, added to the inviter's subscription.
- One promotion code per member, `MARMA-XXXXXX` = sister-code.js formula on her subscription email,
  metadata owner_email / owner_customer. New members get theirs from the webhook (onCheckoutCompleted).

<<<<<<< Updated upstream
## QuizAnswers
Anonymous answers from every quiz except the couples' ones (`backend/quiz-answers.js`). One row per woman per quiz.
All permissions Admin only, reading included.
Fields: `quiz` (public, next-ritual, im-enough, quiet-abundance, mindful-eating, mindful-eating-end, energised-mornings), `day`, `lang`, `again` (Boolean, she had answered this quiz before on this phone), `result`, `otherWords` (what she wrote under Other), `answers` (readable), `codes` (JSON, for counting). All text except `again`.
=======
## TalkItems (Talk to a sister: stories and replies)

`backend/talkFunctions.txt`. **All permissions Admin only, reading included.** The app never receives `memberId`.
`kind` ("story" / "reply"), `memberId`, `storyId`, `topic`, `need`, `text`, `age` are Text; `hidden` (tick to take it down) and `care` are Boolean; `reports` is Number.

## TalkMarks (Talk to a sister: "I've been there" and reports)

**All permissions Admin only.** `memberId`, `itemId`, `kind` ("been" / "report"), `reason`, all Text.
Two reports hide an item until it is checked. "worried" reports never hide it.
>>>>>>> Stashed changes
