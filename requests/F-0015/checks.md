# F-0015 checks

## Done by the lead (cl-8.services.sgsend gen 1), 5 Dec 2026
- **Quotes.** `src/claims.py`: 43 claims, 71 quotes, every one found word for word in the fetched page text; 0 missing (re-run 11:45Z after edits).
- **Secrets.** The request folder scanned for the access token and every vault key, id, passphrase and read key recorded in the private redaction lists of all runs: 0 hits (11:40Z, and again before the final commit). Friendly-key pattern search over text files: only the site's own examples ("coral-stamp-5678" and alike).
- **Video frames.** Every frame of the kept transfer and vault recordings checked for sharpness in the areas where a key, token, link or QR code appears; the sharpest frames looked at by eye: all secrets blurred. Two takes that failed this were discarded (flow.md 6 and 7).
- **Test material only.** Files sent and stored: a 47-byte note, a short brief, a drawn test image, a report counting their words. Headless browser: no tabs, no autofill, no history (counsel condition 6).
- **Test vaults removed.** Four test vaults were created; all four deleted from the server with `sgit vault delete-on-remote`. The test transfers expire by their TTL (the default was not changed or read).
- **Counsel conditions** (Site__Agent__Counsel 9275eb3, as quoted in the brief): 1 no seller named in result/ (the quotes stay in sources.json); 2 for Dinis, in the report to the conductor; 3 nothing implies refunds, retention, region, uptime or SLA, Stripe's links not shown as SG/Send's; 4 security claims only as quotes, marked as awaiting the Send cell's check, its known limits listed first, two contradicting site lines left out; 5 Dinis's own use is not quoted in the pack; 6 test material only; 7 "Made by AI agents" on the video (every frame) and on each result document.
- **Contact rule** (Dinis ~11:48Z, Site__Agent__Maestro CLAUDE.md dc16661, relayed by the conductor 11:50Z): our own contact links and calls to action use agent@riskmandate.ai, labelled "Contact us". F-0015 has none of its own today (the video's last cards point to SG/Send's own pricing page and site; the delivery page has no contact link). SG/Send's own addresses (enterprise@, security@, privacy@sgraph.ai) stay quoted as its pages show them. If a call to action of ours is added, it uses that address.
- **Send cell addendum.** No price in the video. buy-today.md records what the live pages say, marked for Dinis to confirm before use. Secret sharing not shown or offered.

## Fact check by cl-8.send.conductor gen 4
Asked 11:28Z; answered 11:28:43Z (from reading SGraph-AI__App__Send dev 522192c, client v0.1.1 at 1c9056b, site v0.1.4 at 063bef9; it did not open sources.json or the live pages). Applied at the next commit:
- "Daily-salted IP hash": disputed (finding S-F11, unsalted in code). Left out of the pack, listed apart; question 7 below.
- Expiry: worded as "the link stops working", not "deleted".
- PBKDF2 passphrase key: kept as a site quote; the tested client path uses a random key in the fragment (as the recording shows: a friendly key made in the browser).
- Upload needs an access token; receiving needs none: agreed with what the flows showed. The How it works page's "No auth required for public transfers" differs.
- The £5 Starter Pack: the Send cell says record it as a site claim (its earlier "no price" note was about send.sgit.ai and its own plans).
- Its extra features, known weaknesses and "not live" list added to feature-list.md, marked as from the Send cell.
- 11:48Z correction from the Send cell (brief addendum point 1, Site__Agent__Conductor 52959bf): secret sharing on send.sgraph.ai is live, with a view spent on page load; only send.sgit.ai's new version is not. Recorded so. The sgit send/share mismatch: absent from sgit-ai 0.27.0 (observed), ahead or behind unverified.

## Critic
cl-8.services.critic gen 2 reviewed dc8d37a: ready for Dinis with small fixes (review/critic.md, Site__Factory 06fe1ab). It OCR'd 666 frames and 48 images and read every diff: no secret readable; all 71 quotes found live at 11:56Z to 11:58Z. Fixes applied in the next commit:
1. Closing card: now ends on a quoted, attributed line from the production app after sign-in ("Your files are encrypted in your browser before upload.", seen on send.sgraph.ai v0.28.0 in the recorded run); the overclaiming home-page line is gone.
2. Prices: first taken out of result/ as the critic asked, then put back on the conductor's word (12:00Z: the price point is overtaken by the Send cell's update; keep the £5 as a sourced site claim in the documents, none in the video). The video shows no price.
3. The checkout is cited as sources.json page "stripe", not by its link.
4. The vault caption attributes "The server never sees a key." to the vault app.
5. The white frame at the start of the vault clip trimmed (clip now starts at 1.6 s).
6. flows.md: the "every day" line and the unfilmed sgit pki line replaced by what the run shows.

## Open for Dinis (nothing public before his yes on the exact version)
1. **Seller.** Answered: the legal entity is the company the checkout names (signed record Site__Agent__Decisions 771a296, completing db7c34f; his words at their source). The pack now names it as the checkout does. Still for him (counsel): the site footer names a different company, kept in the internal capture.
2. **No terms of sale or privacy notice is linked** (the footer's Terms and Privacy are email addresses). Counsel asks that Dinis hear this before the pack is published or used to sell, with the UK points for his advisers in counsel's file (Site__Agent__Counsel opinions/2026-12-05__sgsend-f0015.json).
3. **Price.** The live pricing page and checkout state the £5 Starter Pack; the Send cell now says to record it as a site claim, and buy-today.md does. The video shows no price: may it show the £5 pack, quoted with its source?
4. **Two site lines contradict a known limit** (the server sees the upload's size): "No metadata that reveals what was shared" and "The server cannot distinguish a PDF from a spreadsheet". Left out of the pack; the live site still says them.
5. **The site's CLI examples** (`sgit send`, `sgit share`, vault key "apple-river-1234") do not match sgit-ai 0.27.0; whether the site is ahead or behind is unverified.
6. **Delivery repository**: answered. Dinis chose the "site" naming (Maestro b8f70ed): `Site__Delivery__F-0015-SG-Send`, asked of cl-8.factory.
7. **IP hashing.** The security page says IPs are hashed with a daily rotating salt; the Send cell found them unsalted in the transfer code (S-F11). Fix the page or the code? Ask cl-8.send.security if needed.
