# Downloads and decrypts an SG/Send transfer from its friendly token, read from stdin (never argv). Method: Site__Agent__Maestro account-b/guidance/2026-12-04-sgsend-download.md.
# Usage: echo TOKEN | python3 -I src/sgsend_get.py OUTDIR
import sys,hashlib,json,struct,urllib.request,os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
tok=sys.stdin.readline().strip(); out=sys.argv[1]; B="https://dev.send.sgraph.ai"
tid=hashlib.sha256(tok.encode()).hexdigest()[:12]
def get(u):
    with urllib.request.urlopen(u,timeout=300) as r: return r.read()
info=json.loads(get(f"{B}/api/transfers/info/{tid}")); print("info:",{k:v for k,v in info.items() if k in('file_size_bytes','content_type_hint','status','size','created_at')})
try: data=get(f"{B}/api/transfers/download/{tid}")
except urllib.error.HTTPError as e:
    if e.code!=413: raise
    data=get(json.loads(get(f"{B}/api/presigned/download-url/{tid}"))["download_url"])
key=hashlib.pbkdf2_hmac('sha256',tok.encode(),b"sgraph-send-v1",600000,32)
pt=AESGCM(key).decrypt(data[:12],data[12:],None); name="file.bin"
if pt[:6]==b"SGMETA":
    n=struct.unpack(">I",pt[6:10])[0]; meta=json.loads(pt[10:10+n]); pt=pt[10+n:]; name=os.path.basename(meta.get("filename",name)); print("meta:",meta)
open(os.path.join(out,name),"wb").write(pt); print("saved",name,len(pt))
