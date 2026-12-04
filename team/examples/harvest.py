# Level 1 harvest: every commit the estate made on one day, from the repositories given on stdin (owner/name, one per line).
# Usage, from the repository root:  python3 team/examples/harvest.py 2026-12-04 /tmp/workdir < repos.txt
# Writes team/examples/harvest/<date>.json. Reads only public git history; no API keys.
import json, os, subprocess, sys
day, work = sys.argv[1], sys.argv[2]
os.makedirs(work, exist_ok=True)
since, until = f"{day}T00:00:00Z", f"{day}T23:59:59Z"
out = {"day": day, "how": "git clone --bare --shallow-since of each repository pushed that day; unique commits on any branch between 00:00Z and 23:59Z by committer date", "repos": []}
for line in sys.stdin:
    r = line.strip()
    if not r: continue
    d = os.path.join(work, r.replace("/", "__"))
    try:
        if not os.path.isdir(d):
            subprocess.run(["git", "clone", "-q", "--bare", f"--shallow-since={since}", "--no-single-branch", f"https://github.com/{r}", d], timeout=120, capture_output=True)
        else:
            subprocess.run(["git", "-C", d, "fetch", "-q", "--all"], timeout=120, capture_output=True)
    except subprocess.TimeoutExpired:
        out.setdefault("skipped", []).append({"repo": r, "why": "clone or fetch took over 120 s"}); continue
    log = subprocess.run(["git", "-C", d, "log", "--all", f"--since={since}", f"--until={until}", "--format=%h%x09%cI%x09%s"], capture_output=True, text=True).stdout
    seen, commits = set(), []
    for l in log.splitlines():
        h, t, s = l.split("\t", 2)
        if h in seen: continue
        seen.add(h); commits.append({"commit": h, "at": t, "subject": s})
    commits.sort(key=lambda c: c["at"])
    if commits: out["repos"].append({"repo": r, "commits": len(commits), "log": commits})
withheld = {l.strip() for l in open("team/examples/withheld.txt") if l.strip() and not l.startswith("#")}
import re
tokens = set()
for w in withheld:
    last = w.split("__")[-1]
    tokens.add(last.replace("-", "[- ]?"))
    tokens.update(t for t in last.split("-") if len(t) > 3 and t not in {"Site", "Folk", "Market", "Cheese", "Heritage", "Evolution"})
name_re = re.compile(r"\b(" + "|".join(sorted(tokens, key=len, reverse=True)) + r")\b", re.I)
n = 0
for x in out["repos"]:
    for c in x["log"]:
        c["subject"] = name_re.sub("[withheld]", c["subject"])
    if x["repo"] in withheld:
        n += 1; x["repo"] = f"withheld {n} (needs consent)"; x["log"] = []
out["repos"].sort(key=lambda x: -x["commits"])
out["total_commits"] = sum(x["commits"] for x in out["repos"])
json.dump(out, open(f"team/examples/harvest/{day}.json", "w"), indent=1, ensure_ascii=False)
print(f"{day}: {len(out['repos'])} repositories, {out['total_commits']} commits")
