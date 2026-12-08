import sys; sys.path.insert(0,'.')
from seg import *
SP='/tmp/claude-0/s/535252526508/scratchpad/'
def raw_mask(f,B,floor_y=600):
    f=f.astype(np.float32); d=np.abs(f-B)
    lab=lambda x: cv2.cvtColor(np.clip(x,0,255).astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32)
    dl=lab(f)-lab(B)
    dist=np.sqrt(dl[...,0]**2+ (dl[...,1]**2+dl[...,2]**2)*1.5)
    dist=cv2.GaussianBlur(dist,(0,0),1.0)
    bl=cv2.cvtColor(np.clip(B,0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)
    gm=np.hypot(cv2.Sobel(bl,cv2.CV_32F,1,0),cv2.Sobel(bl,cv2.CV_32F,0,1))/8
    gm=cv2.dilate(cv2.GaussianBlur(gm,(0,0),1.0),np.ones((5,5),np.uint8))
    dist=np.maximum(dist-0.45*gm,0)
    # shadow rule on the floor: darker by a similar ratio in all channels, still fairly bright
    ratio=(f+1)/(B+1); lum=f.mean(2); 
    sh=(ratio.max(2)<0.97)&(ratio.min(2)>0.5)&((ratio.max(2)-ratio.min(2))<0.2)&(lum>80)&(dist<62)
    sh[:floor_y]=False
    sh=cv2.morphologyEx(sh.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
    return dist,sh
def hyst(dist,sh,hi=42,lo=24):
    strong=(dist>hi)&~sh; weak=(dist>lo)&~sh
    n,l=cv2.connectedComponents(weak.astype(np.uint8),connectivity=8)
    keep=np.unique(l[strong]); keep=keep[keep>0]
    return np.isin(l,keep)
