import sys,os,subprocess; sys.path.insert(0,'.')
import numpy as np, cv2
from scenes import *
SP='/tmp/claude-0/s/535252526508/scratchpad/'
OUT='/home/user/Site__Factory/requests/F-0028/delivery/production/out/lab/locations/'
S=2.9; X0,Y0=86,144
def prep(name):
    z=np.load(SP+'ali_%s.npz'%name); fr=z['frames'].astype(np.float32)[...,::-1]; al=z['masks'].astype(np.float32); bg=z['bg'].astype(np.float32)[...,::-1]
    a=al[...,None]
    F=np.where(a>0.04,(fr-(1-a)*bg)/np.maximum(a,0.2),fr)
    # edge pixels: trust the interior colour more; clip
    F=np.clip(F,0,255); 
    return F,al
def ground_info(al):
    low=[];cx=[]
    for m in al:
        ys,xs=np.where(m>0.5); low.append(ys.max() if len(ys) else np.nan); 
        sel=ys>ys.max()-60 if len(ys) else None; cx.append(xs[sel].mean() if len(ys) else np.nan)
    low=np.array(low); yg=np.nanmax(low)-3
    return yg,np.array(low),np.array(cx)
def render(name,sname,fn,seconds=4,fps=30,zoom=0.13,cut=None):
    F,al=prep(name); n=len(F); yg,low,cx=ground_info(al)
    bg,st=SCENES[sname]()
    bg=cv2.GaussianBlur(bg,(0,0),1.1)
    M=np.array([[S,0,-X0*S],[0,S,-Y0*S]],np.float32)
    nout=int(seconds*fps); base=1080/CW
    vig=np.ones((1920,1080),np.float32); yy,xx=np.mgrid[0:1920,0:1080]; r=np.sqrt(((xx-540)/700)**2+((yy-1000)/1300)**2); vig=np.clip(1.1-0.35*r**2,0.6,1.1)
    rng=np.random.RandomState(0)
    tint=np.array(st['tint'],np.float32)*st['amb']; rim=np.array(st['rim'],np.float32)
    avg=bg[1500:2100].reshape(-1,3).mean(0)
    p=cv2.VideoWriter if False else None
    if fn.endswith('.mp4'):
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(fps),'-i','-','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart','-an',fn],stdin=subprocess.PIPE)
    frames_out=[]
    for k in range(nout):
        s=k*(n-1)/(nout-1); i0=int(np.floor(s)); i1=min(i0+1,n-1); w=s-i0
        def lay(i):
            a=al[i]; f=F[i]*tint
            f=f*0.9+avg*0.10                      # a touch of scene colour
            e=np.clip(a-cv2.GaussianBlur(a,(0,0),3),0,1)       # rim light along the edges
            f=f+e[...,None]*rim*0.9
            return f*a[...,None],a
        p0,a0=lay(i0); p1,a1=lay(i1)
        pm=p0*(1-w)+p1*w; am=a0*(1-w)+a1*w
        pc=cv2.warpAffine(pm,M,(CW,CH),flags=cv2.INTER_CUBIC); ac=cv2.warpAffine(am,M,(CW,CH),flags=cv2.INTER_CUBIC)
        ac=np.clip(ac,0,1); ac=cv2.GaussianBlur(ac,(0,0),0.8)
        # shadow
        lowk=low[i0]*(1-w)+low[i1]*w; cxk=cx[i0]*(1-w)+cx[i1]*w
        h=max(0,yg-lowk); sx,sy=(cxk-X0+h*0.25)*S,(yg-Y0)*S
        sh=np.zeros((CH,CW),np.float32)
        cv2.ellipse(sh,(int(sx),int(sy)),(int(230*np.exp(-h/400)),int(46*np.exp(-h/400))),-4,0,360,1.0,-1,cv2.LINE_AA)
        sh=cv2.GaussianBlur(sh,(0,0),18+h*0.12)*st['shadow']*np.exp(-h/260)
        canvas=bg*(1-sh[...,None]*0.85)
        out=canvas*(1-ac[...,None])+pc
        z=1+zoom*(0.5-0.5*np.cos(np.pi*k/(nout-1)))*1.0
        s_=base*z; pivc=np.array([621,1280.]); pivo=base*pivc
        Mo=np.array([[s_,0,pivo[0]-s_*pivc[0]],[0,s_,pivo[1]-s_*pivc[1]]],np.float32)
        fin=cv2.warpAffine(out,Mo,(1080,1920),flags=cv2.INTER_AREA if z<1.01 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        fin=fin*vig[...,None]+rng.randn(1920,1080,1)*3.0
        fin=np.clip(fin,0,255).astype(np.uint8)
        if fn.endswith('.mp4'): ff.stdin.write(fin.tobytes())
        if k in (0,24,48,72,96,nout-1): frames_out.append(fin)
    if fn.endswith('.mp4'): ff.stdin.close(); ff.wait()
    sheet=np.vstack([np.hstack([cv2.resize(f,(540,960),interpolation=cv2.INTER_AREA) for f in frames_out[j:j+3]]) for j in (0,3)])
    cv2.imwrite(fn.replace('.mp4','_stills.jpg'),cv2.cvtColor(sheet,cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,90])
if __name__=='__main__':
    names=sys.argv[1:] or list(SCENES)
    for sname in names:
        render('smash',sname,OUT+sname.replace('-','_')+'.mp4' if False else OUT+sname+'.mp4'); print('ok',sname,flush=True)
