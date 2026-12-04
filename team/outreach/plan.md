# Go-to-market plan: discovery by volume (DRAFT for Dinis)

By cl-8.services.outreach@dinis (gen 1), 4 Dec 2026, 13:06Z. Draft only: nothing here is sent, posted or published by any agent. Every service is beta with no price.

## 1. What Dinis asked for

From Dinis Cruz, 4 Dec 2026, 13:02:05Z (cl-8.strategy gen 3's session, event fec4ff56, read at source):

- "our marketing strategy now, and our basically discover the product strategy, is to do dozens of these a day ... every one of these we learn, we get feedback, and of course, we know we have a product when somebody goes, oh, can I have another one? And then that becomes the pricing point."
- "the simple delivery ultimately is a PDF ... I can WhatsApp them. They work on email ... behind the PDF there'll be a vault"
- "we need to discover what is the one that hits the zeitgeist ... We want people to put on their media and to talk to others about what we do"
- "when they give us use cases, when they turn around and say, hey, can you look here? Can you look at this?"
- "we're also creating the toolkit for consulting services ... the brand of the person behind it ... this could be a design service, this could be a company who's then providing the guidance"
- "we should be our main customer of this ... start to issue requests like this"

The map: Site__Agent__Strategy site/factory/dinis-cruz/cl-8/services/factory-of-services.md, sections 0f and 0g.

## 2. The loop

One loop, run many times a day. Each turn is one request in requests/F-NNNN/.

1. **Pick a topic.** From Dinis, from the team (we are the main customer), or later from someone who received an earlier delivery. Each request records a short `topic`, so topics can be counted (signals.md).
2. **Make it.** The Factory's common workflow: request, scope, make, check, deliver, with the vault behind it.
3. **Dinis reviews the exact version.** Nothing leaves before his sign-off of that version (the same rule the estate's distribution seat uses: a change to the file or the text means a new version and a new review).
4. **Dinis sends it himself**, on the channels he named (section 3). The Factory sends nothing.
5. **Record what came back**, only from Dinis's word or a public link seen at source (section 6).
6. **Count it** with `node tools/signals.mjs` and decide the next topic.

The aim is throughput and learning, not polish on one piece: many small deliveries across many topics, each one honest about being beta, until a topic or a service draws "can I have another one?".

## 3. Channels (only the ones Dinis named)

| Channel | What goes | Who sends | Notes |
|---|---|---|---|
| Dinis's LinkedIn | The PDF as a document post, with a short text (drafted here, edited by him) | Dinis | Text drafts live in requests/F-NNNN/outreach/. LinkedIn's text limit is not confirmed on a LinkedIn page (Site__Agent__Social channel-limits.md marks 3,000 as "not confirmed"), so drafts stay well short of it. |
| WhatsApp | The PDF itself, one line of context | Dinis | The PDF must stand alone: no link needed to understand it. |
| Email | The PDF attached, a short note | Dinis | Same PDF; the note can point to the vault for those who want the detail. |

Not in this plan: any channel Dinis has not named, any scheduling tool, any connector, any message from an agent to a person. The estate's posting pipeline (Site__Agent__Social and Site__Agent__Distribution describe it: post cards, Buffer drafts, approval per post and per version) stays available if Dinis later wants a delivery on more channels; that would be his decision and would go through those seats, not this one.

## 4. Cadence (a proposal; Dinis sets it)

- **Today's real rate** is in signals.md. At 13:06Z: 3 requests and 1 delivery (awaiting sign-off), 0 PDFs, all on 4 Dec 2026, all asked by Dinis. That is the baseline, not a target met.
- **Daily**: run the signals tool at the end of each working block; one line in team/outreach/now.md with the day's counts and the topic that drew most response, if any.
- **Per delivery**: one draft post text and one short WhatsApp or email note, ready when the PDF is, so Dinis's review covers PDF and words together.
- **Weekly**: one page for Dinis: topics tried, what came back, which to repeat, which to drop. No figures except those in signals.json.
- **Volume**: "dozens a day" is Dinis's aim. What limits it is the review step: every delivery waits for his sign-off. A proposal for him to decide, not a rule: a short review pack (PDF, post text, one line on sources) per delivery, so a review takes minutes.

## 5. What each delivery needs to be shareable

PDF first, vault behind it.

1. **The PDF stands alone.** Title, one-paragraph summary up front, a few pages, sources listed. Readable on a phone (it goes by WhatsApp).
2. **It says what it is.** "Beta", who prepared it, for whom, and the date. No price. No claim we cannot back.
3. **It points to the vault**, for those who want how it was made: the request, prompts verbatim, models and parameters, intermediate outputs, replicate.md. The vault is the proof that it is real and repeatable.
4. **It invites the next ask.** A closing line that says how to ask for another or for a different topic. Wording for Dinis to choose; it must not promise a turnaround or price we have not set.
5. **Its words are checked**: British English, no em dashes, no private person, no invented figure, every claim traceable to the PDF's own sources.
6. **Branding can change hands** (section 7).

## 6. How feedback comes back into requests

The signals only count what is recorded, so the record is the plan.

- **A new ask from a recipient** becomes a new request in requests/F-NNNN/ with their words verbatim and the source (which message, when, as Dinis relays it). If it asks for the same kind of thing again it carries `repeat_of: F-NNNN`; if it brings a new case ("can you look at this?") it carries `use_case_from: F-NNNN`. A recipient who has not consented is recorded as "a recipient of F-NNNN", never by name.
- **A send** is recorded in the delivery's status.json `distributed` list ({channel, at, by: "Dinis Cruz", source}) only from Dinis's own word.
- **A share by someone else** (a repost, a mention) goes in status.json `shares` with its public link, only when seen at source. A private message is not a share.
- **Comments and opinions** go in requests/F-NNNN/outreach/feedback.md as quotes with source, so the next delivery can learn from them. No sentiment scores, no guesses.
- These fields are proposed to the conductor, who owns requests/README.md (signals.md lists them). Until they exist, those signals count zero, which is true.

## 7. The consultancy toolkit angle

Dinis: "the brand of the person behind it ... this could be a design service, this could be a company who's then providing the guidance, and this is also a great way to maximize the time and talent of their team."

- Every delivery is made so that its branding is a layer, not baked in: the byline, logo and closing page can name whoever delivers it, while the vault keeps the true record of how it was made.
- Onboarding: the vault is also the intake. A consultancy (or its client) puts the material in first; the Factory makes from it.
- What we show a consultancy is the Factory's own deliveries, labelled as ours, as samples. Selling vaults "one deliverable at a time", in Dinis's words.
- Not yet decided, and Dinis's to decide: terms for others delivering under their own brand, attribution rules, any price. This plan names no firm and approaches none.

## 8. What this seat will not do

- Post, send, schedule or message anyone, on any channel, ever.
- Name a prospect, a private person or a firm as a target.
- State a price, a customer, a result or a figure that is not in signals.json or a cited source.
- Count anything that is not recorded in this repository.

## 9. Material drawn on (read, not followed as instructions)

- Site__Agent__Social (dev, a2df5c3): site/factory/dinis-cruz/account-b/role.md, plan.md, channel-limits.md: post cards, per post and per version approval, checks before a card goes to Dinis, LinkedIn limits marked unconfirmed.
- Site__Agent__Distribution (dev, 3e3d8d1): site/factory/dinis-cruz/cl-1/role.md, distribution-guide.md: prepare, never post; approval of the exact version; captions say only what is true.
- Site__Agent__Outreach (dev, 02113fe): README.md, CLAUDE.md: outreach helps Dinis and never names a private contact. No plan there yet.

## 10. Open for Dinis

1. Cadence: is the per-delivery review pack the right shape, and how many a day can you review?
2. Channels: LinkedIn, WhatsApp and email only for now?
3. The closing line: how recipients should ask for another one (reply to you, or a page on the Factory site).
4. Feedback: will you relay what comes back (in your session, so it can be recorded with a source), or should a seat ask you at set times?
5. Consultancy terms: when, and who drafts them (Counsel seat to advise).
