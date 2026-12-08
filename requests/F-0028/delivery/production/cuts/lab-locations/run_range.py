"""usage: run_range.py name ref bg_from bg_to a b   -> bg, aligned frames, masks for source frames a..b"""
import sys; sys.path.insert(0,'.')
from matte import *
from mkbg import bg_percentile
import os
name=sys.argv[1]; ref,b0,b1,a,b=map(int,sys.argv[2:7])
OUT='/home/user/Site__Factory/requests/F-0028/delivery/production/out/lab/locations/'
os.makedirs(OUT+'masks',exist_ok=True)
K=lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
rf=feats(cv2.imread(D%ref))
bgf=SP+'bg_%s.npy'%name
if os.path.exists(bgf): bg1=np.load(bgf)
else:
    _,bg1=bg_percentile(ref,(b0,b1)); np.save(bgf,bg1)
def raw_of(f,bg):
    dist,sh=raw_mask(f,bg); m=hyst(dist,sh).astype(np.uint8)
    m[:, :10]=0; m[:, -10:]=0; m[-10:]=0; m[:10]=0
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,K(3)); return cv2.morphologyEx(m,cv2.MORPH_CLOSE,K(7))
def select(rawlist):
    prev=None; out=[]
    for r in rawlist:
        n,l,st,c=cv2.connectedComponentsWithStats(r,connectivity=8)
        if n<=1: out.append(np.zeros_like(r)); continue
        areas=st[1:,4]; cand=[k+1 for k in range(n-1) if areas[k]>=40]
        main=1+int(np.argmax(areas))
        if prev is not None:
            pd=cv2.dilate(prev,K(31)); ov=[(int((pd[l==k]>0).sum()),k) for k in cand if areas[k-1]>=150]
            ov=[x for x in ov if x[0]>0.25*areas[x[1]-1]]
            if ov: main=max(ov)[1]
        core=(l==main).astype(np.uint8); near=cv2.dilate(core,K(17)); keep=core.copy()
        for k in cand:
            if k!=main and areas[k-1]>=80 and (near[l==k]>0).mean()>0.3: keep|=(l==k).astype(np.uint8)
        keep=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,K(9))
        pad=np.pad(keep,1); h,w=keep.shape; fm=np.zeros((h+4,w+4),np.uint8)
        cv2.floodFill(pad,fm,(0,0),2); keep=(pad[1:-1,1:-1]!=2).astype(np.uint8)
        out.append(keep); prev=keep
    return out
# pass 1 over the whole window to find where he is, then rebuild the background without him
win=list(range(b0,b1+1,2)); wf=[]; 
for i in win: wf.append(aligned(i,rf,bg1).astype(np.uint8))
sel1=select([raw_of(f.astype(np.float32),bg1) for f in wf])
stack=np.stack(wf); bg2=bg1.copy()
for y in range(0,H_,120):
    blk=stack[:,y:y+120].astype(np.float32)
    ex=np.stack([cv2.dilate(s[y:y+120],K(25))>0 for s in sel1])
    blk[ex]=np.nan
    with np.errstate(all='ignore'): md=np.nanmedian(blk,axis=0)
    bad=np.isnan(md); md[bad]=bg1[y:y+120][bad]; bg2[y:y+120]=md
del stack,wf
bg=cv2.medianBlur(bg2.astype(np.uint8),3).astype(np.float32); np.save(SP+'bg2_%s.npy'%name,bg); cv2.imwrite(SP+'bg2_%s.png'%name,bg.astype(np.uint8))
frames=list(range(a-1,b+2)); ali={}; rl=[]
for i in frames:
    f=aligned(min(max(i,1),994),rf,bg); ali[i]=f.astype(np.uint8); rl.append(raw_of(f,bg))
sel=dict(zip(frames,select(rl))); res={}
for i in range(a,b+1):
    v=(sel[i-1].astype(np.int32)+sel[i].astype(np.int32)*2+sel[i+1].astype(np.int32))>=2
    m=cv2.erode(v.astype(np.uint8),K(3)).astype(np.float32)
    al=cv2.GaussianBlur(m,(0,0),1.4); al=np.clip((al-0.15)/0.7,0,1); res[i]=al
    cv2.imwrite(OUT+'masks/%s_%04d.png'%(name,i),(al*255).astype(np.uint8))
np.savez_compressed(SP+'ali_%s.npz'%name,frames=np.stack([ali[i] for i in range(a,b+1)]),masks=np.stack([res[i] for i in range(a,b+1)]).astype(np.float16),bg=bg.astype(np.uint8))
tiles=[]
for i in np.linspace(a,b,6).astype(int):
    v=ali[i].copy(); al=res[i][...,None]; vis=(v*al+np.array((60,200,60))*(1-al)*0.9).astype(np.uint8)
    ys,xs=np.where(res[i]>0.5)
    y0=max(0,ys.min()-30) if len(ys) else 300; x0=max(0,xs.min()-60) if len(ys) else 100
    t=vis[y0:y0+420,x0:x0+330]; t=cv2.copyMakeBorder(t,0,420-t.shape[0],0,330-t.shape[1],cv2.BORDER_CONSTANT)
    tiles.append(cv2.putText(t.copy(),'%d a=%d'%(i,int(res[i].sum())),(5,20),0,0.6,(0,0,255),2))
cv2.imwrite(SP+'qa_%s.jpg'%name,np.hstack(tiles)); print('done',name,[int(res[i].sum()) for i in range(a,b+1,6)])
