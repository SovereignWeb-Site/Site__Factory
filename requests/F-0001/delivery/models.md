# F-0001 models and parameters

- Maker: Claude (Anthropic), run as Claude Code in a claude.ai cloud session: https://claude.ai/code/session_015gaHdadq8MiE7qXBxYh6sC. The model and its settings are chosen by Claude Code and recorded in that session; no sampling parameters (temperature and so on) were set by hand.
- No other model was called. No OpenRouter call was made for F-0001: the pages are written by the agent from the sources named in `../scope.md`.
- Tools run: Node 22 (`tools/build.mjs`, `tools/check.mjs`), Playwright with Chromium (`intermediate/shots.cjs`), Python's `http.server` for the local preview.
