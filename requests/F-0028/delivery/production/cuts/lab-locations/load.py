import numpy as np, cv2
D='/home/user/Site__Factory/requests/F-0028/delivery/production/cuts/v0.4/assets/v4/%04d.jpg'
def load(a,b,step=1):
    return np.stack([cv2.imread(D%i) for i in range(a,b+1,step)])
