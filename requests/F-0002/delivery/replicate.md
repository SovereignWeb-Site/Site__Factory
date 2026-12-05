# Replicate F-0002

Anyone with an OpenRouter key can make these again.

## Needs

- Python 3 (standard library only).
- An OpenRouter API key in the environment as `OPEN_ROUTER_KEY`. The script reads it from there and never prints or writes it.

## Steps

From this folder (requests/F-0002/delivery/):

```
export OPEN_ROUTER_KEY=...        # your own key; do not commit it
python3 make.py 1-services   google/gemini-3-pro-image-preview r1
python3 make.py 2-workflow-8b google/gemini-3-pro-image-preview r1
python3 make.py 3-vault      google/gemini-3-pro-image-preview r1
python3 make.py 1-services   openai/gpt-5.4-image-2 r1
python3 make.py 2-workflow-8 openai/gpt-5.4-image-2 r1
python3 make.py 3-vault      openai/gpt-5.4-image-2 r1
python3 label.py              # stamps the "Made by AI" label on the final copies
python3 build_page.py         # rebuilds site/deliveries/F-0002/ (page and img/) from this folder
```

Each run writes `outputs/<prompt>__<model>__<label>/` with `request.json` (the exact body sent), `response.json` (images replaced by file names, usage kept) and `image-N.*`. A run prints its token counts and cost as OpenRouter reports them.

## Parameters

Sent to `https://openrouter.ai/api/v1/chat/completions`:

```
{"model": "<model id>",
 "messages": [{"role": "user", "content": "<prompt file, verbatim>"}],
 "modalities": ["image", "text"],
 "usage": {"include": true}}
```

No temperature, seed, size or other parameters were set: model defaults. Image models are not deterministic, so new runs give different pictures. Check each for spelling and facts against the prompt (checks.md) before using it.

## The hand-written SVGs

final/*.svg were written by hand by cl-8.services.infographic@dinis in its own Claude session (https://claude.ai/code/session_015gaHdb2Xcny12F5bHcfvXy), from the same source text. That session also wrote the prompts, make.py and the checks. They need nothing to rebuild; edit the text in them directly.

## Files

- prompts/: every prompt, verbatim (2-workflow is the six-step prompt of 4 Dec, superseded; 2-workflow-8 and 2-workflow-8b the eight-phase ones).
- make.py: the script that calls the models.
- label.py: stamps the "Made by AI (model)" label on the final model images (free, no model call).
- build_page.py: rebuilds the delivery page from these files.
- outputs/: every run, including rejected ones (REJECTED.txt).
- final/: chosen images and SVGs.
- usage.json: tokens and cost per run, total.
- checks.md, flow.md: what was checked, what was done.
