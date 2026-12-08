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
PATCH={}
INPAINT={'smash':(296,580,356,745)}
def inpaint_ghost(bg):
    for (x0,y0,x1,y1) in INPAINT.get(name,[]) if isinstance(INPAINT.get(name),list) else [INPAINT[name]] if name in INPAINT else []:
        u=np.clip(bg,0,255).astype(np.uint8); hsv=cv2.cvtColor(u,cv2.COLOR_BGR2HSV)
        h,s,v=hsv[...,0].astype(int),hsv[...,1].astype(int),hsv[...,2].astype(int)
        g=(((h<=28)|(h>=170))&(s>25))|(v<85)
        m=np.zeros(g.shape,np.uint8); m[y0:y1,x0:x1]=g[y0:y1,x0:x1]
        m=cv2.dilate(m,K(9)); u=cv2.inpaint(u,m,7,cv2.INPAINT_TELEA); bg=u.astype(np.float32)
    return bg
def apply_patches(bg):
    bg=bg.copy()
    for (x0,y0,x1,y1,(f0,f1,st)) in PATCH.get(name,[]):
        fs=[aligned(i,rf,bg) for i in range(f0,f1+1,st)]
        med=np.median(np.stack(fs),axis=0)[y0:y1,x0:x1]
        m=np.zeros((y1-y0,x1-x0),np.float32); m[8:-8,8:-8]=1; m=cv2.GaussianBlur(m,(0,0),5)[...,None]
        bg[y0:y1,x0:x1]=bg[y0:y1,x0:x1]*(1-m)+med*m
    return bg
if not os.path.exists(SP+'bgp0_%s.npy'%name):
    bg1=inpaint_ghost(apply_patches(bg1)); np.save(SP+'bgp0_%s.npy'%name,bg1); cv2.imwrite(SP+'bgp0_%s.png'%name,bg1.astype(np.uint8))
else: bg1=np.load(SP+'bgp0_%s.npy'%name)
GATE={'smash':[(300,400,490,650)]}
def gate(f,m,fm=None,fp=None):
    hsv=cv2.cvtColor(np.clip(f,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV)
    h,s,v=hsv[...,0].astype(int),hsv[...,1].astype(int),hsv[...,2].astype(int)
    ok=(v<50)|((h>=90)&(h<=145)&(v<90))|((s<45)&(v<90))|(((h<=28)|(h>=170))&(s>18)&(v>85))|((s<40)&(v>185))|((h>=92)&(h<=135)&(s>50)&(v>55))
    dark=(v<90)
    flo=((h>=78)&(h<=130)&(s>40)&(v>100)).astype(np.uint8); flo[:560]=0
    nn,ll,ss_,_=cv2.connectedComponentsWithStats(flo); big=[]
    flo=np.isin(ll,big)
    if fm is not None:
        chg=np.minimum(np.abs(f-fm).max(2),np.abs(f-fp).max(2)); chg=cv2.GaussianBlur(chg.astype(np.float32),(0,0),2.0)
        st=(~dark)&(chg<14); st[:,:385]=False; ok&=~st
    ok=cv2.morphologyEx(ok.astype(np.uint8),cv2.MORPH_CLOSE,K(5))>0
    m[flo]=0
    for (x0,y0,x1,y1) in GATE.get(name,[]):
        z=m[y0:y1,x0:x1]; z[~ok[y0:y1,x0:x1]]=0; z[:]=cv2.morphologyEx(z,cv2.MORPH_OPEN,K(7))
    if name=='smash':
        x0,y0,x1,y1=296,640,356,728
        sk=(((h<=28)|(h>=170))&(s>25)&(v>70))|(v<55)
        z=m[y0:y1,x0:x1]; z[~sk[y0:y1,x0:x1]]=0
    return m
def raw_of(f,bg,fm=None,fp=None):
    dist,sh=raw_mask(f,bg); m=hyst(dist,sh).astype(np.uint8); m=gate(f,m,fm,fp)
    m[:, :10]=0; m[:, -10:]=0; m[-10:]=0; m[:10]=0
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,K(3)); return cv2.morphologyEx(m,cv2.MORPH_CLOSE,K(7))
def select(rawlist,imgs=None):
    prev=None; out=[]
    for idx,r in enumerate(rawlist):
        cur=imgs[idx] if imgs is not None else np.zeros(r.shape+(3,),np.float32)
        if prev is not None:
            ys,xs=np.where(prev>0)
            if len(ys):
                box=np.zeros_like(r); box[max(0,ys.min()-70):ys.max()+70,max(0,xs.min()-70):xs.max()+70]=1; r=r*box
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
        low=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,K(21)); add=(low>0)&(keep==0)
        hv=cv2.cvtColor(np.clip(cur,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV); hh,ss,vv=[hv[...,q].astype(int) for q in range(3)]
        okc=(((hh<=28)|(hh>=170))&(ss>18)&(vv>70))|(vv<70)|((ss<40)&(vv>170))
        add&=okc; add[:520]=False; keep[add]=1
        pad=np.pad(keep,1); h,w=keep.shape; fm=np.zeros((h+4,w+4),np.uint8)
        cv2.floodFill(pad,fm,(0,0),2); keep=(pad[1:-1,1:-1]!=2).astype(np.uint8)
        out.append(keep); prev=keep
    return out
# pass 1 over the whole window to find where he is, then rebuild the background without him
bg=bg1
frames=list(range(a-1,b+2)); ali={}; rl=[]; fl={}
for i in range(a-9,b+10):
    fl[i]=aligned(min(max(i,1),994),rf,bg)
for i in frames:
    f=fl[i]; ali[i]=f.astype(np.uint8); rl.append(raw_of(f,bg,fl[i-8],fl[i+8]))
def grab(img,m):
    ys,xs=np.where(m>0)
    if len(ys)==0: return m
    y0,y1,x0,x1=max(0,ys.min()-45),min(H_,ys.max()+45),max(0,xs.min()-45),min(W_,xs.max()+45)
    im=img[y0:y1,x0:x1].copy(); mm=m[y0:y1,x0:x1]
    gc=np.full(mm.shape,cv2.GC_BGD,np.uint8)
    gc[cv2.dilate(mm,K(41))>0]=cv2.GC_PR_BGD
    gc[mm>0]=cv2.GC_PR_FGD
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
    core=(cv2.erode(mm,K(13))>0)&(hsv[...,2]<80)
    gc[core]=cv2.GC_FGD
    bgm=np.zeros((1,65)); fgm=np.zeros((1,65))
    try: cv2.grabCut(im,gc,None,bgm,fgm,4,cv2.GC_INIT_WITH_MASK)
    except Exception as e: return m
    out=np.zeros_like(m); out[y0:y1,x0:x1]=((gc==cv2.GC_FGD)|(gc==cv2.GC_PR_FGD)).astype(np.uint8)
    # keep the grabcut result connected to the largest part
    n,l,st,c=cv2.connectedComponentsWithStats(out)
    if n>1:
        main=1+int(np.argmax(st[1:,4])); keep=(l==main).astype(np.uint8)
        for k in range(1,n):
            if k!=main and st[k,4]>=60 and cv2.dilate(keep,K(13))[l==k].mean()>0.3: keep|=(l==k).astype(np.uint8)
        out=keep
    return out
sel=dict(zip(frames,select(rl,[fl[i] for i in frames])))
res={}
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
