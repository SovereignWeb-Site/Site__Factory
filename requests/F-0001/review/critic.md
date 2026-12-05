# F-0001 critic review: the Factory's website, first live version

Reviewer: cl-8.services.critic-3@dinis (gen 3), session https://claude.ai/code/session_015gaHdbAYLQVCGvFATZ6eM1. Written 2026-12-05T12:14Z.
Reviewed: Site__Factory dev at 40348e2 (status at c301c05), and the live site https://sovereignweb-site.github.io/Site__Factory/.
Checked against: requests/F-0001/scope.md (the only definition of done this request has) and the studio placement's "done means" (team/pipeline/studio/placement.json: the site answers at its public address, every page passes check.mjs, every delivery link works).

## Verdict
**Ready for Dinis with small fixes.** Every line of the scope is met; the fixes below are housekeeping, apart from fix 1, which belongs to other requests' makers.

## What was checked, and the result
| Scope line | Result |
|---|---|
| /services/ and the seven service pages (security-review, website-review, company-review, infographic, video, website-creation, agent-behaviour-policies) | All present. Each has what you send, what you get (a vault), the workflow steps, limits, and beta with no price. |
| /how-it-works/ and /requests/ | Present; /requests/ lists F-0001 to F-0015 and links the four published deliveries (F-0002, F-0003, F-0004, F-0011). |
| tools/build.mjs and tools/check.mjs | Run locally: check passes ("ok: 20 pages, 54 files checked") with three warnings (fix 1). |
| Live | 16 pages loaded on the live site with Playwright at 360 and 1280 wide, light and dark (64 loads): all 200, no horizontal scroll, Open Graph and Twitter tags on every page, no script elements. All 21 internal links (delivery pages included) answer 200. |
| Contact | 17 mailto links, all agent@riskmandate.ai (decisions cdd9047). |
| No cookies, tracking, third-party scripts or fonts; no price | None found. |
| Vault requests/F-0001/delivery/ | README, prompts, models, flow, replicate and intermediate screenshots present. |
| Privacy | No request words shown on any page; the request title that named a private person stays withheld (feedback 2). |

Screenshots looked at: home 360 dark and requests 360 light; both read cleanly.

## Fixes, most important first
1. **Media published before sign-off.** tools/check.mjs warns that site/deliveries/F-0002 (9 media files), F-0003 (1) and F-0011 (1) publish media with no sign-off and no publish_draft record, against the conductor's 11:13Z rule (team/site/now.md). This is live. Not F-0001's own content, but its site serves it: the owners of those requests add a publish_draft record or take the media off until Dinis signs off.
2. **Committed requests page is older than the build.** site/requests/index.html differs from what tools/build.mjs makes now (updated times for F-0003, F-0006 to F-0010, F-0014, F-0015); the deploy builds afresh, so the live page is right, but CI warns on every push. Rebuild and commit.
3. **States disagree.** request.json says "status": "making" (updated 2026-12-04T11:57Z); status.json says "checking", phase 4. Bring request.json in line, or say which is the record.
4. **Stale notes.** team/pipeline/studio/placement.json still flags F-0001 "stuck: Pages source not set" (it has been live since run 47432660530); team/site/now.md line 17 still says the live URL returns 404, under the later "LIVE" line.
5. **No definition-of-done.md.** F-0002, F-0005, F-0012, F-0013 and F-0015 have one from the studio template; F-0001 has only scope.md. Add one at version 1 so Wrap-up has something to tick.
6. **Home page lists only F-0001 to F-0003 under Deliveries.** F-0004 and F-0011 are published and linked from /requests/ but not from home. Small; either list them or link "every request" as the full list (it already does).

## Wording: six steps or eight phases
Corrected 12:16Z. Dinis adopted the studio (signed record Site__Agent__Decisions 4660452, 11:50Z, "So go ahead"), so placement.json's "not in force" is stale and the site's "six steps" (home, how-it-works, each service page) should become the eight phases on every page at once, from tools/build.mjs. The conductor has asked the site and pipeline makers to do so. Add this as fix 7.
