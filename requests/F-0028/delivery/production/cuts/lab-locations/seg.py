import numpy as np, cv2, sys
from load import D
from align import feats, homog
H_,W_=1078,900
def gainfix(img,bg):
    reg=(slice(0,430),slice(None))
    r=bg[reg].reshape(-1,3).astype(np.float32)/np.maximum(img[reg].reshape(-1,3).astype(np.float32),8)
    g=np.median(r,axis=0)
    return np.clip(img.astype(np.float32)*g,0,255)
def build(ref_i, win, step=2):
    rf=feats(cv2.imread(D%ref_i)); fr=[]
    for i in range(win[0],win[1]+1,step):
        im=cv2.imread(D%i); H=homog(rf,feats(im))
        fr.append(cv2.warpPerspective(im,H,(W_,H_),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE))
    fr=np.stack(fr)
    bg0=np.median(fr,axis=0).astype(np.float32)
    # gain-normalise then re-median
    fr2=np.stack([gainfix(f,bg0) for f in fr])
    bg=np.median(fr2,axis=0).astype(np.float32)
    return rf,bg
def aligned(i,rf,bg):
    im=cv2.imread(D%i); H=homog(rf,feats(im))
    w=cv2.warpPerspective(im,H,(W_,H_),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    return gainfix(w,bg)
