# Refreshes team/pipeline/board.json (updated time) and the pipeline-owned request files F-0006 to F-0010
# from board.json itself. board.json is the source: edit items there (summaries only, never Dinis's words);
# request.json "words" are kept from the existing files and never copied into board.json.
# Usage, from the repository root:  NOW=$(date -u +%Y-%m-%dT%H:%MZ) python3 team/pipeline/gen/board.py
import json, os, sys
NOW = os.environ["NOW"]
P = "team/pipeline/board.json"
board = json.load(open(P)); board["updated"] = NOW
# Studio checks (team/pipeline/studio/proposal.md section 6.3): phases fixed and in order, never skipped, each pass with
# evidence; nothing past Sign-off without a sign-off record; the feedback lane holds summaries only, never words.
PH = board["phases"]; errs = []; warns = []
# Owners' status.json is the source of a deliverable's phase once it has the studio fields: mirror them into the board.
for it in board["items"]:
  r = it.get("request"); sf = f"requests/{r}/status.json"
  if not r or not os.path.exists(sf): continue
  st = json.load(open(sf))
  if "phase" not in st or r in ("F-0006", "F-0007", "F-0008", "F-0009", "F-0010"): continue
  for k in ("phase", "phase_name", "phase_history", "feedback", "flag", "phase_note"):
    if k in st: it[k] = st[k]
  # owner wins: a flag or note the owner no longer carries is cleared, not kept from the board
  for k in ("flag", "phase_note"):
    if k not in st or st[k] is None: it[k] = ""
  v = str(st.get("version", it.get("version", 1))); it["version"] = int(v.lstrip("v") or 1)
  it["phase_entered"] = st["phase_history"][-1]["at"][:16].rstrip("Z") + "Z" if st.get("phase_history") else it.get("phase_entered")
  if isinstance(it.get("flag"), list): it["flag"] = "; ".join(map(str, it["flag"]))
  it["state"] = it["phase_name"].lower()  # the phase is the state: never a stale board or legacy word
for it in board["items"]:
  if "phase" not in it:
    if not it.get("kind"): errs.append(f"{it['id']}: neither a phase nor a kind")
    continue
  n, hist = it["phase"], it.get("phase_history", [])
  if not (1 <= n <= len(PH)) or it.get("phase_name") != PH[n-1]: errs.append(f"{it['id']}: phase {n} and name {it.get('phase_name')} disagree")
  # Steps before the studio started (2026-12-05T11:50Z) were back-filled and are not held to the order; the first step
  # at or after it is the placement. From then on: stay, one forward, or back to Make from Check, Package or Sign-off
  # before sign-off passes (proposal rule 3: a change to the result goes back to Make). A version restarts at Scope.
  if not hist or hist[-1]["phase"] != n: warns.append(f"{it['id']}: phase_history does not end at phase {n} (owner to add the step)")
  live = [h for h in hist if h.get("at", "") >= "2026-12-05T11:50Z"]
  for a, c in zip(live, live[1:]):
    a, c = a["phase"], c["phase"]
    if not (c in (a, a + 1) or (c == 3 and a in (4, 5, 6)) or (c == 2 and a == 8)): errs.append(f"{it['id']}: phase {a} to {c} skips or goes back (only Check to Make may go back)")
  for h in hist:
    if not (h.get("at") and h.get("by") and h.get("evidence")): errs.append(f"{it['id']}: a phase step without at, by and evidence")
  if n > 6 and not (it.get("request") and os.path.exists(f"requests/{it['request']}/sign-off.json")) and not it.get("sign_off_source"):
    errs.append(f"{it['id']}: past Sign-off with no sign-off record")
  for fb in it.get("feedback", []):
    if any("words" in k for k in fb): errs.append(f"{it['id']}: feedback item {fb.get('n')} has a words field (summaries only)")
if warns: print("\n".join("warning: " + w for w in warns))
if errs: print("\n".join(errs)); sys.exit(1)
with open(P, "w") as f: json.dump(board, f, indent=2, ensure_ascii=False); f.write("\n")
MINE = ("F-0006", "F-0007", "F-0008", "F-0009", "F-0010")
for it in board["items"]:
  r = it.get("request")
  if r not in MINE: continue
  d = f"requests/{r}"
  rq = json.load(open(f"{d}/request.json")); st = json.load(open(f"{d}/status.json"))
  rq.update(title=it["title"], source=it["source"], input=it["made"], owner=it["owner"], owner_session=it["owner_session"],
            conductor=it["conductor"], status=it["state"], updated=NOW)
  st.update(state=it["state"], who=it["owner"], conductor=it["conductor"], missing=it["missing"], next=it["next"],
            next_who=it["next_who"], needs_dinis=it["needs_dinis"], updated=NOW)
  st.update({k: it[k] for k in ("phase", "phase_name", "flag", "version", "phase_history", "feedback") if k in it})
  for n, o in (("request.json", rq), ("status.json", st)):
    with open(f"{d}/{n}", "w") as f: json.dump(o, f, indent=2, ensure_ascii=False); f.write("\n")
print(len(board["items"]), "items")
