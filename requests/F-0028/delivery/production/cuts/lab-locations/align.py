import numpy as np, cv2
from load import D
sift=cv2.SIFT_create(4000)
def feats(img):
    g=cv2.cvtColor(img,cv2.COLOR_BGR2GRAY)
    m=np.zeros(g.shape,np.uint8); m[:760]=255   # above the caption band: static scenery
    k,d=sift.detectAndCompute(g,m); return k,d
bf=cv2.BFMatcher()
def homog(ref_f,img_f):
    (k1,d1),(k2,d2)=ref_f,img_f
    ms=[m for m,n in bf.knnMatch(d2,d1,k=2) if m.distance<0.75*n.distance]
    if len(ms)<12: return np.eye(3)
    src=np.float32([k2[m.queryIdx].pt for m in ms]); dst=np.float32([k1[m.trainIdx].pt for m in ms])
    H,inl=cv2.findHomography(src,dst,cv2.RANSAC,2.0)
    return H if H is not None else np.eye(3)
