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
