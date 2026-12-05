# The Galaxy's "who talks to whom" reads the last 300 commits on dev from GitHub's API (assets/cc/brain.js, talk()).
# For a past moment, this answers that request from a local clone instead: the 300 commits on dev up to <until>,
# in the API's shape (sha, commit.message, commit.committer.date, html_url), as three pages of 100.
#   python3 -I commits-at.py <clone> <commit> <out-dir>
import json, subprocess, sys, os
clone, rev, out = sys.argv[1:4]
log = subprocess.run(['git', '-C', clone, 'log', '-300', '--format=%H%x1f%cI%x1f%B%x1e', rev], capture_output=True, text=True, check=True).stdout
cs = []
for e in log.split('\x1e'):
    e = e.strip('\n')
    if not e: continue
    sha, date, msg = e.split('\x1f', 2)
    cs.append({'sha': sha, 'html_url': 'https://github.com/SGit-AI/SGit-AI__Website__Web-Summit/commit/' + sha,
               'commit': {'message': msg.strip(), 'committer': {'date': date}, 'author': {'date': date}}})
os.makedirs(out, exist_ok=True)
for p in range(3): json.dump(cs[p * 100:(p + 1) * 100], open(os.path.join(out, f'commits-{p + 1}.json'), 'w'))
print(len(cs), 'commits, newest', cs[0]['commit']['committer']['date'], 'oldest', cs[-1]['commit']['committer']['date'])
