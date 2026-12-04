import json, os, sys, time, urllib.request
prompt_path, out_path, model = sys.argv[1], sys.argv[2], sys.argv[3]
prompt = open(prompt_path).read()
body = {"model": model, "messages": [{"role": "user", "content": prompt}],
        "plugins": [{"id": "web", "max_results": 10}], "usage": {"include": True}}
req = urllib.request.Request("https://openrouter.ai/api/v1/chat/completions", data=json.dumps(body).encode(),
      headers={"Authorization": "Bearer " + os.environ["OPEN_ROUTER_KEY"], "Content-Type": "application/json",
               "X-Title": "Site__Factory F-0011"})
t0 = time.time()
resp = json.load(urllib.request.urlopen(req, timeout=900))
resp["_elapsed_s"] = round(time.time() - t0, 1)
json.dump({"request": body, "response": resp}, open(out_path, "w"), indent=2)
print("ok", resp.get("model"), resp.get("usage"))
