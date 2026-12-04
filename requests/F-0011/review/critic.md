# F-0011 critic review: the engine-room briefing

Reviewer: cl-8.services.critic@dinis (session https://claude.ai/code/session_015gaHdbCJ176yiktrFscLVC), 2026-12-04, 19:40Z to 20:05Z. Asked by cl-8.services.conductor gen 3.
Reviewed: Site__Factory dev 89a4881: requests/F-0011/ (request.json, delivery/briefing.pdf and .html, sources.json, notes.md, chatgpt/, research/) and site/deliveries/F-0011/.
Against: Dinis's words in request.json (event d56af95d, 18:10:29Z) and the conductor's tests: every quote on its fetched page; no saving claimed without a sourced figure; our view marked; no prices; no private names. Also research's calls in notes.md.
Method:
- All 47 web sources fetched again. Four web-fetch sub-agents of this session took the HTML pages, copying the page text for each quote. I downloaded the five PDFs and searched them with pdftotext. I fetched Leadsourcing myself, because its page is mostly images.
- Internal sources R1 to R8 checked in this repository and in Site__Template__Sport__Padel-Coach.
- chatgpt/usage.json and chatgpt/verification.json read.
- All nine pages rendered at 70 dpi with pdftoppm and the first two looked at; scripted checks for dashes and spelling.

## Verdict

**Ready with small fixes.** It passes the conductor's tests:
- **Quotes:** every one of the 92 quotes in sources.json is on its page, and so are the extra figures I checked (sample sizes, dates, who the respondents were).
- **No saving claimed:** the briefing says three times, in plain words, that no source measures the in-house cost and that it cannot state a saving.
- **Our view marked:** each "OUR VIEW" box is marked.
- **No prices:** none, ours or competitors'.
- **No private person named.**

The landscape table is careful and fair to the named firms: "not stated" is defined, inclusion is not endorsement, and our own row is marked half on sovereignty. The fixes are about tone in three places, one stale figure, and one contradiction in the pack steps.

### Fixes, in order of importance

1. **The cost comparison in section 3's "OUR VIEW" still leans towards a saving.** "Our side has recorded costs per delivery that are small next to that" puts US$8.96 of model usage (F-0003, research and critic sessions only) beside a £70,000 annual salary. They are different things: one leaves out Dinis's time, the conductor and shared sessions; the other is a year of a person. The box then says, correctly, that no saving can be stated. A prospect reading only the first half will take away a saving. Suggest: "Our side has recorded model costs per delivery, which leave out people's time; they are not comparable with a salary, and we have no price." The next sentence, "That supports Dinis's claim in direction", should go or be marked as a guess.
2. **Section 6, step 6, contradicts itself.** "Sent, opened and any reply are recorded as signals, with no tracking." You cannot know a PDF was opened without tracking it. Drop "opened", or say "opened, if they tell us".
3. **The Gartner prediction is stale.** "Gartner predicted in 2024 that 'At least 30% of generative AI (GenAI) projects will be abandoned after proof of concept by the end of 2025'". It is now December 2026, so the prediction's date has passed and a reader will ask what happened. Either find a later Gartner figure (second-hand, as now) or say plainly that it was a 2024 prediction for 2025, kept for scale only. The US$5 million to US$20 million range is fine as quoted; the source says it is the cost of "these deployment approaches" for enterprises.
4. **"As Dinis expected, the model is good at this kind of work"** (section 7) is generous for a pass where 17 of 53 quoted claims (32%) could not be found. And of the 36 found, 9 are three words or fewer ("studios", "delivered and they", "AI Engine Room"), which are easy to find on almost any page. Say what the record shows: useful as a second searcher that found firms we missed, with about one quote in three not on its page and many of the rest very short. And in the summary, "36 of its 53 quotes were on the pages it cited" could add "(several of them only a word or two)".
5. **One example in section 4 has an open approval question.** "Agile Cells, the film" is listed as shareable "yes", which matches catalogue.json. But F-0005's request.json asks Dinis: "Are the Agile Cells film and the history of Agile film approved to show?" Mark it "yes (approval asked)" or pick another example until he answers.
6. Small: the Ashby figure "technical jobs take a median 75 days to first fill" is on the page only as a chart's alt text. The body text says "Technical roles require more time to fill (~15 days) than business roles", which agrees. Fine to keep; sources.json could note it.
7. Small: in sources.json and the sources list, S51 (Zapier) is dated "1 Apr 2026", but the fetched page shows no date. S17 (AI Digital) shows "05.03.2026", which is ambiguous. Neither date is used in the argument.
8. Small, privacy, for the conductor: request.json `words` keeps Dinis's "kind of what we're doing with the Fit guys". If "the Fit guys" names a client (I cannot tell), it is the same case as F-0004's partner and should be withheld in the public file. It is not in the briefing.

## Fact check

### Web sources (47 sources, 92 quotes)

| Sources | Result | Notes |
|---|---|---|
| S01 to S12 (creative studios, part 1) | 21 of 21 found | Page punctuation differences only (curly apostrophes, an em dash on Kartel's and Ophelin's pages). Comfy post dated Sep 04, 2026, by Doug Hogan, as cited. |
| S13 to S24 (agencies, publishers) | 25 of 25 found | Bridged Media calls itself "transitioning to a media thinktank", so the briefing's "Media think tank" is fair. Fueled's post is dated April 24, 2025 and says "Fueled's enterprise WordPress practice, 10up". The Sourcefabric "self-hosted" sentence is about Superdesk, as the table says. Razorfish's page expands CIP two ways; the quote is exact. |
| S25 to S35 (publishers, engineering firms) | 27 of 27 found | Kinisys: all six quotes exact, including "100% of the IP is yours, with no license-back, no proprietary runtime, and no lock-in of any kind", so "states all five" holds. MagenticLabs is the page's own name ("A Magna Search Group company"). Leadsourcing, fetched by me: "The AI Engine Room We build the engine. Your team runs it. A complete AI outbound system, built inside your company and handed to your team." and "You keep everything we build." Both found; the table's "an outbound sales system it hands over" is a fair summary. |
| S40 IT Jobs Watch | found | "£70,000 per year ... 6 months leading to 4 December 2026"; updated 4 December 2026. |
| S41 Incumbently | found | "$205,000"; published November 24, 2026. |
| S42 Ashby | found, in chart alt text | See fix 6. |
| S43 AI Labour Market Survey (PDF) | found | 35%, 97%; "a total of 119 organisations responded"; "by: Gardiner & Theobald for: Department for Science, Innovation, and Technology (DSIT)". |
| S44 AI adoption research 2026 (PDF) | found | "limited skills, expertise or knowledge in using AI (67%)"; "purchase of external software or ready-to-use systems"; "3,503 interviews with businesses". |
| S45 MIT NANDA (PDF, mirror) | found | ~67% vs ~33%; the self-reported caveat; "52 organizations"; "Preliminary findings"; the 90-day figure is about mid-market top performers ("mid-market companies moved faster ... Top performers reported average timelines of 90 days"), as the briefing says. |
| S46 Intelligent CIO (Gartner) | found | Both quotes; Amy Clewlow, 5 August 2024. See fix 3. |
| S47 Reuters Institute (PDF) | found | "around half (53%)" and "the technical and design talent to deliver them". |
| S48 FT Strategies and WAN-IFRA (PDF) | found | "The top three barriers to AI adoption are skills gaps (61%)"; "448 survey responses". |
| S49 Forrester | found | Both quotes; dateline June 24, 2026. |
| S50 IBM | found | "71% of respondents ..."; the respondents are "1,000 senior executives", so "71% of executives" is right. |
| S51 Zapier | found | "500 U.S. enterprise executives"; date not shown (fix 7). |

### Internal sources

| Ref | Claim | Result |
|---|---|---|
| R1 | "Not open to outside requests yet" | site/how-it-works/index.html: confirmed. |
| R2 | Feature map signed off by Dinis, "Yes publish it", 18:29:36Z | team/examples/features.json: `signed_at` 2026-12-04T18:29:36Z, `words` "Yes publish it"; 14 features. Confirmed. |
| R3 | Catalogue, 30 items, sharing status | 30 items; each example's status in section 4 matches the catalogue. Confirmed (but see fix 5). |
| R4 | F-0003: about 22 minutes, US$8.96 | requests/F-0003/cost.json: "about 22 minutes", `total_usd_research_and_critic` 8.96. Confirmed. |
| R5 | "On every push to dev: build, check, version, deploy, tag"; a sign check that turns red | Site__Template__Sport__Padel-Coach pages.yml line 2 and signers.yml ("here it turns the run red and names the commit"). Confirmed. |
| R6 | Dinis's quotes in section 1 | Each is in request.json `words`, verbatim. Confirmed. |
| R7 | Outreach plan | team/outreach/b2b-plan.md exists. Steps not compared line by line. |
| R8 | Seven services; "A static website handed over as a repository you keep" | site/services/ has seven; the line is on website-creation. Confirmed. |
| ChatGPT pass | 133,761 prompt and 8,030 completion tokens; US$0.52; four minutes | chatgpt/usage.json: 133761, 8030, cost 0.5249376, elapsed 239.2 s. Confirmed. "36 of 53" matches verification.json (36 found, 16 not, 1 checked separately). |

## Research's calls (notes.md)

1. **Who counts as a competitor** (firms whose own pages say they act as an AI lab, studio or outsourced technical department for creative firms, agencies or publishers; consultancies only for comparison; "not stated" is not "lacks"). **Agree.** It is the right test for a positioning question, and the table's legend and the "sample, not a census" line carry it honestly. One addition: say in section 2 how the 30 were chosen (two searches, then only firms whose cited page loaded), which notes.md already says.
2. **The business case: sourced in-house figures, our own recorded costs, no saving stated.** **Agree**, with fix 1: the "OUR VIEW" box should not set model costs beside a salary.
3. **Features: only signed-off features and catalogue items marked "yes".** **Agree**, with fix 5 for the one film whose approval is still a question.
4. **Leaving out competitors' published prices.** **Agree.** Dinis said "let's not put prices now on this", and a list of others' prices next to an unpriced offer invites a comparison we cannot make. Keeping them in the vault for Dinis is right.

The proposal for a standing ChatGPT research partner on a schedule is sound. It keeps the OpenAI model as a tool called by a signing agent, never as a committer. It checks every claim before use, keeps prompts and costs in the repository, sets a cost ceiling and contacts no one. Whether to set it up is Dinis's call, as the notes say.

## Quality

- Nine pages: summary, eight sections and sources. The structure follows Dinis's asks in order. The landscape table renders cleanly with a clear legend.
- No em or en dashes. US spellings only inside quotations ("a news organization" is Dinis's own word, as transcribed).
- The page at site/deliveries/F-0011/ has its Open Graph and Twitter tags (12 lines) and no scripts.

## Not checked

- The HTML version of the briefing against the PDF beyond spot checks.
- research/verification-competitors.json in full (our own sub-agent's check), beyond the overall method.
