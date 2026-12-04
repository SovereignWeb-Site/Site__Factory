# Replicate F-0002

Anyone with an OpenRouter key can make these again.

## Needs

- Python 3 (standard library only).
- An OpenRouter API key in the environment as `OPEN_ROUTER_KEY`. The script reads it from there and never prints or writes it.

## Steps

From this folder (requests/F-0002/delivery/):

```
export OPEN_ROUTER_KEY=...        # your own key; do not commit it
for p in 1-services 2-workflow 3-vault; do
  python3 make.py $p google/gemini-3-pro-image-preview r1
  python3 make.py $p openai/gpt-5.4-image-2 r1
done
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

- prompts/: the three prompts, verbatim.
- make.py: the script.
- outputs/: every run, including rejected ones (REJECTED.txt).
- final/: chosen images and SVGs.
- usage.json: tokens and cost per run, total.
- checks.md, flow.md: what was checked, what was done.
