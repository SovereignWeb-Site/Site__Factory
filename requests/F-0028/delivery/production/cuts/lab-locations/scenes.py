"""Backdrops drawn in code (numpy + OpenCV only). Canvas CW x CH; the ground starts at GY (horizon at HZ)."""
import numpy as np, cv2
CW,CH=1242,2208
HZ=1180      # horizon row
def vgrad(stops,y0=0,y1=CH):
    """stops: list of (pos0..1,(r,g,b)); returns CHxCWx3 float32 gradient"""
    ys=np.linspace(0,1,y1-y0)
    pos=[s[0] for s in stops]; out=np.zeros((y1-y0,3),np.float32)
    for c in range(3): out[:,c]=np.interp(ys,pos,[s[1][c] for s in stops])
    return np.repeat(out[:,None,:],CW,axis=1)
def blank(): return np.zeros((CH,CW,3),np.float32)
def glow(img,cx,cy,r,col,k=1.0):
    ys,xs=np.mgrid[0:CH,0:CW].astype(np.float32)
    d=np.exp(-(((xs-cx)**2+(ys-cy)**2)/(2*r*r)))
    img+=d[...,None]*np.array(col,np.float32)*k
def ridge(seed,base,amp,n=6,rough=0.5,scale=1.0):
    r=np.random.RandomState(seed); x=np.linspace(0,1,CW); y=np.zeros(CW)
    for o in range(n):
        f=2**o*scale; ph=r.rand()*6.28; y+=np.sin(x*f*6.28*1.3+ph)*amp*(rough**o)
    return base+y
def fill_below(img,ycurve,col,top_col=None):
    ys=np.arange(CH)[:,None]; m=(ys>=ycurve[None,:])
    c=np.array(col,np.float32)
    img[m]=c if top_col is None else img[m]*0+c
    return img
def poly_below(img,ycurve,col):
    pts=np.stack([np.arange(CW),ycurve],1).astype(np.int32)
    pts=np.vstack([pts,[[CW,CH],[0,CH]]])
    cv2.fillPoly(img,[pts],tuple(float(c) for c in col),lineType=cv2.LINE_AA)
def noise(seed,s=1.0,amp=1.0):
    r=np.random.RandomState(seed); n=r.rand(CH//8+1,CW//8+1).astype(np.float32)
    return cv2.resize(n,(CW,CH),interpolation=cv2.INTER_CUBIC)*amp
def floor_persp(img,top_col,bot_col,line_col=None,lines=True,stripe=None,hz=HZ):
    """flat floor from the horizon down, with a perspective grid"""
    n=CH-hz; t=np.linspace(0,1,n)[:,None,None]
    f=(np.array(top_col,np.float32)*(1-t)+np.array(bot_col,np.float32)*t)
    img[hz:]=np.repeat(f,CW,axis=1)
    if lines and line_col is not None:
        vp=(CW/2,hz-300)
        for k in range(-9,10):
            x=CW/2+k*260; cv2.line(img,(int(vp[0]+(x-vp[0])*0.02),hz),(int(x*1.0+(x-CW/2)*1.6),CH),tuple(map(float,line_col)),3,cv2.LINE_AA)
        for j,yy in enumerate([hz+40,hz+120,hz+260,hz+470,hz+790,CH-60]):
            cv2.line(img,(0,yy),(CW,yy),tuple(map(float,line_col)),max(2,1+j),cv2.LINE_AA)
    return img

def night_city():
    img=vgrad([(0,(8,10,35)),(0.35,(38,24,86)),(HZ/CH,(235,96,140))])
    r=np.random.RandomState(1)
    for _ in range(260):  # stars
        x,y=r.randint(0,CW),r.randint(0,HZ-500); cv2.circle(img,(x,y),r.randint(1,3),(230,230,255),-1,cv2.LINE_AA)
    glow(img,900,420,130,(255,245,200),0.9); cv2.circle(img,(900,420),68,(250,246,225),-1,cv2.LINE_AA)
    for layer,(seed,col,hmax,wmin,wmax,win) in enumerate([(2,(52,34,92),520,70,150,0.0),(3,(24,18,52),420,90,190,0.55),(4,(12,10,30),300,100,230,0.8)]):
        rr=np.random.RandomState(seed); x=-20
        base=HZ+layer*18
        while x<CW:
            w=rr.randint(wmin,wmax); h=rr.randint(120,hmax)
            cv2.rectangle(img,(x,base-h),(x+w,base+60),col,-1)
            if rr.rand()<0.3: cv2.rectangle(img,(x+w//2-4,base-h-70),(x+w//2+4,base-h),col,-1)
            if win>0:
                for wy in range(base-h+16,base,26):
                    for wx in range(x+10,x+w-14,22):
                        if rr.rand()<win*0.55:
                            c=(255,214,120) if rr.rand()<0.8 else (150,220,255)
                            cv2.rectangle(img,(wx,wy),(wx+10,wy+14),c,-1)
            x+=w+rr.randint(-10,20)
    img[HZ+30:]=0
    floor_persp(img,(40,28,70),(14,12,34),(255,80,200),True,hz=HZ+30)
    glow(img,CW/2,HZ+60,520,(160,50,120),0.25)
    return img,dict(tint=(1.0,0.85,1.15),amb=0.78,rim=(255,90,190),shadow=0.6)

def desert_sunset():
    img=vgrad([(0,(50,36,110)),(0.25,(160,70,120)),(0.45,(255,140,70)),(HZ/CH,(255,210,120))])
    glow(img,CW*0.62,HZ-70,300,(255,190,90),0.8); cv2.circle(img,(int(CW*0.62),HZ-70),150,(255,238,190),-1,cv2.LINE_AA)
    for k,(col,base,amp,seed) in enumerate([((190,96,70),HZ-40,80,5),((150,70,62),HZ+0,110,6),((112,52,56),HZ+50,120,7)]):
        c=ridge(seed,base,amp,5,0.45,0.7); poly_below(img,c,col)
        # lit crest line
        pts=np.stack([np.arange(CW),c],1).astype(np.int32)
        cv2.polylines(img,[pts],False,tuple(min(255,v*1.5) for v in col),3,cv2.LINE_AA)
    img[HZ+90:]=0
    n=CH-HZ-90; t=np.linspace(0,1,n)[:,None,None]
    f=np.array((176,98,70),np.float32)*(1-t)+np.array((120,62,52),np.float32)*t
    img[HZ+90:]=np.repeat(f,CW,axis=1)
    nz=noise(9)[HZ+90:]; img[HZ+90:]*= (0.9+0.2*nz)[...,None]
    for j in range(40):  # sand ripples
        y=HZ+110+int((j/40)**1.8*(CH-HZ-130)); cv2.line(img,(0,y),(CW,y+int(np.sin(j)*12)),(105,55,48),1+j//9,cv2.LINE_AA)
    # simple court outline on sand
    for (a,b) in [((60,HZ+400),(CW-60,HZ+400)),((-200,CH),(220,HZ+400)),((CW+200,CH),(CW-220,HZ+400))]:
        cv2.line(img,a,b,(240,225,200),6,cv2.LINE_AA)
    return img,dict(tint=(1.15,0.92,0.78),amb=0.95,rim=(255,170,70),shadow=0.55)

def alpine_snow():
    img=vgrad([(0,(110,160,220)),(0.4,(170,205,240)),(HZ/CH,(235,244,252))])
    glow(img,300,300,260,(255,255,240),0.5)
    for k,(col,snow,base,amp,seed) in enumerate([((120,140,175),(250,252,255),HZ-380,300,11),((86,106,142),(240,246,255),HZ-200,260,12),((60,78,112),(236,242,252),HZ-70,160,13)]):
        c=ridge(seed,base,amp,7,0.55,0.8); poly_below(img,c,col)
        # snow caps: lighter band under crest
        c2=c+ (60+k*40)*(0.6+0.4*np.abs(np.sin(np.arange(CW)*0.02+seed)))
        sub=np.zeros_like(img); poly_below(sub,c,snow); sub2=np.zeros_like(img); poly_below(sub2,c2,(1,1,1))
        m=(sub.sum(2)>0)&(sub2.sum(2)==0); img[m]=snow
        pts=np.stack([np.arange(CW),c],1).astype(np.int32); cv2.polylines(img,[pts],False,(255,255,255),2,cv2.LINE_AA)
    r=np.random.RandomState(14)
    for _ in range(70):  # pines
        x=r.randint(0,CW); y=HZ+r.randint(-20,40); h=r.randint(60,140)
        for s in range(4):
            yy=y-h+s*h//4; w=int((s+1)*h/6)
            cv2.fillPoly(img,[np.array([[x,yy],[x-w,yy+h//3],[x+w,yy+h//3]])],(28,64,60),cv2.LINE_AA)
        cv2.rectangle(img,(x-4,y),(x+4,y+14),(60,44,36),-1)
    img[HZ+40:]=0
    n=CH-HZ-40; t=np.linspace(0,1,n)[:,None,None]
    f=np.array((226,236,248),np.float32)*(1-t)+np.array((196,214,238),np.float32)*t
    img[HZ+40:]=np.repeat(f,CW,axis=1)
    nz=noise(15)[HZ+40:]; img[HZ+40:]*=(0.95+0.08*nz)[...,None]
    for (a,b) in [((0,HZ+420),(CW,HZ+390)),((-300,CH),(260,HZ+420)),((CW+300,CH),(CW-260,HZ+400))]:
        cv2.line(img,a,b,(120,150,200),5,cv2.LINE_AA)
    return img,dict(tint=(0.9,1.0,1.12),amb=1.0,rim=(200,225,255),shadow=0.35)

def rooftop_dusk():
    img=vgrad([(0,(30,40,100)),(0.3,(120,80,150)),(0.45,(250,140,110)),(HZ/CH,(255,196,130))])
    rr=np.random.RandomState(21)
    for layer,(col,hmax,win,wmin) in enumerate([((96,70,120),340,0.0,60),((62,44,92),260,0.35,80),((36,28,62),170,0.6,90)]):
        x=-30; base=HZ-40+layer*12
        while x<CW:
            w=rr.randint(wmin,wmin+110); h=rr.randint(70,hmax)
            cv2.rectangle(img,(x,base-h),(x+w,base+60),col,-1)
            if win>0:
                for wy in range(base-h+14,base,24):
                    for wx in range(x+8,x+w-12,20):
                        if rr.rand()<win*0.5: cv2.rectangle(img,(wx,wy),(wx+9,wy+12),(255,206,120),-1)
            x+=w+rr.randint(0,14)
    # parapet wall
    cv2.rectangle(img,(0,HZ+10),(CW,HZ+120),(58,52,70),-1); cv2.rectangle(img,(0,HZ+10),(CW,HZ+34),(120,110,130),-1)
    # string lights
    for i in range(3):
        xs=np.arange(CW); ys=HZ-520+i*70+np.sin(xs/CW*6.28*2+i)*38+ (xs/CW-0.5)**2*180
        for x in range(0,CW,46):
            y=int(ys[x]); cv2.circle(img,(x,y),9,(255,226,150),-1,cv2.LINE_AA); glow_small=None
        pts=np.stack([xs,ys],1).astype(np.int32); cv2.polylines(img,[pts],False,(40,34,50),2,cv2.LINE_AA)
    for x in range(0,CW,46):
        pass
    glow(img,CW/2,HZ-420,700,(255,170,90),0.12)
    floor_persp(img,(96,88,104),(54,50,64),(150,140,160),True,hz=HZ+120)
    nz=noise(22)[HZ+120:]; img[HZ+120:]*=(0.92+0.14*nz)[...,None]
    for xx in (180,1060):  # planters
        cv2.rectangle(img,(xx-60,HZ+60),(xx+60,HZ+130),(70,50,50),-1)
        for k in range(7): cv2.circle(img,(xx-45+k*15,HZ+55-(k%3)*10),22,(46,110,70),-1,cv2.LINE_AA)
    return img,dict(tint=(1.1,0.92,0.88),amb=0.88,rim=(255,160,100),shadow=0.5)

def gold_studio():
    img=vgrad([(0,(6,6,8)),(0.6,(14,12,12)),(1,(8,8,8))])
    # spotlight cones
    ys,xs=np.mgrid[0:CH,0:CW].astype(np.float32)
    for cx,top,ang,k in [(220,0,0.25,0.9),(CW-220,0,-0.25,0.9),(CW/2,0,0.0,1.1)]:
        dx=(xs-(cx+(ys-top)*np.tan(ang)*0.0))
        # cone from (cx,top) to floor pool at x=CW/2+ang*1800
        tx=CW/2+ang*-1800*0.9; spread=60+ys*0.26
        axis=cx+(tx-cx)*(ys/CH)
        beam=np.exp(-((xs-axis)**2)/(2*spread**2))*np.clip(1-ys/(CH*1.05),0,1)**0.6
        img+=beam[...,None]*np.array((255,200,90),np.float32)*0.30*k
    for cx in (220,CW-220,CW/2): cv2.circle(img,(int(cx),30),26,(255,236,170),-1,cv2.LINE_AA)
    # gold frame lines on the back wall
    for x in range(120,CW,240): cv2.line(img,(x,200),(x,HZ),(120,90,30),3,cv2.LINE_AA)
    cv2.rectangle(img,(80,260),(CW-80,HZ-60),(150,110,40),4,cv2.LINE_AA)
    n=CH-HZ; t=np.linspace(0,1,n)[:,None,None]
    f=np.array((34,28,20),np.float32)*(1-t)+np.array((10,9,9),np.float32)*t
    img[HZ:]=np.repeat(f,CW,axis=1)
    # glossy floor pools + reflection of lights
    glow(img,CW/2,HZ+500,560,(255,190,80),0.55); glow(img,CW/2,HZ+900,420,(255,205,110),0.5)
    for j,yy in enumerate([HZ,HZ+110,HZ+260,HZ+470,HZ+800,HZ+1000]):
        cv2.line(img,(0,yy),(CW,yy),(210,160,50),2+j,cv2.LINE_AA)
    cv2.rectangle(img,(0,HZ-8),(CW,HZ+6),(230,176,60),-1)
    return img,dict(tint=(1.12,1.0,0.82),amb=0.95,rim=(255,190,80),shadow=0.8)

def beach():
    img=vgrad([(0,(70,150,230)),(0.35,(150,205,245)),(HZ/CH,(235,246,252))])
    r=np.random.RandomState(31)
    for _ in range(9):
        x,y=r.randint(0,CW),r.randint(120,700); w=r.randint(120,300)
        for k in range(5): cv2.ellipse(img,(x+k*w//6,y+int(np.sin(k)*14)),(w//3,w//7),0,0,360,(255,255,255),-1,cv2.LINE_AA)
    glow(img,980,260,220,(255,250,210),0.6); cv2.circle(img,(980,260),70,(255,252,230),-1,cv2.LINE_AA)
    sea_top=HZ-110
    n=HZ+160-sea_top; t=np.linspace(0,1,n)[:,None,None]
    sea=np.array((20,120,170),np.float32)*(1-t)+np.array((70,200,200),np.float32)*t
    img[sea_top:HZ+160]=np.repeat(sea,CW,axis=1)
    for j in range(26):
        y=sea_top+8+int((j/26)**1.5*(n-20)); cv2.line(img,(r.randint(0,400),y),(r.randint(700,CW),y),(235,250,250),1+j//10,cv2.LINE_AA)
    # surf line
    xs=np.arange(CW); yy=HZ+150+np.sin(xs/90.0)*12
    pts=np.stack([xs,yy],1).astype(np.int32); cv2.polylines(img,[pts],False,(255,255,255),10,cv2.LINE_AA)
    n=CH-(HZ+170); t=np.linspace(0,1,n)[:,None,None]
    f=np.array((236,214,168),np.float32)*(1-t)+np.array((214,184,132),np.float32)*t
    img[HZ+170:]=np.repeat(f,CW,axis=1)
    nz=noise(32)[HZ+170:]; img[HZ+170:]*=(0.94+0.1*nz)[...,None]
    # palms
    for px,ph,lean in [(110,820,-60),(1130,700,50)]:
        top=(px+lean,HZ+160-ph)
        cv2.line(img,(px,HZ+170),top,(86,60,40),18,cv2.LINE_AA)
        for a in range(-80,260,40):
            ang=np.radians(a); e=(int(top[0]+np.cos(ang)*190),int(top[1]-np.sin(ang)*90+ (abs(np.cos(ang))*60)))
            cv2.line(img,top,e,(36,120,60),14,cv2.LINE_AA)
    for (a,b) in [((0,HZ+520),(CW,HZ+520)),((-300,CH),(220,HZ+520)),((CW+300,CH),(CW-220,HZ+520))]:
        cv2.line(img,a,b,(250,244,230),6,cv2.LINE_AA)
    return img,dict(tint=(1.06,1.02,0.94),amb=1.05,rim=(255,240,200),shadow=0.4)

def moon_cartoon():
    img=vgrad([(0,(4,4,18)),(1,(14,10,40))]); r=np.random.RandomState(41)
    for _ in range(420):
        x,y=r.randint(0,CW),r.randint(0,HZ); c=int(r.randint(150,255)); cv2.circle(img,(x,y),r.randint(1,3),(c,c,255),-1,cv2.LINE_AA)
    # cartoon Earth
    E=(300,430); cv2.circle(img,E,230,(40,110,230),-1,cv2.LINE_AA); 
    for (cx,cy,rx,ry) in [(240,380,90,60),(340,520,80,50),(380,370,60,40)]: cv2.ellipse(img,(cx,cy),(rx,ry),20,0,360,(70,190,90),-1,cv2.LINE_AA)
    for (cx,cy,rx) in [(260,330,70),(350,470,60)]: cv2.ellipse(img,(cx,cy),(rx,18),0,0,360,(255,255,255),-1,cv2.LINE_AA)
    cv2.circle(img,E,230,(120,180,255),6,cv2.LINE_AA)
    glow(img,E[0],E[1],300,(60,100,255),0.35)
    # little flag-like rocket
    cv2.fillPoly(img,[np.array([[960,500],[1000,380],[1040,500]])],(230,230,240),cv2.LINE_AA)
    cv2.fillPoly(img,[np.array([[960,500],[925,560],[960,540]]),np.array([[1040,500],[1075,560],[1040,540]])],(220,50,50),cv2.LINE_AA)
    cv2.circle(img,(1000,455),14,(60,160,255),-1,cv2.LINE_AA)
    cv2.fillPoly(img,[np.array([[975,500],[1000,600],[1025,500]])],(255,170,50),cv2.LINE_AA)
    # lunar surface
    c=ridge(42,HZ,22,4,0.5,0.6); poly_below(img,c,(176,174,184))
    n=CH-HZ-30; t=np.linspace(0,1,n)[:,None,None]
    f=np.array((166,164,176),np.float32)*(1-t)+np.array((112,110,128),np.float32)*t
    img[HZ+30:]=np.repeat(f,CW,axis=1)
    nz=noise(43)[HZ+30:]; img[HZ+30:]*=(0.9+0.2*nz)[...,None]
    for _ in range(26):  # craters
        x=r.randint(0,CW); u=r.rand()**1.6; y=HZ+60+int(u*(CH-HZ-100)); s=int(30+u*200)
        cv2.ellipse(img,(x,y),(s,int(s*0.28)),0,0,360,(92,90,106),-1,cv2.LINE_AA)
        cv2.ellipse(img,(x,y-int(s*0.04)),(int(s*0.9),int(s*0.22)),0,0,360,(132,130,146),-1,cv2.LINE_AA)
        cv2.ellipse(img,(x,y),(s,int(s*0.28)),0,190,350,(210,208,220),3,cv2.LINE_AA)
    return img,dict(tint=(0.95,0.97,1.12),amb=0.9,rim=(150,180,255),shadow=0.85)

def stadium():
    img=vgrad([(0,(10,12,34)),(0.5,(26,22,60)),(1,(40,40,70))])
    r=np.random.RandomState(51)
    # stands: rows of crowd made from simple circles
    cols=[(230,60,60),(240,200,60),(60,160,240),(250,250,250),(60,200,120),(240,120,200),(30,30,40),(255,150,40)]
    for row in range(26):
        y=240+row*34; rad=9+row*0.5; shade=0.45+row*0.02
        for x in range(-10,CW+30,int(rad*2.1)):
            xx=x+r.randint(-3,4)+(row%2)*int(rad); c=np.array(cols[r.randint(0,len(cols))],np.float32)*shade
            cv2.rectangle(img,(xx-int(rad),y),(xx+int(rad),y+30),tuple(float(v*0.8) for v in c),-1)
            cv2.circle(img,(xx,y-2),int(rad),tuple(float(v) for v in c),-1,cv2.LINE_AA)
            if r.rand()<0.12: cv2.line(img,(xx+4,y),(xx+14,y-34),(240,240,240),3,cv2.LINE_AA)  # waving arm
        cv2.line(img,(0,y+34),(CW,y+34),(20,20,34),2)
    # flood lights
    for x in (160,CW-160):
        cv2.rectangle(img,(x-60,60),(x+60,150),(60,60,80),-1)
        for i in range(3):
            for j in range(2): cv2.circle(img,(x-30+i*30,85+j*40),13,(255,255,230),-1,cv2.LINE_AA)
        glow(img,x,110,260,(255,255,220),0.55)
    cv2.rectangle(img,(0,HZ-40),(CW,HZ+10),(240,240,250),-1)  # advertising board
    cv2.rectangle(img,(0,HZ-40),(CW,HZ-30),(220,40,60),-1)
    # pitch stripes
    n=CH-HZ-10
    for k in range(14):
        y0=HZ+10+int((k/14)**1.7*n); y1=HZ+10+int(((k+1)/14)**1.7*n)
        c=(40,150,60) if k%2==0 else (34,132,52); img[y0:y1]=c
    for (a,b) in [((0,HZ+300),(CW,HZ+300)),((300,CH),(500,HZ+300)),((CW-300,CH),(CW-500,HZ+300))]:
        cv2.line(img,a,b,(245,245,245),6,cv2.LINE_AA)
    glow(img,CW/2,HZ+500,700,(255,255,200),0.12)
    return img,dict(tint=(1.05,1.02,0.94),amb=0.95,rim=(255,255,220),shadow=0.5)

SCENES={'night-city':night_city,'desert-sunset':desert_sunset,'alpine-snow':alpine_snow,'rooftop-dusk':rooftop_dusk,'gold-studio':gold_studio,'beach':beach,'moon-cartoon':moon_cartoon,'stadium-crowd':stadium}
