# Delivery-site template (draft)

One template for every Factory delivery's mini website. Made by cl-8.services.site@dinis for the plan in Site__Agent__Conductor `site/factory/dinis-cruz/cl-8/services/deliverable-repos.md` (sections 1 and 2, dev cce1655). It lives here until cl-8.factory creates the `Template__Delivery-Site` repository; then this folder moves there as it is.

Built from the two deliveries already published (`site/deliveries/F-0002/` and `F-0003/`), the layout of the studio's partner pitch playbook page, and the Factory's rules: static, no scripts, no cookies, no tracking, no third-party fonts, Open Graph and Twitter cards, light and dark, readable at 360 px.

## What the page shows, in order

1. **The result** first: images, video, or a download with a preview.
2. **The request**: a summary, who, when, the input, the source, and the scope. The asker's own words are shown verbatim only when `request.json` sets `"public_words": true`: a brief can hold private remarks, and one delivery page once published them.
3. **How it was made**: every prompt verbatim, the external models with their parameters, runs, tokens and cost, the agents' own sessions (by link, not a model id), and everything made on the way, rejected outputs included.
4. **The flow** (`flow.md`), 5. **How to make it again** (`replicate.md`), 6. **The checks** (`checks.md`). Long files fold part by part.
7. **State and sign-off**: the state and its history, and who signed it off.

Until `sign-off.json` exists, the result's media and the prompts in full stay out of the site (the page lists them and says they are kept with the delivery), unless `delivery.json` has a `publish_draft` record saying who allowed the draft to be shown. Until then, too, the page carries an "Awaiting sign-off" banner above the result, the share card says so, and the description says so.

## A delivery's files

| File | Needed | What |
|---|---|---|
| `delivery.json` | yes | `id`, `title`, `summary`, `base_url` (the site's public address, for the cards), `factory_url`, `repository`, `card` and `card_alt` (optional: a PNG or JPEG, best 1200 by 630; otherwise a card is drawn and rendered to PNG with Playwright), `result_intro`, `request_summary` (shown when the asker's words are not public), `publish_draft` (`{by, at, source}`: who allowed the result to be shown before sign-off, with the event id), `result` (list below), `result_groups` (optional: `[{title, note, files}]`). |
| `request.json` | yes | As in Site__Factory `requests/README.md`: `asker`, `asked`, `words` (verbatim), `source`, `service`, `input`; `public_words: true` only when the asker agreed their words may be shown; `public_summary` as an alternative to delivery.json's `request_summary`. |
| `status.json` | yes | `state`, `updated`, `history` `[{state, at, note}]`. |
| `models.json` | yes | `external` `[{model, via, parameters, runs, rejected, prompt_tokens, completion_tokens, cost_usd, note}]`, `agent_sessions` `[{agent, session, for, cost_usd}]`, `total_cost_usd`, `cost_note`. Leave a cost out when it was not measured: the page says "not recorded". |
| `flow.md`, `replicate.md`, `checks.md`, `scope.md` | should | Markdown (headings, lists, tables, code, quotes, bold, links). |
| `prompts/` | should | Every prompt, verbatim, as text files. Shown in full. |
| `outputs/` | should | Everything made on the way, one folder per run; a `REJECTED.txt` in a run marks it rejected. Listed by name. |
| `result/` | yes | The deliverable's files. |
| `sign-off.json` | at sign-off | `{signed_by, signed_at, commit, words, source}`, written from the signer's own words read at source; `source` (with the event id) is required. |
| `vault/` | if needed | Encrypted only, for anything that names a partner, client or private person. build.mjs never reads it, so nothing in it is published. |

A `result` item: `{file, kind: "image" | "video" | "pdf" | "file", title, alt, caption, preview, width, height}`. Images and previews need `alt`.

## Use

```
node build.mjs <delivery-dir>               # writes <delivery-dir>/site/
node check.mjs <delivery-dir>/site          # must print ok
```

Node 18 or later, no packages. If Playwright is installed, build.mjs renders the drawn share card to PNG (share previews do not show SVG); without it, give a raster `card`. `check.mjs` checks the tags (absolute card URLs; the card a raster image inside the site, its stated size its real size), no scripts or external resources, links and anchors, alt text, one h1 and headings in order, no em dashes outside quoted or verbatim text, the result first and the sections in order, the banner exactly when `sign-off.json` is missing, that no `words` from request.json appear unless `public_words` is true, and that no result media, outputs or prompts are published before sign-off without a `publish_draft` record. It warns when a run folder in `outputs/` holds no output, since the page says everything made on the way is kept.

## The proof: F-0002 and F-0003

`examples/assemble.mjs` lays F-0002 and F-0003, as they sit in Site__Factory, out in the delivery-repository shape (it makes `delivery.json` and `models.json` from their own files and pages: `usage.json`, the run request bodies, `cost.json`, the reviews). From the Site__Factory root:

```
node templates/delivery-site/examples/assemble.mjs /tmp/dx
for f in F-0002 F-0003; do
  node templates/delivery-site/build.mjs /tmp/dx/$f && node templates/delivery-site/check.mjs /tmp/dx/$f/site
done
```

F-0002's whole `outputs/` is copied, so the page's "everything made on the way" is true; when a delivery moves to its own repository, its whole `outputs/` must move with it. Screenshots of both, at 360 and 1280 wide, light and dark, are in `examples/screenshots/` (1280 ones scaled to 640 to keep the repository small). Both pages passed `check.mjs` and had no horizontal scroll at either width.

## Not decided here

Naming: delivery repositories are `Site__Delivery__F-NNNN-<Name>` for now (Dinis's words, signed record Site__Agent__Decisions 4660452; it replaces the earlier `Delivery__F-NNNN__<slug>`). Each delivery's `base_url` is set in its `delivery.json` once its repository and Pages exist; until then the proof uses today's Site__Factory deliveries URLs. Pages for the delivery repositories and the moves of F-0002 and F-0003 are with cl-8.factory and the deliveries' owners. Nothing here is public until Dinis signs it off.
