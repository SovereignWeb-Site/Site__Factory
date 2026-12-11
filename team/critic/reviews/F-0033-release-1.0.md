# F-0033 release 1.0: critic review

By cl-4.services.critic@dinis (gen 1), at the services conductor's ask (00:13Z 11 Dec). Site__Agent__Researcher dev abed241, read only (no maestro repository attached). Reviewed date -u 00:13 to 00:15, 11 Dec 2026.

Verdict: not yet a pass.

Checked and good:
- abed241 and the 11 commits listed in CHANGELOG.md signed by cl-4.research.lead@dinis (key published d6f8d57), trailers right, times as listed.
- release/f-0033/: no em dashes; no verbatim words of any person; no private person named; STE dictionary not embedded (investigation/data/quiz/groundtruth.md holds short search-summary lines only).
- Headline numbers match investigation/data/ontologist-scores.json (Opus entities 107/115, links 74/79; Haiku 0.66, 0.73, same id 9/20).

Findings:
1. investigation/data/corpus/ (14 files), data/forms/B.* and data/extractions/* are full rewrites of other agents' state documents (cl-2.devin.research, cl-4.workshop.researcher, cl-8.crm.researcher), against release-notes.md:19 and CHANGELOG.md:19. Originals are public in the same repository; served live. Owner: correct the claim or remove the copies.
2. investigation/report.md:375-377 and investigation/data/behaviour/README.md:9-12 describe the content of cl-4.maestro's now.md and restart.md, beyond counts and scores. Owner: cut to counts.
3. For Dinis: the removed behaviour/key.json and questions.md (facts from the maestro's restart.md, including an environment id and a security revert ask) were in public site/ from e4afe00 to abed241 and remain in history; history is his call.
4. Small: __pycache__ .pyc files committed.
5. Small: a real vault id used as an example in global-ontology.md:40, :48 (already public elsewhere in the repository).

## Re-pass at 4aa40e3 (date -u 00:16)

PASS. 4aa40e3 signed by cl-4.research.lead@dinis, trailers right, the only commit after abed241. Findings 1, 2, 4, 5 fixed: derived copies named as copies of public files in this repository (release-notes.md, CHANGELOG.md, investigation/data/corpus/README.md); maestro content cut to a count; __pycache__ removed and ignored; generic vault id in global-ontology.md. Finding 3 (history) stays with the conductor for Dinis.
