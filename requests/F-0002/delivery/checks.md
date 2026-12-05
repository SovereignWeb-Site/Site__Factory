# F-0002 checks

Every generated image was read by eye by cl-8.services.infographic@dinis against the exact text in its prompt and against the sources (README.md, requests/README.md, site/index.html). Checked: spelling of every word, that every item is present once, no invented words, numbers, prices, logos or people.

| Run | Image | Spelling | Facts | Verdict |
|---|---|---|---|---|
| 1-services, google/gemini-3-pro-image-preview r1 | yes | all correct, including "Behaviour" | seven services, beta, no price, vault | **accepted** (final) |
| 2-workflow, google/gemini-3-pro-image-preview r1 | yes | all correct | six steps in the right order, lines as prompted | **accepted** (final) |
| 3-vault, google/gemini-3-pro-image-preview r1 | yes | all correct | five vault contents | **accepted** (final) |
| 1-services, openai/gpt-5.4-image-2 r1 | yes | all correct | correct | **accepted** as an alternative; square (1024x1024), not the 16:9 asked for |
| 2-workflow, openai/gpt-5.4-image-2 r1 | yes | all correct | correct | **accepted** as an alternative; square |
| 3-vault, openai/gpt-5.4-image-2 r1 | yes | all correct | correct; it numbered the five items, which the prompt did list as 1 to 5 | **accepted** as an alternative; square |
| 1-services, 2-workflow, 3-vault, openai/gpt-5-image r1 and r2 | no | - | - | **rejected**: no image returned, finish_reason "error", twice each. Charged cost 0 as reported. Kept in outputs/ with REJECTED.txt |

None were dropped for spelling or wrong facts. The six failed gpt-5-image runs are the rejected outputs.

Icons are the models' own choice and carry no claims. Hand-written SVGs (final/*.svg) were rendered in light and dark with Chromium and checked by eye: text readable in both, nothing clipped.

The SVGs carry two lines not in the model images, both from the sources: "Static site: no cookies, no tracking." (README.md, site/index.html) and "Dinis Cruz signs off deliveries. Internal requests only for now." (requests/README.md).

## 5 Dec 2026: the workflow, from six steps to eight phases

The Factory adopted eight phases (signed record Site__Agent__Decisions 4660452; listed on site/index.html). The workflow infographic was remade; the six-step versions are kept, marked superseded (outputs/*/SUPERSEDED.txt, final/superseded/).

| Run | Image | Spelling | Facts | Verdict |
|---|---|---|---|---|
| 2-workflow-8, google/gemini-3-pro-image-preview r1 | yes | all correct | **wrong**: the arrow from 4 Check leads to 8 Wrap-up, while the second row reads 5 to 8; it shows a wrong order | **rejected** (REJECTED.txt); prompt made clearer as 2-workflow-8b |
| 2-workflow-8b, google/gemini-3-pro-image-preview r1 | yes | all correct | eight phases in order, 4 leads to 5, lines as prompted | **accepted** (final) |
| 2-workflow-8, openai/gpt-5.4-image-2 r1 | yes | all correct | eight phases in order, 4 leads to 5 | **accepted** as an alternative; square again |
| 2-workflow (six steps), both models, 4 Dec | yes | correct when made | out of date | **superseded** |

The hand-written SVG (final/2-workflow.svg) was rewritten for the eight phases, its lines taken from site/index.html; its footer line ("Forward only, one phase at a time") is from team/pipeline/studio/proposal.md, section 1, rules. Rendered light and dark with Chromium and checked by eye: text readable, nothing clipped, the connector from 4 to 5 clear of text.
