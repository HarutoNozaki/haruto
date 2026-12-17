import json, sys, urllib.request, os
def call(model, payload, timeout=900):
    req = urllib.request.Request("https://fal.run/"+model, data=json.dumps(payload).encode(),
        headers={"Authorization":"Key dummy","Content-Type":"application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read())
def dl(url, path):
    urllib.request.urlretrieve(url, path); return path
if __name__ == "__main__":
    model, payload, out = sys.argv[1], json.loads(sys.argv[2]), sys.argv[3]
    res = call(model, payload)
    url = (res.get("images") or [{}])[0].get("url") or res.get("video",{}).get("url") or res.get("audio",{}).get("url") or res.get("audio_file",{}).get("url")
    if not url: print(json.dumps(res)[:1000]); sys.exit(1)
    dl(url, out); print(url)
