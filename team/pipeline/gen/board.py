# Refreshes team/pipeline/board.json (updated time) and the pipeline-owned request files F-0006 to F-0010
# from board.json itself. board.json is the source: edit items there (summaries only, never Dinis's words);
# request.json "words" are kept from the existing files and never copied into board.json.
# Usage, from the repository root:  NOW=$(date -u +%Y-%m-%dT%H:%MZ) python3 team/pipeline/gen/board.py
import json, os
NOW = os.environ["NOW"]
P = "team/pipeline/board.json"
board = json.load(open(P)); board["updated"] = NOW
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
  for n, o in (("request.json", rq), ("status.json", st)):
    with open(f"{d}/{n}", "w") as f: json.dump(o, f, indent=2, ensure_ascii=False); f.write("\n")
print(len(board["items"]), "items")
