# The Factory's signals

Made by `node tools/signals.mjs` from this repository only (requests/F-NNNN/request.json, status.json and delivery/). Do not edit by hand: change the requests, run the tool, commit both files. Counts are real or zero, never estimated.

Why these: Dinis Cruz, 4 Dec 2026, 13:02:05Z (cl-8.strategy gen 3's session, event fec4ff56): "the signal that we want to see is fundamentally the signal of how many of these can we do a day ... How many PDFs can I distribute? How many websites can I do? And how many topics and areas?" and "we know we have a product when somebody goes, oh, can I have another one?"

## Counts

**People who experienced a delivery: 0** (0 experiences). This is the measure of success Dinis set at 17:23Z: "we should measure our success by how many people we actually have that actually experience this". By day: none. By how: none. By request: none.

| Signal | Total | By day |
|---|---|---|
| People who experienced a delivery | 0 | none |
| Requests asked | 10 | 2026-12-04: 5; unknown: 5 |
| Deliveries made | 1 | 2026-12-04: 1 |
| Deliveries signed off by Dinis | 0 | |
| PDFs delivered (requests) | 0 (0 files) | none |
| PDFs distributed | 0 | none |
| Sites made | 0 | none |
| Topics asked | 8 | |
| Topics delivered | 1 | |
| Repeat asks ("can I have another one?") | 0 | none |
| Use cases sent back ("can you look at this?") | 0 | none |
| Shares by others | 0 | none |

Requests by service: examples catalogue: 1; infographic: 1; package and deliver: 5; partner engagement pack: 1; research briefing: 1; website creation: 1.
Requests by day and service: 2026-12-04: examples catalogue: 1; infographic: 1; partner engagement pack: 1; research briefing: 1; website creation: 1 | unknown: package and deliver: 5.
Requests by state: checking: 2; delivered: 1; made but not packaged: 2; making: 1; packaged: 1; requested: 1; stuck: 2.
Askers: Dinis Cruz: 10. Asker kind: dinis: 7; not recorded: 3.
PDFs distributed by channel: none.

## Requests read

| Request | Service | State | Asked | Delivered | PDFs | Sign-off |
|---|---|---|---|---|---|---|
| F-0001 | website creation | making | 2026-12-04T11:57Z |  | 0 | waiting: anything public waits for Dinis Cruz's sign-off of this version |
| F-0002 | infographic | delivered | 2026-12-04T11:57Z | 2026-12-04T12:06Z | 0 | awaiting Dinis's sign-off |
| F-0003 | research briefing | checking | 2026-12-04T13:02Z |  | 1 | awaiting Dinis |
| F-0004 | partner engagement pack | requested | 2026-12-04T17:23:07Z |  | 0 | awaiting Dinis |
| F-0005 | examples catalogue | checking | 2026-12-04T17:23:07Z |  | 0 | awaiting Dinis |
| F-0006 | package and deliver | made but not packaged | Dinis in cl-8.maestro's session, about 04:34Z, quoted in Site__Agent__Maestro site/factory/dinis-cruz/cl-8/briefs/cl-8.padel-movie.conductor.md (dev 43eb018) |  | 0 | awaiting Dinis |
| F-0007 | package and deliver | packaged | Dinis in the coach site keeper agent (gen 3)'s session (session_015gaHdeixZRk7UBadfnF47C), event 24ece783, 15:48:38Z; "can you give me the PDF here?" event 97b588d1, 15:50:52Z |  | 0 | awaiting Dinis |
| F-0008 | package and deliver | stuck | Dinis in cl-8.padel.studio gen 1's session (session_015gaHddPGrMTExWQgNhgP6Q), event c9174229-1272-4f3c-bea2-e4bfbe1b2c41, 11:06:17Z |  | 0 | awaiting Dinis |
| F-0009 | package and deliver | stuck | Dinis in cl-8.padel.studio gen 1's session, event c9174229-1272-4f3c-bea2-e4bfbe1b2c41, 11:06:17Z |  | 0 | awaiting Dinis |
| F-0010 | package and deliver | made but not packaged | Dinis in cl-8.aws.lambda gen 2's session (session_015gaHdaXuvjWwSSnuJj5bG6), events 9edc388a-3465-43fa-8b8c-e6bc1ad15872 (04:23:55Z) and 4b836f9e-2464-487f-bd97-a290d463b526 (04:25:24Z) |  | 0 | awaiting Dinis |

## Definitions

- **people_experienced**: THE FIRST SIGNAL (Dinis Cruz, 17:23:07Z, event f299f4a3: "we should measure our success by how many people we actually have that actually experience this"). People who experienced a delivery, counted only from entries in status.json "experienced": a list of {person, how, at, source}. "how" is one of "opened" (the person opened the PDF, page or video, as they or Dinis said), "vault_fetched" (a vault fetch recorded by the vault service, for example SG/Send), or "named_by_dinis" (Dinis named the person as having seen it). "person" is a stable reference that names no private person without consent (for example "P-0001"); the same reference across deliveries counts once in people, and once per delivery in experiences. Only a reference of the form "P-NNNN" is matched across entries; an entry with a role, "anonymised" or no "person" counts as one person. Sent but not known to be opened is "distributed", not this. Field defined in requests/README.md (5bd40bf). The site has no tracking, so page views are never counted. Zero otherwise.
- **requests_by_day_and_service**: Requests asked, by the UTC day of request.json "asked" and by request.json "service". Every folder requests/F-NNNN/ with a request.json counts once.
- **deliveries_by_day**: Requests whose status.json "state" is "delivered", by the UTC day of the "delivered" entry in status.json "history" (or status.json "updated" if there is no history). A delivery awaiting Dinis's sign-off still counts here; signed_off counts the ones he has signed off.
- **signed_off**: Delivered requests whose status.json "sign_off" is the record {signed_by: "Dinis Cruz", signed_at, words, source, commit} written by the conductor from his words read at source (requests/README.md). "awaiting Dinis" does not count.
- **pdfs_delivered**: Delivered requests with at least one .pdf file inside requests/F-NNNN/delivery/. Counted once per request, by delivery day. Files are counted separately in pdf_files.
- **pdfs_distributed**: Entries in status.json "distributed" (a list of {channel, at, by, source}), each recorded only from Dinis's own word that he sent or posted that delivery. By day of "at" and by "channel". The Factory sends nothing itself.
- **sites_made**: Delivered requests whose request.json "service" is "website creation", by delivery day.
- **topics**: Distinct topics: request.json "topic" if present, otherwise request.json "title". Counted as topics asked (all requests) and topics delivered (delivered requests).
- **repeat_asks**: Requests whose request.json "repeat_of" names an earlier request (F-NNNN, lower than this one) and whose asker received that earlier delivery: the "can I have another one?" signal. Recorded only with the asker's words and a source in request.json "words" and "source".
- **use_cases_sent_back**: Requests whose request.json "use_case_from" names an earlier request (F-NNNN, lower than this one) whose delivery prompted it ("can you look at this?"), with the asker's words and source. A use_case_from with no F-NNNN reference is not counted.
- **shares**: Entries in status.json "shares" (a list of {where, at, source}), each a public post by someone other than the Factory that shares or talks about the delivery, with its link. Recorded only when seen at source.
- **askers**: Requests by request.json "asker", and by request.json "asker_kind" ("dinis", "agent" or "outside", as requests/README.md sets; missing means not recorded).

## Fields these signals read (set in requests/README.md, bf7d2a7)

- request.json: `topic` (short, for counting topics), `asker_kind` ("dinis", "agent" or "outside"), `repeat_of` (F-NNNN, only with the asker's words), `use_case_from` (F-NNNN, only with the asker's words).
- status.json: `experienced`: [{person, how, at, source}] (how: opened, vault_fetched or named_by_dinis; person a reference such as "P-0001", never a private name without consent), proposed by outreach at 17:25Z, for the conductor to add to requests/README.md; `sign_off` as the record {signed_by, signed_at, words, source, commit}; `distributed`: [{channel, at, by, source}] only from Dinis's word; `shares`: [{where, at, source}] only when seen at source.

Until these fields exist, the signals they feed count zero. That is the true count, not a gap to fill by guessing.
