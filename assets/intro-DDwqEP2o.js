(function(){"use strict";function C(e,o,n){const r=e.createProgram();for(const[t,a]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,n]]){const f=e.createShader(t);e.shaderSource(f,`#version 300 es
precision highp float;
`+a),e.compileShader(f),e.attachShader(r,f),e.deleteShader(f)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)&&!e.isContextLost())throw new Error(e.getProgramInfoLog(r)??"link");const c={},s=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){const a=e.getActiveUniform(r,t).name;c[a]=e.getUniformLocation(r,a)}return{p:r,u:c}}const G=(e,o=0,n=1)=>Math.min(n,Math.max(o,e)),U=(e,o,n)=>G((e-o)/n),S=e=>e*e*(3-2*e),g=38,R=18,D=[[0,0],[0,11],[7,18],[20,18],[20,0],[15,0],[15,5],[6,5],[10,9],[15,9],[15,14],[9,14],[5,10],[5,0]],B=[[23,0],[23,18],[38,18],[34,14],[28,14],[28,11],[36,11],[32,7],[28,7],[28,0]];[D,B].map(e=>"M"+e.map(([o,n])=>`${o} ${R-n}`).join("L")+"Z").join("");const W=3,E=.27,$=1.12;function I(e,o){const n=e.length,r=e.map((c,s)=>{const t=e[(s+1)%n],a=Math.hypot(t[0]-c[0],t[1]-c[1]),f=-(t[1]-c[1])/a,i=(t[0]-c[0])/a;return[f,i,f*c[0]+i*c[1]+o]});return e.map((c,s)=>{const[t,a,f]=r[(s+n-1)%n],[i,l,m]=r[s],p=t*l-a*i;return[(f*l-a*m)/p,(t*m-f*i)/p]})}function N(e){const o=[],n=(t,a,f=0)=>{for(let i=1;i<t.length-1;i++)for(const l of[t[0],t[i],t[i+1]])o.push(...l,...a,f)},c=I(e,.0035),s=I(e,.0035+.016);return n(s.map(([t,a])=>[t,a,0]),[0,0,1]),e.forEach((t,a)=>{const f=(a+1)%e.length,i=e[f],l=Math.hypot(i[0]-t[0],i[1]-t[1]),m=(i[1]-t[1])/l,p=-(i[0]-t[0])/l,h=Math.SQRT1_2;n([[...s[a],0],[...c[a],-.016],[...c[f],-.016],[...s[f],0]],[m*h,p*h,h]),n([[...c[a],-.016],[...c[a],-1.5],[...c[f],-1.5],[...c[f],-.016]],[m,p,0])}),n(I(e,-.004).map(([t,a])=>[t,a,-1.5+.02]),[0,0,1],1),new Float32Array(o)}const d=E/2,K=N([[-d,-d],[d,-d],[d,d],[-d,d]]),Q=N([[-d,-d],[d,-d],[-d,d]]);function O(e,o,n){let r=!1;for(let c=0,s=e.length-1;c<e.length;s=c++){const[t,a]=e[c],[f,i]=e[s];a>n!=i>n&&o<(f-t)*(n-a)/(i-a)+t&&(r=!r)}return r}function Y(e,o){if(e<-10||o<-10||e>g+10||o>R+10)return 10*E;let n=1e9;for(const r of[D,B])r.forEach(([c,s],t)=>{const[a,f]=r[(t+1)%r.length],i=a-c,l=f-s,m=Math.min(1,Math.max(0,((e-c)*i+(o-s)*l)/(i*i+l*l)));n=Math.min(n,(c+i*m-e)**2+(s+l*m-o)**2)});return Math.sqrt(n)*E}function Z(e,o){let n=7;const r=()=>(n=n*16807%2147483647)/2147483647,c=[],s=[],t=Math.ceil(e/E-g/2+2),a=Math.ceil(o/E-R/2+2),f=(i,l)=>O(D,i,l)||O(B,i,l);for(let i=-t;i<g+t;i++)for(let l=-a;l<R+a;l++){const m=(i+.5-g/2)*E,p=(l+.5-R/2)*E,h=Y(i+.5,l+.5),y=r(),T=r();if(i<0||l<0||i>=g||l>=R){c.push(m,p,0,h,y,T,0);continue}const A=[[.25,.25],[.75,.25],[.75,.75],[.25,.75]].map(([M,b])=>f(i+M,l+b)),w=A.filter(Boolean).length;if(w===4||w===0)c.push(m,p,w?1:0,w?0:h,y,T,0);else{const M=A.findIndex((b,k)=>b&&!A[(k+2)%4]);s.push(m,p,1,0,y,T,M,m,p,0,.02,T,y,(M+2)%4)}}return{squares:new Float32Array(c),halves:new Float32Array(s),radius:Math.hypot((g/2+t)*E,(R/2+a)*E)}}const q=`
layout(location=0) in vec3 pos;layout(location=1) in vec3 nor;layout(location=2) in float kind;
layout(location=3) in vec4 A;layout(location=4) in vec3 B;
uniform mat4 view;uniform float t,far_;
out vec3 n,wp;out vec4 k;out vec3 q;out float gone;
float back(float x){float y=x-1.;return 1.+2.15*y*y*y+1.15*y*y;}
void main(){
  float a=B.z*1.5707963,c=cos(a),s=sin(a);mat2 R=mat2(c,s,-s,c);
  vec3 p=vec3(R*pos.xy,pos.z);n=vec3(R*nor.xy,nor.z);
  float on=A.z,start=.24+1.42*clamp((A.x+5.13)/10.26,0.,1.)+B.y*.17+(A.y+2.4)*.018,m=clamp((t-start)/.62,0.,1.);
  float up=smoothstep(0.,.8,m);
  float idle=.085*sin(A.x*1.05+t*2.3)*sin(A.y*1.25-t*1.7)*(1.-smoothstep(1.6,2.3,t));
  float push=.15*exp(-pow((t-start-.14)*5.,2.))*exp(-A.w*1.5);
  float z=(B.x-.5)*.05*(1.-on*up)+idle*(1.-on*up)+push*(1.-on);
  z=mix(z,${$.toFixed(2)},on*(m>0.?back(m):0.));
  float go=${W.toFixed(2)}+length(A.xy)/far_*.66+B.y*.12,f=clamp((t-go)/.58,0.,1.),ready=smoothstep(go-.2,go,t);
  z+=-.32*ready*on+.08*ready*(1.-on)-f*f*9.;
  float size=1.-smoothstep(.3,1.,f);
  if(kind>.5)size=1.-smoothstep(0.,.3,f);
  wp=vec3(A.xy+p.xy*size,z+p.z*size);
  k=vec4(on*up,exp(-A.w/.2)*smoothstep(start-.1,start+.5,t),kind,exp(-pow((t-go)*6.,2.)));
  q=vec3(B.x-.5,B.y-.5,-pos.z);gone=f;
  gl_Position=size<.004?vec4(2.,2.,2.,1.):view*vec4(wp,1.);
}`,J=`
precision highp sampler2DShadow;
in vec3 n,wp;in vec4 k;in vec3 q;in float gone;out vec4 o;
uniform vec3 eye,sky;uniform mat4 sun;uniform sampler2DShadow map;uniform float sweep,fade;
const vec3 L=normalize(vec3(-.52,.62,.78));
float lamp(vec2 p,vec2 c,vec2 h,float b){vec2 d=abs(p-c)-h;return (1.-smoothstep(-b,b,d.x))*(1.-smoothstep(-b,b,d.y));}
// Studio lamps hanging in front of the wall, seen in the metal.
float studio(vec3 r,vec3 p){
  float top=.5+.5*r.y,a=.035+.10*top*top;
  if(r.z>.02){vec2 h=p.xy+r.xy*((15.-p.z)/r.z);
    a+=.86*lamp(h,vec2(-10.,12.),vec2(9.,5.),10.)+.26*lamp(h,vec2(17.,2.),vec2(2.5,12.),6.);
    vec2 w=vec2(h.x*.94+h.y*.34,0.);a+=1.9*lamp(w,vec2(sweep,0.),vec2(.5,1.),2.6);}
  a+=.7*lamp(vec2(r.x*10.,r.y*10.),vec2(-7.,5.),vec2(3.),4.)*(1.-r.z*r.z);
  return a;}
float shade(vec3 p,vec3 nn){
  vec3 s=(sun*vec4(p+nn*.018,1.)).xyz*.5+.5;if(any(lessThan(s.xy,vec2(.002)))||any(greaterThan(s.xy,vec2(.998))))return 1.;
  float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,l=0.;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
  for(int i=0;i<4;i++){float f=float(i)+.5;float g=f*2.39996;l+=texture(map,vec3(s.xy+R*vec2(cos(g),sin(g))*sqrt(f/4.)*.0085,s.z-.0012));}
  return l*.25;}
void main(){
  float up=k.x,top=step(.9,n.z);
  vec3 N=normalize(n+vec3(q.xy,0.)*top*mix(.075,.026,up)),V=normalize(eye-wp),R=reflect(-V,N);
  float sh=shade(wp,n),lit=max(dot(N,L),0.)*sh,fr=pow(1.-max(dot(N,V),0.),5.);
  float hole=smoothstep(.9,0.,q.z)*.75+.25;                     // darker further down the gaps
  float deep=mix(1.,hole*hole,1.-top);if(n.z>.3&&n.z<.9)deep=mix(.8,1.,up);

  float env=studio(R,wp);
  vec3 wall=vec3(.009,.018,.029)*(.55+lit*1.5)+vec3(.075,.12,.168)*env*(.30+.7*sh)*(1.+fr*3.);
  vec3 bright=vec3(.54,.53,.48)*(.10+lit*.50)+vec3(.75,.7,.6)*env*(.5+.5*sh)*(1.-.10*clamp(.4-wp.y*.3,0.,1.));
  vec3 c=mix(wall*(1.-.45*k.y),bright,up)*deep;
  vec3 amber=vec3(1.,.46,.09);                                // a thin light under the letters
  c+=amber*(1.-up)*top*k.y*k.y*.045;
  c+=amber*up*(1.-top)*exp(-max(wp.z,0.)*5.2)*.20;
  c+=vec3(.95,.57,.21)*k.w*mix(.012,.05,up);
  if(k.z>.5)c=vec3(.0035,.003,.0055)+amber*k.y*.05;
  c*=fade;
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
  c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
  c=mix(c,sky,smoothstep(.08,.62,gone));                  // the page is bright: falling blocks fade into its light
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  o=vec4(c+(grain-.5)/255.,1.);
}`,tt="out vec4 o;void main(){o=vec4(1.);}",et=(e,o)=>[e[0]-o[0],e[1]-o[1],e[2]-o[2]],z=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],L=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],P=e=>{const o=Math.hypot(...e);return[e[0]/o,e[1]/o,e[2]/o]};function X(e,o){const n=P(et(e,o)),r=P(z([0,1,0],n)),c=z(n,r);return[r[0],c[0],n[0],0,r[1],c[1],n[1],0,r[2],c[2],n[2],0,-L(r,e),-L(c,e),-L(n,e),1]}function V(e,o){const n=new Float32Array(16);for(let r=0;r<4;r++)for(let c=0;c<4;c++)for(let s=0;s<4;s++)n[r*4+c]+=e[s*4+c]*o[r*4+s];return n}const ot=(e,o,n,r,c)=>{const s=n/e;return[s/o,0,0,0,0,s,0,0,0,0,(c+r)/(r-c),-1,0,0,2*c*r/(r-c),0]},nt=(e,o,n,r)=>[1/e,0,0,0,0,1/o,0,0,0,0,-2/(r-n),0,0,0,-32/(r-n),1],F=37,H=e=>{const o=S(U(e,0,4.2)),n=-.3+.13*o,r=-.41+.13*o;return[Math.sin(n)*Math.cos(r)*F,Math.sin(r)*F,Math.cos(n)*Math.cos(r)*F]};function rt(e,o){let n=0,r=0;for(const c of[0,9]){const s=H(c),t=P(s),a=P(z([0,1,0],t)),f=z(t,a);for(const i of[-1,1])for(const l of[-1,1]){const m=[0,1,2].map(h=>-t[h]*F+a[h]*i*e*o+f[h]*l*e),p=-(s[2]+1)/m[2];n=Math.max(n,Math.abs(s[0]+m[0]*p)),r=Math.max(r,Math.abs(s[1]+m[1]*p))}}return[n+.6,r+.6]}function ct({canvas:e,width:o,height:n,dpr:r,dark:c,mobile:s}){const t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0});if(!t)return null;const a=c?[.09,.16,.23]:[.92,.94,.945],f=C(t,q,J),i=C(t,q,tt),l=[],m=[],p=u=>{const x=t.createBuffer();return l.push(x),t.bindBuffer(t.ARRAY_BUFFER,x),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),x},h=(u,x,v,_,ut=0)=>{t.enableVertexAttribArray(u),t.vertexAttribPointer(u,x,t.FLOAT,!1,v*4,_*4),t.vertexAttribDivisor(u,ut)},y=s?512:768,T=t.createTexture();t.bindTexture(t.TEXTURE_2D,T),t.texStorage2D(t.TEXTURE_2D,1,t.DEPTH_COMPONENT24,y,y),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE);for(const u of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,u,t.NEAREST);for(const u of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,u,t.CLAMP_TO_EDGE);const A=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,A),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,T,0),t.drawBuffers([t.NONE]);const w=V(nt(7.2,5.4,2,30),X([-7.6,9.1,11.4],[0,0,0])),M=Math.min(r,1.25,Math.sqrt((s?48e4:105e4)/(o*n)));e.width=Math.max(1,Math.round(o*M)),e.height=Math.max(1,Math.round(n*M));const b=Math.min(3.5,Math.max(.32,o/n)),k=Math.max(9.4,12.6/b)/2,{squares:st,halves:at,radius:it}=Z(...rt(k,b)),ft=it,lt=[[K,st],[Q,at]].map(([u,x])=>{const v=t.createVertexArray();return m.push(v),t.bindVertexArray(v),p(u),h(0,3,7,0),h(1,3,7,3),h(2,1,7,6),p(x),h(3,4,7,0,1),h(4,3,7,4,1),{vao:v,verts:u.length/7,count:x.length/7}}),j=(u,x,v)=>{t.uniformMatrix4fv(u.view,!1,x),t.uniform1f(u.t,v),t.uniform1f(u.far_,ft);for(const _ of lt)t.bindVertexArray(_.vao),t.drawArraysInstanced(t.TRIANGLES,0,_.verts,_.count)};return{draw(u){t.enable(t.DEPTH_TEST),t.bindFramebuffer(t.FRAMEBUFFER,A),t.viewport(0,0,y,y),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(i.p),j(i.u,w,u),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(f.p);const x=H(u),{u:v}=f;t.uniform3fv(v.eye,x),t.uniform3fv(v.sky,a),t.uniformMatrix4fv(v.sun,!1,w),t.uniform1i(v.map,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T),t.uniform1f(v.sweep,-24+60*S(U(u,1.75,1.5))),t.uniform1f(v.fade,S(U(u,0,.45))),j(v,V(ot(k,b,F,20,70),X(x,[0,0,.3])),u)},dispose(){m.forEach(u=>t.deleteVertexArray(u)),l.forEach(u=>t.deleteBuffer(u)),t.deleteTexture(T),t.deleteFramebuffer(A),t.deleteProgram(f.p),t.deleteProgram(i.p)}}}self.onmessage=({data:e})=>{if(typeof requestAnimationFrame!="function")return;const o=ct(e);if(!o)return;const n=()=>performance.timeOrigin+performance.now()-e.started;if(n()>750)return o.dispose();const r=e.mobile?510:430;let c=-1/0;const s=()=>{const t=n();if(e.mobile&&t-c<30){requestAnimationFrame(s);return}c=t;const a=Math.min(4.48,Math.max(.22,t/r));o.draw(a),a<4.48?requestAnimationFrame(s):o.dispose()};s(),postMessage("ready")}})();
