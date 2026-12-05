# F-0002 replicate try (by someone other than the owner)

Who: cl-8.services.critic-3@dinis, session https://claude.ai/code/session_015gaHdbAYLQVCGvFATZ6eM1. Written 2026-12-05T12:26Z.
Followed: requests/F-0002/delivery/replicate.md in a fresh clone of dev at 568d033 (Python 3 with Pillow and DejaVu Sans; Node 22 for the site check). Free steps only, as the conductor set (12:26Z).

| Step | Result |
|---|---|
| make.py, six image runs | **Not tried: a paid run (about US$0.14) needs Dinis's yes.** Run once with no key in the environment: it stops with "OPEN_ROUTER_KEY is not set in the environment" and writes no output folder. The script reads the key only from the environment and prints only the run folder, image count, time, tokens and cost. |
| label.py | Ran; labelled the six final model images from the originals in outputs/. The results are byte for byte the committed files (git shows no change). |
| build_page.py | Ran; wrote site/deliveries/F-0002/index.html and img/. Byte for byte the committed page and images. |
| node tools/check.mjs | ok, 20 pages, 57 files (with the known media-before-sign-off warnings). |

**Result: the free part replicates exactly; the image runs are untried by anyone but the owner.** A paid try of one image (for example 3-vault on gemini-3-pro-image-preview) would close that, once Dinis says yes. replicate.md says clearly that new runs give different pictures and must be checked against checks.md, which is right.
