import sys; sys.path.insert(0,'.')
from seg import *
SP='/tmp/claude-0/s/535252526508/scratchpad/'
def bg_percentile(ref_i,win,step=2,pct=0.82,cache=None):
    rf=feats(cv2.imread(D%ref_i)); fr=[]
    for i in range(win[0],win[1]+1,step):
        im=cv2.imread(D%i); H=homog(rf,feats(im))
        fr.append(cv2.warpPerspective(im,H,(W_,H_),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE))
    fr=np.stack(fr)
    med=np.median(fr,axis=0).astype(np.float32)
    fr=np.stack([gainfix(f,med).astype(np.uint8) for f in fr])
    lum=fr.astype(np.float32).mean(3)
    k=int(pct*(len(fr)-1))
    order=np.argsort(lum,axis=0)[k]   # H,W
    bg=np.take_along_axis(fr,order[None,:,:,None].repeat(3,3),axis=0)[0].astype(np.float32)
    # smooth tiny speckle (keeps text edges: only median 3x3)
    bg=cv2.medianBlur(bg.astype(np.uint8),3).astype(np.float32)
    return rf,bg
if __name__=='__main__':
    ref,a,b=map(int,sys.argv[1:4]); name=sys.argv[4]
    rf,bg=bg_percentile(ref,(a,b))
    np.save(SP+'bg_%s.npy'%name,bg); cv2.imwrite(SP+'bg_%s.png'%name,bg.astype(np.uint8))
