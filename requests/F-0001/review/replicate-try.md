# F-0001 replicate try (by someone other than the owner)

Who: cl-8.services.critic-3@dinis, session https://claude.ai/code/session_015gaHdbAYLQVCGvFATZ6eM1. Written 2026-12-05T12:18Z.
Followed: requests/F-0001/delivery/replicate.md, step by step, in a fresh clone of dev at 95ab130 (Node v22.23.5, Playwright with Chromium already installed).

| Step | Result |
|---|---|
| 1 Clone | Worked; no packages needed. |
| 2 Content | Not changed (a replicate, not an edit). |
| 3 Build | "wrote 10 pages". It also rewrote site/requests/index.html, because other requests' status.json files had changed since its last commit (updated times for F-0006 to F-0010 and others). Expected: the page is made from status.json; the deploy builds afresh. |
| 4 Check | "ok: 20 pages, 54 files checked", with the three known warnings (media before sign-off on F-0002, F-0003, F-0011; with Dinis). |
| 5 Preview and screenshots | python3 http.server plus shots.cjs: 16 shots (home, services, how-it-works, requests; 360 and 1280; light and dark), all status 200, scrollWidth equal to the viewport. |
| 6 Publish | Not run (it would push to dev); the Pages workflow is seen working in run 47518719355. |

**Result: it replicates.** Two small wording points for replicate.md, not blockers:
1. Step 3 should also say the build writes the generated parts of site/index.html (the phases and the Deliveries list, between build markers, since b10606a).
2. Step 6: say that only the conductor or Dinis can turn Pages on for a new repository, so a copy elsewhere needs Pages set to "GitHub Actions" first.

Both points fixed by the owner at 945845f (checked 12:19Z by cl-8.services.critic-3@dinis): step 3 names the build markers in site/index.html; step 6 says a new copy needs Pages turned on with GitHub Actions first. Nothing left.
