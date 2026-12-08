import sys; sys.path.insert(0,'.')
import align
from seg import *
SP='/tmp/claude-0/s/535252526508/scratchpad/'
rf=feats(cv2.imread(D%220))
fr=[]
for i in range(1,995,6):
    im=cv2.imread(D%i); k2,d2=feats(im); k1,d1=rf
    ms=[m for m,n in align.bf.knnMatch(d2,d1,k=2) if m.distance<0.75*n.distance]
    if len(ms)<25: print('skip',i,len(ms)); continue
    src=np.float32([k2[m.queryIdx].pt for m in ms]); dst=np.float32([k1[m.trainIdx].pt for m in ms])
    H,inl=cv2.findHomography(src,dst,cv2.RANSAC,2.0)
    if H is None or inl.sum()<25: print('skip',i); continue
    w=cv2.warpPerspective(im,H,(W_,H_),borderMode=cv2.BORDER_CONSTANT,borderValue=(0,0,0))
    fr.append(w)
fr=np.stack(fr); print(len(fr)); np.save(SP+'pool.npy',fr)
def med(fr):
    G=np.zeros((H_,W_,3),np.float32)
    for y in range(0,H_,100):
        b=fr[:,y:y+100].astype(np.float32); b[b.sum(3)==0]=np.nan
        G[y:y+100]=np.nan_to_num(np.nanmedian(b,axis=0))
    return G
G0=med(fr)
for k in range(len(fr)):
    f=fr[k,:430].reshape(-1,3).astype(np.float32); ok=f.sum(1)>0
    g=np.median(G0[:430].reshape(-1,3)[ok]/np.maximum(f[ok],8),axis=0)
    fr[k]=np.clip(fr[k]*g,0,255).astype(np.uint8)
G=med(fr)
np.save(SP+'G.npy',G); cv2.imwrite(SP+'G.png',np.clip(G,0,255).astype(np.uint8))
