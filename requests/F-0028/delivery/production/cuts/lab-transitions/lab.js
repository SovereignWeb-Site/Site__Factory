// WebGL2 transitions lab. Page: index.html?fx=<name>. Contract: window.__reel {total, fps, go(t)}.
// Timeline per clip (3.5 s): hold A 0 to 1.15 s, transition 1.15 to 2.35 s (1.2 s), hold B 2.35 to 3.5 s.
// Temporal supersampling (n sub-frames across a shutter) gives real motion blur and is deterministic.
(() => {
const W = 1080, H = 1920, FPS = 30, TOTAL = 3.5, T0 = 1.15, DUR = 1.2;
const NAMES = ['liquid', 'glitch', 'shatter', 'punch', 'burn', 'clock', 'slats', 'cube', 'collage'];
const name = new URLSearchParams(location.search).get('fx') || 'liquid';
const PHOTOS = ['marcelo-p1-ready', 'marcelo-p2-overhead', 'marcelo-p3-back', 'marcelo-p5-net', 'marcelo-p7-medal', 'marcelo-p8-microphone'];
const PAIRS = { liquid: [0, 1], glitch: [1, 2], shatter: [2, 3], punch: [3, 4], burn: [4, 5], clock: [5, 0], slats: [0, 2], cube: [1, 4], collage: [3, 1, 5, 4, 2] };
// collage: [A, card2, card3, B(final), spare]
const canvas = document.getElementById('out');
const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, alpha: false, antialias: false });
const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\n' + src.split('\n').map((l, i) => (i + 1) + ' ' + l).join('\n')); return s; };
const prog = (vs, fs) => { const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; };
const vao = gl.createVertexArray(); gl.bindVertexArray(vao);

const COMMON = `
const float PI=3.14159265, ASP=0.5625;
const vec3 GOLD=vec3(0.890,0.765,0.227);
float eio(float x){x=clamp(x,0.,1.);return x<.5?4.*x*x*x:1.-pow(-2.*x+2.,3.)/2.;}
float eoc(float x){x=clamp(x,0.,1.);return 1.-pow(1.-x,3.);}
float eic(float x){x=clamp(x,0.,1.);return x*x*x;}
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vnoise(p);p=p*2.03+vec2(11.3,7.1);a*=.5;}return s;}
vec2 cover(sampler2D t,vec2 uv){vec2 ts=vec2(textureSize(t,0));float a=ts.x/ts.y;vec2 r=uv-.5;if(a>ASP)r.x*=ASP/a;else r.y*=a/ASP;return r+.5;}
vec2 cam(vec2 uv,float z,vec2 c,float r){vec2 d=uv-c;d.x*=ASP;float cs=cos(r),sn=sin(r);d=vec2(cs*d.x-sn*d.y,sn*d.x+cs*d.y);d/=z;d.x/=ASP;return c+d;}
vec3 smp(sampler2D t,vec2 uv,float z,vec2 c,float r){return texture(t,cover(t,cam(uv,z,c,r))).rgb;}
vec3 smpCh(sampler2D t,vec2 uv,float z,vec2 c,float r,vec2 off){return vec3(smp(t,uv+off,z,c,r).r,smp(t,uv,z,c,r).g,smp(t,uv-off,z,c,r).b);}
vec3 rblur(sampler2D t,vec2 uv,float z,vec2 c,float s){vec3 acc=vec3(0.);const int N=12;for(int i=0;i<N;i++){float k=float(i)/float(N-1);float zz=z*(1.-s*k*.5);acc+=vec3(smp(t,uv,zz*(1.+0.05*s),c,0.).r,smp(t,uv,zz,c,0.).g,smp(t,uv,zz*(1.-0.05*s),c,0.).b);}return acc/float(N);}
`;

// ---- fullscreen fragment effects -------------------------------------------------------------
const FSV = `#version 300 es
out vec2 vUv; void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vUv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const FSH = (body) => `#version 300 es
precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t0,t1; uniform float uP,uT;
${COMMON}
float baseA(){return 1.+0.04*uT;} float baseB(){return 1.+0.04*max(uT-2.35,0.);}
${body}
void main(){o=vec4(clamp(fx(vUv),0.,1.),1.);}`;

const FX = {};
FX.liquid = { n: 8, shutter: 0.8, frag: `
vec3 fx(vec2 uv){
 float p=uP,e=eio(p),bell=pow(sin(PI*p),0.8);
 vec2 q=uv*vec2(ASP,1.)*6.;
 vec2 w=vec2(sin(q.y*1.7+uT*7.+2.*sin(q.x*1.3+uT*3.)),cos(q.x*2.1-uT*6.+2.*sin(q.y*1.1-uT*2.)))*0.04*bell;
 w+=0.015*bell*vec2(sin(uv.y*10.+uT*9.),0.);
 float f=uv.y*0.55+0.22*sin(uv.x*6.+uT*5.)+0.1*sin(uv.x*13.-uT*7.+uv.y*4.);
 float t=e*1.5-0.45;
 float m=smoothstep(f-0.14,f+0.14,t);
 float za=baseA()+0.45*e*e, zb=baseB()+0.35*pow(1.-e,2.);
 vec2 off=w*0.22;
 vec3 a=smpCh(t0,uv+w,za,vec2(.5),0.05*e,off);
 vec3 b=smpCh(t1,uv-w*0.8,zb,vec2(.5),-0.05*(1.-e),off);
 vec3 c=mix(a,b,m);
 float edge=exp(-pow((t-f)/0.09,2.));
 c+=GOLD*edge*0.5*bell;
 return c;
}` };
FX.glitch = { n: 8, shutter: 0.9, frag: `
vec3 fx(vec2 uv){
 float p=uP,bell=sin(PI*p);
 float qt=floor(uT*20.);
 float N1=22.;float id=floor(uv.y*N1);float h=hash(id*3.7+qt*1.3);
 float id2=floor(uv.y*6.+hash(qt)*3.);float h2=hash(id2*5.1+qt*2.9);
 float amp=pow(bell,0.7);
 float sx=(h-.5)*0.5*amp*step(.35,hash(id+qt*9.1));
 sx+=(h2-.5)*0.35*amp*step(.6,h2);
 vec2 o2=vec2(sx,(h2-.5)*0.02*amp*step(.8,h));
 float thr=0.15+0.7*hash(id*1.9+11.);
 float useB=step(thr+(hash(id2)-.5)*0.1,p);
 float za=baseA()+0.5*eic(p), zb=baseB()+0.45*pow(1.-eoc(p),2.);
 vec2 ch=vec2(0.035*amp+0.004,0.)*(0.5+h);
 vec3 a=smpCh(t0,uv+o2,za,vec2(.5),0.,ch);
 vec3 b=smpCh(t1,uv+o2,zb,vec2(.5),0.,ch);
 vec3 c=mix(a,b,useB);
 float hb=hash(id*7.7+qt*3.1),x0=hash(id+qt)*0.6;
 float blk=step(.965,hb)*amp*step(x0,uv.x)*step(uv.x,x0+0.25);
 c=mix(c,GOLD,blk*.85);
 c*=1.-0.1*amp*step(.5,fract(uv.y*960.));
 c+=GOLD*0.18*pow(bell,8.);
 return c;
}` };
FX.punch = { n: 6, shutter: 0.8, frag: `
vec3 fx(vec2 uv){
 float p=uP;vec2 c=vec2(.5,.48);
 float pa=clamp(p/0.55,0.,1.),pb=clamp((p-0.45)/0.55,0.,1.);
 float za=baseA()*(1.+3.2*pa*pa*pa),sa=0.55*pa*pa;
 float zb=baseB()*(1.+2.2*pow(1.-pb,3.)),sb=0.6*pow(1.-pb,2.5);
 vec3 col;
 if(p<0.5) col=rblur(t0,uv,za,c,sa); else col=rblur(t1,uv,zb,c,sb);
 float r=length((uv-c)*vec2(ASP,1.));
 float flash=exp(-pow((p-.5)/0.09,2.));
 col+=GOLD*flash*(0.5+1.0*exp(-r*r*8.));
 col+=vec3(1.,.95,.8)*flash*exp(-r*r*40.)*1.0;
 float ang=atan(uv.y-c.y,(uv.x-c.x)*ASP);
 float st=pow(vnoise(vec2(ang*14.,uT*30.)),3.);
 col+=GOLD*st*flash*smoothstep(.08,.5,r)*1.2;
 return col;
}` };
FX.burn = { n: 6, shutter: 0.8, frag: `
vec3 fx(vec2 uv){
 float p=uP,e=eio(p),bell=sin(PI*p);
 float za=baseA()+0.35*e,zb=baseB()+0.3*(1.-e)*(1.-e);
 vec3 a=smp(t0,uv,za,vec2(.5),0.04*e);
 vec3 b=smp(t1,uv,zb,vec2(.5),-0.04*(1.-e));
 vec2 np=uv*vec2(3.,5.5)+vec2(0.,uT*0.4);
 float f=fbm(np)*0.75+(1.-uv.y)*0.35;
 float t=e*1.55-0.2;
 float d=f-t;
 float m=smoothstep(0.,0.012,d);
 vec3 col=mix(b,a,m);
 float hot=smoothstep(0.12,0.,d)*m;
 col=mix(col,col*0.2,hot*0.7);
 col+=mix(vec3(1.,.45,.05),vec3(1.,.9,.5),smoothstep(0.05,0.,d))*hot*1.6;
 col+=GOLD*exp(min(d,0.)*16.)*(1.-m)*0.9*smoothstep(0.,0.1,p)*smoothstep(1.,0.9,p);
 float lx=-0.4+1.8*p;
 float l=exp(-pow((uv.x*0.9+uv.y*0.35-lx)/0.35,2.))+0.5*exp(-pow((uv.x*0.6-uv.y*0.5+0.3-lx)/0.22,2.));
 vec3 lc=mix(vec3(1.,.55,.12),GOLD,0.6)*l*bell*0.85;
 col=1.-(1.-col)*(1.-lc);
 col+=GOLD*pow(bell,3.)*0.12;
 return col;
}` };
FX.clock = { n: 6, shutter: 0.8, frag: `
vec3 fx(vec2 uv){
 float p=uP,e=eio(p);
 vec2 c=vec2(.5);
 vec2 d=(uv-c)*vec2(ASP,1.);float r=length(d);
 float ang=fract(atan(d.x,d.y)/(2.*PI));
 float th=e*1.02-0.01;
 float m=smoothstep(th+0.003,th-0.003,ang);
 float za=baseA()+0.4*e,zb=baseB()+0.45*pow(1.-e,2.);
 vec3 a=smp(t0,uv,za,c,0.12*e);
 vec3 b=smp(t1,uv,zb,c,-0.15*(1.-e));
 a*=1.-0.55*smoothstep(0.14,0.,ang-th)*step(th,ang);
 vec3 col=mix(a,b,m);
 float ed=abs(ang-th)*2.*PI*r;
 float ramp=smoothstep(0.,0.04,p)*smoothstep(1.,0.96,p);
 float glow=(exp(-ed*ed/0.0012)*1.2+exp(-ed*14.)*0.5)*ramp;
 col+=GOLD*glow;col+=vec3(1.,.95,.8)*exp(-ed*ed/0.00012)*0.8*ramp;
 float rr=e*1.2;
 col+=GOLD*exp(-pow((r-rr)/0.012,2.))*0.8*ramp;
 return col;
}` };
FX.slats = { n: 8, shutter: 0.8, frag: `
vec3 fx(vec2 uv){
 float p=uP,e=eio(p);const float N=14.;
 float i=min(floor(uv.y*N),N-1.);
 float yc=(i+.5)/N,cc=(uv.y-yc)*N;
 float s=(N-1.-i)/(N-1.);const float st=0.75;
 float lp=clamp(p*(1.+st)-s*st,0.,1.);
 float rot=eio(lp)*PI;
 float cr=cos(rot),sr=sin(rot),k=abs(cr);
 float cs=cc/max(k,0.001);
 vec2 suv=vec2(uv.x,yc+cs/N);
 suv.x=.5+(uv.x-.5)/(1.-0.12*sr)+sr*0.05*(mod(i,2.)*2.-1.);
 float za=baseA()+0.3*e,zb=baseB()+0.25*pow(1.-e,2.);
 vec3 col=rot<PI*.5?smp(t0,suv,za,vec2(.5),0.):smp(t1,suv,zb,vec2(.5),0.);
 col*=mix(1.,0.35,sr*sr);
 float edge=smoothstep(0.5,0.44,abs(cs));
 col=mix(col,GOLD,(1.-edge)*smoothstep(0.,0.3,sr));
 if(abs(cs)>0.5) col=vec3(0.03,0.025,0.008)+GOLD*0.06*sr;
 return col;
}` };

const fxProgs = {};
const getFx = (n) => fxProgs[n] || (fxProgs[n] = prog(FSV, FSH(FX[n].frag)));

// ---- geometry programs (shards, quads) -------------------------------------------------------
const GEOF = `#version 300 es
precision highp float; in vec2 vUv; in vec3 vB; in float vL; in float vS; out vec4 o;
uniform sampler2D tM; uniform float uZ,uRot,uShade,uEdge,uGlow,uBorder; uniform int uMode;
${COMMON}
void main(){
 if(uMode==3){vec2 d=(vUv-.5)*vec2(ASP,1.);o=vec4(GOLD*0.3*uGlow*exp(-dot(d,d)*3.),1.);return;}
 if(uMode==2){vec2 d=abs(vUv-.5)*2.;float a=0.55*(1.-smoothstep(0.7,1.0,max(d.x,d.y)));o=vec4(0.,0.,0.,a);return;}
 vec3 c=smp(tM,vUv,uZ,vec2(.5),uRot)*uShade;
 if(uMode==1){float mb=min(vB.x,min(vB.y,vB.z));c*=vS;c+=GOLD*smoothstep(0.04,0.,mb)*(0.1+0.9*vL*(1.-vL)*4.)*step(0.001,vL);c+=GOLD*0.12*vL*(1.-vL);}
 if(uMode==0&&uBorder>0.){float b=min(min(vUv.x,1.-vUv.x)*1.,min(vUv.y,1.-vUv.y)*0.6);c=mix(GOLD,c,smoothstep(uBorder*0.8,uBorder,b));}
 if(uMode==4){float b=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y));c+=GOLD*smoothstep(0.02,0.,b)*uEdge;}
 o=vec4(c,1.);
}`;
const QV = `#version 300 es
uniform mat4 uM; out vec2 vUv; out vec3 vB; out float vL; out float vS;
void main(){vec2 c[6]=vec2[6](vec2(-1,-1),vec2(1,-1),vec2(1,1),vec2(-1,-1),vec2(1,1),vec2(-1,1));
 vec2 p=c[gl_VertexID];vUv=p*.5+.5;vB=vec3(1.);vL=0.;vS=1.;gl_Position=uM*vec4(p,0.,1.);}`;
const SV = `#version 300 es
precision highp float;
uniform float uP; uniform int uBg;
out vec2 vUv; out vec3 vB; out float vL; out float vS;
const int GX=8, GY=14; const float ASP=0.5625, D=2.4;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
vec2 gp(int x,int y){vec2 g=vec2(float(x),float(y));vec2 j=vec2(h1(g.x*17.+g.y*131.+1.),h1(g.x*53.+g.y*7.+2.))-.5;
 if(x==0||x==GX)j.x=0.;if(y==0||y==GY)j.y=0.;return (g+j*0.7)/vec2(float(GX),float(GY));}
vec2 corner(int tile,int k,int c){int tx=tile%GX,ty=tile/GX;int idx=k==0?c:(c==0?0:c+1);
 ivec2 q[4]=ivec2[4](ivec2(0,0),ivec2(1,0),ivec2(1,1),ivec2(0,1));return gp(tx+q[idx].x,ty+q[idx].y);}
void main(){
 if(uBg==1){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vUv=p;vB=vec3(1.);vL=0.;vS=1.;gl_Position=vec4(p*2.-1.,0.9,1.);return;}
 int vid=gl_VertexID;int tri=vid/3;int c=vid%3;int tile=tri/2;int k=tri%2;
 vec2 P=corner(tile,k,c);
 vec2 cen=(corner(tile,k,0)+corner(tile,k,1)+corner(tile,k,2))/3.;
 float ft=float(tri);
 float r1=h1(ft*1.37+3.),r2=h1(ft*2.91+5.),r3=h1(ft*4.13+7.),r4=h1(ft*5.77+9.);
 float d=length((cen-vec2(.5,.55))*vec2(ASP,1.))*0.55+r1*0.1;
 float st=0.03+d*1.25;
 float lp=clamp((uP-st)/0.4,0.,1.);float a=lp*lp;
 vec3 cenW=vec3((cen.x-.5)*2.*ASP,(cen.y-.5)*2.,0.);
 vec3 rel=vec3((P.x-cen.x)*2.*ASP,(P.y-cen.y)*2.,0.);
 vec3 ax=normalize(vec3(r2-.5,r3-.5,r4-.5)+vec3(0.01));
 float an=lp*(r2-.5)*9.;
 float cs=cos(an),sn=sin(an);
 vec3 rr=rel*cs+cross(ax,rel)*sn+ax*dot(ax,rel)*(1.-cs);
 vec3 nrm=vec3(0.,0.,1.)*cs+cross(ax,vec3(0.,0.,1.))*sn+ax*ax.z*(1.-cs);
 vec3 W=cenW+rr+vec3(cenW.xy*2.2*a+(vec2(r3,r4)-.5)*0.8*a,D*1.5*a*(0.9+0.6*r1));
 float w=(D-W.z)/D;
 gl_Position=vec4(W.x/ASP*1.,W.y,0.,w);
 gl_Position.z=-W.z*0.2*w;
 vUv=P;vB=vec3(c==0,c==1,c==2);vL=lp;vS=lp>0.?0.45+0.55*abs(nrm.z):1.;
}`;
const quadP = prog(QV, GEOF), shardP = prog(SV, GEOF);

// ---- accumulation targets --------------------------------------------------------------------
const blitP = prog(FSV, `#version 300 es
precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D tS; uniform float uA;
void main(){o=vec4(texture(tS,vUv).rgb,uA);}`);
const fbTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, fbTex);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
const rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, W, H);
const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fbTex, 0);
gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);

// ---- tiny matrix helpers (column-major) ------------------------------------------------------
const I4 = () => [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const T = (x, y, z) => { const m = I4(); m[12] = x; m[13] = y; m[14] = z; return m; };
const S = (x, y, z) => { const m = I4(); m[0] = x; m[5] = y; m[10] = z; return m; };
const RX = (a) => { const m = I4(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; };
const RZ = (a) => { const m = I4(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[1] = s; m[4] = -s; m[5] = c; return m; };
const PERSP = (fovy, asp, n, f) => { const t = 1 / Math.tan(fovy / 2), m = new Array(16).fill(0); m[0] = t / asp; m[5] = t; m[10] = (f + n) / (n - f); m[11] = -1; m[14] = 2 * f * n / (n - f); return m; };
const ORTHO = () => S(1 / 0.5625, 1, 0.01);

// ---- textures --------------------------------------------------------------------------------
const tex = [];
const loadTex = (i) => new Promise((ok) => { const im = new Image(); im.onload = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); tex[i] = t; ok(); };
  im.src = `assets/${PHOTOS[i]}.jpg`; });
const bind = (unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); };
const u1 = (p, n, v) => gl.uniform1f(gl.getUniformLocation(p, n), v);
const ui = (p, n, v) => gl.uniform1i(gl.getUniformLocation(p, n), v);
const um = (p, n, v) => gl.uniformMatrix4fv(gl.getUniformLocation(p, n), false, v);

const baseA = (tt) => 1 + 0.04 * tt, baseB = (tt) => 1 + 0.04 * Math.max(tt - 2.35, 0);
const eio = (x) => { x = Math.min(1, Math.max(0, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eoc = (x) => { x = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - x, 3); };
const eob = (x) => { x = Math.min(1, Math.max(0, x)); const c1 = 1.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const ramp = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));

// Draw helpers for geometry fx. Each sets uniforms and issues a quad.
const quad = (m, o) => { gl.useProgram(quadP); um(quadP, 'uM', m); ui(quadP, 'tM', 2); ui(quadP, 'uMode', o.mode || 0);
  u1(quadP, 'uZ', o.z || 1); u1(quadP, 'uRot', o.rot || 0); u1(quadP, 'uShade', o.shade == null ? 1 : o.shade); u1(quadP, 'uEdge', o.edge || 0); u1(quadP, 'uGlow', o.glow || 0); u1(quadP, 'uBorder', o.border || 0);
  if (o.tex != null) bind(2, tex[o.tex]); gl.drawArrays(gl.TRIANGLES, 0, 6); };

const GEO = {};
GEO.shatter = { n: 8, shutter: 0.8, draw(p, tt, ids) {
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS);
  // background B, pushing from zoomed-in
  gl.useProgram(shardP); u1(shardP, 'uP', p); ui(shardP, 'uBg', 1);
  gl.useProgram(shardP);
  const setF = (z, mode, shade) => { ui(shardP, 'tM', 2); ui(shardP, 'uMode', mode); u1(shardP, 'uZ', z); u1(shardP, 'uRot', 0); u1(shardP, 'uShade', shade); u1(shardP, 'uBorder', 0); u1(shardP, 'uEdge', 0); u1(shardP, 'uGlow', 0); };
  bind(2, tex[ids[1]]); setF(baseB(tt) + 0.3 * Math.pow(1 - eoc(p), 2), 0, 0.6 + 0.4 * eio(p * 1.5));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  ui(shardP, 'uBg', 0); bind(2, tex[ids[0]]); setF(baseA(tt) + 0.25 * eio(p), 1, 1);
  gl.drawArrays(gl.TRIANGLES, 0, 8 * 14 * 2 * 3);
  gl.disable(gl.DEPTH_TEST);
} };
GEO.cube = { n: 14, shutter: 0.7, draw(p, tt, ids) {
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS);
  const e = eio(p), bell = Math.sin(Math.PI * p), D0 = 3.4;
  const dist = D0 + 0.8 * Math.pow(bell, 1.3);
  const proj = PERSP(2 * Math.atan(1 / 2.4), 0.5625, 0.1, 20);
  const view = mul(mul(T(0.12 * Math.sin(2 * Math.PI * p), 0, -dist), RZ(0.07 * Math.sin(2 * Math.PI * p))), RX(0));
  const rot = RX(e * Math.PI / 2 * 1.0);
  const VP = mul(proj, view);
  const faceA = mul(rot, mul(T(0, 0, 1), S(0.5625, 1, 1)));
  const faceB = mul(rot, mul(T(0, 1, 0), mul(RX(-Math.PI / 2), S(0.5625, 1, 1))));
  quad(T(0, 0, 0.999), { mode: 3, glow: 1 });
  quad(mul(VP, faceA), { tex: ids[0], z: baseA(tt) + 0.12 * e, shade: 1 - 0.65 * e, mode: 4, edge: bell });
  quad(mul(VP, faceB), { tex: ids[1], z: baseB(tt) + 0.14 * (1 - e), shade: 0.35 + 0.65 * e, mode: 4, edge: bell });
  gl.disable(gl.DEPTH_TEST);
} };
GEO.collage = { n: 14, shutter: 0.7, draw(p, tt, ids) {
  const G = 1 + 0.08 * ramp(p, 0, 0.7), rg = 0.03 * Math.sin(Math.PI * Math.min(1, p / 0.8));
  const O = mul(ORTHO(), mul(S(G, G, 1), RZ(rg)));
  const bellG = Math.sin(Math.PI * ramp(p, 0, 0.8));
  quad(I4(), { mode: 3, glow: 0.4 + 1.2 * bellG });
  const lerp = (a, b, t) => a + (b - a) * t;
  // card = {c:[x,y], hw, hh, rot}
  const slots = [
    { c: [-0.2, 0.52], hw: 0.26, hh: 0.46, r: 0.12 },
    { c: [0.2, 0.12], hw: 0.26, hh: 0.46, r: -0.10 },
    { c: [-0.17, -0.38], hw: 0.26, hh: 0.46, r: 0.07 },
    { c: [0.17, -0.06], hw: 0.30, hh: 0.533, r: -0.05 }
  ];
  const full = { c: [0, 0], hw: 0.5625, hh: 1, r: 0 };
  const mix = (a, b, t) => ({ c: [lerp(a.c[0], b.c[0], t), lerp(a.c[1], b.c[1], t)], hw: lerp(a.hw, b.hw, t), hh: lerp(a.hh, b.hh, t), r: lerp(a.r, b.r, t) });
  const drift = (i, s) => [0.012 * Math.sin(tt * 2.3 + i * 1.7) * s, 0.012 * Math.cos(tt * 1.9 + i) * s];
  const out = ramp(p, 0.68, 1.0), eo = eio(out); // resolve
  const cards = [];
  // A: full frame shrinks into slot 0
  { const t = eio(ramp(p, 0, 0.24)); const k = mix(full, slots[0], t); cards.push({ k, tex: ids[0], z: baseA(tt) + 0.1 * t, outv: [-1, 1], bw: 0.03 * t }); }
  // C, D, B fly in
  const fly = (slot, from, a, b) => { const t = eob(ramp(p, a, b)); const s = slots[slot]; return { c: [lerp(from[0], s.c[0], t), lerp(from[1], s.c[1], t)], hw: s.hw, hh: s.hh, r: lerp(s.r + (from[0] > 0 ? 0.5 : -0.5), s.r, t) }; };
  cards.push({ k: fly(1, [1.6, 0.4], 0.10, 0.40), tex: ids[2], z: 1.1 + 0.05 * p, outv: [1, 1], bw: 0.03 });
  cards.push({ k: fly(2, [-1.6, -0.9], 0.20, 0.50), tex: ids[4], z: 1.1 + 0.05 * p, outv: [-1, -1], bw: 0.03 });
  // B flies in from below then expands
  { const t = eob(ramp(p, 0.30, 0.60)); const s = slots[3]; const k0 = { c: [lerp(0.4, s.c[0], t), lerp(-2.4, s.c[1], t)], hw: s.hw, hh: s.hh, r: lerp(-0.4, s.r, t) };
    const k = mix(k0, full, eo); cards.push({ k, tex: ids[3], z: lerp(1.15, baseB(tt), eo), outv: [0, 0], bw: 0.03 * (1 - eo) }); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  cards.forEach((cd, i) => {
    const last = i === cards.length - 1; const push = last ? 0 : eo; // others pushed outward as B swallows
    const dr = drift(i, last ? 0 : 1 - eo);
    const cx = cd.k.c[0] + dr[0] + cd.outv[0] * 0.5 * push, cy = cd.k.c[1] + dr[1] + cd.outv[1] * 0.7 * push;
    const sc = 1 + 0.5 * push;
    const M = mul(O, mul(T(cx, cy, 0), mul(RZ(cd.k.r), S(cd.k.hw * sc, cd.k.hh * sc, 1))));
    const border = cd.bw;
    if (!(last && eo > 0.98) && !(i === 0 && p < 0.001)) {
      const Ms = mul(O, mul(T(cx + 0.02, cy - 0.025, 0), mul(RZ(cd.k.r), S(cd.k.hw * sc * 1.08, cd.k.hh * sc * 1.06, 1))));
      quad(Ms, { mode: 2 });
    }
    quad(M, { tex: cd.tex, z: cd.z, border: border, mode: 0 });
  });
  gl.disable(gl.BLEND);
} };

// ---- frame -----------------------------------------------------------------------------------
const drawScene = (tt) => {
  const p = Math.min(1, Math.max(0, (tt - T0) / DUR)), ids = PAIRS[name];
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, W, H);
  gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  if (FX[name]) { const pr = getFx(name); gl.useProgram(pr); bind(0, tex[ids[0]]); bind(1, tex[ids[1]]); ui(pr, 't0', 0); ui(pr, 't1', 1); u1(pr, 'uP', p); u1(pr, 'uT', tt); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  else GEO[name].draw(p, tt, ids);
};
const go = async (t) => {
  const def = FX[name] || GEO[name];
  const inT = t > T0 - 0.05 && t < T0 + DUR + 0.05; const n = inT ? def.n : 1;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  for (let k = 0; k < n; k++) {
    const tt = n === 1 ? t : t + ((k + 0.5) / n - 0.5) * def.shutter / FPS;
    drawScene(tt);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(blitP); bind(3, fbTex); ui(blitP, 'tS', 3); u1(blitP, 'uA', 1 / (k + 1)); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND);
  }
  gl.finish();
};
window.__reel = { total: TOTAL, fps: FPS, go, name, names: NAMES, transition: [T0, T0 + DUR] };
Promise.all(PHOTOS.map((_, i) => loadTex(i))).then(() => { document.body.dataset.ready = '1'; });
})();
