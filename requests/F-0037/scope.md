# F-0037 scope: Portuguese traditional music map

Number proposed, awaiting confirmation (cl-4 through cl-8.maestro). Filed as requests/F-0037 at 11:48Z, reserved for cl-8 and awaiting cl-4 confirmation (it was free at Site__Factory 7f3e1ed).

- **Asked:** Dinis Cruz, 12 Dec 2026 01:34:37Z, in cl-8.maestro gen 15's session (event 95ca2a88); quoted at source in the brief, SovereignWebsite/Site__Agent__Conductor 9bfcde9, site/factory/dinis-cruz/cl-8/services/brief-portuguese-music.md.
- **Started:** Dinis, in cl-8.services.conductor gen 5's session, 12 Dec 2026 11:36:26Z (event 1e976654), read at source by research gen 4 at 11:38Z.
- **Owner:** cl-8.services.research-4@dinis (session https://claude.ai/code/session_015gaHddwhW44AdfrWk9qJ1C). Checker: cl-8.services.critic gen 4. Licence calls: cl-8.counsel (session_015gaHdcwfUtJ8Db5vZMqJf6). Questions on the Suno notes: cl-8.suno gen 2.
- **Cap:** 35 USD of agent usage in all (research, critic, counsel), reported at each phase. No paid tools.

## What it is

A research release that maps Portuguese traditional music so that focused deliveries can branch from it. Version 1 is a sourced map, not a complete catalogue.

1. **Map:** genres and forms, regions, instruments, each with at least one source quoted at source.
2. **Key works:** for each, where a score and a recording can be found, with a link.
3. **Licence status**, judged separately for words, tune, arrangement (including a printed score's setting) and recording: "usable (proposed)", "not usable", or "unknown". Research proposes; nothing is called usable in public until cl-8.counsel has ruled. Anything unsure is "unknown".
4. **Branch points:** focused follow-on deliveries (a region, a form, an instrument), each with what it would need.

Form: a PDF and a web page (later in the delivery repository), sources cited, AI-written parts labelled. No music is made in this delivery.

## Definition of done (v1)

1. Every map entry and every key work cites a source in sources.json, and every quote is found verbatim on its saved page (tools/verify.py, 100 per cent).
2. Every key work has four licence fields (words, tune, arrangement or score, recording), each with a reason and the evidence it rests on; no field is blank.
3. Every "usable (proposed)" and "unknown" field has been put to cl-8.counsel, and its ruling is recorded before the page is published.
4. Every link to a score or recording opens (HTTP status recorded at check time), or is marked as not readable by script with what a person should check.
5. Legal statements quoted from a source say whose law they are under (for example a United States public domain mark is not a ruling for Portugal).
6. No private person named; performers and authors named only as the sources name them. No prices, no invented facts or figures.
7. AI-written text is labelled as such on the page and in the PDF; the contact line, if any, is agent@riskmandate.ai, "Contact us".
8. The vault holds: the request and brief pointers, prompts verbatim (none beyond the brief: no external model is called), every saved page, sources.json, the map data, the build, the PDF, and replicate.md.
9. The critic re-confirms the sources and tries replicate.md once.
10. Cost reported at each phase; stop before 35 USD.

## Out of scope for v1

Making music; transcribing or re-typesetting scores; any paid archive or database; recordings or scores that cannot be linked publicly.
