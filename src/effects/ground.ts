import { program, SCREEN } from "./gl";

// Adapted from the supplied portfolio’s contour shader. Draw only while the view changes.
const FRAG = `
in vec2 uv;out vec4 o;
uniform vec2 size,ptr,edge;uniform float t,y,lift,dpr,first,spotK,tintK,day;
uniform vec3 base[2],high[2],low[2],ink[2],lamp[2],spotC,tint;uniform vec2 inkA[2];
uniform vec4 spot;
vec3 m3(vec3 x){return x-floor(x/289.)*289.;}vec4 m4(vec4 x){return x-floor(x/289.)*289.;}vec4 pm(vec4 x){return m4((x*34.+1.)*x);}
float sn(vec3 v){const vec2 C=vec2(1./6.,1./3.);vec3 i=floor(v+dot(v,C.yyy)),x0=v-i+dot(i,C.xxx),g=step(x0.yzx,x0.xyz),l=1.-g,i1=min(g,l.zxy),i2=max(g,l.zxy),x1=x0-i1+C.x,x2=x0-i2+C.y,x3=x0-.5;i=m3(i);
vec4 p=pm(pm(pm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));vec3 ns=vec3(.285714285714,-.928571428571,.142857142857);
vec4 j=p-49.*floor(p*ns.z*ns.z),x_=floor(j*ns.z),y_=floor(j-7.*x_),x=x_*ns.x+ns.yyyy,yy=y_*ns.x+ns.yyyy,h=1.-abs(x)-abs(yy),b0=vec4(x.xy,yy.xy),b1=vec4(x.zw,yy.zw),s0=floor(b0)*2.+1.,s1=floor(b1)*2.+1.,sh=-step(h,vec4(0.)),a0=b0.xzyw+s0.xzyw*sh.xxyy,a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x),p1=vec3(a0.zw,h.y),p2=vec3(a1.xy,h.z),p3=vec3(a1.zw,h.w);vec4 nm=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m*=m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 p=vec2(uv.x*size.x,(1.-uv.y)*size.y);           // css pixels from the top left
  vec2 q=(p+vec2(0.,y))/640.;
  float h=sn(vec3(q,t))*.7+sn(vec3(q*2.1+7.3,t*1.3+4.))*.2;
  float shore=h;                                         // the edge between two tones follows the land, not the pointer
  vec2 d=(p-ptr)/250.;float near=lift*exp(-dot(d,d));h+=near*.26;
  float L=h*2.6+3.;                                      // one unit is one sheet, four lines to a sheet
  vec2 g=vec2(dFdx(L),-dFdy(L))*dpr;float gd=max(length(g),1e-4);vec2 n=g/gd;
  float b=floor(L),f=L-b,up=(1.-f)/gd,dn=f/gd;         // distance to the sheet above and to our own edge, css pixels
  float edgeFade=smoothstep(0.,56.,min(p.y,size.y-p.y));
  float yy=p.y+shore*24.*edgeFade,aa=.8/dpr,night=first;
  night=mix(night,1.-night,smoothstep(edge.x-aa,edge.x+aa,yy));night=mix(night,1.-night,smoothstep(edge.y-aa,edge.y+aa,yy));
  float s=.5+.5*dot(n,normalize(vec2(-.6,-.8)));         // light from the top left
  float ev=clamp((b-.6)/4.4,0.,1.);
  vec3 B=mix(base[0],base[1],night),H=mix(high[0],high[1],night),D=mix(low[0],low[1],night),K=mix(ink[0],ink[1],night),A=mix(lamp[0],lamp[1],night);vec2 a2=mix(inkA[0],inkA[1],night);
  vec3 c=ev<.5?mix(D,B,ev*2.):mix(B,H,ev*2.-1.);
  float calm=0.;
  if(spotK>.001){vec2 e=(p-spot.xy)/spot.zw;float r=dot(e,e);calm=spotK*exp(-r*1.15);c=mix(c,spotC,calm);}
  c=mix(c,mix(mix(c,tint,.13),c*mix(vec3(1.),tint*1.06,.5),day),tintK*(1.-night));   // like coloured light by day, a faint glow by night
  float sh=exp(-up/(3.+13.*s))*(.18+.82*s)*(1.-calm*.75);
  c=mix(c,D*mix(.86,.45,night),sh*mix(.42,.6,night));    // the sheet above throws a soft shadow
  c+=(H-B)*exp(-dn/1.3)*(1.-s)*mix(.9,1.5,night)*(1.-calm);   // and our own edge catches the light
  float hl=L*4.,k=floor(hl+.5),e1=abs(hl-k)/(gd*4.),step_=1.-step(.5,mod(k,4.));
  float lw=mix(.42,.7,step_),la=(1.-smoothstep(lw-aa*.7,lw+aa*.7,e1))*mix(a2.x,a2.y,step_)*smoothstep(.0012,.006,gd*4.)*(1.-calm*.8);
  c=mix(c,mix(K,A,clamp(near*1.5,0.,1.)),clamp(la*(1.+near*3.2),0.,.95));
  c=mix(c,A,near*.05);
  o=vec4(c+(hash(gl_FragCoord.xy)-.5)/200.,1.);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

type Sheet = { base: string; high: string; low: string; ink: string; lamp: string; inkA: [number, number] };
const night: Sheet = {
  base: '#0c1824', high: '#162a3a', low: '#08121d', ink: '#9dcbec', lamp: '#f5ba73', inkA: [0.075, 0.15],
};
const paper: Sheet = {
  base: '#e7ecee', high: '#f6f5f1', low: '#cfdae2', ink: '#3d6179', lamp: '#b37435', inkA: [0.11, 0.22],
};
const slate: Sheet = {
  base: '#14283a', high: '#213c51', low: '#0e1c2c', ink: '#aac5dc', lamp: '#ffbe76', inkA: [0.11, 0.21],
};

export interface GroundFrame {
  width: number;
  height: number;
  dpr: number;
  dark: boolean;
  heroHeight: number;
  scroll: number;
  nightAtTop: boolean;
  edges: number[];
  tint?: string;
  x: number;
  y: number;
  lift: number;
  time: number;
}

function createGround(canvas: OffscreenCanvas) {
  const gl = canvas.getContext('webgl2', {
    antialias: false, alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return;
  const { p, u } = program(gl, SCREEN, FRAG);
  gl.useProgram(p);
  canvas.addEventListener('webglcontextlost', () => postMessage('fallback'));
  const palette = (dark: boolean) => {
    [dark ? slate : paper, night].forEach((s, i) => {
      for (const key of ['base', 'high', 'low', 'ink', 'lamp'] as const) {
        gl.uniform3fv(gl.getUniformLocation(p, `${key}[${i}]`), rgb(s[key]));
      }
      gl.uniform2fv(gl.getUniformLocation(p, `inkA[${i}]`), s.inkA);
    });
    gl.uniform3fv(u.spotC, rgb(dark ? '#446684' : '#fffcf5'));
    gl.uniform1f(u.day, dark ? 0 : 1);
  };

  let theme: boolean | undefined;
  return (view: GroundFrame) => {
    const { width, height, dpr, dark, heroHeight, scroll, nightAtTop, edges, tint, x, y, lift, time } = view;
    if (theme !== dark) {
      theme = dark;
      palette(dark);
    }
    const w = Math.max(1, Math.round(width * dpr));
    const h = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(u.size, width, height);
    gl.uniform1f(u.dpr, dpr);
    gl.uniform1f(u.first, nightAtTop ? 1 : 0);
    gl.uniform2f(u.edge, edges[0] ?? 1e5, edges[1] ?? 1e5);
    gl.uniform1f(u.t, time);
    gl.uniform1f(u.y, scroll * .4);
    gl.uniform2f(u.ptr, x, y);
    gl.uniform1f(u.lift, lift);
    gl.uniform1f(u.spotK, scroll < heroHeight ? 1 : 0);
    gl.uniform4f(u.spot, width / 2, heroHeight * .4 - scroll, width * .38, heroHeight * .58);
    gl.uniform1f(u.tintK, tint ? .24 : 0);
    if (tint) gl.uniform3fv(u.tint, rgb(tint));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

self.onmessage = ({ data }: MessageEvent<{ canvas: OffscreenCanvas; first: GroundFrame }>) => {
  const draw = createGround(data.canvas);
  if (!draw) return postMessage('fallback');
  draw(data.first);
  postMessage('ready');
  self.onmessage = ({ data }: MessageEvent<GroundFrame>) => {
    draw(data);
    postMessage('drawn');
  };
};
