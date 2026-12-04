#!/usr/bin/env python3
"""F-0004: make AI infographics of proposition 1 with image models through OpenRouter.

Usage:  python3 make.py <prompt-id> <model> [<run-label>]
  prompt-id: one of the files in prompts/ without .txt (for example 1-services)
  model:     an OpenRouter model id (for example google/gemini-3-pro-image-preview)

Reads OPEN_ROUTER_KEY only from the environment; never prints, logs or writes it.
Writes, under outputs/<prompt-id>__<model-slug>__<run-label>/:
  request.json   the exact request body sent (no key)
  response.json  the response with image data replaced by file names
  image-N.<ext>  each image returned
Standard library only.
"""
import base64, json, os, sys, time, urllib.request, datetime

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = "https://openrouter.ai/api/v1/chat/completions"


def main():
    pid, model = sys.argv[1], sys.argv[2]
    label = sys.argv[3] if len(sys.argv) > 3 else "r1"
    key = os.environ.get("OPEN_ROUTER_KEY")
    if not key:
        sys.exit("OPEN_ROUTER_KEY is not set in the environment")
    prompt = open(os.path.join(HERE, "prompts", pid + ".txt"), encoding="utf-8").read()
    body = {
        "model": model,
        "messages": [{"role": "user", "content": prompt}],
        "modalities": ["image", "text"],
        "usage": {"include": True},
    }
    out = os.path.join(HERE, "outputs", f"{pid}__{model.replace('/', '_')}__{label}")
    os.makedirs(out, exist_ok=True)
    started = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    json.dump({"url": URL, "started": started, "body": body}, open(os.path.join(out, "request.json"), "w"), indent=2)
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={
        "Authorization": "Bearer " + key, "Content-Type": "application/json",
        "X-Title": "Sovereign Web Factory F-0004"})
    t0 = time.time()
    with urllib.request.urlopen(req, timeout=600) as r:
        resp = json.load(r)
    secs = round(time.time() - t0, 1)
    n = 0
    for ch in resp.get("choices", []):
        for img in ch.get("message", {}).get("images", []) or []:
            u = img.get("image_url", {}).get("url", "")
            if u.startswith("data:"):
                head, data = u.split(",", 1)
                ext = head.split("/")[1].split(";")[0].replace("jpeg", "jpg")
                n += 1
                name = f"image-{n}.{ext}"
                open(os.path.join(out, name), "wb").write(base64.b64decode(data))
                img["image_url"]["url"] = name
    resp["_seconds"] = secs
    json.dump(resp, open(os.path.join(out, "response.json"), "w"), indent=2)
    u = resp.get("usage", {})
    print(json.dumps({"out": os.path.relpath(out, HERE), "images": n, "seconds": secs,
                      "prompt_tokens": u.get("prompt_tokens"), "completion_tokens": u.get("completion_tokens"),
                      "cost": u.get("cost")}))


if __name__ == "__main__":
    main()
