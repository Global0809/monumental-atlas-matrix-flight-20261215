const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./london-district-2I-CBnFy.js","./three.module-D2qigmqQ.js","./rolldown-runtime-DK3Fl9T5.js","./liquid-pass-o3lnkYEu.js","./water-BXQtvCcE.js","./index-C_W0o-10.js","./index-Jv7XxPUj.css","./terrestrial-reflection-zATWVJ_q.js","./bodies-BauvtHy6.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,C as i,D as a,Dt as o,F as s,G as c,H as l,I as u,L as d,M as f,Mt as p,O as m,Ot as h,P as g,Q as _,R as v,S as y,T as b,Tt as x,U as S,V as C,W as w,X as T,_t as E,at as D,b as O,c as k,ct as A,dt as ee,et as j,h as M,i as te,it as N,j as P,k as ne,kt as F,l as I,lt as L,mt as R,nt as z,p as re,pt as ie,s as B,st as ae,t as oe,tt as V,ut as H,v as U,vt as W,wt as G,y as K}from"./three.module-D2qigmqQ.js";import{a as se,c as ce,d as q,f as le,i as J,l as ue,m as de,n as fe,o as pe,p as me,r as he,s as ge,u as _e}from"./index-C_W0o-10.js";import{a as ve,c as ye,d as Y,i as be,l as X,m as Z,n as xe,o as Se,p as Q,t as Ce,u as we}from"./water-BXQtvCcE.js";import{n as Te,t as Ee}from"./field-BWczsnxM.js";import{i as De}from"./earth-B1317DFb.js";import{t as Oe}from"./forest-figure-98Vf6Ba0.js";function ke(e){let t=e?576:320,n=e?56:32,r=new V(1,1,t,n),i=r.attributes.position,a=r.attributes.uv,o=e=>new F(1.426*Math.cos(e),1.356*Math.sin(e),.195*Math.sin(2*e+.52)+.06*Math.sin(3*e-.1)),s=new F(0,0,1),c=new F,l=new F;for(let e=0;e<=t;e++){let r=Math.PI*2*e/t,u=o(r),d=o(r+25e-5).sub(o(r-25e-5)).normalize();c.crossVectors(d,s).normalize().applyAxisAngle(d,1.03*Math.sin(r*2-.23)+.63*Math.cos(r+.68)),l.crossVectors(c,d).normalize();let f=.123+.062*Math.sin(2*r+.6)+.021*Math.cos(r-.48),p=e=>Math.sign(e)*Math.abs(e)**.72;for(let r=0;r<=n;r++){let o=r*Math.PI*2/n,s=u.clone().addScaledVector(c,f*p(Math.cos(o))).addScaledVector(l,.072*p(Math.sin(o))),d=r*(t+1)+e;i.setXYZ(d,s.x,s.y,s.z),a.setXY(d,e/t,r/n)}}r.computeVertexNormals();let u=r.attributes.normal;function d(e,t){let n=new F().fromBufferAttribute(u,e).add(new F().fromBufferAttribute(u,t)).normalize();u.setXYZ(e,n.x,n.y,n.z),u.setXYZ(t,n.x,n.y,n.z)}for(let e=0;e<=n;e++)d(e*(t+1),e*(t+1)+t);for(let e=0;e<=t;e++)d(e,n*(t+1)+e);return r.computeBoundingSphere(),r}var Ae=`
 varying vec3 N,V,L;
 varying vec2 st;
 void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   V=-v.xyz;N=normalMatrix*normal;st=uv;L=position;
   gl_Position=projectionMatrix*v;
 }
`,je=`
 uniform float time,umbra,spread,drive,hasPlate;
 uniform vec3 key;
 uniform sampler2D plate;
 uniform vec2 size;
 uniform sampler2D inlays;
 varying vec3 N,V,L;varying vec2 st;
 float strip(float d,float s){return exp(-d*d/(s*s));}
 float fine(float x,float w){
   return 1.-smoothstep(w*.35,w+fwidth(x),abs(x));
 }
 vec3 boxlight(vec3 r){
    float u=r.x+.42*r.z+.16*sin(time*.34);
    float v=r.y+.31*r.x+.14*cos(time*.17);
    float hl=strip(u+.6,.14)*.33+strip(u+.63,.026)*.96+strip(u+.575,.012)*.76;
    float soft=strip(v-.62,.26)*.19+strip(v-.52,.07)*.74+strip(v-.46,.021)*.63;
    float blue=strip(u-.62,.17)+strip(v+.45,.046)*.5;
    float amber=strip(v+.88,.23)+strip(u-.18,.086)*.61;
    return vec3(.74,1.,.97)*(hl+soft)+vec3(.19,.52,.95)*blue*.89+
       vec3(.99,.76,.49)*amber*.79+vec3(.77,.94,1.25)*pow(max(0.,dot(r,normalize(vec3(-.38,.72,.55)))),96.)*.87;
 }
 void main(){
   vec3 view=normalize(V),n=normalize(N);
   if(dot(n,view)<0.)n=-n;
   vec3 ref=reflect(-view,n);
   float incidence=max(0.,dot(view,n));
   float rim=pow(1.-incidence,2.4);
   float phase=st.x*6.2831853;
   float cut=st.y;
   float shine=.5+.5*sin(phase*2.-time*.31+1.14);
   float warmth=pow(.5+.5*cos(phase*2.+1.8-time*.18),2.);
   float facing=clamp(.5+.5*dot(normalize(L.xy),normalize(key.xy)),0.,1.);
   vec3 cold=vec3(.28,.78,.91),warm=vec3(1.,.65,.35);
   vec3 metal=mix(mix(cold,vec3(.7,.69,.99),shine),warm,.75*warmth+.2*umbra);
   vec3 prismatic=.6+.4*cos(6.283185*(vec3(.03,.31,.6)+
       1.02*incidence+.36*sin(phase*3.-.24*time)+.035*ref.y));
   vec3 box=boxlight(ref);
   vec3 rev=boxlight(reflect(-view,normalize(n+vec3(.09,-.035,.027))));
   vec2 screen=gl_FragCoord.xy/max(size,vec2(1.));
   vec3 ray=refract(-view,n,.667);
   vec2 bend=(ray.xy+view.xy)*.147*vec2(size.y/max(size.x,1.),1.);
   vec3 transmit=vec3(.0);
   if(hasPlate>.5){
     transmit=vec3(texture2D(plate,screen+bend*1.063).r,texture2D(plate,screen+bend).g,texture2D(plate,screen+bend*.935).b);
     transmit+=texture2D(plate,screen-bend*.7).rgb*.18;
   }
   vec3 glass=vec3(.018,.029,.036)+metal*(.012+.043*shine);
   glass+=transmit*vec3(.81,.93,.95)*(.66-.46*rim);
   float bevel=pow(abs(cos(cut*6.2831853)),6.);
   float light=(.42+.58*facing)*(.62+.38*shine);
   glass+=box*(.095+.59*rim+.47*bevel)*light;
   glass+=rev*metal*.13*light;
   glass+=prismatic*(.097+.64*rim)*(.45+box)*light;
   glass+=pow(rim,1.5)*vec3(.57,.79,.92)*(.11+.57*shine)*light;
   float inner=strip(cut-.29,.053)+strip(cut-.82,.044);
   float rails=fine(cut-.177,.0032)+fine(cut-.195,.0019)+fine(cut-.405,.0023)+fine(cut-.912,.0041);
   glass+=metal*(.105*inner+.49*rails)*(.19+.77*shine)*(.49+box);
   // Thirteen engraved marks occupy a single run on the front facet.
   float meter=st.x*${q.length}.,sector=floor(meter);
   float state=texture2D(inlays,vec2((min(sector,${q.length-1}.)+.5)/${q.length}.,.5)).r*255.;
   vec2 marks=vec2((fract(meter)-.5)*5.1,(cut-.28)*4.2);
   float slot=length(vec2(marks.x,max(abs(marks.y)-.051,0.)));
   float pin=fine(slot,.037);
   float lip=fine(slot-.051,.011);
   vec3 diode=mix(vec3(.84,.93,.99),vec3(.34,.9,1.),step(.5,state));
   diode=mix(diode,vec3(.72,1.,.60),step(1.5,state));
   float energy=step(.5,state)*.97+drive*.22+umbra*.2;
   glass=mix(glass,diode*(.038+energy),pin);
   glass+=diode*(lip*.32+exp(-slot*13.)*energy*.45);
   float tick=abs(fract(st.x*312.)-.5);
   glass+=vec3(.43,.59,.65)*fine(tick,.086)*fine(cut-.385,.019)*(.12+.4*shine);
   float shaft=pow(max(0.,cos(phase-2.15+.36*sin(time*.33)+umbra*1.8)),13.);
   float thread=sin(phase*4.+time*.6+cut*5.);
   float lime=strip(ref.y+.24+.07*thread,.093)*(.34+.66*warmth);
   glass+=vec3(.61,.84,.31)*lime*(.05+.73*bevel+.26*rim);
   glass+=mix(vec3(.66,.9,1.),vec3(1.,.81,.57),umbra)*shaft*(.21+.36*bevel+.68*rim)*(.44+.58*box);
   gl_FragColor=vec4(glass*(1.-.74*spread),1.);
 }`;function Me(e,t,n){let r=n.quality!==`performance`,i=new a;e.add(i);let o=new Uint8Array(q.length),s=X(),c=X(new K(o,q.length,1,L));c.value.needsUpdate=!0;let l={plate:X(null),size:X(new h(1,1)),hasPlate:X()},u=new R({uniforms:{...t,...l,inlays:c,drive:s},vertexShader:Ae,fragmentShader:je,side:1}),d=ye(i,ke(r),u),f=null;function p(e,t,r,a,u,p,m,h){let g=window.atlasPaths;if(g!==f){f=g;for(let[e,t]of q.entries())o[e]=g?.done?.includes(t.id)?2:+!!g?.saved?.includes(t.id);c.value.needsUpdate=!0}s.value=m,d.visible=n.fx!==`off`,d.layers.set(n.quality===`performance`?0:6),n.quality===`performance`&&(l.hasPlate.value=0,l.plate.value=null),i.rotation.set(.28-.21*u+.075*Math.sin(e*.22)-.46*h,-.41+.33*a+.115*Math.cos(e*.17)-.28*Math.sin(r*.62)+.82*h,.37+.057*Math.sin(e*.26)+t*.39+.19*h,`YXZ`),d.rotation.z=e*.064+r*.18+.35*(1-p)+t*.58,i.scale.setScalar(1+t*.82+m*.006)}return p.dispose=()=>c.value.dispose(),p.optical=l,p}function Ne(e,t,n={}){let r=new a,i=new a;r.add(i);let o=X(),s=X(Z(-.8,.48,-1.31).normalize()),c=[],l={time:e,key:s,spread:o,umbra:X(0)},u=Me(r,l,n),d=new G,f=!1;for(let[e,n]of[[`city`,`earth_night.jpg`],[`cloud`,`earth_clouds.png`],[`terrain`,`earth-elevation.jpg`]]){let r=d.load(`./earth/`+n,()=>{f||t()});r.wrapS=H,r.anisotropy=4,l[e]=X(r),c.push(r)}ye(i,new W(1,168,100),new R({uniforms:l,vertexShader:`varying vec3 v,n;varying vec2 q;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;q=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 v,n; varying vec2 q;uniform sampler2D city,cloud,terrain;uniform vec3 key;uniform float time,spread,umbra;
 void main(){
   vec3 N=normalize(n),V=normalize(v);
   float eye=clamp(dot(N,V),0.,1.),l=dot(N,key);
   float rim=1.-eye;
   vec2 st=q+vec2(.0004*time,0.);
   vec3 cityTex=texture2D(city,q).rgb;
   float land=texture2D(terrain,q).r;
   float cirrus=texture2D(cloud,st).r;
   float slope=texture2D(terrain,q+vec2(.001,-.001)).r-land;
   float cut=clamp(l+slope*.32,0.,1.);
   float penumbra=smoothstep(-.31,.16,l);
   float shadow=texture2D(cloud,st+vec2(.002,.001)).r;
   float cityLights=clamp((cityTex.r-.42*cityTex.b-.009)*2.75,0.,1.);
   float spreadCity=texture2D(city,q,2.6).r;
   cityLights=mix(cityLights,clamp(3.6*(cityTex.r-spreadCity)+.27*cityLights,0.,1.),.61);
   vec3 midnight=vec3(.014,.027,.046)+vec3(.068,.143,.185)*max(0.,land-.32);
   vec3 day=mix(vec3(.035,.135,.2),vec3(.26,.37,.37),smoothstep(.48,.84,land));
   vec3 earth=mix(midnight,day*min(1.,.17+cut*2.7),penumbra)*(1.-shadow*.5);
   float sea=1.-smoothstep(.41,.54,land);
   earth+=vec3(.95,.83,.62)*sea*pow(max(0.,dot(reflect(-V,N),key)),28.)*.81;
   vec3 silver=vec3(.75,.88,.95)*(.11+max(0.,l+.12)*1.51);
   earth=mix(earth,silver,cirrus*cirrus*(.35+.5*penumbra));
   earth+=vec3(1.,.79,.50)*pow(cityLights,.93)*(1.-smoothstep(-.46,.04,l))*(1.-cirrus*.55)*1.4;
   float side=smoothstep(-.72,.53,l);
   vec3 daylight=mix(vec3(.07,.26,.48),vec3(.34,.63,.71),side);
   daylight=mix(daylight,vec3(.82,.37,.095),umbra);
   earth+=daylight*pow(max(0.,rim),2.75)*(.148+.60*side)+vec3(.77,.91,1.)*pow(rim,12.)*side;
   earth+=vec3(.18,.33,.41)*pow(rim,.74)*penumbra;
   float towards=pow(max(0.,dot(normalize(N.xy),normalize(key.xy))),36.);
   earth+=vec3(1.2,.82,.54)*towards*pow(rim,3.);
   float edge=smoothstep(.10,.21,fract(q.y*112.+q.x*36.));
   float dissolve=smoothstep(.14,.72,spread)*(1.-smoothstep(.46,.89,land+.24*cirrus+.12*edge));
   gl_FragColor=vec4(earth*(1.-dissolve)+vec3(.14,.55,.78)*dissolve*cityLights,1.);
 }`}));let p=ye(r,new W(1.33,120,72),new R({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:l,vertexShader:`varying vec3 p,c;void main(){vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;c=modelViewMatrix[3].xyz;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 key;uniform float umbra;varying vec3 p,c;void main(){
     vec3 ray=normalize(p),d=ray*dot(ray,c)-c;
     float h=max(0.,length(d)-1.);vec3 n=normalize(d);
     float k=dot(n,key);float side=.031+.97*smoothstep(-.44,.49,k);
     float hot=pow(max(0.,dot(normalize(n.xy),normalize(key.xy))),44.);
     vec3 color=vec3(.07,.23,.31)*exp(-h*18.)+.47*vec3(.68,.93,1.)*exp(-h*115.);
     color=mix(color,color.bgr*vec3(1.24,.82,.46),umbra);
     color+=hot*vec3(.8,.39,.14)*exp(-h*10.);
     gl_FragColor=vec4(color*side*(1.-smoothstep(.17,.32,h)),1.);
   }`}));p.renderOrder=1;let m=new a;r.add(m);let h=Se(`#ffe3be`,1.01,.93,1.45),g=Se(`#d4eaef`,3.2,.044,1.05),_=Se(`#ffdda7`,.12,.14,2);return m.add(h,g,_),{root:r,optical:u.optical,dispose(){f=!0,u.dispose(),c.forEach(e=>e.dispose())},update(e,t,n,r,a,c,d,f){l.umbra.value=f,o.value=t,u(e,t,n,r,a,c,d,f);let p=2.36+.19*Math.sin(e*.155)+.15*r-.47*(1-c)-2.03*f,_=Math.cos(p),v=Math.sin(p);s.value.set(_,v,-1.44+.32*Math.sin(e*.26)+1.18*f).normalize(),i.rotation.set(.35+.13*a+.1*Math.sin(.25*e),-1.84+.036*e+n-.61*f,-.18+r*.074);let y=1/Math.max(1.02,c*5.1+2.22-2.73*f),b=Math.sqrt(1-y*y);m.position.set(_*b*1.016,v*b*1.016,y+.03),h.material.opacity=(.64+.17*Math.sin(.6*e)+d*.88)*(1-t),g.material.opacity=(1-t)*(.33+.13*Math.sin(e*.81))}}}var Pe=[26,18,14,11],Fe=[.39,.29,.21,.14];function Ie(e){let t=0,n=0,r=1/0,i=0;function a(){r=1/0,i=0;for(let t of e)t.set(0,0,0)}function o(a,o){if(Number.isFinite(a+o)){if(r>1.45&&i<.003)for(let t of e)t.set(a,o,0);t=a,n=o,r=0}}function s(o,s){if(!Number.isFinite(r))return;let c=Math.min(.05,Math.max(0,o));r+=c;let l=Math.hypot((t-e[0].x)*s,n-e[0].y),u=r<.075?Math.min(1,.1+l*5.6):0;i+=(u-i)*-Math.expm1(-c*(u>i?12:4.2));let d=Math.max(1,Math.ceil(c*120)),f=c/d;for(let r=0;r<d;r++){let r=t,a=n;for(let t=0;t<4;t++){let n=e[t],o=-Math.expm1(-Pe[t]*f),c=(r-n.x)*s,l=a-n.y,u=Math.min(1,5.6*f/(Math.hypot(c,l)*o+1e-9));n.x+=c*o*u/s,n.y+=l*o*u,n.z=i*Fe[t],r=n.x,a=n.y}}r>1.75&&a()}return a(),{target:o,advance:s,reset:a}}var Le=`
 uniform float time,swirl,umbra,open,pulse,fade;
 vec3 stem(float s,float side){
   float twist=s*2.33+swirl*.24+umbra*.96+.14*sin(time*.33+s*1.7);
   float r=1.33-.29*s+.088*sin(s*3.+time*.16);
   return vec3(side*r*cos(twist)+s*.17,s*-3.85-.23,
           side*r*sin(twist)*.73-.57+.13*sin(time*.33));
 }
`;function Re(e,t){let n=new a,r=t?14500:32e3,i=Y(17426),o=new Float32Array(r*3),s=new Float32Array(r*4),c=()=>i()+i()+i()+i()-2;for(let e=0;e<r;e++)o.set([c(),c(),c()],e*3),s.set([i(),i(),i(),i()],e*4);let l=new k;l.setAttribute(`position`,new B(o,3)),l.setAttribute(`seed`,new B(s,4));let d={depthWrite:!1,transparent:!0,blending:2,uniforms:e},f=new z(l,new R({...d,vertexShader:Le+`
 attribute vec4 seed;
 varying vec3 hue;
 varying float coc,opacity;
 uniform vec3 strike,trail[4];
 uniform float pixels,aspect;
 void main(){
    float side=seed.w<.5?-1.:1.;
    float v=fract(seed.x-time*(.016+.028*seed.y));
    float y=v*1.28;
    float conch=seed.z*31.4159+4.7*y+time*.29;
    vec3 pt=stem(y,side);
    float glow=.5+.5*sin(y*7.2-time*.71+seed.z);
    float width=.275+.415*glow+.68*pow(seed.y,6.)+.05*sin(conch);
    vec3 off=vec3(position.x+cos(conch)*.34,position.y*.54,position.z*1.13+.29*sin(conch));
    pt+=off*width;
    float farDust=pow(fract(2.*seed.w),13.);
    pt+=vec3(position.x*2.,abs(position.y)*3.,2.65)*farDust;
    pt.z+=seed.x*open*3.4;
    vec4 eye=modelViewMatrix*vec4(pt,1.);
    vec2 screen=projectionMatrix[1][1]*eye.xy/max(.16,-eye.z);
    screen.x/=aspect;
    float pressure=0.;
    for(int i=0;i<4;i++){
       vec2 delta=(screen-trail[i].xy)*vec2(aspect,1.);
       float push=exp(-18.*dot(delta,delta))*trail[i].z;
       pressure+=push;
       eye.xy+=push*(delta*.73+vec2(-delta.y,delta.x)*.58);
    }
    vec2 radius=(screen-strike.xy)*vec2(aspect,1.);
    float dt=max(time-strike.z,0.);
    float wave=exp(-17.*abs(length(radius)-.95*(1.-exp(-3.3*dt)))-2.8*dt)*smoothstep(0.,.065,dt);
    eye.xy+=radius*wave*1.06;
    eye.z+=pressure*.092+wave*.49;
    float z=-eye.z;
    coc=smoothstep(1.36,4.3,abs(z-(7.58-2.62*umbra)));
    float grain=pow(seed.z,18.);
    float gold=smoothstep(.5,.73,.22*seed.y+.68*seed.z+.13*glow);
    hue=mix(vec3(.33,.78,.74),vec3(.9,.96,.46),gold);
    hue=mix(hue,vec3(.8,1.,.92),.31*glow+min(.31,pressure));
    float pulseLight=.38+.62*glow;
    float focus=exp(-dot(off,off)*.72);
    float beam=pow(abs(sin(5.15*y-time*.55+side*.79)),9.);
    float light=(.08+.52*focus+.21*grain)*(.24+.41*pulseLight+.43*beam);
    opacity=1.67*light*fade*smoothstep(.0,.26,v)*(1.-smoothstep(.81,1.,v));
    opacity*=smoothstep(.51,1.86,z)*(1.-.68*coc)*(.81+.19*sin(time*.81+position.y*47.));
    float pocket=1.-smoothstep(.63,1.11,aspect);
    opacity*=1.-pocket*(.23+.67*(1.-smoothstep(-.72,-.35,screen.y)));
    opacity*=(1.+pressure*.6+pulse+wave*1.37)*(1.-.86*open);
    gl_PointSize=clamp((1.27+seed.z*.91+grain*2.85+7.*coc*coc)*pixels*clamp(7.64/max(z,.2),.63,2.75),1.,23.);
    gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`
 varying vec3 hue;varying float coc,opacity;
 void main(){
   vec2 d=gl_PointCoord*2.-1.;float r=length(d);
   float spot=exp(-12.*dot(d+.16,d+.16));
   float body=.38*exp(-3.6*r*r)+.39*exp(-7.*abs(r-.47))+.7*spot;
   float bokeh=(.21+.49*smoothstep(.41,.85,r))*(1.-smoothstep(.76,1.,r));
   gl_FragColor=vec4(hue+vec3(.34*spot),opacity*mix(body,bokeh,coc));
 }`}));f.frustumCulled=!1,f.renderOrder=4,n.add(f);let p=[];for(let e=0;e<2;e++)for(let t=0;t<3;t++)for(let n=0;n<210;n++)for(let r=0;r<2;r++)p.push((n+r)/210,e*2-1,t);let m=new k;m.setAttribute(`position`,new b(p,3));let h=new u(m,new R({...d,vertexShader:Le+`
   varying vec3 c;
   void main(){
      float y=position.x,side=position.y,fiber=position.z;
      vec3 pt=stem(y,side);
      pt+=fiber*vec3(.037*cos(12.*y+time*.2),-.021,.09*sin(y*9.+time*.24));
      float l=pow(abs(cos(y*6.-time*.32+side)),14.);
      float outer=smoothstep(.0,.21,y)*(1.-smoothstep(.74,1.,y));
      c=mix(vec3(.56,.93,1.),vec3(1.,.81,.49),y)*fade*(.11+.48*l)*(1.-.37*fiber)*outer*(1.-open);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
   }`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`}));return h.frustumCulled=!1,h.renderOrder=3,n.add(h),{root:n,density(e){l.setDrawRange(0,Math.min(r,Math.floor(r*e)))}}}var ze=`
 uniform float umbra,time,open,fade,pulse,pixels,swirl,aspect;
 uniform vec3 trail[4];
 varying vec3 col;
 varying float strength,focus;
 vec4 current(vec4 a,float motes){
   float t=time*.19+swirl*.11+umbra*1.65,u=a.x,s=a.y,family=floor(a.w),seed=fract(a.w);
   float d=u*2.0-1.;
   float x=d*6.4;
   float valley=exp(-.33*x*x);
   float b=s-.5,parity=family<1.?1.:-1.;
   float z=family<1.?1.22:-1.5;
   x+=.52*b*cos(.6*x-.8*t);
   float w=.97*x+.6*sin(2.2*x+.64*t)+1.2*b-t*.77;
   float gate=sin(.71*x-.31*t+family*2.7+1.1*b);
   float ripple=sin(.48*x+.32*t+b*.8+family*.42);
   z+=1.76*ripple-.47*gate-.9*valley+1.12*b*cos(w);
   float curl=cos(2.4*ripple+.81*b+1.38*sin(.6*x-t*.4));
   float y=-.96-.52*valley+gate*.46+.22*cos(1.48*x+t*.45+b*2.)+.19*curl+.39*b;
   if(family>0.)y+=.95*ripple+.37;
   float stream=sin(b*74.+1.9*sin(x*.56+t)+ripple*2.);
   float heat=.5+.5*cos(x*1.3-1.24*t+s*2.13+family);
   float crest=pow(1.-abs(2.*b),9.)+.35*pow(.5+.5*stream,5.);
   float spread=(a.z-.5)*(.034+.91*pow(seed,4.)+.17*abs(b));
   vec3 p=vec3(x,y+.049*sin(w*3.4)+spread,z+spread);
   p.xy+=umbra*vec2(.16*b,.29*sin(2.6*a.x+seed*.17));
   p.y+=sin(w*1.3+t+seed)*spread*.47;
   p.z+=pow(seed,10.)*.69+.53*open;
   p.x*=mix(.55,1.,smoothstep(.53,1.45,aspect));
   vec4 cam=modelViewMatrix*vec4(p,1.);
   vec4 clip=projectionMatrix*cam;
   vec2 flow=vec2(0.);float lift=0.;
   for(int j=0;j<4;j++){
     vec2 q=clip.xy/max(.1,clip.w)-trail[j].xy;q.x*=aspect;
     float force=trail[j].z*exp(-dot(q,q)*11.);
     flow+=vec2(.35*q.x+.64*q.y,q.y-.5*q.x)*force;
     lift+=force;
   }
   cam.xy+=flow*(.86+.42*a.z);
   cam.z+=lift*(.074+seed*.15);
   cam.y+=open*open*seed*.34;
   float nearLens=1.-smoothstep(1.64,4.1,-cam.z);
   focus=nearLens;
   gl_PointSize=clamp(pixels*(1.21+seed*1.46+pow(seed,10.)*2.8)*(1.+nearLens*3.2+lift*.21),.85,19.);
   vec3 marine=mix(vec3(.04,.44,.61),vec3(.41,.9,.98),heat);
   vec3 flame=mix(vec3(.48,.27,.34),vec3(1.,.71,.38),heat);
   vec3 tone=mix(marine,flame,smoothstep(-.5,.72,sin(.75*x+1.01*t+b*2.5+family*1.2)));
   tone=mix(tone,vec3(1.,.52,.31),umbra*(.43+.42*seed));
   col=mix(tone,vec3(.81,.95,1.),.3*heat+.33*pow(seed,4.));
   float intensity=.23+.73*heat+.31*crest;
   strength=fade*(.16+open*.77+lift*.245)*(1.-smoothstep(.7,.99,abs(d)))*smoothstep(.41,1.94,-cam.z)*(.38+.61*intensity);
   strength*=mix(.45,1.,smoothstep(-.5,1.45,y+1.73));
   strength*=motes>.5?(.15+.78*pow(seed,2.)+.65*crest)*(.25+.77*a.z)*(.27+.73*pow(1.-nearLens,2.))*(.68+.31*sin(seed*9.+t*2.+x)+.19*lift):(.24+.49*crest);
   strength*=1.+pulse*.55;
   return projectionMatrix*cam;
 }
`;function Be(e,t){let n=new a,r=Y(4242),i=t?63e3:144e3,o=[],s=[],c=[];for(let e=0;e<i;e++){let e=r(),t=r();o.push(r(),t<.29?.5+(r()-.5)*.039:e,r(),+(r()>.55)+r())}let l=t?55:110;for(let e=0;e<l;e++){let t=r(),n=e%2+r()*.54;for(let r=0;r<=180;r++){c.push(r/180,t,.5,n);let i=e*181+r;r>0&&s.push(i-1,i)}}function d(t,r){let i=new k;i.setAttribute(`seed`,new b(t,4)),i.setAttribute(`position`,new B(new Float32Array(3*t.length/4),3)),r&&i.setIndex(s);let a=new R({transparent:!0,depthWrite:!1,blending:2,uniforms:e,vertexShader:ze+`attribute vec4 seed;void main(){gl_Position=current(seed,`+(r?`0.`:`1.`)+`);}`,fragmentShader:`varying vec3 col;varying float strength,focus;
    void main(){`+(r?`gl_FragColor=vec4(col,.23*strength);`:`float r=2.*length(gl_PointCoord-.5);float light=mix(exp(-4.5*r*r),(.44+.56*smoothstep(.61,.87,r))*(1.-smoothstep(.8,.99,r)),focus);gl_FragColor=vec4(col,light*strength);`)+`}`}),o=r?new u(i,a):new z(i,a);return n.add(o),o.frustumCulled=!1,o.renderOrder=r?2:3,i}let f=d(o,!1);return d(c,!0),{root:n,density(e){f.setDrawRange(0,Math.floor(i*e))}}}function Ve(e,t){let n=Y(70451),r=t?102400:244e3,i=()=>n()+n()+n()-1.5,o=new Float32Array(r*4),s=new Float32Array(r*3);for(let e=0;e<r;e++){let t=n(),r=n()*Q,a=n(),c=n();if(t<.37){let t=1.25+a*a*2.98+.013*i(),l=.36+.64*Math.cos(t*38)**2;s.set([t,r,i()*(.012+.025*a+.032*n()**6)],e*3),o.set([0,c,l*(.18+.82*n()),n()],e*4)}else t<.986?(s.set([(n()-.5)*15,i()*.075,(n()-.58)*9.4],e*3),o.set([1,c,n(),n()],e*4)):(s.set([(n()-.5)*12,(n()-.5)*7.4,n()*7.3-2.5],e*3),o.set([2,c,n(),n()],e*4))}let c=new k;c.setAttribute(`position`,new B(s,3)),c.setAttribute(`seed`,new B(o,4));let l=Array.from({length:4},()=>new F(10,10,0)),u=X(new F(0,0,-80)),d={time:e,strike:u,umbra:X(0),trail:X(l),pixels:X(1),open:X(0),fade:X(1),pulse:X(0),slant:X(-.29),bend:X(.24),aspect:X(1),swirl:X(0)},f=new R({transparent:!0,blending:2,depthWrite:!1,uniforms:d,vertexShader:`attribute vec4 seed;uniform vec3 trail[4];uniform vec3 strike;
  uniform float umbra,time,open,pixels,pulse,fade,aspect,slant,bend,swirl;
  varying vec3 tint;varying float opacity,blur;
  mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float t=time*.206;vec3 p=position;float k=seed.x,heat=seed.z;
    float light=.35,size=1.1;
    float rare=pow(seed.y,12.);
    float cold=seed.w;
    if(k<.5){
      float radius=p.x,phase=p.y+t*.66/pow(radius,1.5)+swirl*.4;
      radius+=.034*sin(phase*2.+radius*4.+t*.16);
      p=vec3(radius*cos(phase),p.z+.023*sin(phase*3.+radius*2.+t*.2),radius*sin(phase));
      p.yz=rotate(bend)*p.yz;
      p.xy=rotate(slant)*p.xy;
      size=1.+1.8*rare+.34*seed.w;
      light=(.097+.56*rare)*(.18+heat)*(.83+.26*sin(phase*4.+radius*14.))*(1.12-smoothstep(1.66,4.56,radius)*.93);
      cold=clamp(.47+.22*sin(phase*2.+t*.18)+.47*seed.w,0.,1.);
    }else if(k<1.5){
      float a=.73*p.x+.65*p.z;
      float b=-.57*p.x+.83*p.z;
      float z0=p.z;
      float wave=.43*sin(a*1.36+.63*sin(b*1.51+t)+t)+.17*cos(a*2.18+b*1.24-t*.68)+.15*sin(b*2.65+.86*cos(a+t));
      float eddy=sin(.95*a+wave*2.9+t*1.1);
      p.x+=.19*eddy;
      p.y+=wave+.18*eddy+.04*cos(b*7.+sin(a*3.)*3.+t*2.)-.015*p.z*p.z;
      p.y+=.49*sin(p.x*.58-.9)+.34*cos(.31*p.z+.48)-1.54;
      float crest=pow(max(0.,.52+.47*cos(5.4*wave+a*1.67+t*.44)),5.);
      p.y+=rare*seed.w*.58;
      size=.85+1.3*rare+.71*heat;
      float bright=.51+.47*sin(a*.83-b*.53+t*.42);
      light=(.088+.5*crest+.64*rare)*(.17+heat*heat)*(.14+bright)*(.97-.54*smoothstep(.5,3.,z0));
      cold=clamp(.43+.36*cos(a*1.43+t*.16)+.44*seed.w,0.,1.);
    }else{
      p.xy+=.13*vec2(sin(p.x+t*1.28),cos(p.y+t*.95+seed.y*6.28));
      size=1.+rare*3.6; light=.12+.53*heat*heat;
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    vec2 response=vec2(0.);
    float pressure=0.;
    for(int j=0;j<4;j++){
     vec2 dv=clip.xy/max(.1,clip.w)-trail[j].xy;dv.x*=aspect;
     float h=trail[j].z*exp(-dot(dv,dv)*15.);
     response+=h*vec2(dv.x-.33*dv.y,dv.y+.33*dv.x);
     pressure+=h;
    }
    // The pressure wave and the optical displacement share screen coordinates.
    float age=max(0.,time-strike.z);
    if(age<1.6){
      vec2 v=(clip.xy/max(clip.w,.1)-strike.xy)*vec2(aspect,1.);
      float d=length(v),r=(1.-exp(-age*3.4))*.87;
      float impulse=exp(-abs(d-r)*16.)*smoothstep(0.,.045,age)*exp(-age*2.9);
      float draw=exp(-d*d*8.)*sin(age*11.)*exp(-age*4.);
      response+=((v+.3*vec2(-v.y,v.x))/(d+.035))*(.44*impulse-.051*draw);
      pressure+=1.33*impulse;
    }
    eye.xy+=response*.91;
    eye.z+=pressure*(.058+heat*.12);
    // Tidal acceleration peels particles off the plane as the camera crosses it.
    float field=open*open;
    eye.xy=rotate(umbra*.13*heat)*eye.xy;
    eye.xy=rotate(field*(heat-.28)*.82)*eye.xy;
    eye.z+=field*seed.w*1.41;
    float distanceToLens=-eye.z;
    float coc=abs(distanceToLens-5.15);
    blur=smoothstep(1.85,4.14,coc)*(.38+.62*seed.w);
    float twinkle=.77+.23*sin(t*4.+seed.y*62.);
    size*=pixels*clamp(5.51/max(.1,distanceToLens),.42,4.6);
    gl_PointSize=clamp(size*(1.+blur*1.45+pressure*.18),.82,19.);
    gl_Position=projectionMatrix*eye;
    tint=mix(vec3(.98,.59,.32),vec3(.31,.75,.91),smoothstep(.17,.7,cold));
    tint=mix(tint,vec3(.84,.92,1.),seed.y*.43);tint=mix(tint,vec3(.99,.61,.32),umbra*.7);
    if(k>1.5&&seed.z<.5)tint=vec3(.76,.74,.99);
    opacity=light*(.127+.73*open+min(.40,pressure*.39))*(k<.5?1.56:k>1.5?1.2:.79)*twinkle*(1.-.68*blur)*fade*(1.+pulse*.7+pressure*.48);
    opacity*=smoothstep(.46,1.84,distanceToLens)*(1.-smoothstep(8.,13.,distanceToLens));
  }`,fragmentShader:`varying vec3 tint;varying float opacity,blur;
 void main(){
   vec2 uv=(gl_PointCoord-.5)*2.;float d=length(uv);
   float c=1.26*exp(-4.5*d*d);
   float ring=(1.-smoothstep(.75,1.,d))*(.54+.33*smoothstep(.4,.84,d));
   gl_FragColor=vec4(tint,opacity*mix(c,ring,blur));
 }`}),p=new z(c,f);p.frustumCulled=!1,p.renderOrder=3;let m=new a,h=Be(d,t),g=Re(d,t);m.add(p,h.root,g.root);let _=Ie(l);return{u:d,particles:m,strike(e,t,n){u.value.set(e,t,n)},wake:_.target,reset:_.reset,step(e){_.advance(e,d.aspect.value)},setDensity(e){c.setDrawRange(0,Math.floor(r*e)),h.density(e),g.density(e)}}}var He=`
 varying vec3 ray;
 uniform sampler2D mist;
 uniform float clock,shadow,approach,inspection;
 void main(){
   vec3 sky=normalize(ray);
   vec2 p=vec2(sky.x+.31*sky.z,sky.y-.56*sky.z);
   vec3 a=texture2D(mist,p*.56+.3+clock*.00019).xyz-.5;
   vec3 b=texture2D(mist,mat2(.8,.6,-.6,.8)*p*1.18+.47*a.zy).xyz-.5;
   vec3 c=texture2D(mist,p*4.5+.15*b.xz+.2).xyz-.5;
   float layer=dot(sky,normalize(vec3(-.23,1.,-.45)))+.25*a.y+.13*b.z+.05*c.x;
   float horizon=exp(-9.*abs(layer));
   float cut=exp(-45.*abs(layer-.045+.25*b.x));
   float pearl=clamp(.31+.95*a.z+.74*b.x+1.3*c.r,0.,1.3);
   vec3 tint=mix(vec3(.16,.26,.38),vec3(.37,.29,.24),.5+.43*sin(6.*sky.y+1.3*a.x));
   vec3 fog=tint*(.069+.046*approach)*(.46+pearl)*(.38+.88*horizon);
   fog+=tint*horizon*pearl*(.058+.11*approach)*(1.-cut*.95);
   fog+=vec3(.012,.021,.038)*(.61+2.*a.x*a.x);
   gl_FragColor=vec4(fog*inspection*(1.+.23*shadow),1.);
 }
`,Ue={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function We(){let e=Y(14905),t=Z(),n=Z(),r=Z(),i=27300,a=new Float32Array(i*3),o=new Float32Array(i*4),s=()=>e()+e()+e()-1.5,c=Z(),l=new N;for(let i=0;i<28;i++){let u=-.57+.93*s(),d=i*2.399963,f=16+16*e();t.set(f*Math.cos(u)*Math.sin(d),f*Math.sin(u),-f*Math.cos(u)*Math.cos(d)),n.copy(t).normalize(),r.set(e()-.5,e()-.5,e()-.5).normalize(),l.setFromUnitVectors(Z(0,1,0),n.applyAxisAngle(r,1.59*e()));let p=e()*Q,m=.87+1.58*e(),h=1.85+1.73*e(),g=e();for(let n=0;n<975;n++){let r=i+n*28,u=e()**1.33,d=p+h*Math.log(u+.09)+n%2*Math.PI+s()*(.32+.058/(u+.03));c.set(Math.cos(d)*u,s()*.043,Math.sin(d)*u).multiplyScalar(n?m:0).applyQuaternion(l).add(t),c.toArray(a,3*r),o.set([g,e(),u,+(n===0)],4*r)}}let u=new k;return u.setAttribute(`position`,new B(a,3)),u.setAttribute(`seed`,new B(o,4)),u}function Ge(){let e=Y(9824),t=21500,n=new Float32Array(t*3),r=new Float32Array(t*3);for(let i=0;i<t;i++){let t=e()*Q,a=e()*2-1,o=Math.sqrt(1-a*a),s=3+67*e();n.set([o*Math.sin(t)*s,a*s,o*Math.cos(t)*s],i*3),r.set([e(),e(),e()],i*3)}let i=new k;return i.setAttribute(`position`,new B(n,3)),i.setAttribute(`spark`,new B(r,3)),i}function Ke(e,t){let n=new l(new W(97,40,20),new R({depthWrite:!1,depthTest:!1,side:1,uniforms:t,vertexShader:`varying vec3 ray;
     void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:He}));n.renderOrder=-9,e.add(n);let r=We(),i=Ge(),a=new z(r,new R({...Ue,uniforms:t,vertexShader:`
      attribute vec4 seed;
      uniform float pixels,shadow,approach,fabric,inspection;
      varying vec3 shade;varying float glow;
      void main(){
         vec4 eye=modelViewMatrix*vec4(position,1.);
         float depth=-eye.z;
         float scale=clamp(24./max(.1,depth),.72,2.6);
         glow=seed.w;
         gl_Position=projectionMatrix*eye;
         vec2 screen=gl_Position.xy/max(.13,depth);
         float side=smoothstep(.27,.79,length(screen));
         float fade=smoothstep(2.,11.,depth)*(1.-smoothstep(32.,54.,depth));
         float edge=(1.-smoothstep(.53,.99,seed.z));
         shade=mix(vec3(.54,.75,1.),vec3(.95,.69,.39),seed.x);
         shade*=inspection*side*fade*(.84-.4*shadow)*(.214*seed.y*edge+glow*.81+.079*fabric*edge);
         gl_PointSize=clamp((1.7+seed.y+glow*35.)*scale*pixels,1.,68.);
      }
    `,fragmentShader:`
      varying vec3 shade;varying float glow;
      void main(){
         vec2 p=gl_PointCoord*2.-1.;
         float d=length(p);
         float light=mix(exp(-5.*d*d),exp(-18.*d)+.38*exp(-4.*d),glow);
         gl_FragColor=vec4(shade*light*(1.-smoothstep(.78,1.,d)),1.);
      }
    `})),o=new z(i,new R({...Ue,uniforms:t,vertexShader:`
      attribute vec3 spark;
      uniform float pixels,clock,shadow,approach,inspection;
      varying vec3 shade;varying float flare;
      void main(){
         vec4 eye=modelViewMatrix*vec4(position,1.);
         float z=-eye.z,d=smoothstep(.2,2.,z);
         float luminosity=pow(spark.x,8.);
         flare=pow(spark.x,119.);
         float light=(.11+.48*luminosity+.65*flare)*d*(.83+.17*sin(spark.z*71.+clock));
         shade=mix(vec3(.55,.75,1.),vec3(1.,.87,.73),spark.y)*light*inspection*(.79+.37*approach-.49*shadow);
         gl_PointSize=max(1.,(1.42+luminosity*1.3+19.*flare)*pixels);
         gl_Position=projectionMatrix*eye;
      }
    `,fragmentShader:`
      varying vec3 shade;varying float flare;
      void main(){
         vec2 q=2.*gl_PointCoord-1.;
         float d=length(q);
         float s=exp(-(4.+62.*flare)*d*d)+.2*flare*exp(-3.*d);
         s+=flare*exp(-96.*min(abs(q.x),abs(q.y))-d*3.)*.41;
         gl_FragColor=vec4(s*shade*(1.-smoothstep(.81,1.,d)),1.);
      }
    `}));return a.renderOrder=-8,o.renderOrder=-7,e.add(a,o),{update(e,s){n.visible=a.visible=o.visible=t.inspection.value>1e-5,n.position.copy(e.position),r.setDrawRange(0,s?11900:r.attributes.position.count),i.setDrawRange(0,s?10700:i.attributes.position.count)}}}var qe={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function Je(){let e=Y(7237),t=[Z(0,0,0)];for(let[n,r,i]of[[10,2.4,2.7],[30,5.3,4.8],[54,11,7.8],[56,20,12]]){let a=e()*Q;for(let o=0;o<n;o++){let s=a+o*2.39996+(e()-.5)*.42,c=2*(o+.5)/n-1,l=Math.sqrt(1-c*c),u=r+i*e();t.push(Z(u*l*Math.cos(s),u*c*.79,u*l*Math.sin(s)))}}let n=[],r=new Set;function i(e,i){let a=Math.min(e,i)*t.length+Math.max(e,i);r.has(a)||(n.push([e,i]),r.add(a))}for(let n=1;n<t.length;n++){let r=t[n],a=r.lengthSq(),o=e()<.68?3:2,s=[-1,-1,-1],c=[1/0,1/0,1/0],l=0,u=1/0;for(let e=0;e<t.length;e++){if(n===e)continue;let i=r.distanceToSquared(t[e]);if(e<n&&i<u&&t[e].lengthSq()<a&&(l=e,u=i),i>=c[o-1])continue;let d=o-1;for(;d>0&&i<c[d-1];)c[d]=c[d-1],s[d]=s[d-1],d--;s[d]=e,c[d]=i}for(let e=0;e<o;e++)i(n,s[e]);i(n,n<=10?0:l)}let a=n.length*90+t.length*21,o=n.length*4*24*2,s=new Float32Array(3*a),c=new Float32Array(4*a),l=new Float32Array(3*o),u=new Float32Array(2*o),d=0,f=0,p=Z(),m=Z();for(let[r,i]of n){let n=t[r],a=t[i].clone().sub(n),o=a.length(),h=a.clone().normalize(),g=Z(e()-.5,e()-.5,e()-.5).cross(h).normalize(),_=g.clone().cross(h),v=(e()-.5)*.51,y=(e()-.5)*.37,b=e()*Q,x=e(),S=.34+.66*e(),C=(e,t,r,i)=>{let s=Math.sin(Math.PI*e),c=s*s,l=5.4*e+b,u=(v+.047*Math.sin(l)+.039*t*Math.cos(l*2.4)+i)*o*c,d=(y+.042*Math.cos(l*1.7)+.072*t*Math.sin(l)+r)*o*s,f=n.x+e*a.x+u*g.x+d*_.x,m=n.y+e*a.y+u*g.y+d*_.y,h=n.z+e*a.z+u*g.z+d*_.z;return p.set(f,m,h)};for(let e=0;e<4;e++){let t=e===0?0:(e%2?.2:-.4)*e;for(let n=0;n<=24;n++){let r=C(n/24,t,0,0);if(n){m.toArray(l,3*f),r.toArray(l,3*f+3);let t=S*[.84,.41,.23,.14][e];u[2*f]=u[2*f+2]=t,u[2*f+1]=u[2*f+3]=x,f+=2}m.copy(r)}}for(let t=0;t<90;t++){let t=e(),n=.017+.045*e()**2;C(t,(e()-.5)*1.4,(e()+e()-1)*n,(e()+e()-1)*n).toArray(s,3*d),c[4*d]=S*(.21+e()),c[4*d+1]=x,c[4*d+2]=e(),d++}}for(let[n,r]of t.entries()){let t=.58+.41*e();for(let n=0;n<21;n++){let i=n===0?0:e()**2*(.26+.022*r.length());p.set(r.x+(e()-.5)*i,r.y+(e()-.5)*i,r.z+(e()-.5)*i).toArray(s,3*d),c[4*d]=t,c[4*d+1]=e(),c[4*d+2]=e(),c[4*d+3]=+(n===0),d++}}function h(e,t,n){let r=new k;return r.setAttribute(`position`,new B(e,3)),r.setAttribute(`ribbon`,new B(t,n)),r}return{lines:h(l,u,2),sparks:h(s,c,4)}}var Ye=`
 uniform float clock,shadow,approach,inspection,fabric,pixels;
 varying vec3 color;
 vec4 project(vec3 p,float strength,float seed,float node){
   float radius=length(p);
   vec3 q=p+vec3(.18,.32,.11)*sin(p.zxy*.53+clock*.21)*smoothstep(.0,3.,radius);
   vec4 view=modelViewMatrix*vec4(q,1.);
   float z=-view.z;
   float depth=smoothstep(.5,3.,z)*(1.-smoothstep(13.,47.,z));
   float phase=radius*.089-clock*.147;
   float front=cos(6.283185*phase);
   float pulse=pow(.5+.5*front,17.);
   float sub=.72+.28*cos(9.42*seed+clock*.61);
   vec3 ice=mix(vec3(.32,.63,.81),vec3(.79,.91,1.),seed);
   color=mix(ice,vec3(1.,.79,.52),pulse*.72);
   color*=strength*(.235+1.24*pulse+.16*sub)*depth;
   color*=mix(.035+.026*fabric,1.,shadow)*(1.-.79*approach);
   color+=node*vec3(.11,.14,.16)*depth*(.43+.83*shadow)*(1.-approach*.65);
   color*=inspection;
   return projectionMatrix*view;
 }
`;function Xe(e,t){let{lines:n,sparks:r}=Je(),i=new u(n,new R({...qe,uniforms:t,vertexShader:Ye+`attribute vec2 ribbon;void main(){
     gl_Position=project(position,ribbon.x,ribbon.y,0.);
     color*=.55;
   }`,fragmentShader:`varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}`})),a=new z(r,new R({...qe,uniforms:t,vertexShader:Ye+`
   attribute vec4 ribbon;varying float core;
   void main(){
     core=ribbon.w;
     gl_Position=project(position,ribbon.x,ribbon.y,core);
     float near=clamp(12./max(gl_Position.w,.5),.72,2.);
     gl_PointSize=(1.17+2.21*ribbon.z+core*(29.+17.*shadow))*pixels*near;
     color*=.34+core*4.7;
   }`,fragmentShader:`
   varying vec3 color;varying float core;
   void main(){
     vec2 p=2.*gl_PointCoord-1.;
     float d=length(p);
     float beam=.78*exp(-46.*d)+.21*exp(-10.*d)+.047*exp(-3.*d);
     beam+=.065*exp(-98.*abs(p.y)-4.*abs(p.x));
     float light=mix(exp(-4.6*d*d),beam,core);
     gl_FragColor=vec4(color*light*(1.-smoothstep(.7,1.,d)),1.);
   }`}));return e.add(i,a),{update(e){let n=t.shadow.value>.003;i.visible=t.inspection.value>1e-5&&(n||!e&&t.approach.value<.98),a.visible=t.inspection.value>1e-5&&(n||!e),i.rotation.y=a.rotation.y=t.clock.value*.008}}}var Ze=`105068180810 5018.03203038 0858.00105053151858.00505323 23555808.4048 00150555.500004545808.500008585404.00505228.0050580800 0454.5850000454.1018 5058 0353 0656.2103 1151 415438.00501048 041323.00223218 5056 2848.1404 103248 4251.0121 335311 4058.1151 2028 2444 0858.0015 3052 513714.2101 2052 5228.1151 3456 2048 0646.0454 2237 5106.0022 505308.2002 2316 4347 5008.3041 0454 1851.1040 2154 0747.0012 0444 5108.2050 0545 505328.4042 0151 080552.0004 505428.0121 0424 5518.1252 1404 3528.0131 1454 5608`.split(`.`).map(e=>e.split(` `).flatMap(e=>{let t=[];for(let n=2;n<e.length;n+=2)t.push([+e[n-2],+e[n-1],+e[n],+e[n+1]]);return t}));function Qe(e,n,r){let i=Y(n),a=[],o=[],s=[],c=[],l=new P;l.setAttribute(`position`,new b([-1,-.56,0,-1,.56,0,-1,1,-.52,-1,-1,-.52,1,-.56,0,1,.56,0,1,1,-.52,1,-1,-.52],3)),l.setIndex([0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0,0,1,2,0,2,3,4,7,6,4,6,5]);for(let t=0;t<e;t++){let e=t*2.399963+.17,n=i(),l=i(),u=i();for(let d=0;d<3;d++){let f=Math.floor((r?18:14)+i()*8-d*3),p=i(),m=d===0?1:d===1?.65:.34;for(let r=0;r<f;r++){let h=i(),g=d===2||h<.105?[[2,1,2,i()<.79?2:8]]:Ze[Math.floor(i()*Ze.length)];d===0&&h>.29&&(a.push(-.63,-.55,-.63,.55),o.push(e,n,l,u),s.push((r+.5)/f,f,p,m),c.push(-h,d,t));for(let[i,_,v,y]of g)(i!==v||_!==y)&&(a.push((i-2.5)/8,(4-_)/8,(v-2.5)/8,(4-y)/8),o.push(e,n,l,u),s.push((r+.5)/f,f,p,m),c.push(h,d,t))}}}for(let[e,n,r]of[[`stroke`,a,4],[`orbitData`,o,4],[`letter`,s,4],[`keys`,c,3]])l.setAttribute(e,new t(new Float32Array(n),r));return l.instanceCount=c.length/3,l}var $e=`
attribute vec4 stroke,orbitData,letter;
attribute vec3 keys;
uniform float clock,flow,energy,thrust,limitBanks,travelShot,timeMode;
uniform vec3 attention;
uniform vec2 curvature;
uniform vec4 centre;
#ifndef CHAMBER
 uniform vec3 silhouettes[BODY_COUNT];
 uniform float reading;
#endif
uniform float shadow,approach;
varying vec3 metal;

mat2 turn(float rad){
 float c=cos(rad),s=sin(rad);
 return mat2(c,s,-s,c);
}
void main(){
 float id=keys.z,rail=keys.y,salt=keys.x;
 float phi=orbitData.x,dist=orbitData.y,pace=orbitData.z,offset=orbitData.w;
 float scale=letter.w;
 float t=letter.x;
 float cycle=fract(t+letter.z+flow*(.091+.066*pace)+clock*(.029+.039*pace));
 float height=(cycle-.5)*letter.y*scale;
 float gate=smoothstep(0.,.11,cycle)*(1.-smoothstep(.86,1.,cycle));
 float tip=exp(-abs(cycle-.843)*16.);
 float hot=.5+.5*sin(14.*cycle+3.*flow+offset*17.);
 bool wire=salt<0.;
 float key=abs(salt);
 float roll=0.;
 float size=1.;
 float lit=1.;
 float blade=0.;
 float sep=(rail==1.?1.03:rail==2.?-.84:0.);
 float power=energy;
 vec3 eye;
 vec2 aspect=vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.);
 float screen=projectionMatrix[1][1]*.5;
 float swirl=clock*.14+offset*6.28;
 #ifdef PASSAGE
   // A winding passage in camera coordinates. Each bank travels from beyond
   // the orbits to behind the near plane. Its return happens out of frame.
   float run=fract(offset+flow*(.252+.105*pace)+.016*clock);
   float pathZ=13.8-14.6*run;
   float zaxis=(height+.5*sep)*(.058+.04*dist);
   float theta=phi+.78*run+.25*sin(swirl)+.12*flow+.52*curvature.x;
   vec2 radial=vec2(cos(theta),sin(theta));
   vec2 tangent=vec2(-radial.y,radial.x);
   float ring=(.94+2.46*dist)*mix(.72,1.,smoothstep(.05,.72,run));
   float spread=height*(.072+.047*pace);
   float bend=(.19+.4*pace)*sin(2.9*spread+.7*swirl);
   vec2 xy=radial*(ring+sep*.14+.33*bend)+tangent*(spread+.26*bend);
   xy.x*=mix(.56,1.29,smoothstep(.38,1.85,aspect.x));
   xy+=curvature*vec2(-.75,.68)*(.4+.6*run);
   eye=vec3(xy,-pathZ-zaxis*(1.4+2.*thrust));
   roll=theta+.22*bend-.44*thrust;
   size=(.058+.036*pace)*scale;
   blade=smoothstep(.33,.87,run);
   gate*=smoothstep(.01,.23,run)*(1.-smoothstep(.87,.97,run));
   power=smoothstep(.067+.47*dist,.46+.51*dist,energy);
   lit=.79+.34*blade;
 #else
   // Upright relics in a true world-space torus. Tilt follows the local
   // tangent of the gravity well, so the writing curls around empty space.
   #ifdef CHAMBER
     float rad=6.45+8.75*dist;
     float unit=.132+.075*pace;
     float h=(offset-.5)*10.6+height*unit*1.18;
     float a=phi+clock*.022+flow*.042;
     float coil=exp(-abs(h)*.56);
     rad-=coil*(.53+.38*pace);
     a+=.09*sin(.46*h+swirl)+.067*coil;
     float laneOffset=.34*sep;
     power=(1.-.65*shadow)*(1.-.79*approach);
   #else
     float rad=31.5+dist*13.;
     float unit=.68+.28*pace;
     float h=(offset-.5)*29.+height*unit*1.15;
     float a=phi+flow*.13+clock*.008;
     float coil=sin(.115*h+.54*swirl);
     rad+=1.82*coil;
     a+=.048*coil;
     float laneOffset=1.61*sep;
     power=smoothstep(.014,.26,energy)*smoothstep(id-.45,id+1.,energy*17.+1.);
   #endif
   float shift=laneOffset/max(rad,.01);
   vec3 world=vec3(rad*cos(a+shift),h,rad*sin(a+shift));
   eye=(modelViewMatrix*vec4(world,1.)).xyz;
   vec2 vertical=(viewMatrix*vec4(.18*cos(a+swirl),1.,.22*sin(a+swirl),0.)).xy;
   roll=atan(-vertical.x,vertical.y);
   size=unit*.91*scale;
   lit=.73+.17*pace;
 #endif
 // Two banks on either side form a gravity slingshot. The player goes
 // through the gap. Changing the camera heading changes the angle of entry.
 // Build each arc in a fixed frustum-scaled volume, with a deep and near end.
 #if defined(PASSAGE) || defined(CHAMBER)
 if(id<4.){
   float signX=mod(id,2.)<.5?1.:-1.;
   float rear=step(1.5,id);
   float small=1.-smoothstep(.55,1.23,aspect.x);
   float scroll=clock*.19+flow*.64+phi;
   float cameraBank=viewMatrix[0].z*.45+viewMatrix[1].z*.28;
   float offsetY=sin(scroll+cameraBank)*.51+signX*.18;
   float theta=.4*sin(scroll+2.*cameraBank)+.57*signX+.17*curvature.x;
   float s=height*.154+offsetY;
   float nearSide=.5+.5*cos(scroll*.69+cameraBank);
   float d=7.3+rear*2.95-2.3*nearSide;
   float centreX=(.38+.035*sin(scroll)+rear*.047)*aspect.x*d/screen;
   float xx=signX*(centreX+sep*.25-.51*cos(1.6*s+scroll)+.28*s)*mix(1.,.975,small);
   float yy=s*1.25+rear*signX*.98;
   vec2 windowXY=vec2(xx,yy);
   float lunge=travelShot*(1.15+.62*sin(scroll));
   eye=vec3(windowXY+curvature*vec2(-.52,.49),-d+s*1.28+lunge);
   eye.xy=turn((.11-.056*small)*sin(scroll+.6*flow)+.047*cameraBank)*eye.xy;
   float depth=max(.1,-eye.z);
   float offsetX=eye.x*screen/(aspect.x*depth);
   float keyHeight=.0188+.0039*nearSide+.006*travelShot;
   size=min(.161*scale*(1.+.33*nearSide),keyHeight*depth*scale/screen)*(1.-.22*rear);
   gate=smoothstep(0.,.15,cycle)*(1.-smoothstep(.84,1.,cycle));
   gate*=smoothstep(.175,.26,abs(offsetX))*(1.-smoothstep(.462,.59,abs(offsetX)));
   roll=-signX*(.37+.45*sin(1.6*s+scroll))+.18*theta;
   power=smoothstep(.045,.51,energy)*(1.-rear*.24);
   blade=.5+.35*nearSide;lit=1.02;
   #ifdef CHAMBER
     power=(1.-.53*shadow)*(1.-.92*approach);
   #endif
 }
 #endif
 float z= max(.01,-eye.z);
 vec2 st=eye.xy*screen/z;
 vec2 ndc=2.*st/aspect;
 float r=length(ndc);
 #ifdef PASSAGE
   gate*=smoothstep(mix(.4,.21,travelShot),mix(.64,.47,travelShot),r)*(1.-smoothstep(1.13,1.48,r));
   size=min(size,z*(.023+travelShot*.015)*scale/screen);
 #else
   #ifdef CHAMBER
     gate*=smoothstep(.28,.56,r)*(1.-smoothstep(1.32,1.69,r));
     size=min(size,z*.027*scale/screen);
     gate*=smoothstep(1.85,4.,z);
   #else
     gate*=smoothstep(.6,.82,r)*(1.-smoothstep(1.18,1.54,r))*smoothstep(18.,32.,z);
     size=min(size,z*.022*scale/screen);
     // Leave the centre and lower title area open on the orbit map.
     gate*=smoothstep(.06,.31,.5+ndc.y*.5);
   #endif
 #endif
 // Protect the typography and controls without painting a panel behind them.
 vec2 page=ndc*.5+.5;
 float phone=1.-smoothstep(.62,1.1,aspect.x);
 float clearTop=1.-smoothstep(.855,.935,page.y);
 float clearBase=smoothstep(.09,.224,page.y);
 float clearLeft=smoothstep(.215,.364,page.x);
 #ifdef CHAMBER
   float copy=max(clearLeft,smoothstep(.34,.53,page.y)*(1.-smoothstep(.58,.66,page.y)));
   float actions=max(1.-smoothstep(.73,.88,page.x),smoothstep(.31,.48,page.y));
   gate*=clearTop*clearBase*mix(copy*actions,smoothstep(.24,.43,page.y)*(1.-smoothstep(.67,.8,page.y)),phone);
 #else
   float leftTitle=max(clearLeft,smoothstep(.28,.43,page.y));
   float trim=max(1.-smoothstep(.91,.976,page.x),smoothstep(.12,.25,abs(page.y-.5)));
   float quietFrame=clearTop*clearBase*leftTitle*trim;
   float calendar=smoothstep(.193,.28,page.y)*(1.-smoothstep(.716,.81,page.y));
   float phoneHeight=smoothstep(.214,.32,page.y)*(1.-smoothstep(.74,.82,page.y));
   quietFrame*=mix(1.,calendar,timeMode);
   quietFrame=mix(quietFrame,phoneHeight*mix(1.,calendar,timeMode),phone);
   gate*=mix(quietFrame,1.,travelShot);
   gate*=1.-(1.-smoothstep(.094,.19,page.y))*(1.-smoothstep(.06,.135,abs(page.x-.5)));
 #endif
 gate*=smoothstep(.05,.64,-eye.z);
 vec2 diff=st-attention.xy*aspect*.5;
 float pull=exp(-27.*dot(diff,diff))*attention.z;
 float wave=exp(-abs(length(diff)-.155)*27.)*attention.z;
 vec2 delta=diff*(.56*pull+.14*wave)+vec2(diff.y,-diff.x)*(.28*pull);
 eye.xy+=delta*z/screen;
 roll-=.39*pull;
 #ifndef CHAMBER
 if(centre.w>0.){
   vec2 d=st-centre.xy;
   float nearWorld=exp(-24.*dot(d,d))*centre.w;
   eye.xy+=vec2(-d.y,d.x)*(.42*nearWorld)*z/screen;
   gate*=smoothstep(centre.z,centre.z+.04,length(d));
   lit+=.28*nearWorld;
 }
 // Keep the orbital portraits clear even when a closer strand crosses one.
 if(reading>.001){
   vec2 samplePt=eye.xy*screen/z;
   float aperture=1.;
   for(int i=0;i<BODY_COUNT;i++){
     vec3 body=silhouettes[i];
     vec2 dp=samplePt-body.xy;
     float d=dot(dp,dp)-body.z*body.z;
     aperture=min(aperture,smoothstep(.0,.001+.06*body.z,d));
   }
   gate*=mix(1.,aperture,reading);
 }
 #endif
 float form=gate*power*(1.-smoothstep(limitBanks-.1,limitBanks+.85,id));
 if(form<.018){gl_Position=vec4(2.,2.,2.,1.);metal=vec3(0.);return;}
 size*=min(1.,sqrt(form)*1.17);
 // Acutely bevel the faces instead of tinting the sky with transparent quads.
 vec2 strokeDir=stroke.zw-stroke.xy;
 vec2 along=normalize(strokeDir);
 float wt=(wire?.026:rail>1.5?.093:.051)+.012*tip+.017*(1.-smoothstep(.006,.015,size*screen/z));
 vec2 p=mix(stroke.xy,stroke.zw,.5+.5*position.x);
 p+=wt*(vec2(-along.y,along.x)*position.y+along*position.x*.65);
 float yaw=.39*sin(1.8*swirl+cycle*4.2+flow)+.47*pull;
 float depth=position.z*.23;
 vec2 edge=turn(yaw)*vec2(p.x,depth);
 p.x=edge.x;
 p.y*=1.+.31*blade*thrust;
 eye+=size*vec3(turn(roll)*p,edge.y);
 gl_Position=projectionMatrix*vec4(eye,1.);
 float flank=smoothstep(.56,1.,abs(position.y));
 float spectral=clamp(blade*thrust+.68*wave+.45*pull,0.,1.);
 vec3 core=mix(vec3(.004,.68,.21),vec3(.035,1.1,.39),hot);
 core=mix(core,vec3(.51,1.55,.77),tip*.92);
 vec3 edgeLight=mix(vec3(.005,.36,.156),position.y>0.?vec3(.034,1.12,.89):vec3(.53,.18,.91),spectral);
 metal=mix(core,edgeLight,flank*.88)*lit*mix(.8,1.22,key);
 if(wire)metal=mix(vec3(.008,.37,.18),vec3(.18,1.12,.66),tip)*(.5+.42*hot);
 metal*=.96+.3*pull+.39*wave+.47*tip+.14*thrust;
}`,et=`varying vec3 metal;
void main(){gl_FragColor=vec4(metal,1.);}`;function tt(e,t,n,r){let i=Qe(r,n===`PASSAGE`?141:361,n===`CHAMBER`),a=new R({name:`Matrix `+n,defines:{[n]:1,BODY_COUNT:_e.length},uniforms:t,vertexShader:$e,fragmentShader:et,side:2,transparent:!0,forceSinglePass:!0,blending:0,depthTest:!0,depthWrite:!0,toneMapped:!1}),o=new l(i,a);o.name=`Engraved code · `+n,o.renderOrder=24,o.frustumCulled=!1,e.add(o);let s=i.attributes.keys.array,c=0,u=Array.from({length:r+1},(e,t)=>{for(;c<s.length&&s[c+2]<t;)c+=3;return c/3});return(e,n=!0)=>{if(o.visible=n&&e>0,!o.visible)return;let a=Math.min(r,Math.ceil(e));t.limitBanks.value=e-1,i.instanceCount=u[a]}}function $(){return{travelShot:X(0),timeMode:X(0),energy:X(1),thrust:X(0),flow:X(0),attention:X(new F),centre:X(new n),curvature:X(new h),limitBanks:X(1),clock:X(0)}}function nt(e,t){let n=tt(e,{...$(),clock:t.clock,attention:t.attention,approach:t.approach,shadow:t.shadow},`CHAMBER`,30);return e=>n(e?19:30)}function rt(e,t){let i=$();i.silhouettes=X(_e.map(()=>new F)),i.reading=X(0);let a={...i,limitBanks:X(0),energy:X(0)};i.energy.value=0;let o=tt(e,i,`ORBITAL`,15),s=tt(e,a,`PASSAGE`,30),c=new n,l=new h,u=new F,d=0,f=1,p=0,m=0,g=1,_=0;r.clamp;function v({dt:e,clock:n,active:r,low:h,overview:v,hover:y,solar:b,mouse:x,turn:S,zoom:C,camera:w,flight:T,tempo:E}){let D=Math.min(.095,e),O=(e,t,n)=>e+(t-e)*-Math.expm1(-D*n),k=l.distanceTo(x),A=Math.abs(Math.log(C/f));if(l.copy(x),f=C,!r||t.reduced||t.fx===`off`||E?.matrix===`off`){o(0),s(0),c.set(0,0,0,0),m=d=_=a.energy.value=i.energy.value=0,i.centre.value.w=0;return}m=Math.max(m*Math.exp(-D*3.5),Math.min(1,k*4.2));let ee=Math.min(1,S*21+A*10/Math.max(.32,D*60));d=O(d,Math.max(ee,m*.59),ee>d?10:3.6);let j=E?.matrix===`on`,M=E?.signal?(E.drive||0)*.68:E?.force||0,te=E?.signal?E.signal.reverse?-1:1:Math.sign(E?.velocity||E?.direction||1),N=Math.max(T,j?.91:0,M,d);_=O(_,N,N>_?9:5.2);let P=v?Math.max(T,_):T,ne=E?+!!j:.26;i.energy.value=O(i.energy.value,v?Math.max(ne,P,y?.47:0):0,6.1),a.energy.value=Math.max(P,v?i.energy.value*.84:0),i.thrust.value=P,i.travelShot.value=T,i.timeMode.value=+!!E,g=O(g,h||t.fx===`low`?.56:1,3.2);let F=E&&M>.015?te:1;p+=(.082+_*(.61+T*1.14))*D*F,i.flow.value=p,i.clock.value=n;let I=i.curvature.value,L=i.attention.value,R=Math.min(1,m+d*.46+(y?.44:0));if(L.x=O(L.x,x.x,12),L.y=O(L.y,x.y,12),L.z=O(L.z,R,9),I.x=O(I.x,x.x*.49+Math.sin(p)*.16,4),I.y=O(I.y,x.y*.47+Math.cos(p)*.14,4),i.reading.value=v?1-T:0,i.reading.value>0)for(let e=0;e<_e.length;e++){let t=_e[e],n=b.nodes[t.id].pos,r=i.silhouettes.value[e];u.copy(n).applyMatrix4(w.matrixWorldInverse);let a=-u.z;if(a<=.001){r.set(-20,-20,0);continue}u.applyMatrix4(w.projectionMatrix);let o=t.r*w.projectionMatrix.elements[5]/(2*a);r.set(u.x*.5*w.aspect,u.y*.5,.017+o*(t.id===`saturn`?2.26:t.id===`uranus`?1.64:1.04))}let z=v?b.nodes[y||E?.subject]:null,re=i.centre.value;if(z){u.copy(z.pos).project(w);let e=z.b.r*.5*w.projectionMatrix.elements[5]/Math.max(.01,w.position.distanceTo(z.pos));re.set(u.x*w.aspect*.5,u.y*.5,Math.max(.023,e*(z.b.id===`saturn`?2.52:1.35)),1)}else re.w=0;o(Math.min(g*(E?9:15),2+17*i.energy.value),i.energy.value>.02&&v),s(4+g*(P*14+T*12),a.energy.value>.066),c.set(P*P,p,I.x,I.y)}return{update:v,optics:c}}var it={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function at(e,t){let n=new V(91,91,110,110),r=new R({...it,uniforms:t,side:2,vertexShader:`
     uniform float clock,shadow;
     varying vec2 chart;varying vec3 world;
     void main(){
       chart=position.xy;
       float r=length(chart);
       float a=atan(chart.y,chart.x);
       float curve=sin(chart.x*.36+clock*.072)*cos(chart.y*.28-clock*.068);
       float dip=6.7/(.42+r*.44);
       float y=-.7-dip+curve*(.72+.44*shadow)+.38*sin(2.*a+.77*r-.21*clock);
       vec2 p=chart*mat2(cos(y*.052),sin(y*.052),-sin(y*.052),cos(y*.052));
       world=vec3(p.x,y,p.y);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
     }
   `,fragmentShader:`
     varying vec2 chart;varying vec3 world;
     uniform float clock,fabric,shadow,approach;
     float strands(vec2 st,float width){
        vec2 footprint=max(fwidth(st),vec2(.0001));
        vec2 d=abs(fract(st+.5)-.5)/footprint;
        vec2 h=(1.-smoothstep(vec2(.0),vec2(width),d))*(1.-smoothstep(vec2(.096),vec2(.88),footprint));
        return max(h.x,h.y);
     }
     void main(){
        float d=length(chart);
        float grid=strands(chart*2.,.89)*.32+strands(chart*.5,1.1)*.68;
        float turn=fract(.064*d-.056*clock+.5)-.5;
        float hot=exp(-59.*turn*turn)*.55+.58;
        float iso=exp(-1.18*abs(d-7.6));
        float val=hot*grid*(.139+.108*iso)*smoothstep(2.8,6.7,d)*(1.-smoothstep(15.,37.,d));
        val*=.92*(1.-.53*fabric)*(1.-.55*shadow)*(1.-.91*approach);
        gl_FragColor=vec4(vec3(.058,.8,.46)*val*.76,1.);
     }
   `});r.forceSinglePass=!0;let i=new l(n,r);i.renderOrder=-5,e.add(i)}function ot(e,t){let n=[],r=[];function i(e,t,i,a,o,s=0){r.push(e*Math.cos(t),s,e*Math.sin(t),a*Math.cos(i),s,a*Math.sin(i)),n.push(o,t,o,i)}for(let[e,t]of[[5.71,.59],[5.78,.27],[5.94,.31],[6.28,.43],[8.45,.095]])for(let n=0;n<750;n++){let r=Q*n/750,a=Q*(n+1)/750;e===5.94&&n%4>1||e===6.28&&Math.cos(r*5)<-.48||i(e,r,a,e,t)}for(let e=0;e<360;e++){let t=e/360*Q,n=e%30==0,r=e%5==0;i(5.81,t,t,5.81+(n?.34:r?.144:.047),n?.99:r?.82:.48),n&&(i(5.58,t,t,2.95,.074),i(6.23,t-.018,t+.018,6.23,.7),i(6.23,t-.018,t,6.35,.7),i(6.23,t+.018,t,6.35,.7))}let a=new k;a.setAttribute(`position`,new b(r,3)),a.setAttribute(`lumen`,new b(n,2));let o=new R({...it,uniforms:t,vertexShader:`
      attribute vec2 lumen;
      uniform float clock,fabric,approach,shadow;
      varying vec3 light;
      void main(){
        float blaze=pow(max(0.,cos(lumen.y*3.+clock*.27)),8.);
        light=mix(vec3(.035,.8,.38),vec3(.71,1.,.8),blaze);
        light*=lumen.x*(.53+.74*blaze)*(1.-.53*fabric)*(1.-smoothstep(.0,.62,approach))*(1.-.92*shadow);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`varying vec3 light;void main(){gl_FragColor=vec4(light,1.);}`}),s=new u(a,o);return s.renderOrder=2,e.add(s),()=>{s.visible=t.approach.value<.63,s.rotation.y=-.034*t.clock.value}}function st(e,t){let n=nt(e,t);at(e,t);let r=ot(e,t);return{update(e){n(e),r()}}}var ct=6.7,lt=e=>3.94*Math.log(.165+e)+.18*Math.sin(10*e+1)-.4,ut=`
 uniform sampler2D mist;
 uniform float approach,clock,shadow,inspection;
 varying vec2 p;
 void main(){
   float r=length(p);
   if(r>1.)discard;
   float theta=atan(p.y,p.x);
   float bend=theta-(3.94*log(.165+r)+.18*sin(10.*r+1.)-.4);
   vec3 a=texture2D(mist,p*.83+.57).rgb-.5;
   vec3 b=texture2D(mist,mat2(.76,.65,-.65,.76)*p*2.36+.32*a.yz+.32).rgb-.5;
   vec3 c=texture2D(mist,mat2(.44,.90,-.90,.44)*p*6.17+.21*b.xy+.007*sin(clock*.11)).rgb-.5;
   vec3 d=texture2D(mist,mat2(.89,.46,-.46,.89)*p*21.52+.29*c.yz).rgb-.5;
   float fine=texture2D(mist,mat2(.81,-.586,.586,.81)*p*65.+d.xy*.38).b-.5;
   
   float warp=bend+.69*b.x+.94*c.y+.4*d.x+.12*fine;
   float dust=clamp(.51+.74*a.z+1.42*b.z+.98*c.x+1.33*d.z+.78*fine,0.,1.28);
   float knots=clamp(.33+1.8*b.y+1.07*d.y+1.1*fine,0.,1.);
   float ridge=pow(.5+.5*cos(2.*warp),8.);
   float cloud=pow(.5+.5*cos(2.*bend-.24),4.);
   float wake=pow(.5+.5*cos(4.*warp+.11-1.07*a.z),7.);
   float lane=pow(.5+.5*cos(2.*warp+.46+c.z*1.7),42.);
   float gully=pow(.5+.5*cos(4.*warp-1.1+d.z*.75),65.);
   float veil=1.-.94*lane-.24*gully;
   float arms=(ridge*.56+cloud*.24+wake*.21+.16)*clamp(veil,.034,1.);
   float envelope=smoothstep(.019,.21,r)*(1.-smoothstep(.48,.95,r+.13*b.x+.11*d.x));
   vec3 tint=mix(vec3(.95,.8,.61),vec3(.59,.78,.94),smoothstep(.08,.64,r+a.r+b.b));
   tint+=vec3(.34,.075,.15)*knots*knots;
   vec3 light=tint*arms*envelope*(.21+1.55*dust*dust)*(.93+.54*d.y);
   vec3 pearl=vec3(1.,.89,.69);
   light+=pearl*(.42+.48*b.z)*exp(-5.3*r)*(1.-.57*lane);
   light+=mix(pearl,vec3(1.),.26)*(.79*exp(-18.*r)+1.3*exp(-47.*r));
   light*=1.-smoothstep(.84,.99,r);
   gl_FragColor=vec4(light*(1.-.81*shadow)*(.99-.19*approach)*inspection,1.);
 }
`;function dt(e){let t=Y(15870),n=new Float32Array(e*3),r=new Float32Array(e*4),i=()=>t()+t()+t()-1.5,a=[];for(let e=0;e<171;e++){let n=.127+.64*t();a.push({r:n,off:e%2*Math.PI+i()*.38,color:t()})}for(let o=0;o<e;o++){let s=t(),c=t(),l,u,d,f=t();if(s<.114)l=.22*t()**.86,u=Q*t(),d=i()*(.104-l*.32),f=t()*.46;else if(s<.42)l=.032+.89*t()**.69,u=Q*t(),d=i()*(.023+.031*l);else if(s<.83)l=.037+.87*t()**.83,u=lt(l)+o%2*Math.PI+i()*(.22+.078/(l+.08))+.061,d=i()*(.013+.04*l),f=.42+.58*t();else{let e=a[o%a.length];l=e.r+i()*.043,u=lt(l)+e.off+.081*i(),d=i()*.022,f=e.color}let p=l*Math.cos(u),m=l*Math.sin(u);n[3*o]=ct*p,n[3*o+1]=ct*(d+.022*l*l*Math.sin(3*u)),n[3*o+2]=ct*m,r[4*o]=c,r[4*o+1]=f,r[4*o+2]=t(),r[4*o+3]=o/e}let o=new k;return o.setAttribute(`position`,new B(n,3)),o.setAttribute(`seed`,new B(r,4)),o}var ft={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function pt(e,t){let n=new a;e.add(n);let r=new l(new V(ct*2,ct*2),new R({...ft,uniforms:t,vertexShader:`
    varying vec2 p;
    void main(){p=vec2(uv.x,1.-uv.y)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,fragmentShader:ut}));r.rotation.x=-Math.PI/2,r.renderOrder=-3,n.add(r);let i=93500,o=new z(dt(i),new R({...ft,uniforms:t,vertexShader:`
    attribute vec4 seed;
    uniform float pixels,approach,shadow,clock,inspection;
    varying vec3 chroma;
    varying float near,flare;
    void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      float r=length(position.xz)/6.7;
      float z=-view.z;
      float rare=pow(seed.x,19.);
      float grand=pow(seed.x,195.);
      float visibility=(1.-smoothstep(.64,.96,r))*smoothstep(.014,.084,r)*smoothstep(.08,.73,z);
      float fades=1.-smoothstep(.49+.5*approach,.665+.45*approach,seed.w);
      vec3 c=mix(vec3(1.,.73,.52),vec3(.59,.83,1.),seed.y);
      c=mix(c,vec3(.86,.91,.98),.41-.21*approach);
      float shimmer=.89+.11*sin(43.3*seed.z+clock*(.8+seed.z));
      chroma=c*(.061+.27*seed.z*seed.z+.68*rare+.56*grand)*visibility*fades*shimmer*(1.-.74*shadow);
      chroma*=inspection*(.94-.51*smoothstep(.44,1.,seed.w));
      near=clamp(10./max(.3,z),.67,6.);
      flare=grand;
      gl_PointSize=max(1.,pixels*(1.26+.78*rare+6.1*grand)*sqrt(near));
      gl_Position=projectionMatrix*view;
    }
   `,fragmentShader:`
    varying vec3 chroma;varying float near,flare;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float d=dot(q,q),r=sqrt(d);
      float sun=exp(-d*(4.+flare*16.));
      float bloom=flare*(.45*exp(-2.9*r)+.22*exp(-22.*min(abs(q.x),abs(q.y))));
      gl_FragColor=vec4(chroma*(sun+bloom)*(1.-smoothstep(.82,1.,r)),1.);
    }
   `}));o.renderOrder=-2,n.add(o);let s=new l(new V(1,1),new R({...ft,uniforms:t,vertexShader:`
   varying vec2 p;uniform float approach;
   void main(){
      vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
      p=uv-.5;c.xy+=p*vec2(6.,3.)*(1.-.69*approach);
      gl_Position=projectionMatrix*c;
   }`,fragmentShader:`
   varying vec2 p;uniform float shadow,inspection;
   void main(){
      vec2 a=abs(p);float r=length(p*vec2(2.,1.));
      float light=.8*exp(-r*12.)+.36*exp(-a.y*541.-a.x*6.)+1.36*exp(-r*74.);
      gl_FragColor=vec4(mix(vec3(1.,.91,.74),vec3(.67,.85,1.),shadow)*light*inspection*(1.-smoothstep(.25,.49,r)),1.);
   }`}));return s.renderOrder=-1,n.add(s),{update(e){n.visible=t.inspection.value>1e-5,n.rotation.y=.14+t.clock.value*.011,o.geometry.setDrawRange(0,Math.min(i,Math.ceil(i*(e?.42:.681+t.approach.value*.34))))}}}function mt(t={}){let n=new ie,i=new e(49,1,.035,155);n.background=new M(0);let a={mist:X(Ee()),pixels:X(1),clock:X(0),attention:X(new F),inspection:X(0),fabric:X(0),approach:X(0),shadow:X(0)},o=pt(n,a),s=st(n,a),c=Xe(n,a),l=Ke(n,a),u=e=>r.clamp(e,0,1),d=!1;n.onBeforeRender=e=>{let t=e.getRenderTarget()?.height||e.domElement.height;a.pixels.value=r.clamp(t/820,.7,1.85)};function f({time:e=0,aspect:n=1,px:f=0,py:p=0,peel:m=0,depth:h=0,dark:g=0,travel:_=0,focus:v=0,power:y=0,low:b=!1}={}){if(d)return;let x=i.aspect=Math.max(.16,n),S=u(v),C=u(h),w=u(g),T=Q*(_-Math.floor(_)),E=t.reduced?0:e,D=b||t.quality===`performance`||t.fx===`low`;a.attention.value.set(f,p,t.reduced?0:y),a.clock.value=E,a.approach.value=S,a.shadow.value=w,a.fabric.value=C,a.inspection.value=r.smoothstep(Math.max(m,w,C,S),0,.19);let O=T+.12*f+.052*Math.sin(E*.14)+.64*C+S*.69,k=.66-.12*C+.08*p+.18*Math.sin(T)+.021*Math.sin(E*.18),A=r.lerp(k,.135+.032*p+.047*Math.sin(T),S),ee=Math.max(1,1.12/x**.86),j=r.lerp((13.7-2.1*C+1.05*w)*ee,3.16,S),M=j*Math.cos(A);i.position.set(Math.sin(O)*M,Math.sin(A)*j,Math.cos(O)*M),i.up.set(0,1,0),i.lookAt(0,-.22*S,0),i.rotateZ(-.28+.13*w-.19*C+.17*S+.038*f),i.fov=49+S*20+w*4,i.updateProjectionMatrix(),i.updateMatrixWorld(),o.update(D),s.update(D),c.update(D),l.update(i,D)}return f(),{scene:n,camera:i,update:f,dispose(){d||(d=!0,n.onBeforeRender=()=>{},a.mist.value.dispose(),ve(n),n.clear())}}}var ht=`
uniform sampler2D gas;
uniform float epoch,turns,latitude,spinAngle;
const float TAU_B=6.2831853;

vec2 advanceRay(vec2 ray,float angle){
  float dt=angle/12.;
  vec2 cs=vec2(cos(dt),sin(dt));
  for(int i=0;i<12;i++){
    ray.y+=.75*dt*ray.x*ray.x;
    ray=vec2(dot(cs,ray),ray.y*cs.x-ray.x*cs.y);
    ray.x=min(ray.x,2.);
    ray.y=min(3.,ray.y+.75*dt*ray.x*ray.x);
  }
  return ray;
}
float cloud(vec2 st){return texture2D(gas,st).r;}
float filamentMap(vec2 st){
  // The disk wraps at ±pi. Estimate gradients before sampling so that
  // the mip level remains continuous at the polar seam.
  vec2 dx=dFdx(st),dy=dFdy(st);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  return textureGrad(gas,st,dx,dy).r;
}
vec3 dustSky(vec2 p){
  vec2 drift=vec2(.03*turns,.0);
  p+=drift;
  vec2 n=texture2D(gas,p*.14+.13).gb-.5;
  vec2 st=p+vec2(.14,-.18)*n;
  float dust=cloud(.28*st+.07)*.51+cloud(st*.61)*.28+cloud(st*1.38)*.145+cloud(st*3.9)*.065;
  float band=exp(-abs(p.y-.12*p.x-.26*n.x+.21)*3.3);
  vec3 nebula=mix(vec3(.098,.157,.237),vec3(.47,.206,.122),smoothstep(.35,.95,dust));
  nebula*=max(0.,dust-.31)*(band*1.38+.29);
  float stars=0.;
  for(int i=0;i<3;i++){
    vec2 q=p*(73.+float(i)*87.)+27.15*float(i);
    vec2 h=fract(sin(mod(vec2(dot(floor(q),vec2(13.5,1.38)),dot(floor(q),vec2(9.43,44.7))),337.))*1837.392);
    vec2 d=fract(q)-.16-h*.68;
    float light=pow(max(.0,h.x),28.);
    stars+=light*(.27-.067*float(i))*exp(-dot(d,d)*134.);
  }
  return vec3(.009,.013,.019)+nebula+stars*vec3(.87,.94,1.);
}

vec4 radiance(float r,vec2 dir,float side,float level){
  float inner=smoothstep(2.58,3.38,r);
  float outer=1.-smoothstep(4.,20.,r);
  float radius=max(r,2.);
  vec2 uv=normalize(vec2(dir.x,dir.y/max(.044,latitude)))*side;
  float phi=atan(uv.y,uv.x)/TAU_B;
  float speed=turns*.093*pow(3./radius,1.44);
  // Crossing the angular seam is continuous because every texture has
  // repeating integer harmonics in its first coordinate.
  float a=phi-speed;
  float u=log(radius)*.57;
  vec2 st=vec2(a,u);
  float draft=filamentMap(st*vec2(1.,2.15))-.5;
  float v=u+.012*draft+.002*sin(18.85*a+2.*u);
  float gran=filamentMap(vec2(a,v*1.7));
  float filament=filamentMap(vec2(2.*a,v*5.3));
  float lace=filamentMap(vec2(5.*a,v*13.7));
  float density=.28+.49*gran+.34*filament+.25*lace;
  float threads=.64+.36*sin(v*561.+9.*gran+3.*lace)*(1.-smoothstep(.002,.006,fwidth(v)));
  float drift=.80+.37*threads+.24*filamentMap(vec2(a*3.,v*7.));
  float radial=inner*outer*pow(3.65/radius,1.62);
  float hotSide=clamp(.48-.51*dir.x,.0,1.);
  float doppler=.54+1.15*hotSide*hotSide;
  float intensity=radial*drift*density*density*doppler;
  float heat=clamp(pow(3.5/radius,.68)*(.76+.23*hotSide)+.24*(density-.9),0.,1.);
  vec3 rgb=mix(vec3(.69,.23,.104),vec3(1.,.59,.298),smoothstep(.11,.76,heat));
  rgb=mix(rgb,vec3(1.,.96,.835),smoothstep(.62,1.05,heat));
  vec3 light=rgb*intensity*level;
  return vec4(light,inner*outer*(.56+.35*heat));
}
vec3 hole(vec2 q,vec2 sourceUV,vec2 centre,float radius,vec2 axis,float distant){
  vec2 p=mat2(cos(spinAngle),-sin(spinAngle),sin(spinAngle),cos(spinAngle))*q;
  float rr=max(length(p),.0005);
  vec2 dir=p/rr;
  float b=rr*2.59808;
  float deflect=.78/max(.16,rr)-.8*log(max(.0002,1.-1./rr));
  vec2 st=vec2(sin(deflect),cos(deflect));
  vec2 source=q*radius*2.35+q/rr*(st.x*.368+.055*deflect);
  vec3 bg=dustSky(source+vec2(.022*turns,.035*latitude));
  if(distant>.0){
    vec2 bent=sourceUV+q/rr*radius*(.38*st.x+.1*deflect)/axis;
    bg=mix(bg,texture2D(starscape,clamp(bent,.001,.999)).rgb,distant);
  }
  float shadow=smoothstep(1.001,1.017,rr);
  vec3 light=bg*shadow;
  if(rr>.16){
    float theta=atan(latitude,-dir.y);
    vec2 first=advanceRay(vec2(0.,1./b),theta);
    if(first.x>.045&&first.x<.52){
      vec4 layer=radiance(1./first.x,dir,1.,1.64);
      light=light*(1.-layer.w)+layer.rgb;
    }
    if(rr>.97&&rr<2.26){
      vec2 second=advanceRay(first,3.141593);
      if(second.x>.045&&second.x<.49&&rr>1.){
         vec4 layer=radiance(1./second.x,dir,-1.,1.14);
         light+=layer.rgb*.86;
      }
    }
  }
  float rr1=abs(rr-1.015);
  float front=exp(-abs(p.y+.22)*2.3);
  float arc=pow(max(0.,1.-.5*(dir.x+1.)),1.65);
  float ring=(exp(-rr1*164.)*.83+exp(-rr1*27.)*.26+exp(-rr1*5.)*.080);
  light+=vec3(1.,.68,.408)*ring*(.41+arc+front*.27);
  float halo=exp(-abs(rr-1.24)*1.8)*(.079+.14*arc)*smoothstep(.84,1.38,rr);
  light+=vec3(1.,.5,.259)*halo;
  light+=vec3(.35,.144,.054)*exp(-abs(p.y+.35)*2.2-abs(p.x+.96)*.45)*smoothstep(.71,1.04,rr+front*.28);
  vec3 outputLight=1.-exp(-light*1.32);
  return outputLight;
}
`;function gt(){let e=new Uint8Array(1048576),t=931742,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new Float32Array(262144),i=[.4,.25,.155,.104,.06,.031];for(let e=0;e<6;e++){let t=8<<e,a=t-1,o=Float32Array.from({length:t**2},n);for(let n=0;n<512;n++){let s=n*t/512,c=s|0,l=s-c,u=l*l*(3-2*l),d=c*t,f=(c+1&a)*t;for(let s=0;s<512;s++){let c=s*t/512,l=c|0,p=l+1&a,m=c-l,h=m*m*(3-2*m),g=o[d+l]*(1-h)+o[d+p]*h,_=o[f+l]*(1-h)+o[f+p]*h;r[s+n*512]+=i[e]*(g+(_-g)*u)}}}for(let t=0;t<262144;t++)e[4*t]=Math.max(0,Math.min(255,Math.round(127.5+(r[t]-.5)*367))),e[4*t+1]=255*r[(t+111333)%262144],e[4*t+2]=255*r[(t+82476)%262144],e[4*t+3]=255*n();return e}var _t=`
varying vec2 v;
uniform sampler2D starscape,structure;
uniform vec2 diskCentre,hand;
uniform vec3 chrono;
uniform float horizon,ratio,diskSize,portal,folding,exterior,peel,echo;
`+xe+ht+`
float scratch(vec2 p){
  vec2 k=floor(p);
  float d=1.,e=1.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 cell=k+vec2(i,j);
    vec2 jitter=texture2D(gas,(cell+.5)/512.).ga;
    vec2 rel=cell+.12+.78*jitter-p;
    float dist=dot(rel,rel);
    e=min(e,max(d,dist));d=min(d,dist);
  }
  return sqrt(e)-sqrt(d);
}
void main(){
  vec2 axis=vec2(ratio,1.);
  vec2 c=v-.5;
  vec2 warp=vec2(.0),split=vec2(0.);
  if(exterior>.001||portal>.001)waterBend(v,warp,split);
  vec2 uv=v+.5*warp;
  vec2 rel=(uv-diskCentre)*axis;
  float r=length(rel);
  float tunnel=folding;
  float sweep=portal;
  vec2 q=(uv-.5)*axis;
  float rho=max(.0005,length(q));
  float angle=atan(q.y,q.x);
  if(tunnel>.001){
    float theta=tunnel*(.46+.74*exp(-rho*3.));
    q=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q;
  }
  vec2 inner=.5+q/axis*(1.-tunnel*(.31+.76*exp(-rho*2.2)));
  vec2 fieldUV=inner;
  float signalLight=0.;
  if(echo>0.&&echo<4.8){
    float s=echo/4.8;
    float wave=rho-1.18*(1.-exp(-2.35*s));
    float amp=(1.-s)*smoothstep(.0,.08,s);
    signalLight=amp*(exp(-31.*abs(wave))+.34*exp(-48.*abs(wave+.061)));
    fieldUV-=q*signalLight*.105;
    uv-=q*signalLight*.017;
  }
  vec2 cut=(v-hand)*axis;
  float cutRadius=length(cut);
  float mask=0.,filament=0.,fissure=0.,heat=0.;
  vec2 normal=vec2(0.);
  if(peel>.0005){
    vec2 ink=cut*mat2(.74,.25,-.51,1.21);
    float a=atan(ink.y,ink.x);
    float dist=length(ink);
    vec2 turbulence=texture2D(gas,ink*.51+.022*epoch).gb-.5;
    float grain=cloud(ink*.81+.12*turbulence-.015*epoch)-.5;
    float ray=cloud(vec2(a/TAU_B+epoch*.014,dist*.15))-.5;
    float size=peel*(.45+.13*min(2.,ratio));
    float wound=dist-size*(1.+.8*ray+.39*grain+.078*sin(a*5.+epoch*.62));
    float lip=exp(-abs(wound)*31.);
    float life=smoothstep(.0,.27,peel);
    mask=(1.-smoothstep(-.018,.017,wound))*life;
    normal=(cut/max(.02,cutRadius)+turbulence*.64)*life;
    float edge=1.-smoothstep(.0,.265,abs(wound));
    if(edge>.001){
      float shard=scratch(ink*7.5+turbulence*.22);
      float sharp=1.-smoothstep(.001,.019,shard);
      fissure=sharp*edge*life*(.4+.6*grain);
      mask=max(mask,fissure);
      uv+=normal*(.019*edge+lip*.051+.021*fissure);
      fieldUV-=normal*(.013+.029*edge);
    }
    heat=lip*life;
    filament=exp(-abs(wound+.009)*220.)*life;
  }
  float drive=chrono.x;
  float rim=smoothstep(.075,.625,length(c));
  float pulse=0.;
  if(drive>.001){
     // Expand and twist actual starlight. Pin the centre and limit displacement
     // at the outer border so the panorama never samples beyond its edge.
     float bell=sin(chrono.y*3.6-rho*8.);
     pulse=exp(-19.*abs(rho-.18-.54*chrono.z))*chrono.z;
     float twist=drive*(.024*bell+.01*chrono.z)*rim;
     mat2 wind=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
     uv=.5+(wind*(uv-.5))*(1.-drive*(.076*rim+.038*pulse+.015*bell*rim));
  }
  vec3 outside=vec3(0.);
  if(portal<.999||peel>.001){
    if(exterior<.999)outside=texture2D(starscape,uv).rgb;
    if(diskSize>.0002){
      vec2 p=(uv-diskCentre)*axis/max(.0001,diskSize);
      float k=max(exterior,1.-smoothstep(3.38,5.45,length(p)));
      if(k>.001){
         vec3 bh=hole(p,uv,diskCentre,diskSize,axis,1.-exterior);
         outside=mix(outside,bh,k);
      }
    }
  }
  if(drive>.001){
    float logR=log(rho+.018);
    float wave=sin(logR*2.3-chrono.y*.63+angle*3.);
    float helix=angle+.097*logR+.018*wave;
    if(drive>.001){
      vec2 d=(uv-.5)*drive*rim;
      vec3 trail=texture2D(starscape,uv-d*.025).rgb*.39+
                 texture2D(starscape,uv-d*.059).rgb*.28+
                 texture2D(starscape,uv-d*.101).rgb*.2+
                 texture2D(starscape,uv-d*.155).rgb*.13;
      vec3 glass=outside;
      glass.r=texture2D(starscape,uv-d*.0065).r;
      glass.b=texture2D(starscape,uv+d*.005).b;
      float skin=drive*rim*(1.-exterior);
      outside=mix(outside,glass,skin)+skin*(trail*.64-outside*.16);
      float a=helix/TAU_B;
      float level=logR*.075-chrono.y*.14;
      float beam=texture2D(gas,vec2(a,level)).a;
      float bank=cloud(vec2(7.*a,level));
      float flash=pow(max(0.,beam),5.)*smoothstep(.37,.73,bank);
      vec3 ice=mix(vec3(.31,.68,.96),vec3(.99,.7,.43),.5+.5*wave);
      outside+=ice*drive*(rim*(.026+.58*flash)+pulse*.095);
    }
  }
  if(tunnel>.001){
    float spin=angle/TAU_B+.062*cos(5.*rho+epoch)+epoch*.026;
    float phase=log(rho+.035)*.335-epoch*1.12;
    float strand=cloud(vec2(spin*12.,phase*.22));
    float thread=texture2D(gas,vec2(spin,phase*.031)).a;
    float fleck=smoothstep(.54,.91,strand)*smoothstep(.43,.72,cloud(vec2(spin*8.,phase*2.)));
    float blaze=(.042+.30*fleck+.26*thread*thread*strand)*(1.-exp(-rho*11.));
    vec3 plasma=mix(vec3(1.,.54,.32),vec3(.65,.86,1.),sweep);
    outside+=plasma*tunnel*blaze;
    outside+=plasma*tunnel*.65*exp(-abs(rho-.29)*19.);
    outside+=vec3(.49,.61,.75)*tunnel*exp(-rho*6.);
  }
  vec3 grid=texture2D(structure,clamp(fieldUV,.001,.999)).rgb;
  if(peel>.005||tunnel>.01){
     vec2 shift=(.006*heat*normal+.01*q*tunnel)/axis;
     grid.r=texture2D(structure,fieldUV+shift).r;
     grid.b=texture2D(structure,fieldUV-shift).b;
  }
  // An optical fold at the antipode. Equal and opposite radial
  // projections return progressively smaller images of the same sky.
  if(horizon>.001){
    float scale=min(1.,ratio*1.14);
    vec2 n=q/scale;
    float d=max(.001,length(n));
    float rim=.317+.044*(1.-horizon);
    float distanceToRim=d-rim;
    float side=smoothstep(-.015,.051,distanceToRim);
    vec2 radial=n/d;
    float shadow=exp(-27.*abs(distanceToRim));
    vec2 inward=.5+n*(1.+.52*shadow)*scale/axis;
    float turn=log(1.+abs(distanceToRim)*7.)*.37;
    mat2 sw=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
    vec2 outward=.5-sw*radial*scale*rim*rim/(axis*d);
    vec3 mirrored=texture2D(structure,outward).rgb;
    float a=angle/TAU_B;
    vec2 arcAxis=vec2(fract(a+.5),log(1.+abs(distanceToRim)*81.));
    float strands=cloud(vec2(arcAxis.x*8.+.014*epoch,arcAxis.y*.23-.017*epoch));
    vec3 light=vec3(.83,.91,1.)*strands;
    vec3 folded=mix(texture2D(structure,inward).rgb,mirrored*.86,side);
    folded*=1.-.52*shadow;
    folded+=light*(.32*shadow+.5*exp(-420.*abs(distanceToRim))+.21*exp(-530.*abs(distanceToRim-.011)));
    grid=mix(grid,folded,horizon);
  }
  float inside=smoothstep(-.20,.17,sweep*1.57-.204-rho*.85);
  inside=max(inside,smoothstep(.72,1.,sweep));
  vec3 composite=mix(outside,grid,inside);
  if(peel>.001){
     vec3 other=inside>.5?outside:grid;
     composite=mix(composite,other,mask);
     composite+=vec3(.016,.76,.26)*heat*.36+vec3(.3,1.,.57)*filament*.96;
     composite+=fissure*vec3(.06,.93,.43);
  }
  composite+=signalLight*(vec3(.018,.135,.089));
  composite+=tunnel*(1.-inside*.71)*vec3(.18,.24,.28)*exp(-rho*6.);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  composite+=max(exterior,inside)*(.022*(grain-.5));
  gl_FragColor=vec4(max(vec3(0.),composite),1.);
}
`,vt=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),yt=e=>(e=vt(e),e*e*(3-2*e)),bt=e=>({value:e}),xt=e=>e===`singularity`||e===`matrix`,St={fall:5.9,escape:3.8,return:3.1,approach:2.9};function Ct(e,t,n){let r=e.domElement,i=Ce(r),a=new K(gt(),512,512,D);a.magFilter=d,a.minFilter=v,a.generateMipmaps=!0,a.wrapS=a.wrapT=H,a.needsUpdate=!0;let o=mt(t),s=new k,c=new K(new Uint8Array([0,0,0,255]),1,1,D);c.needsUpdate=!0,s.setAttribute(`position`,new b([-1,-1,0,3,-1,0,-1,3,0],3));let u={...i.uniforms,gas:bt(a),starscape:bt(c),structure:bt(c),chrono:bt(new F),horizon:bt(0),echo:bt(-10),epoch:bt(0),turns:bt(0),latitude:bt(.16),spinAngle:bt(-.16),ratio:bt(1),diskCentre:bt(new h),diskSize:bt(.25),hand:bt(new h(.5,.5)),portal:bt(0),folding:bt(0),exterior:bt(1),peel:bt(0)},f=new R({uniforms:u,vertexShader:`varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:_t,depthWrite:!1,depthTest:!1,blending:0}),m=new l(s,f),g=new I;m.frustumCulled=!1;let _,y,x=``,S=``,C=0,w=0,T=0,E=!1,O=``,A=0,ee=!1,j=!1,M=0,te=0,N=0,P=0,ne=0,L=.5,z=.5,re=0,ie=0,B=0,ae=0,oe=0,V=0,U=0,W=0,G=0,se=0,ce=0,q=!0,le=!1,J=0,ue=!1,de=!1,fe=-1,pe=1,me=!1,he=()=>t.reduced||t.fx===`off`,ge=()=>he()||t.fast,_e=-100,ve=()=>{ee=!1,j=!1,M=0};function ye(e){let[t,r=``]=e.split(`/`),i=x;x=t,S=r,(i!==t||x===`singularity`)&&(re=ie=B=ae=0,te=N=0),ve(),E=he(),fe=-1,me=xt(x),C=0,A=0,q=!E,le=!1,W=0,(S===`edge`||i!==`matrix`)&&(G=se=ce=0),S===`galaxy`&&(W=.89),O=ge()?``:i===`singularity`&&x===`matrix`?`fall`:i===`matrix`&&x===`singularity`?`return`:i===`singularity`&&x===`system`?`escape`:i===`system`&&x===`singularity`?`approach`:``,E&&(V=+(S===`matter`),U=W),O&&n.warp?.(St[O],!1),n.liminal?.({mode:x,section:S,journey:O,progress:A,peel:0,travel:0,done:!1,running:q,focus:U,signal:-1})}function Y(){O&&(n.endWarp?.(),n.arrive?.()),O=``,A=1,C=Math.max(8,C)}function be(e,t,n){e&&Number.isFinite(t)&&(L=.5+.5*t,z=.5+.5*n,M<.015&&u.hand.value.set(L,z)),ee=e}function X(e,t){oe=Math.max(oe,Math.min(1,Math.hypot(e-te,t-N)*8)),te=e,N=t,ee&&(L=.5+.5*e,z=.5+.5*t)}function Z(e,t){ee||(x===`singularity`&&(ie+=e*.0046,re=vt(re-t*.0023,-.123,.43)),x===`matrix`&&(S===`edge`?(se=vt(se-e/Math.max(250,innerWidth*.7)),q=!1,le=!1):ie-=e*46e-5,S===`galaxy`&&(W=vt(W-t*.002)),ae=vt(ae+t*.005,-1.2,1.2)))}function xe(e){S===`edge`?(se=vt(e),q=!1,le=!1):S===`galaxy`?W=vt(e):x===`singularity`&&(W=vt(e,-.35,.94))}function Se(e){S===`edge`?xe(se+e*47e-5):x===`singularity`||S===`galaxy`?xe(W-e*75e-5):ie+=e*67e-6}function Q(e){e===`pin`&&(j=!j,L=.5,z=.5,u.hand.value.set(.5,.5)),e===`play`&&(le||se>=.999?(se=G=0,le=!1,q=!0):q=!q,E&&q&&xe(1)),e===`leave`&&(j=!1,ee=!1),e===`skip`&&Y(),e===`ask`&&fe>=0&&(_e=w,n.transmission?.(fe))}function we(e,r,{target:i,hit:a,motion:o,scaled:s,background:c,tempo:l}){E=he(),ge()&&O&&Y();let d=Math.min(.063,e),f=(e,t,n)=>E?t:e+(t-e)*-Math.expm1(-n*d);C+=d,w+=d,O&&(A=vt(C/St[O]),A>=1&&(O=``,C=Math.max(4.21,C),n.arrive?.(),n.endWarp?.()));let p=yt(A),m=O?Math.sin(A*Math.PI):0,h=+(x===`matrix`),g=+!!me,_=0;O===`fall`?(h=yt((A-.46)/.45),_=yt(A/.68)*4.1):O===`return`?(h=1-yt(A/.71),_=(1-yt((A-.13)/.87))*3.3):O===`approach`?g=p:O===`escape`&&(g=1-p);let v=(ee||j)&&!O;M=f(M,+v,v?3.4:5.8),M<8e-4&&(M=0),u.hand.value.x=f(u.hand.value.x,L,19),u.hand.value.y=f(u.hand.value.y,z,19),oe*=Math.exp(-d*6),P=f(P,te,4.4),ne=f(ne,N,4.4),B=f(B,ie,5.3),V=f(V,+(S===`matter`),2.4);let y=O===`fall`?yt((A-.66)/.34):1;U=f(U,S===`galaxy`?W*y:0,1.65),S===`edge`?(q&&!E&&!O&&(se=Math.min(1,se+d/14),se>=1&&(q=!1)),G=f(G,se,6.2),se>=1&&G>.996&&(G=1,le=!0)):G=f(G,x===`matrix`?B:0,3.7),ce=f(ce,x===`singularity`?W:0,4.1);let b=r<.82,D=l&&!E&&!O&&!c&&x===`system`,k=D?l.signal?.61*l.drive:l.force:0;D&&(J+=d*(l.signal?l.drive*(l.signal.reverse?-1:1):Math.tanh((l.velocity||0)/54)));let F=O===`approach`?m*m:0;u.chrono.value.set(k+.88*F,J,l?Math.sin(Math.PI*l.phase):0);let I=(.244+.02*oe*.055)*Math.min(1,r*1.16),R=x===`singularity`&&!O&&!ge()?1-yt(C/4.2):0,ae=I*(1+_+.87*R+ce*.66),H=(b?.51:.567)+.019*P,K=(b?.57:.543)+ne*.018;u.diskCentre.value.set(.5+(H-.5)*g,.5+(K-.5)*g),u.diskSize.value=ae*g,u.exterior.value=yt(g),u.portal.value=h,u.peel.value=M,u.folding.value=O===`fall`||O===`return`?m*m:0,pe=O===`fall`?1-1.87*yt(A/.62):1-.65*M,T+=d*pe,u.horizon.value=x===`matrix`&&S===`edge`?Math.sin(Math.PI*G)**2:0,u.epoch.value=w,u.turns.value=T,u.ratio.value=r,u.spinAngle.value=-.123+.066*P+.037*Math.sin(w*.138)+.076*R+B*+(x===`singularity`)+m*m*.48,u.latitude.value=vt(.154+re+.074*ne+.026*Math.sin(w*.19)+R*.085,.047,.71),de=s<.85||t.quality===`balanced`||t.quality===`performance`||t.fx===`low`||innerWidth<650,ue=me||!!O||M>.001||k>.001;let ve=vt(g*(1-h)*(.62+.24*ce)+k*.21+m*.64),ye=O?-1:x===`singularity`?0:x===`matrix`?S===`edge`?2:1:M>.54?0:-1;return ye!==fe&&(fe=ye,fe>=0&&(_e=w,n.transmission?.(fe))),u.echo.value=E?-10:w-_e,n.spatial?.({world:i,hover:a,x:P,y:ne,speed:Math.min(1,oe+o+m*.57),gravity:ve,peel:M,depth:h,rate:vt(pe),quiet:E}),n.liminal?.({mode:x,section:S,journey:O,progress:A,peel:M,pin:j,travel:G,done:le,running:q,focus:U,signal:fe}),me}function Te(e,t,n,r){return e?((e.width!==t||e.height!==n)&&e.setSize(t,n),e):new p(t,n,{depthBuffer:r})}function Ee(){return ue?(_=Te(_,r.width,r.height,!1),_):null}function De(){let t=r.width,n=r.height,a=x===`matrix`||M>.001||u.folding.value>.001;if(a){let r=Math.min(1,Math.sqrt((de?108e4:257e4)/(t*n)));y=Te(y,Math.max(2,Math.round(t*r)),Math.max(2,Math.round(n*r)),!0),o.update({time:w,aspect:u.ratio.value,px:P,py:ne+ae,peel:M,depth:u.portal.value,dark:V,travel:G,focus:U,low:de,power:oe}),e.setRenderTarget(y),e.render(o.scene,o.camera)}i.update(),u.starscape.value=me&&O!==`approach`?c:_?.texture||c,u.structure.value=a?y.texture:c,e.setRenderTarget(null),e.render(m,g)}return{view:ye,update:we,begin:Ee,draw:De,drag:Z,point:X,setPeel:be,skip:Y,act:Q,wheel:Se,seek:xe,get exclusive(){return me},get active(){return ue},get moving(){return!!O},get open(){return j||ee},get pinned(){return j},reset:ve,dispose(){i.dispose(),y?.dispose(),_?.dispose(),o.dispose(),f.dispose(),s.dispose(),a.dispose(),c.dispose()}}}var wt=`
uniform vec4 bridge;
uniform vec3 fromTint,toTint;
uniform float foldSeed;
float hotLine(float x,float spread){return spread/(spread+x*x);}
vec3 foldLight(inout vec2 uv,inout vec2 fringe,vec2 aperture,vec2 scale,out float shadow){
   float t=bridge.y,m=bridge.x;
   vec2 ax=bridge.zw,up=vec2(-ax.y,ax.x);
   vec2 p=vec2(dot(aperture,ax),dot(aperture,up));
   p.y-=.037*sin(t*6.283185);
   float r=length(p),a=atan(p.y,p.x+.00001);
   float rad=(.068+.062*min(1.,scale.x))*(.24+.76*m);
   float s=r/rad;
   vec2 normal=p/max(r,.0001);
   float twist=m*.48*exp(-s*.92);
   float y=sin(twist),x=cos(twist);
   vec2 pulled=mat2(x,y,-y,x)*p-normal*m*rad*1.04/(.28+s);
   vec2 offset=pulled-p;
   uv+=(ax*offset.x+up*offset.y)/scale;
   float limb=abs(s-1.);
   float beam=hotLine(limb,.002);
   float flare=pow(max(0.,cos(a-.7+7.4*t)),8.)+.71*pow(max(0.,sin(a+5.5*t)),12.);
   fringe+=m*(ax*normal.x+up*normal.y)*(.0019*beam+.00038)/(scale*(.3+s));
   float l=abs(p.x);
   // Faint bridge across the pupil and split images of the disk above it.
   float phase=foldSeed-t*12.;
   float u=dot(p,p)+.0006;
   float caustic=p.y*(1.-rad*rad/u);
   float bend=.21*sin(t*6.283185)+.05;
   float bias=rad*bend*(1.+.28*sin(3.*a+phase));
   float q=abs(caustic-bias);
   float strands=sin(164.*q+phase+sin(8.*p.x+phase*.32)*1.32);
   float grain=.56+.22*strands+.14*sin(391.*q+phase*2.3)+.083*cos(q*1164.+phase*4.32);
   float veil=exp(-q*29.)*(.21+.79*grain)*smoothstep(.6,1.,s);
   float light=exp(-q*235.)*.65+hotLine(q,.000003)*.65+veil*.66;
   float plane=p.y-.013*sin(p.x*7.+t*4.3)*(.24+abs(p.x));
   float hairs=hotLine(plane,.0000012)+hotLine(plane+.006,.0000014)*.33;
   float streak=hairs+.17*exp(-70.*abs(plane))+.074*exp(-22.*abs(plane));
   float weight=exp(-l*(1.96+.66*(1.-m)));
   float hot=.36+.84*flare;
   float grid=sin(a*6.+phase*1.5+limb*32.);
   float sheet=beam*(.24+.73*hot)+exp(-limb*4.8)*(.092+.16*grain+.064*grid)*hot;
   vec3 front=mix(vec3(.78,.91,1.),fromTint,.61);
   vec3 tail=mix(vec3(.86,.95,.88),toTint,.73);
   vec3 glint=mix(front,tail,smoothstep(-.21,.21,p.x+.075*cos(a+phase)));
   vec3 c=glint*(sheet*.92+weight*light*.88*smoothstep(.55,.95,s));
   c+=mix(glint,vec3(1.,.974,.88),.4)*streak*weight*(.71+.19*grain);
   c+=vec3(.74,.93,1.)*(beam*flare*1.04+hotLine(limb-.094,.00024)*.22*hot);
   c+=vec3(.87,.56,.29)*hotLine(limb-.048,.00022)*hot*.33;
   shadow=m*(1.-smoothstep(.82,1.085,s));
   return c*m;
}
`;function Tt(e,t,r,i){let a=Ce(e.domElement),s=e.extensions.has(`EXT_color_buffer_float`),c=new ie,u=new _(-1,1,1,-1,0,1),d=new l(new V(2,2));d.frustumCulled=!1,c.add(d);let f=(e,t)=>new R({vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;
`+e,uniforms:t,depthTest:!1,depthWrite:!1}),g=e=>({value:e}),v=g(new h),y=g(null),b=g(0),x=f(`
   uniform sampler2D image; uniform vec2 px;uniform float first;
   vec3 readLight(vec2 p){
     vec3 c=max(texture2D(image,p).rgb,0.);
     float y=max(c.r,max(c.g,c.b));
     return c*mix(1.,smoothstep(.23,.93,y),first);
   }
   void main(){
     vec2 d=px*.85; vec3 c=readLight(v)*.28;
     c+=.18*(readLight(v+d)+readLight(v-d)+readLight(v+vec2(-d.x,d.y))+readLight(v+vec2(d.x,-d.y)));
     gl_FragColor=vec4(min(c,vec3(5.)),1.);
   }`,{image:y,px:v,first:b}),S=g(null),C=g(1),w=g(1),T=g(new F(0,0,-99)),E=g(null),D=g(0),O=g(1),k=g(0),A=g(0),ee=g(1080),j=g(new n(0,0,1,0)),te=g(new M),N=g(new M),P=g(0),ne=Array.from({length:4},()=>g(null)),I=f(xe+wt+`
   uniform sampler2D frame,l0,l1,l2,l3,previous;
   uniform float reveal,aspect;uniform vec3 impact;
   uniform vec4 passage;
   uniform float age,amount,speed,opening,h;
   void main(){
     vec2 d=v-.5;
     float rr=dot(d,d);
     vec2 scale=vec2(aspect,1.);
     vec2 centre=d*scale;
     float dist=length(centre);
     float pull=speed*speed;
     float theta=.145*pull*exp(-dist*1.95);
     vec2 lensed=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*centre;
     lensed*=1.-.15*pull*dist/(.26+dist);
     vec2 offset=(lensed-centre)/scale;
     vec2 fringe=d*(rr*.0038+.0036*speed+.00034);
     vec2 q0=v+offset;
     vec2 struck=v-impact.xy;
     float len=length(struck*scale);
     float dt=age-impact.z;
     float front=.232*(1.-exp(-dt*4.8));
     float pulse=exp(-abs(len-front)*64.)*exp(-5.8*dt)*smoothstep(.0,.034,dt);
     vec2 impulse=struck/(len+.003)*pulse;
     q0+=impulse*.008;
     fringe+=impulse*.0014;
     fringe+=d*min(.007,.008*pull*dist);

     vec2 delta=vec2(0.);
     waterBend(v,delta,fringe);
     q0+=delta;
     // Thin optical wakes cross the same focal plane as the nearby inscriptions.
     // Re-sample the existing stars and planets. Keep the central view stable.
     if(passage.x>.002){
        vec2 p=centre-passage.zw*.07;
        float r=length(p);
        vec2 axis=p/max(.001,r);
        float a=atan(p.y,p.x+.00001);
        float ripple=sin(5.*a-8.*r+passage.y*.93)+.32*sin(a*3.+passage.y*1.78);
        float wave=sin(17.*r+1.1*ripple-passage.y*5.4);
        float line=exp(-9.*wave*wave)*smoothstep(.10,.49,r)*passage.x;
        vec2 shear=(axis*wave+vec2(-axis.y,axis.x)*.33*ripple)/scale;
        q0+=.026*shear*line;
        fringe+=axis/scale*line*.0058;
     }
     float obscure=0.;vec3 refracted=vec3(0.);
     if(bridge.x>.0001)refracted=foldLight(q0,fringe,centre,scale,obscure);
     vec3 centreLight=texture2D(frame,q0).rgb;
     vec3 dispersed=vec3(texture2D(frame,q0+fringe).r,centreLight.g,texture2D(frame,q0-fringe).b);
     // Preserve a white core in fine glints. Very bright particles should
     // not break into independent red and green pixels during a gesture.
     vec3 c=mix(centreLight,dispersed,.55+.30*smoothstep(.17,.42,rr));
     c+=pulse*vec3(.018,.024,.026);
     if(speed>.065){
        vec2 travel=d*(.068*pull)*smoothstep(.0,.73,dist);
        vec3 smear=vec3(0.);
        for(int i=1;i<=5;i++)smear+=texture2D(frame,q0-travel*float(i)*.2).rgb*.2;
        c=mix(c,smear,min(.53,.58*pull));
     }
     vec3 a=texture2D(l0,q0).rgb*.16+texture2D(l1,q0).rgb*.28+texture2D(l2,q0).rgb*.45+texture2D(l3,q0).rgb*.78;
     vec3 streak=vec3(0.);
     for(int i=-1;i<=1;i++){
       float t=float(i);
       streak+=texture2D(l1,v+vec2(t*.024,0.)).rgb/(1.+abs(t));
     }
     c+=(a+streak*vec3(.026,.04,.055))*amount;
     if(bridge.x>.0001)c=c*(1.-.984*obscure)+refracted;
     // Keep black detail and let only the strongest highlights roll off.
     c=max(vec3(0.),c);
     vec3 toe=min(c,.68);
     c=toe+.32*(1.-exp(-max(c-.68,0.)*3.125));
     float y=dot(c,vec3(.23,.66,.11));
     c=mix(vec3(y),c,.855-.017*opening);
     c*=mix(vec3(.86,.99,1.08),vec3(1.03,1.,.98),smoothstep(.06,.6,y));
     c*=1.-(.44-.18*opening)*smoothstep(.10,.49,rr);
     float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     c+=(grain-.5)*(.017+.004*opening)*min(1.,h/650.);
     if(reveal<1.){
       float s=reveal;
       float w=smoothstep(.02,.96,s);
       float ring=smoothstep(-.25,.32,w*1.83-.28-length(d)*1.23);
       // Pull the outgoing view into the tunnel before the new scene opens.
       ring=max(ring,smoothstep(.22,.5,s));
       vec2 q=.5+(q0-.5)*(1.-.69*smoothstep(.04,.53,s));
       vec3 old=texture2D(previous,q).rgb;
       c=mix(old,c,ring);
       c+=vec3(.025,.072,.091)*sin(3.14159*ring);
     }
     gl_FragColor=vec4(c,1.);
   }`,{...a.uniforms,passage:g(i),bridge:j,fromTint:te,toTint:N,foldSeed:P,impact:T,aspect:w,previous:S,reveal:C,frame:E,l0:ne[0],l1:ne[1],l2:ne[2],l3:ne[3],age:D,amount:O,speed:k,opening:A,h:ee}),L=null,z=null,re=[],B=``;function ae(){L&&(z||=new p(L.width,L.height,{depthBuffer:!1}),S.value=null,C.value=1,d.material=I,e.setRenderTarget(z),e.render(c,u),e.setRenderTarget(null),S.value=z.texture)}let oe=new h;function H(){L?.dispose(),L=null,z?.dispose(),z=null,S.value=null,re.forEach(e=>e.dispose()),re=[],B=``}function U(){e.getDrawingBufferSize(oe);let n=oe.x,r=oe.y,i=t.quality===`cinematic`||t.quality===`high`?2:0,a=[n,r,i].join(`/`);if(a===B)return;H(),B=a;let c=s?m:o;L=new p(n,r,{depthBuffer:!0,type:c,samples:i}),ee.value=r,re=[3,6,12,24].map((e,t)=>{let i=new p(Math.max(2,Math.ceil(n/e)),Math.max(2,Math.ceil(r/e)),{depthBuffer:!1,type:c});return ne[t].value=i.texture,i}),E.value=L.texture}return{hold:ae,strike(e,t,n){T.value.set(.5+e*.5,.5+t*.5,n)},draw(n,i,o,s,l,f,p,m,h){a.update(Math.max(l,h?.bend.value||0)),j.value.x=0,h&&(j.value.set(h.bend.value,h.epoch.value,h.foldAxis.value.x,h.foldAxis.value.y),te.value.copy(h.outgoing.value),N.value.copy(h.incoming.value),P.value=h.seedAngle.value);let g=r.begin();if(t.fx===`off`||t.quality===`performance`){L&&H(),e.setRenderTarget(g),p?p(i):e.render(n,i),g&&r.draw();return}U(),e.setRenderTarget(L),p?p(i):e.render(n,i);let _=L;if(d.material=x,m){let t=re[0];v.value.set(1/L.width,1/L.height),y.value=L.texture,b.value=0,e.setRenderTarget(t),e.render(c,u),m.plate.value=t.texture,m.size.value.set(L.width,L.height),m.hasPlate.value=1;let r=i.layers.mask,a=e.autoClear;try{i.layers.set(6),e.autoClear=!1,e.setRenderTarget(L),e.render(n,i)}finally{i.layers.mask=r,e.autoClear=a,m.plate.value=null}}for(let t of re)v.value.set(1/_.width,1/_.height),y.value=_.texture,b.value=+(_===L),e.setRenderTarget(t),e.render(c,u),_=t;D.value=o,w.value=i.aspect,C.value=S.value?f:1,A.value=+!!s,k.value=l,O.value=(s?.535:.385)*(t.fx===`low`?.48:t.fx===`high`?1.24:1),d.material=I,e.setRenderTarget(g),e.render(c,u),g&&r.draw(),a.present(e)},dispose(){a.dispose(),H(),d.geometry.dispose(),x.dispose(),I.dispose()}}}var Et=()=>new F,Dt=new E(new F,1.001),Ot=new j(new F(0,1,0),0);function kt(e,t){let n={id:``,motion:0},i=new A,a=new h,o=new ae,s=new N,c=new N,l=Et(),u=Et(),d=Et(),f=Et(),p=``,m=!1,g=0,_=0,v=``;function y(e,t,n,r=!1){!e&&g>0||(!e&&p?_||=.093:_=0,(e||!p)&&(p=e,m=Number.isFinite(t)&&Number.isFinite(n),m&&a.set(t,n),g=e&&r?2.87:0))}function b(){v=n.id=p=``,n.motion=_=g=0}function x(e,t,n){let{flatten:r,spin:f,tilt:p}=e.bin.skin;p?c.copy(p.quaternion).multiply(f.quaternion):c.copy(f.quaternion),s.copy(c).invert();let h=e.root.scale.x;if(o.origin.copy(t.position).sub(e.pos).applyQuaternion(s).multiplyScalar(1/h),o.origin.y/=r,!m)return l.copy(o.origin).normalize(),`surface`;if(i.setFromCamera(a,t),o.direction.copy(i.ray.direction).applyQuaternion(s),o.direction.y/=r,o.direction.normalize(),o.intersectSphere(Dt,u))return l.copy(u).normalize(),`surface`;let g=e.b.id;if((g===`saturn`||g===`uranus`)&&o.intersectPlane(Ot,d)){let e=d.length();if(e>(g===`saturn`?1.12:1.4)&&e<(g===`saturn`?2.38:2.09))return l.copy(d),`belt`}return n?(l.copy(o.origin).normalize(),`surface`):``}function S(i,a,o,s,c){if(t.fx===`off`||t.reduced||c||t.clean&&(o===`earth`||p===`earth`)){b();return}i=r.clamp(i,0,.06),g>0&&(g=Math.max(0,g-i),g||(p=``)),_>0&&(_=Math.max(0,_-i),_||(p=``));let u=e[p],d=u?.bin?.skin&&(s||p===o)&&u.root.visible?x(u,a,s):``;if(!d||n.id!==p||d!==v)n.id=d?p:``,n.motion=0,v=d;else{let e=Math.min(1,f.distanceTo(l)*.162/Math.max(1e-4,i));n.motion+=(e-n.motion)*-Math.expm1(-i*8.9)}d&&f.copy(l)}return{hover:y,update:S,resonance:n,dispose:b}}var At={performance:3,balanced:4,auto:5,high:6,cinematic:7};function jt(e){let t=new Map;function n(){let n=At[e.quality]||At.auto;for(;t.size>n;){let e=t.keys().next().value,n=t.get(e);t.delete(e),n()}}return{visit(e,r){t.delete(e),t.set(e,r),n()},trim:n,clear(){t.clear()},get size(){return t.size}}}var Mt=86,Nt=e=>3.49*Math.log(.068+e)+.27*Math.sin(8.2*e+.24)-.15;function Pt(){let e=Y(57611),t=()=>e()+e()+e()-1.5,n=54500,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*2),o=[1,.76,.48],s=[1,.91,.82],c=[.42,.71,1],l=[1,.32,.46],u=[];for(let n=0;n<134;n++){let r=.186+.63*e();u.push([r,Nt(r)+n%2*Math.PI+t()*.44,e()<.19?l:c])}for(let l=0;l<n;l++){let n=e(),d=l*3,f=e()**6,p,m,h,g,_,v;if(n<.165)p=.205*e()**1.08,m=Q*e(),h=t()*(.108-.33*p),g=e()<.68?o:s,_=f*.78,v=.44;else if(n<.51)p=.03+e()**.68*.93,m=Q*e(),h=t()*(.016+.056*(p-.52)**2),g=e()<.62?s:c,_=f*.52,v=.25;else if(n<.87)p=.08+e()**.81*.84,m=Nt(p)+l%2*Math.PI+t()*(.25+.12/(p+.06))+(e()<.22?1.26:0),h=t()*(.014+.03*p),g=e()<.58?c:e()<.79?s:o,_=f,v=.46;else{let e=u[l%u.length];p=e[0]+t()*.03,m=e[1]+(Nt(p)-Nt(e[0]))*.78+t()*.063,h=t()*.029,g=e[2],_=f,v=.55}let y=1-Math.max(0,p-.62)*2.44;r[d]=Mt*p*Math.cos(m),r[d+1]=Mt*(h+.024*p*p*Math.sin(2*m+.48)),r[d+2]=Mt*p*Math.sin(m)*(n<.165?.66:1);let b=(.38+f*1.41)*v*y;i[d]=b*g[0],i[d+1]=b*g[1],i[d+2]=b*g[2],a[2*l]=_,a[2*l+1]=p}let d=new k;return d.setAttribute(`position`,new B(r,3)),d.setAttribute(`color`,new B(i,3)),d.setAttribute(`seed`,new B(a,2)),d}var Ft=`
 varying vec2 p;
 uniform sampler2D veil;
 uniform float weight;
 void main(){
    float r=length(p);
    float angle=atan(p.y,p.x);
    float arms=angle-(3.49*log(.068+r)+.27*sin(8.2*r+.24)-.15);
    vec3 current=texture2D(veil,p*1.24+.63).rgb-.5;
    vec3 fog=texture2D(veil,p*2.98+current.gr*.61).rgb-.5;
    vec3 grains=texture2D(veil,p*9.78+fog.br*.18).rgb-.5;
    vec3 dust=texture2D(veil,p*28.12+grains.gb*.33).rgb-.5;
    float gas=clamp(.55+current.b+fog.b*1.38+grains.r*1.31+dust.g*1.11,.01,1.3);
    float knotted=arms+.94*fog.r+.85*grains.b+.26*dust.r;
    float strand=pow(.5+.5*cos(knotted*2.),8.);
    float spine=pow(.5+.5*cos(knotted*2.+.34+grains.r*1.3),55.);
    float wisps=pow(.5+.5*cos(4.*knotted-.53),6.);
    float stream=pow(.5+.5*cos(2.*knotted-2.41+dust.r*2.6),11.);
    float spiral=pow(.5+.5*cos(arms*2.-.24),4.);
    float edge=1.-smoothstep(.53,.99,r+.37*current.g+.21*grains.r);
    float middle=smoothstep(.05,.29,r)*edge;
    float lane=clamp(1.-.87*spine*max(.3,.94-fog.r*2.5),.15,1.);
    vec3 gasTint=mix(vec3(.96,.71,.38),vec3(.33,.65,1.),smoothstep(.03,.56,r+current.r+grains.r));
    float ribbons=.44*strand+.19*wisps+.25*spiral+.265*stream;
    vec3 glow=gasTint*(ribbons*(.22+gas*gas*1.4)+.15*gas)*middle;
    float pink=smoothstep(.18,.42,current.r+grains.r+fog.g*1.7);
    glow+=vec3(1.,.20,.30)*pink*middle*ribbons*gas;
    vec3 warm=vec3(.97,.76,.55),core=vec3(1.22,1.1,.96);
    glow+=warm*(.23+gas*.32)*exp(-r*4.);
    glow+=mix(vec3(1.,.78,.56),vec3(.36,.67,1.),smoothstep(.16,.71,r))*.26*pow(.5+.5*cos(6.*arms+.18+.54*dust.r),7.)*middle*gas;
    glow*=mix(1.,lane,smoothstep(.033,.22,r));
    glow+=vec3(.74,.36,.11)*.48*exp(-length(p*vec2(1.,1.38))*10.);
    glow+=warm*.66*exp(-r*28.)+core*1.55*exp(-r*59.);
    float cover=1.-smoothstep(.45,1.,r);
    gl_FragColor=vec4(glow,weight*cover);
 }
`;function It(e,t){let n=Ee(),i=new z(Pt(),new R({vertexColors:!0,depthWrite:!1,blending:2,transparent:!0,uniforms:{density:{value:1},weight:{value:0}},vertexShader:`attribute vec2 seed; uniform float density,weight;varying vec3 hue;varying float size;
    void main(){
       float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
       vec4 eye=modelViewMatrix*vec4(position*framing,1.);
       gl_Position=projectionMatrix*eye;
       float k=pow(seed.x,9.);
       size=density*(1.46+1.46*seed.x+5.*k)*clamp(158./max(1.,-eye.z),.93,2.);
       gl_PointSize=size;
       hue=color*weight*(.69+k*.55)*framing;
    }`,fragmentShader:`varying vec3 hue;varying float size;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float r=dot(p,p);
      float flux=exp(-r*min(68.,size*5.+7.))+.19*exp(-r*17.);
      gl_FragColor=vec4(hue,flux);
    }`}));i.renderOrder=-6,i.onBeforeRender=e=>{let n=t.fx===`low`||t.quality===`performance`||t.fx===`off`,a=i.material.uniforms;i.geometry.setDrawRange(0,n?26500:54500),a.weight.value=i.material.opacity,a.density.value=r.clamp(e.domElement.height/960,.84,1.42)};let a=new R({side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{weight:{value:0},veil:{value:n}},vertexShader:`varying vec2 p;
    void main(){
      float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
      p=(uv-.5)*vec2(2.,-2.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*framing,1.);
    }`,fragmentShader:Ft});a.addEventListener(`dispose`,()=>n.dispose());let o=new l(new V(172,172),a);return o.rotation.x=-Math.PI/2,o.renderOrder=-7,o.onBeforeRender=()=>{a.uniforms.weight.value=a.opacity},e.add(i,o),i}function Lt(e,t){let n=94e3,r=Y(23342),i=new Float32Array(n*3),a=new Float32Array(n*2);for(let e=0;e<n;e++){let t=r(),n=t<.55?3.06+r()**1.45*19:t<.78?14.9+(r()+r()-1)*2.1:14+r()*28;i.set([n,r()*Q,(r()+r()+r()-1.5)*(.16+.054*n)],e*3),a.set([r(),r()],e*2)}let o=new k;o.setAttribute(`position`,new B(i,3)),o.setAttribute(`seed`,new B(a,2));let s=X(1),c=X(-4),l=X(Z(0,0,0)),u=X(0),d=new z(o,new R({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:t,gain:s,radius:c,focusPoint:l,impulse:u},vertexShader:`
   attribute vec2 seed;uniform float time,gain,radius,impulse;uniform vec3 focusPoint;
   varying float intensity; varying vec3 col;
   void main(){
     float r=position.x,a=position.y+time*(.16/sqrt(r)+seed.y*.003);
     float settling=1.-smoothstep(9.,41.,r);
     float arc=.5+.5*cos(r*1.63-a*3.+.35*sin(a*4.+.84*r)+time*.077);
     float cold=smoothstep(3.,22.,r);
     float contour=exp(-abs(radius-r)*4.2);
     float h=position.z*(1.+.2*sin(6.*a-.13*time));
     vec3 pos=vec3(r*cos(a),h,r*sin(a));
     pos.y+=.5*cos(2.*a+r*.26)*cold;
     float pulse=exp(-abs(length(pos-focusPoint)-mod(time*5.,8.))*.71)*impulse;
     vec4 eye=modelViewMatrix*vec4(pos,1.);
     gl_Position=projectionMatrix*eye;
     float rare=seed.x*seed.x*seed.x*seed.x;
     gl_PointSize=clamp((.95+rare*1.91+contour*1.88)*62./max(1.,-eye.z),.84,8.);
     col=mix(vec3(1.,.62,.37),vec3(.37,.68,.96),cold);
     col=mix(col,vec3(.87,.96,1.),seed.y*.47);
     intensity=gain*settling*(.18+.8*rare)*(.092+.26*arc*arc+contour+pulse*.6);
     intensity*=.83+.17*sin(a*5.+seed.y*17.+time);
   }`,fragmentShader:`varying float intensity; varying vec3 col;
    void main(){vec2 s=gl_PointCoord-.5;gl_FragColor=vec4(col,intensity*exp(-dot(s,s)*13.));}`}));d.frustumCulled=!1,e.add(d);let f=Se(`#ff9055`,44,19,.18),p=Se(`#d2edf9`,60,.46,.36);e.add(f,p),f.position.set(0,0,-.21),p.position.set(0,.11,-.31);let m=Se(`#90d6ff`,8,8,.34);return e.add(m),{update({overview:e,flight:r,settings:i,node:a,dt:o}){if(d.visible=f.visible=p.visible=(e||r)&&i.fx!==`off`,!d.visible){m.visible=!1;return}let h=a?.b.track||-1,g=o?1-Math.exp(-o*6):1;c.value=h,u.value+=(Number(!!a)-u.value)*g,a&&l.value.copy(a.pos),s.value=(e?.88:.24)*(i.fx===`low`?.61:1),d.geometry.setDrawRange(0,i.quality===`performance`?24e3:innerWidth<750?45e3:n),f.material.opacity=.25*s.value,p.material.opacity=s.value*(.39+.1*Math.cos(t.value*.74)),m.visible=!!a&&e,m.visible&&(m.position.copy(a.pos),m.scale.setScalar(a.b.r*9),m.material.opacity=u.value*.67)}}}var Rt=`
 uniform vec3 earth;
 uniform vec2 px;
 uniform float head;
 vec3 pointOnPath(vec3 start, float u) {
   vec3 chord=earth-start;
   float span=length(chord);
   if(span<.01){
     float a=u*6.2831853;
     return earth+vec3(2.16*cos(a),1.22*sin(a)+.43*cos(a),-1.72*sin(a));
   }
   vec3 rise=vec3(.08*chord.z, 2.18+.216*span, -.08*chord.x);
   return mix(start,earth,u)+4.*u*(1.-u)*rise;
 }`;function zt(e,r,i){let o=new a;o.name=`Mission returns`,o.visible=!1,e.add(o);let s={earth:{value:r.earth.pos},origin:{value:new F},px:{value:new h},head:{value:.5},reveal:{value:1},density:{value:1}},c={uniforms:s,transparent:!0,depthTest:!0,depthWrite:!1,blending:2},u=new P().copy(new V(1,2,96)),d=new t(new Float32Array(4*Object.keys(r).length),4);d.setUsage(y),u.setAttribute(`originKind`,d),u.instanceCount=0;let f=new l(u,new R({...c,side:2,forceSinglePass:!0,vertexShader:Rt+`
     attribute vec4 originKind;
     varying vec3 coord;
     void main(){
       float u=position.x+.5;
       vec4 here=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u),1.);
       vec4 nextP=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u+.001),1.);
       vec2 chord=(nextP.xy*here.w-here.xy*nextP.w)/px;
       vec2 across=vec2(-chord.y,chord.x)/max(.00001,length(chord));
       float side=position.y*3.;
       here.xy+=across*side*px*here.w;
       coord=vec3(u,side,originKind.w);
       gl_Position=here;
     }`,fragmentShader:`
     varying vec3 coord;
     uniform float head,reveal;
     void main(){
       float d=abs(coord.y);
       float selected=step(1.5,coord.z);
       float finished=step(.5,coord.z)*(1.-selected);
       float wake=smoothstep(-.01,.02,head-coord.x)*(1.-smoothstep(.02,.24,head-coord.x));
       vec3 pearl=mix(vec3(1.,.63,.28),vec3(.86,.96,1.),smoothstep(.48,1.,coord.x));
       vec3 color=mix(mix(vec3(.45,.68,.86),vec3(.51,.93,.86),finished),pearl,selected);
       float stroke=exp(-d*d*2.21);
       float light=selected*(.45+.38*wake);
       float ink=stroke*(.16+.07*finished+light)+exp(-d*d*.46)*light*.15;
       float lift=mix(1.,1.-smoothstep(reveal-.08,reveal+.01,coord.x),selected);
       float dart=selected*exp(-abs(coord.x-reveal)*32.)*exp(-d*d*.41);
       gl_FragColor=vec4(color,ink*lift+dart*.39);
     }`}));f.frustumCulled=!1;let p=new n;f.onBeforeRender=e=>{e.getCurrentViewport(p);let t=s.density.value=e.getPixelRatio();s.px.value.set(2*t/p.z,2*t/p.w)};let m=Y(708),g=new Float32Array(120);for(let e=1;e<40;++e)g[e*3]=.01+.19*m(),g[e*3+1]=m()+m()-1,g[e*3+2]=m()+m()-1;let _=new k;_.setAttribute(`position`,new B(g,3));let v=new z(_,new R({...c,vertexShader:Rt+`
     uniform vec3 origin;
     uniform float density;
     varying float beacon,signalStrength;
     void main(){
       float u=head-position.x;
       beacon=1.-step(.001,position.x);
       vec4 p=projectionMatrix*modelViewMatrix*vec4(pointOnPath(origin,max(0.,u)),1.);
       p.xy+=px*position.yz*(2.+38.*position.x)*p.w;
       gl_Position=p;
       gl_PointSize=density*mix(2.2,19.,beacon);
       signalStrength=smoothstep(.0,.12,u)*(1.-smoothstep(.87,1.,u))*(1.-smoothstep(.0,.21,position.x));
     }`,fragmentShader:`
     varying float beacon,signalStrength;
     void main(){
       vec2 pos=gl_PointCoord-.5;
       float r=dot(pos,pos);
       float glow=exp(-r*29.)*.32+exp(-r*380.)*1.39;
       float alpha=mix(.72*exp(-r*12.),glow,beacon)*signalStrength;
       gl_FragColor=vec4(mix(vec3(1.,.63,.29),vec3(1.,.986,.91),exp(-r*140.)),alpha);
     }`}));v.frustumCulled=!1,v.renderOrder=1,o.add(f,v);let b=[],x=null,S=.3,C=!0;function w(e){let t=new Set(Array.isArray(e?.saved)?e.saved:[]),n=new Set(Array.isArray(e?.done)?e.done:[]),i=Object.hasOwn(r,e?.active)?r[e.active]:null;i!==x&&(S=.06,s.reveal.value=0),x=i,b=[];for(let e of Object.values(r)){let r=e.b.id;(e===x||t.has(r)||n.has(r))&&b.push({node:e,kind:e===x?2:+!!n.has(r)})}u.instanceCount=b.length,v.visible=!!x,C=!0}let T=e=>w(e.detail);return w(window.atlasPaths),window.addEventListener(`atlas:paths`,T),{update(e,t,n){if(o.visible=!!(e&&b.length),!o.visible){C=!0;return}if(C||n){for(let e=0;e<b.length;e++){let{node:t,kind:n}=b[e],r=t.pos;d.setXYZW(e,r.x,r.y,r.z,n)}d.needsUpdate=!0,C=!1}if(!x)return;s.origin.value.copy(x.pos);let r=i.reduced||i.fx===`off`;r||(S=(S+t*.192)%1),s.reveal.value=r?1.12:Math.min(1.12,s.reveal.value+t*1.52),s.head.value=r?.56:S,_.setDrawRange(0,r?1:i.fx===`low`?15:40)},dispose(){window.removeEventListener(`atlas:paths`,T),ve(o)}}}function Bt(e,t,n){let i=new a;e.add(i);let o=jt(n),u={},d=[],p=[],m=Y(153),h=()=>m()+m()+m()-1.5,_=null,v=!1,y=!1,b=new a;i.add(b);let x=Lt(b,t),C=new l(new ee(1.1,1.108,112),new S({color:12124159,transparent:!0,opacity:.64,side:2,depthWrite:!1}));i.add(C);for(let e of q){let t=new a;t.scale.setScalar(e.r),i.add(t);let n=e.angle*Math.PI/180,r=Z(e.track*Math.cos(n),0,e.track*Math.sin(n));e.parent&&r.add(u[e.parent].root.position),t.position.copy(r);let o=ye(t,new W(1,36,20),new w({color:e.tint,emissive:e.tint,emissiveIntensity:e.id===`sun`?1:.08}));if(u[e.id]={root:t,bin:null,b:e,pos:t.position,phase:n,placeholder:o},e.track){let t=new s(new k().setFromPoints(Array.from({length:280},(t,n)=>Z(e.track*Math.cos(n*Q/280),0,e.track*Math.sin(n*Q/280)))),new g({color:e.parent?10861243:10928072,opacity:e.parent?.21:.245,transparent:!0,depthWrite:!1}));e.parent&&t.position.copy(u[e.parent].root.position),i.add(t),d.push({line:t,b:e})}let c=new l(new W(1.03,14,10),be(`#fff`));c.visible=!1,c.userData.id=e.id,t.add(c),p.push(c)}let E=kt(u,n),D=zt(i,u,n),A=new O(16773340,2);A.position.set(-6,6,9),i.add(A,new te(16777215,.12));let j=new f(new ne(1,0),new c({roughness:.96,flatShading:!0}),2e3),P=new T;for(let e=0;e<j.count;e++){let t=Q*m(),n=15.55+h()*1.23,r=.012+m()**5*.089;P.position.set(n*Math.cos(t),h()*.73,n*Math.sin(t)),P.rotation.set(m()*6,m()*6,m()*6),P.scale.set(r,r*(.52+m()*.6),r*(.51+m()*.82)),P.updateMatrix(),j.setMatrixAt(e,P.matrix),j.setColorAt(e,new M().setHSL(.09+m()*.05,.22,.42+m()*.38))}b.add(j);let F=new a;e.add(F);let I=It(F,n);F.visible=!1;let L=Se(`#7cadff`,14,14,.32);u.earth.root.add(L);let R=Se(`#fdb570`,12,9,.64);u.sun.root.add(R);function z(e,t){if(v){t.dispose();return}let n=u[e];if(n.placeholder.visible=!1,n.bin=t,n.root.add(t.group),e===`saturn`||e===`uranus`){let r=e===`saturn`,i=new l(new ee(r?1.12:1.4,r?2.38:2.09,84).rotateX(Math.PI*.5),new S({side:2}));i.quaternion.copy(t.skin.tilt.quaternion),i.visible=!1,i.userData.id=e,n.root.add(i),p.push(i)}}async function re(e,t){if(y)return;y=!0,_=e.saturnPass;for(let r of q.filter(e=>e.id!==`earth`)){let i=e.createBody(r.id,{quality:n.quality,reduced:n.reduced,onAsset:t,onDetail:o.visit});z(r.id,i)}let r=await De();if(v){r.dispose(),r.earth.material.dispose(),r.earth.geometry.dispose();return}let i=r.earth;i.rotation.set(.35,-1.3,.12,`XYZ`);let a=r.uniforms.sun.value,s=new N;z(`earth`,{group:i,skin:{ball:i,spin:i,flatten:1,u:r.uniforms},mode(){},illuminate(e){a.copy(e).applyQuaternion(s.copy(i.quaternion).invert()).normalize()},umbra(e){e?r.uniforms.umbra.value.copy(e).applyQuaternion(s):r.uniforms.umbra.value.setScalar(0)},update(e,t,n){i.rotation.set(.35,-1.3+e*.019,.12),r.uniforms.drift.value=e*21e-5,a.copy(n).applyQuaternion(s.copy(i.quaternion).invert()).normalize()},dispose(){r.dispose(),i.material.dispose(),i.geometry.dispose()}})}function ie(e,t=1){let n=u[e];return n.pos.clone().add(Z(.05,.35,t).multiplyScalar(n.b.r))}let B=Z(0,0,1),ae=Z(-.84,.5,-.09).normalize(),oe=``,V=0,H=null,U=!1;function G(e){if(!(e===H&&U&&e!==null)){if(e==null)H=null;else{H=e,U=!0,V=0;for(let e of Object.values(u)){let t=e.b;if(!t.period)continue;let n=J(t,H);e.phase=n,e.pos.set(t.track*Math.cos(n),0,t.track*Math.sin(n)),t.parent&&e.pos.add(u[t.parent].pos)}}}}function K(e,t,i,a,{overview:s=!1,flight:c=!1,signal:l=null,peer:f=``,transfer:p=null,eclipse:m=!1,context:h=``,showRing:g=!0,galactic:_=0,spin:v=0,science:y=!1}={}){o.trim();let S=u[i],w=s?1:c?.24:0,T=n.reduced?0:e;v&&(V+=t*v*.42);for(let e of Object.values(u)){let r=e.b,o=S===e||f===e.b.id;if(r.track&&v){let t=e.phase+V*(r.parent?.48:1/Math.sqrt(r.track));e.pos.set(r.track*Math.cos(t),0,r.track*Math.sin(t)),r.parent&&e.pos.add(u[r.parent].pos)}let d=o||!s&&S?.b.parent===r.id;if(!e.restore){let a=s||o||h===`scale`?1:r.parent===i?.62:S?.b.parent===r.id?.55:.027,c=n.reduced||!t||!e.lens||h?1:1-Math.exp(-6*t);e.lens=(e.lens??1)+(a-(e.lens??1))*c,e.root.scale.setScalar(e.lens*r.r)}if(e.root.visible=!_||_<.6,h===`earthrise`&&![`moon`,`earth`].includes(r.id)&&(e.root.visible=!1),m&&(e.root.visible=!1),e.bin&&e.root.visible){if(B.copy(e.pos).negate().normalize(),!y){if(d?(B.copy(ae),B.z+=r.id===`saturn`?.105:r.id===`earth`?.04:.295,(h===`surface`||h===`storm`||h===`site`)&&(B.z+=.26)):B.y+=.245,l&&(r.id===l.subject||r.id===`earth`)){let t=e.key??=Z();t.set(-.84,.56,l.wild?-.38:.18).applyQuaternion(a.quaternion).normalize(),B.lerp(t,l.blend*(l.wild?.79:.64))}if(p&&(o||f===r.id)){let{direction:e,k:t,q:n}=p,i=r.id===f?e:-e,a=p.light.set(i,.19*i+.09,-.14).applyQuaternion(n);B.lerp(a,t*.86)}B.normalize()}e.lastLight||=B.clone(),c&&t&&!h&&!y&&!U&&!n.reduced&&B.lerp(e.lastLight,Math.exp(-6.4*t)).normalize(),e.lastLight.copy(B),e.bin.update(T,t,B,+!!d)}}D.update(s&&!l&&!c&&!m&&!h&&!_,t,v||U),U=!1,b.visible=!l&&!f&&!m&&!h&&(!S||s||c),x.update({overview:s,flight:c,settings:n,node:u[oe],dt:t}),j.rotation.y=T*.009;for(let{line:e,b:n}of d){n.parent&&e.position.copy(u[n.parent].pos),e.visible=!f&&g&&w>0&&!m;let i=(oe===n.id?.84:n.parent?.11:oe?.1:.25)*w*(1-.86*(l?.blend||0));e.material.opacity=t?r.damp(e.material.opacity,i,7,t):i}if(E.update(t,a,i,s,!!(c||h||_||m)),C.visible=!!oe&&s&&(n.reduced||n.fx===`off`),C.visible){let e=u[oe];C.position.copy(e.pos),C.quaternion.copy(a.quaternion),C.scale.setScalar(e.b.r*1.14)}F.visible=_>0,I.material.opacity=.61*_,F.rotation.y=e*.006,L.visible=s,R.visible=s}return{group:i,nodes:u,objects:p,setDay:G,setup:re,update:K,galaxy:F,place:ie,resonance:E.resonance,hover(e,t,n,r){oe=e,E.hover(e,t,n,r)},pass(e){return _?.(e)},mode(e,t){u[e]?.bin?.mode(t)},dispose(){v=!0,E.dispose(),o.clear(),D.dispose();for(let e of Object.values(u))e.bin?.dispose()}}}var{smoothstep:Vt,lerp:Ht}=r,Ut=Math.PI*2,Wt=(e,t,n)=>Vt(e,t,n),Gt=e=>[`saturn`,`uranus`].includes(e.id);function Kt(e,t,n){if(!e||!t||e.id===t.id)return null;let r=(t.index-e.index+n)%n,i=r===n/2?Math.sign(t.index-e.index):r>n/2?-1:1,a=e=>new M(e.tint).convertLinearToSRGB(),o=Math.min(r,n-r)/Math.max(1,n/2);return{a:e,b:t,direction:i,light:new F,source:a(e),target:a(t),duration:2.38+.39*o,tilt:.248+.128*Math.sin((t.index+e.index)*.87),phase:Ut*(.11*e.index+.137*t.index)}}function qt(e,t,n,r){let{direction:i,tilt:a}=e.fold,o=a+.24*(.5-n)+Wt(1/r,1.02,1.5)*1.02,s=Math.sin(Math.PI*n),c=new C,l=new N,u=new N;l.setFromRotationMatrix(c.lookAt(e.from,e.look,e.up)),u.setFromRotationMatrix(c.lookAt(t.eye,t.center,t.up));let d=l.clone().slerp(u,Wt(n,.12,.88));d.multiply(new N().setFromAxisAngle(new F(0,0,1),i*s*s*-.31));let f=e.from.clone().lerp(t.eye,Wt(n,0,1));return{eye:f,center:new F(0,0,-1).applyQuaternion(d).add(f),up:new F(0,1,0).applyQuaternion(d),fov:Ht(e.fov,t.fov,Wt(n,0,1))+s*s*12,a:l,b:u,angle:o,orientation:d,dest:t}}function Jt(e,t){let n=new h,i=new F,a=i.clone(),o=new N,s=e=>({value:e}),c={bend:s(0),foldAxis:s(n),epoch:s(0),ratio:s(1),grain:s(1),outgoing:s(new M),incoming:s(new M),seedAngle:s(0)},l=Y(321732),u=8192,d=new Float32Array(u*3);for(let e=0;e<d.length;e++)d[e]=l();let f=new k;f.setAttribute(`position`,new B(d,3));let p=new z(f,new R({uniforms:c,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`
   uniform float bend,epoch,ratio,grain,seedAngle;
   uniform vec3 outgoing,incoming;
   uniform vec2 foldAxis;
   varying vec3 light;
   varying float fade;
   void main(){
     float f=position.x,seed=position.z;
     float orbit=position.y*6.283185+seedAngle;
     float age=epoch-.5;
     float radius=.11+.92*f*f;
     float winding=orbit+age*(.76+.91/(radius+.067));
     float angle=winding+.21*sin(orbit*4.+radius*3.);
     vec3 p=vec3(cos(angle)*radius,(seed-.5)*(.025+.23*radius),sin(angle)*radius);
     // Turn the disk through edge-on. An inclined family shears away from it.
     float k=.24*sin(epoch*6.283185)+.062;
     if(seed>.84){p.y=(seed-.92)*.31;k+=.07+1.13*pow(f,2.);}
     float z=p.z*cos(k)-p.y*sin(k);
     float y=p.y*cos(k)+p.z*sin(k);
     vec2 q=vec2(p.x,y);
     float lens=1./(1.21-.78*z);
     q*=lens;
     q.y+=.034*sin(q.x*5.+seedAngle+age*4.)*f;
     q*=.48+.67*bend;
     q=mat2(foldAxis.x,foldAxis.y,-foldAxis.y,foldAxis.x)*q;
     q+=vec2(-foldAxis.y,foldAxis.x)*.037*sin(epoch*6.283185);
     gl_Position=vec4(2.*q/vec2(ratio,1.),0.,1.);
     float rare=pow(fract(seed*38.),19.);
     float spot=pow(.5+.5*sin(winding*3.+seedAngle+4.*age),3.);
     gl_PointSize=clamp(grain*(1.2+rare*3.1)*lens,1.,10.);
     light=mix(outgoing,incoming,smoothstep(-.6,.6,p.x));
     light=mix(light,vec3(.74,.94,1.),.21+rare*.5);
     fade=bend*(.23+.66*spot)*(.18+.72*rare+.18*seed)*smoothstep(-.73,.11,z);
   }`,fragmentShader:`varying vec3 light;varying float fade;
   void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(light,fade*exp(-16.*dot(d,d)));}`}));p.visible=!1,p.frustumCulled=!1,p.renderOrder=50,e.add(p);let m=[];function g(){for(let e of m)e.root.position.copy(e.pos),e.root.scale.copy(e.scale),e.root.visible=e.visible;m.length=0}function _(e,t,r,s,c,l){let u=t<0,d=u?c:1-c,f=u?r.from:s.dest.eye,p=u?i:a,m=e.b.r;p.subVectors(e.root.position,f).applyQuaternion(o.copy(u?s.a:s.b).invert());let h=Wt(d,0,.68),g=Wt(d,.45,.81),_=(.745-.176*Wt(1/l,1.1,1.64))*h+(.62+l*.66)*g,v=Math.min(1,l*1.44),y=(Gt(e.b)?.267:.384)*v,b=2*Math.tan(s.fov*Math.PI/360),x=m*Math.sqrt(1+1/(y*b)**2),S=t*_*x*b,C=.061*Math.sin(2*Math.PI*c)*x*b,w=Wt(d,.01,.49),T=Math.max(.01,-p.z),E=Ht(T,x,w);p.x=(p.x/T*(1-w)+(n.x*S-n.y*C)/x)*E,p.y=(p.y/T*(1-w)+(n.y*S+n.x*C)/x)*E,p.z=-E,e.root.position.copy(p.applyQuaternion(s.orientation)).add(s.eye),e.root.scale.setScalar(m),e.root.visible=d<.82}function v(e,i,a,o,s,l){let{fold:d}=e,h=Wt(o,.05,.48)*(1-Wt(o,.51,.94)),g=t.fx;n.set(Math.cos(i.angle),Math.sin(i.angle)).multiplyScalar(d.direction),c.bend.value=h*(g===`off`?0:g===`low`?.62:1),c.epoch.value=o,c.ratio.value=s,c.grain.value=r.clamp(l/680,.8,2.25),c.outgoing.value.copy(d.source),c.incoming.value.copy(d.target),c.seedAngle.value=d.phase,f.setDrawRange(0,g===`low`||t.quality===`performance`?2380:u),p.visible=c.bend.value>.001;let v=Wt(o,0,.17)*(1-Wt(o,.83,1));for(let t of Object.values(a)){let n=t.root,r=t.foldPose??={root:n,pos:new F,scale:new F};r.visible=n.visible,r.pos.copy(n.position),r.scale.copy(n.scale),m.push(r),t.b.id===d.a.id||t.b.id===d.b.id?_(t,t.b.id===d.a.id?-1:1,e,i,o,s):v>.998?n.visible=!1:n.scale.multiplyScalar(1-v)}return c}return{compose:v,restore:g,reset(){p.visible=!1,c.bend.value=0}}}var Yt=`
 uniform float elapsed, power, progress, ratio, gate, roll, advance, tint, insertion;
 uniform vec2 bearing;
 const float PI=3.14159265;
 const float TAU=6.2831853;
 mat2 spin2(float a){float x=cos(a),y=sin(a);return mat2(x,y,-y,x);}
 vec2 dir(float a){return vec2(cos(a),sin(a));}
 vec2 drift(float z){
    float t=elapsed*.86;
    return (bearing+gate*vec2(.114*sin(t+z*.22),.13*cos(t*.82+.25*z)))*smoothstep(.1,7.,z);
 }
 vec4 project(vec3 p){
    return vec4((p.xy+drift(p.z)*p.z)/vec2(ratio,1.),.1,p.z);
 }
 float vein(float a,float z){
    return .53*sin(3.*a+.32*z+elapsed*.95)+.31*cos(5.*a-.71*z-elapsed*.37)+.16*cos(8.*a-.45*z+elapsed);
 }
 vec3 iridescence(float w){
    vec3 cool=mix(vec3(.15,.53,.96),vec3(.36,.23,.84),tint);
    return mix(mix(cool,vec3(.67,1.,.94),smoothstep(.1,.67,w)),vec3(1.,.59,.27),smoothstep(.79,1.,w));
 }
`,Xt=e=>({value:e}),Zt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Qt(e,n){let r=Y(6502),i=new a;e.add(i);let o={elapsed:X(),power:X(),ratio:X(1),gate:X(),progress:X(),roll:X(),advance:X(),tint:X(),insertion:X(),bearing:Xt(new h)};function s(e,t,n,r,a=2){let s=new R({uniforms:o,vertexShader:Yt+t,fragmentShader:Yt+n,transparent:!0,blending:a,depthTest:!1,depthWrite:!1,side:2,forceSinglePass:!0}),c=new l(e,s);return c.renderOrder=r,c.frustumCulled=!1,i.add(c),c}let c=s(new V(2,2),`
 varying vec2 point;
 void main(){
   point=position.xy*vec2(ratio,1.)-drift(17.);
   gl_Position=vec4(position.xy,0.,1.);
 }`,`
 varying vec2 point;
 void main(){
   vec2 p=point;
   float a=atan(p.y,p.x+.00001),d=length(p);
   float arrive=smoothstep(.48,.88,progress);
   float radius=.077+.043*(1.-gate)+arrive*arrive*.65;
   // A real break-through. The rim clears the viewport before the last
   // particles coast to rest, even on an ultrawide display.
   float release=smoothstep(.525,.82,progress);
   radius=mix(radius,.077+release*mix(1.95,1.18*length(vec2(ratio,1.)),release),insertion);
   float x=a+roll-.5*advance;
   float warp=sin(3.*x+advance*.35)*.017+cos(2.*x-.1*advance)*.032;
   float edge=d-radius*(1.+warp);
   float streak=pow(.5+.5*sin(x+.45),3.);
   float heat=.22+.58*streak+.25*(.5+.5*cos(10.*x+72.*edge));
   float horizon=exp(-abs(edge)*175.)*.82+exp(-abs(edge)*37.)*.55;
   float core=exp(-length(vec2(p.x,p.y*3.8))*8.);
   float halo=exp(-abs(edge)*6.5);
   vec3 c=vec3(.002,.005,.016)+vec3(.046,.13,.22)*halo;
   c+=heat*horizon*mix(vec3(.23,.68,1.1),vec3(1.46,.78,.28),streak);
   c+=vec3(.38,.77,.96)*(.22+heat*.8)*exp(-abs(edge)*740.);
   c+=vec3(.6,.73,.96)*core*(.16+.6*arrive);
   c+=vec3(.7,.93,1.)*exp(-abs(p.y+.055*p.x)*540.-abs(p.x)*3.8)*(.15+arrive);
   c+=vec3(.97,.96,.81)*exp(-d*168.)*(.45+1.4*arrive);
   float openness=1.-smoothstep(.5,.79,progress)*(1.-smoothstep(-.11,.05,edge));
   openness=mix(openness,1.-smoothstep(.525,.612,progress)*(1.-smoothstep(-.052,.028,edge)),insertion);
   gl_FragColor=vec4(c,gate*openness);
 }`,81,1),u=s(new V(1,1,248,132),`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float z=.28+18.*pow(uv.y,1.83);
   float a=uv.x*TAU;
   float n=vein(a,z);
   float angle=a+.142*z+roll+.102*sin(z*.66+elapsed)+.084*n;
   float r=1.27+.27*n+.1*cos(7.*a+z*.76)+.054*cos(18.*a-.75*z+elapsed);
   r+=.11*sin(2.6*z+advance*1.55+2.*a);
   r*=1.+.34*(1.-gate)+.95*smoothstep(.58,.9,progress);
   r+=insertion*z*1.9*smoothstep(.552,.819,progress);
   sheet=vec2(a,z);
   pos=vec3(dir(angle)*r,z);gl_Position=project(pos);
 }`,`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float a=sheet.x,z=sheet.y,t=elapsed;
   float field=vein(a,z);
   float w=a+field*.108+.063*cos(z*.73+2.*a+t);
   float q=z+advance;
   float sine=sin(w*21.+4.*field+.74*sin(z*.64+3.*a+t));
   float stripe=.5+.5*cos(7.*w+2.*field);
   float rib=pow(.5+.5*sin(q*2.87+3.*a+field*1.17),11.);
   float filament=abs(sine);
   float fibre=exp(-filament*11.)*(1.-smoothstep(.08,.95,fwidth(sine)));
   float marble=.5+.5*cos(47.*w+5.*sin(12.*a+z*.32+t)+z*.74);
   vec3 N=normalize(cross(dFdx(pos),dFdy(pos)));
   float rim=pow(1.-min(1.,abs(dot(normalize(pos),N))),3.);
   float energy=.48+.52*sin(5.*a+field+z*.34+elapsed*.76);
   vec3 dye=iridescence(.45+.37*sin(w*3.-.11*z+elapsed*.34)+.21*field);
   float light=(.045+.17*stripe+.105*marble)*(.46+rim);
   light+=fibre*(.16+.39*stripe)+.21*pow(max(0.,stripe),11.)+.24*rib*stripe;
   float depth=smoothstep(.24,.86,z)*(1.-smoothstep(10.,18.,z));
   gl_FragColor=vec4(dye*light,gate*depth*(.26+.71*energy)*.82);
 }`,82);function d(e,n){let i=new P,a=new V(1,1,1,n);i.index=a.index,i.attributes=a.attributes;let o=new Float32Array(e*4);for(let e=0;e<o.length;e++)o[e]=r();return i.setAttribute(`seed`,new t(o,4)),i.instanceCount=e,i}let f=s(d(520,76),`
 attribute vec4 seed;
 varying vec4 pigment;varying float side;
 void main(){
   float a=TAU*seed.x;
   float z=.3+16.5*pow(uv.y,1.65);
   float n=vein(a,z);
   float angle=a+roll+.14*z+.13*n+.03*sin(z*1.65+5.*a+elapsed);
   float width=(.0012+.009*pow(seed.y,9.))*(1.+z*.17);
   side=uv.x*2.-1.;
   float r=(.96+.24*n+.17*seed.z+.08*cos(z*.71+seed.y*2.))
    *(1.+.44*(1.-gate)+smoothstep(.58,.88,progress));
   r+=insertion*z*1.87*smoothstep(.556,.825,progress);
   vec2 p=dir(angle)*r+dir(angle+1.14)*width*side;
   float bell=.5+.5*cos((z+advance)*(.55+.19*seed.y)+seed.w*21.);
   float light=.017+.25*pow(bell,6.)+.26*pow(seed.w,6.);
   float edge=smoothstep(.38,1.21,z)*(1.-smoothstep(10.,16.,z));
   pigment=vec4(iridescence(seed.z),light*gate*edge*(.6+.4*sin(3.*a+elapsed+z*.33)));
   gl_Position=project(vec3(p,z));
 }`,`
 varying float side;varying vec4 pigment;
 void main(){gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-abs(side)));}
 `,83),p=s(d(5200,5),`
 attribute vec4 seed;varying vec4 pigment;varying vec2 coord;
 void main(){
   float k=seed.w;
   float life=fract(seed.z+advance*(.086+.038*seed.x));
   float z=.075+(1.-life)*8.5;
   float tail=uv.y*power*(.11+.95*pow(k,5.))*(.56+gate*.8);
   float depth=z+tail;
   float a=seed.x*TAU+roll*.65+gate*(depth*.054+.047*sin(depth*.93+seed.y*TAU));
   float r=.16+2.9*pow(seed.y,.73);
   float driftOut=smoothstep(.54,.94,progress)*insertion;
   a+=driftOut*(.52+.45*seed.y)+tail*driftOut*.74;
   r+=driftOut*depth*.39;
   vec2 pos=dir(a)*r;
   float w=(.00041+.00148*pow(k,7.))*(.33+depth*.4)*(1.+1.1*driftOut);
   pos+=dir(a+1.57)*w*(2.*uv.x-1.);
   float density=smoothstep(.01,.18,life)*(1.-smoothstep(.937,1.,life));
   float light=power*power*(.13+.83*pow(k,4.))*(.44+.64*life);
   vec3 col=iridescence(fract(seed.y*10.));
   pigment=vec4(mix(col,vec3(.93,.99,1.),.18+.5*k),density*light);
   coord=uv;gl_Position=project(vec3(pos,depth));
 }`,`
 varying vec4 pigment;varying vec2 coord;
 void main(){
    float v=1.-abs(2.*coord.x-1.);
    gl_FragColor=vec4(pigment.rgb,pigment.a*v*(1.-coord.y)*smoothstep(0.,.055,coord.y)*1.7);
 }`,84),m=s(d(176,32),`
 attribute vec4 seed;varying vec4 dye;varying vec2 coord;
 void main(){
   float p=smoothstep(.51,.987,progress);
   float coast=1.-(1.-p)*(1.-p);
   float span=pow(seed.z,4.);
   float j=uv.y*(.025+.69*span)*(1.-p*.78);
   float phase=seed.x<.5?-.47:2.67;
   float a=phase+coast*1.77-j*1.8+seed.z*.38+(seed.w-.5)*(.11+.6*p);
   float reach=.06+(.39+1.48*seed.y)*coast;
   float radius=reach*exp(-.75*j)*(1.+.06*sin(a*4.+seed.z));
   vec2 axis=dir(a);
   float side=uv.x*2.-1.;
   float thick=(.00125+.0036*pow(seed.w,9.))*(.65+.75*radius);
   vec2 pos=axis*(radius+side*thick)+drift(17.);
   float light=smoothstep(.515,.69,progress)*(1.-smoothstep(.77,.98,progress));
   float gain=(.1+.71*pow(seed.w,3.))*(1.-smoothstep(.02,.96,uv.y));
   dye=vec4(mix(vec3(.54,.85,1.),vec3(1.,.78,.48),step(.5,seed.x)),light*gain);
   coord=uv;
   gl_Position=vec4(pos/vec2(ratio,1.),.1,1.);
 }`,`
 varying vec4 dye;varying vec2 coord;
 void main(){
   float flank=1.-abs(2.*coord.x-1.);
   float gain=(.33*flank+1.15*pow(max(0.,flank),3.))*smoothstep(0.,.073,coord.y);
   gl_FragColor=vec4(dye.rgb,dye.a*gain);
 }`,85);return i.visible=!1,(e,t,r,a,s,l,d=!1)=>{let h=a>0&&!n.reduced&&n.fx!==`off`;if(i.visible=!!h&&e>.01&&e<.99,!i.visible)return;let g=n.quality===`performance`||n.fx===`low`,_=(g?.69:1)*a,v=Zt(.12,.435,e)*(1-Zt(d?.644:.582,d?.83:.91,e))*Math.min(1,a*1.55);o.insertion.value=+!!d,m.visible=d&&e>.5&&e<.98,m.geometry.instanceCount=g?66:176;let y=Zt(0,1,e),b=a>.85?5.9:2.45;if(o.elapsed.value=t,o.power.value=Math.sin(Math.PI*e)**1.48*_,o.ratio.value=r,o.progress.value=e,o.gate.value=v,o.tint.value=s,o.roll.value=.19*s+.63*y+Math.sin(4*e)*.09,o.advance.value=(1.1*e+y*2.34)*b,d&&e>.52){let t=.52,n=(e-t)/.48,r=1.1*t+2.34*Zt(0,1,t);o.advance.value=b*(r+4.604384*.48*n*(1-n*.5)),o.power.value=Math.max(o.power.value,_*.81*(1-Zt(.535,.977,e))),o.roll.value+=.53*Zt(.52,.967,e)}o.bearing.value.set(l.x*.114,l.y*.089),p.geometry.instanceCount=g?1450:n.fx===`high`?5200:3500,f.geometry.instanceCount=g?144:n.fx===`high`?520:360,c.visible=u.visible=f.visible=v>.002}}function $t(e,t){let n=new a;e.add(n);let r=X(0);for(let e=0;e<5;e++){let i=new V(1,1,660,18),a=new R({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{time:t,phase:r,band:X(e)},vertexShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
     void main(){
       float a=uv.x*6.28318530718;
       float t=time*.16+phase*3.;
       float u=sin(a*7.+cos(a*5.+t)*1.8+.33*band+t);
       float f=sin(a*15.+u+t*.7)*.018+.041*u;
       float p=.33+band*.038+f+.18*sin(a*2.+t*.6)+.017*uv.y*cos(25.*a);
       float h=1.012+uv.y*(.068+.031*abs(u)+.011*cos(a*17.+t));
       vec3 ray=vec3(sin(p)*cos(a),cos(p),sin(p)*sin(a));
       amp=.55+.45*sin(4.*a+band*.3+t);q=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(ray*h,1.);
     }`,fragmentShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
      void main(){
       float a=q.x*6.2831853,t=time*.51+phase;
       float hair=.58+.21*sin(a*193.+cos(a*23.+t)*3.+t)+.21*sin(a*131.-t);
       float glow=smoothstep(.0,.14,q.y)*pow(clamp(1.-q.y,0.,1.),1.74);
       vec3 col=mix(vec3(.1,1.,.68),vec3(.3,.3,1.),smoothstep(.1,.72,q.y));
       col+=vec3(.92,.2,.59)*pow(max(q.y,0.),3.);
       gl_FragColor=vec4(col,glow*hair*(.26+.74*amp)*.92);
      }`}),o=new l(i,a);o.frustumCulled=!1,n.add(o)}return{hide(){n.visible=!1},draw(e,t,i){n.visible=!0,n.position.copy(e),n.rotation.set(.35,.12+.41*i,.1),n.scale.setScalar(t),r.value=i;let a=-.88+1.83*i,o=1.23+.12*Math.cos(Q*i);return{eye:e.clone().add(Z(Math.sin(a)*.75,o,Math.cos(a)*.75).multiplyScalar(t)),center:e.clone().add(Z(-.16,.91,-.06).multiplyScalar(t)),up:Z(0,1,0),fov:59}}}}var en=e=>Math.min(1,Math.max(0,e)),tn=e=>en(e)**2*(3-2*en(e)),nn=r.lerp,rn=Z(0,1,0),an=(e,t,n=45,r=rn)=>({eye:e,center:t,fov:n,up:r});function on(e,t,n,r,i){let o=new a;e.add(o);let s={aurora:16,rings:15,eclipse:17,shadow:17,scale:24,earthrise:12,skim:14,sound:999999,flare:7,storm:13,pole:14,surface:9},c=ye(o,new x(.014,9e-4,8,60),be(16767634)),l=Se(`#ffe0aa`,.11,.11,.7);c.add(l);let u=new ie,d=new a,f=Z(568,1.12,538);u.background=new M(529700),u.add(d),d.position.copy(f),d.scale.setScalar(100);let p,m=!1,h,g;async function _(){if(m)return;m=!0,h=Oe(d,{suit:{value:Z(.18,.86,1)},time:n}),h.root.scale.setScalar(.01),h.root.visible=!0,h.root.rotation.y=-1.1;let e=ye(d,new re(.019,64),new R({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){float r=length(q-.5);gl_FragColor=vec4(.19,.83,1.,.44*exp(-r*8.)+.3*exp(-220.*abs(r-.28)));}`}));e.rotation.x=-Math.PI/2;for(let e=1;e<=4;e++){let t=ye(d,new ee(.01*e,.01008*e,128),be(4757141,.32/e));t.rotation.x=-Math.PI/2,t.position.y=-16e-5}let t=ye(d,new ee(.009,.00925,40),be(7068609));t.rotation.x=-Math.PI/2;let a=ye(d,new U(.012,.014,.012,64),we(n,.52,.14));a.position.y=-.006;try{let[{makeDistrict:e},t,n]=await Promise.all([se(()=>import(`./london-district-2I-CBnFy.js`),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url),fetch(`./geo/london-osm.json`).then(e=>e.json()),fetch(`./terrestrial/streets.json`).then(e=>e.json()).catch(()=>({roads:[]}))]);if(y)return;p=e(i,u,t,n.roads,f,innerWidth<750,{night:1,levels:[1,1,1,1,1,1],chart:1,activity:1}),r.invalidate()}catch{r.hint(`The city model could not load. The rest of the journey is available.`)}}function v(){let e=[],t=Y(471),r=[];for(let n=0;n<65e3;n++){let i=t()*Q,a=n<3e4?t()*Q:Math.floor(t()*18)*Q/18+.004*t()+i*1.8,o=n<3e4?.48+.08*t():.58;e.push(i,a,o),r.push(t(),t(),t())}let i=new k;i.setAttribute(`position`,new b(e,3)),i.setAttribute(`seed`,new b(r,3));let a={value:0},s={value:0},c=new R({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:n,level:a,band:s},vertexShader:`attribute vec3 seed;uniform float time,level,band;varying vec3 hue;
       void main(){
       float a=position.x,b=position.y,r=position.z;
       float beat=level*.65+.12*band;
       float R=1.48+sin(4.*a+time*.6)*(.22+beat)+cos(3.*a-2.*b-time*.26)*.14;
       vec3 p=vec3(cos(a)*(R+r*cos(b)),r*sin(b)+(.7+beat)*cos(a*3.+time*.52),sin(a)*(R+r*cos(b)));
       p+=normalize(p)*sin(a*24.+b*8.+time)*band*.25;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       gl_PointSize=1.3+seed.y*1.65+2.8*beat;
       hue=.56+.43*cos(a+b*.22+vec3(.0,2.,4.)+time*.26);
       }`,fragmentShader:`varying vec3 hue;void main(){gl_FragColor=vec4(hue,.89*exp(-12.*pow(length(gl_PointCoord-.5),2.)));}`}),l=new z(i,c);return o.add(l),l.frustumCulled=!1,{points:l,level:a,band:s}}let y=!1,S;function C(){o.visible=!1,S?.hide(),d.visible=!1,c.visible=!1;let{earth:e,moon:n,sun:i}=t.nodes;for(let t of[e,n,i])t.root.scale.setScalar(t.b.r),t.restore&&(t.pos.copy(t.restore),delete t.restore);t.nodes.earth.bin?.umbra(null),t.group.visible=!0,t.galaxy.visible=!1,g&&(g.points.visible=!1),r.hint(``),r.shutter(0)}function w(e){for(let n of Object.values(t.nodes))n.root.visible=e.includes(n.b.id)}function T(e,n,r){let i=t.nodes[e];i.restore||=i.pos.clone(),i.pos.copy(n),i.root.scale.setScalar(r)}function E(e,i,a,s,l,u,p){let m=t.nodes[s],y=m.b.r,b=m.pos,x=n.value,C=innerWidth<innerHeight,E=C?1.6:1;if(o.visible=!0,e===`aurora`)return w([`earth`]),S??=$t(o,n),m.bin?.update(x,u,Z(-.43,-.98,.06).normalize(),1),S.draw(b,y,i);if(e===`rings`){let e=t.pass(i);if(e)return w([`saturn`,`titan`]),an(e.position.clone().multiplyScalar(y).add(b),e.target.clone().multiplyScalar(y).add(b),58,e.up)}if(e===`sound`)return w([]),g??=v(),g.points.visible=!0,g.points.rotation.set(.54+p.y*.34,x*.17+p.x,.18),g.level.value=l.reduced?0:r.energy(),g.band.value=l.reduced?0:r.energy(!0),an(Z(0,0,6.2*E),Z(0,0,0),48);if(e===`eclipse`||e===`shadow`){if(w([`earth`,`sun`,`moon`]),T(`sun`,Z(0,0,-18),2.42),T(`moon`,Z((i-.5)*4.78,.015,-3),.55),T(`earth`,Z(0,0,1.9),.9),e===`shadow`){let e=t.nodes.earth.bin;e?.update(x,u,Z(0,0,-1),1);let n=(i-.5)*2.86;return e?.umbra(Z(Math.sin(n),.12,-Math.cos(n)).normalize()),an(Z(.36+.6*i,.59,-.94),Z(0,.03,1.9),44)}return t.nodes.earth.root.visible=!1,t.nodes.moon.bin?.update(x,u,Z(0,0,-1),1),an(Z(0,0,.98),Z(0,0,-18),C?43:30)}if(e===`earthrise`){w([`earth`,`moon`]),T(`earth`,Z(.31,1.67,-11),1.35),T(`moon`,Z(0,-2.6,0),3.07),m.bin?.update(x,u,Z(-.78,.21,.32).normalize(),1);let e=3.62+i*.59;return an(Z(-.72+i*1.15,-.45+2.13*tn(i),e),Z(0,1.14,-5),C?50:33)}if(e===`scale`){if(_(),h?.pose(0,0,x),i<.45){w([]),d.visible=!0;let e=en(i/.45),t=4.2*1040**tn(e),n=.074+1.1*e,a=2.15+1.94*tn(e*1.15);r.hint(e<.32?`01 / Human scale`:e<.65?`02 / The riverbank`:`03 / Central London · © OpenStreetMap contributors`),r.shutter(tn((i-.407)/.043));let o=f.clone().add(Z(0,.89,0));return{...an(o.clone().add(Z(Math.sin(a)*t*Math.cos(n),Math.sin(n)*t,Math.cos(a)*t*Math.cos(n))),o,49),city:!0}}d.visible=!1,r.shutter(1-tn((i-.45)/.04));let e=1.78+tn((i-.45)/.365)**2*57,n=t.nodes.earth.bin;if(n&&i<.68){let e=tn((i-.515)/.165);n.group.rotation.set(nn(.898,.35,e),nn(-Math.PI/2,-1.3+x*.019,e),.12*e),n.illuminate(Z(-.3,.66,.78).normalize())}let a=t.nodes.earth.pos.clone();if(i<.65&&w([`earth`,`moon`]),i>.77){let e=tn((i-.77)/.23);return t.galaxy.visible=!0,t.galaxy.children[0].material.opacity=.7*e,t.galaxy.children[1].material.opacity=e,t.group.scale.setScalar(1-e*.999),an(Z(0,28+e*117,50+e*95),Z(0,0,0),52)}r.hint(i<.549?`04 / Across a continent`:i<.69?`05 / Earth and Moon`:`06 / Solar neighbourhood`);let o=a.multiplyScalar(1-tn((i-.56)/.225));return an(o.clone().add(Z(0,e*.48*tn((i-.51)/.15),e)),o,50)}if(fe[e]&&m.bin?.pointAt){let n=fe[e];t.mode(s,`site`);let r=m.bin.pointAt(n[1],n[2],1).normalize(),a=b.clone().addScaledVector(r,y*1.013),o=rn.clone().addScaledVector(r,-r.y).normalize(),l=Z().crossVectors(r,o),d=a.clone().addScaledVector(r,y*(.86-.65*tn(i))).addScaledVector(l,y*(1-tn(i))*.4).addScaledVector(o,-y*.09);return c.position.copy(a),c.visible=!0,c.quaternion.setFromUnitVectors(Z(0,0,1),r),c.scale.setScalar(y*(.74+.1*Math.cos(2*x))),m.bin.update(x,u,r.clone().addScaledVector(o,.92).normalize(),1),an(d,a,44,o)}if(e===`storm`&&m.bin?.pointAt){let e=m.bin.pointAt(...s===`jupiter`?[-21,-47]:[-19,14],1).normalize(),t=rn.clone().addScaledVector(e,-e.y).normalize(),n=Z().crossVectors(e,t),r=tn(i),a=Math.sin(r*Math.PI),o=b.clone().addScaledVector(e,y*(3.1-1.8*a)).addScaledVector(n,y*(.61-1.22*r));return m.bin.update(x,u,e.clone().addScaledVector(t,.5).normalize(),1),an(o,b.clone().addScaledVector(e,y*.9),45,t)}if([`skim`,`flare`,`storm`,`surface`,`pole`].includes(e)){let t=tn(i),n=e===`skim`||e===`storm`,r=e===`pole`?t*2.18:Math.sin(t*Math.PI)*.17-.13,a=(e===`storm`?-.76:-.92)+t*(e===`pole`?.56:1.92),o=(3.66-(3.66-(e===`flare`?1.74:n?1.19:1.64))*Math.max(0,Math.sin(i*3.14159))**.76)*y,s=Z(Math.sin(a)*Math.cos(r),Math.sin(r),Math.cos(a)*Math.cos(r)),c=Z(-Math.sin(r)*Math.sin(a),Math.cos(r),-Math.sin(r)*Math.cos(a));return an(b.clone().addScaledVector(s,o),b.clone().addScaledVector(c,y*(e===`storm`?-.24:.75)*Math.sin(i*3.14)),47,c)}return a}return{reset(){C(),t.group.scale.setScalar(1)},draw(e,n,...i){return e===`scale`&&(t.group.scale.setScalar(1),n>.77&&r.hint(`07 / A spiral galaxy · artistic view`)),E(e,n,...i)},length:e=>s[e]||10,renderCity(e){p?p.draw(e,n.value,!0,performance.now()):i.render(u,e)},dispose(){y=!0,p?.dispose(),ve(u),ve(o)}}}var sn=new F(0,1,0),{clamp:cn,smoothstep:ln,lerp:un}=r;function dn(e,t,n,r,{reverse:i=!1,pitch:a,yaw:o}={}){let s=t.nodes.earth;if(!s||n>=1)return e;let c=cn((n-.52)/.48,0,1),l=ln(c,0,1),{eye:u,center:d,up:f,fov:p}=e,m=1-ln(r,.5,1.25),h=s.b.r,g=s.pos,_=u.length(),v=Math.atan2(u.x,u.z),y=Math.asin(cn(u.y/_,-1,1)),b=i?-1:1,x=(a??y)<0?-1:1,S=g.clone().normalize(),C=g.clone().addScaledVector(S,h*(2.01+m*.89)).addScaledVector(S.clone().cross(sn),-b*h*(.81-.58*m));C.y+=x*h*(1.04+.18*m);let w=Math.atan2(C.x,C.z),T=Math.asin(C.y/C.length()),E=o??v,D=Math.atan2(Math.sin(E-w),Math.cos(E-w))+Math.atan2(Math.sin(v-E),Math.cos(v-E)),O=1-(1-c)**2*(1+1.57*c),k=ln(c,.03,.98),A=C.length()*(_/C.length())**O,ee=Math.sin(Math.PI*l),j=1-ln(Math.abs(y),.08,.31),M=.144*ee+.178*j*ln(c,.18,.69)*(1-ln(c,.76,1)),te=cn(un(T,y,k)+x*M,-1.55,1.55),N=w+D*ln(c,.08,.94)+b*.23*ee,P=new F().setFromSphericalCoords(A,Math.PI*.5-te,N);P.lerp(u,ln(c,.934,1));let ne=g.clone().multiplyScalar(.888).lerp(d,ln(c,.01,.68)),I=sn.clone().lerp(f,ln(c,.37,1)).normalize();return I.applyAxisAngle(P.clone().sub(ne).normalize(),b*(-.23*(1-l)+.36*ee)),{eye:P,center:ne,up:I,fov:un(62+m*4,p,l)+4*ee}}var fn=`
uniform vec4 paths[3]; // current angle, radius, body size, signed angle to end
uniform float echo, anchor, clock, bend, show;
attribute float rank;
varying vec2 uvTrace;
varying vec4 light;
varying float kind;
void main(){
  int key=int(position.z+.5);
  vec4 track=paths[key];
  bool pin=key==2;
  bool line=rank<0.;
  float t=line?position.x:rank;
  float angle=track.x+track.w*t;
  vec2 horizontal=vec2(cos(angle),sin(angle));
  vec3 p=vec3(horizontal.x,0.,horizontal.y)*track.y;
  vec4 eye=modelViewMatrix*vec4(p,1.);
  vec3 hue=key==0?vec3(.32,.87,1.):key==1?vec3(1.,.78,.51):vec3(1.,.85,.48);
  float energy=(pin?anchor:echo)*show;
  if(line){
    // Expand projected splines across the screen-normal of their tangent.
    // This retains thread weight as the camera crosses the orbital plane.
    vec2 d=normalize((modelViewMatrix*vec4(-horizontal.y,0.,horizontal.x,0.)).xy+vec2(.00001));
    eye.xy+=vec2(d.y,-d.x)*(.177*position.y);
    energy*=pin?.56:(1.-t)*.67;
    uvTrace=position.xy;
    kind=-1.;
  }else{
    float radius=pin?1.72:1.04-.24*t;
    eye.xy+=position.xy*track.z*radius;
    if(!pin)energy*=.84-.52*t;
    uvTrace=position.xy;
    kind=pin?1.:0.;
  }
  light=vec4(hue,energy);
  gl_Position=projectionMatrix*eye;
}`,pn=`
uniform float clock,bend;
varying vec2 uvTrace;
varying vec4 light;
varying float kind;
float bell(float x){return exp(-x*x);}
void main(){
  float ink;
  if(kind<-.5){
    float y=abs(uvTrace.y);
    float t=uvTrace.x;
    float core=bell(7.*y);
    float current=bell(12.*(fract(t+.19*clock)-.5));
    ink=(core+.24*bell(1.9*y))*(.69+current*(.84+.48*bend));
  }else{
    float r=length(uvTrace);
    float a=atan(uvTrace.y,uvTrace.x);
    float rim=bell((r-.65)*19.);
    float shine=.56+.44*cos(a-.58);
    ink=rim*shine+.17*bell((r-.61)*5.)+.24*bell(r*8.);
    if(kind>.5){
      float tick=pow(abs(cos(a*2.)),164.);
      float orbit=bell((r-.81)*37.);
      float pulse=.5+.5*sin(clock*2.1);
      ink=.42*rim+bell((r-.65)*47.)+.18*bell((r-.64)*6.);
      ink+=tick*smoothstep(.71,.77,r)*(1.-smoothstep(.84,.93,r));
      ink+=orbit*(.4+.6*pulse)*smoothstep(-.46,.9,cos(a*4.+clock*.56));
      ink+=.32*shine*bell((r-.56)*28.);
    }
  }
  gl_FragColor=vec4(light.rgb*ink*light.a,1.);
}`;function mn(e,t){let r=Array.from({length:3},()=>new n),i={paths:X(r),clock:t.clock,bend:t.bend,anchor:X(),echo:X(),show:X()},a=[],o=[],s=[];for(let e=0;e<3;e++){for(let t=0;t<=128;t++){let n=s.length;a.push(t/128,-1,e,t/128,1,e),s.push(-1,-1),t<128&&o.push(n,n+1,n+2,n+2,n+1,n+3)}for(let t=e===2?4:1;t<=4;t++){let n=s.length;a.push(-1,-1,e,-1,1,e,1,-1,e,1,1,e),s.push(t/4,t/4,t/4,t/4),o.push(n,n+1,n+2,n+2,n+1,n+3)}}let c=new k;c.setAttribute(`position`,new b(a,3)),c.setAttribute(`rank`,new b(s,1)),c.setIndex(o);let u=e(`Orbit memories`,l,c,fn,pn,i);u.renderOrder=1;let d=1,f=null,p;return function(e,t,n,a,o,s,c,l){let m=e.earth.b,h=e[n]?.b,g=a?Math.sign(a):d,_=Number.isFinite(o),v=g!==d||p!==h,y=_&&f!==o;v&&(i.echo.value<=.001||l===1)&&(d=g,p=h,v=!1),y&&(i.anchor.value<=.001||l===1)&&(f=o,y=!1),i.show.value=c;let b=i.echo,x=i.anchor;if(b.value=v?Math.max(0,b.value-l*1.21):b.value+(+!!s-b.value)*l,x.value=y?Math.max(0,x.value-l*1.21):x.value+(+!!_-x.value)*l,u.visible=i.anchor.value>.002||i.echo.value>.002,!u.visible)return;let S=J(m,t);r[0].set(S,m.track,m.r,d*Q/4),p?.period&&p!==m&&!p.parent?r[1].set(J(p,t),p.track,p.r,d*Q/4):r[1].set(0,0,0,0);let C=(t-(f??t))/he(m);r[2].set(S,m.track,m.r,C%1*Q)}}var hn=`
uniform float clock,drift,bend,polarity,crest,visibility,style,glow;
uniform vec4 wells[MASS_COUNT],discs[MASS_COUNT];
// Preserve the projected limb of each planet even where a transparent
// fold or a loose fibre passes between that body and the camera.
float clearance(vec3 view){
  vec2 direction=view.xy/max(.001,-view.z);
  float closest=6.;
  for(int i=0;i<MASS_COUNT;i++){
    vec4 b=discs[i];
    vec2 delta=b.xy+b.z*direction;
    if(b.z<0.)closest=min(closest,dot(delta,delta)/(b.w*b.w));
  }
  return .07+.93*smoothstep(.73,3.8,closest);
}
const float tau=6.283185307;
float sq(float x){return x*x;}
float hash(float x){return fract(sin(x*191.341)*8724.54);}
mat2 rotor(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 lapse(vec2 sheet,float loft,out float pressure){
  float radius=length(sheet);
  float sun=1./(1.+sq(radius*.12));
  pressure=sun;
  float pulse=radius*.40-clock*.43+drift*1.36;
  float wave=sin(pulse)*(.8+sin(radius*.135+clock*.59)*.55);
  float swell=exp(-sq((radius-crest*48.)*.18))*bend*sin(3.14159265*crest);
  sheet=rotor(sun*(.70+.44*bend)+wave*.01+polarity*bend*.20+swell*.17)*sheet;
  vec2 shear=vec2(0.);
  for(int i=0;i<MASS_COUNT;i++){
     vec4 b=wells[i];
     vec2 d=b.xy-sheet;
     float field=b.w/(1.+dot(d,d)*b.z);
     pressure+=field;
     shear+=d*field*.41;
  }
  sheet+=shear;
  float y=-2.25-sun*(3.7+5.4*bend)-(pressure-sun)*(2.7+1.23*bend)+wave*(.16+.72*bend)+swell*2.4;
  return vec3(sheet.x,y+loft,sheet.y);
}
vec3 lace(vec3 uv,out float pressure){
  float t=uv.x,u=uv.y,k=uv.z;
  float a=tau*.25*k-1.52;
  float r=2.3+pow(max(.00001,t),1.29)*64.;
  float wave=.13*clock+1.2*k;
  float turn=.168*clock+drift*.15+1.92*k;
  float curl=sin(t*11.81+1.7*u+wave)+.34*cos(t*19.+2.9*u-turn);
  float theta=a+2.44*log(r*.189+.075)+.49*u+.093*curl+.115*cos(t*5.7-wave)+.10*sin(turn);
  float seam=sin(12.*t-2.9*u+turn);
  float rise=.46*cos(t*10.+k*2.+turn*.32)+.52*curl+.31*seam+.41*u;
  float edge=.5-.5*sin(theta);
  float loft=smoothstep(2.,32.,r)*mix(5.2,15.9,edge)*rise;
  loft+=u*(1.25+2.6*cos(t*9.+wave))*smoothstep(3.,24.,r);
  vec2 sheet=vec2(cos(theta),sin(theta))*r;
  return lapse(sheet,loft,pressure);
}
vec3 spectrum(float warm){
  vec3 cyan=mix(vec3(.22,.56,1.),vec3(.31,.77,.86),warm);
  vec3 amber=vec3(1.,.69,.37);
  float hue=smoothstep(.22,1.33,warm+.39*polarity);
  vec3 col=mix(cyan,amber,hue);
  return mix(col,vec3(.81,.935,1.),.14+smoothstep(.42,.71,warm)*(1.-smoothstep(.72,.89,warm))*.42);
}
`,gn=`
float thread(float f,float width){
  float g= max(.0002,fwidth(f));
  float d= abs(fract(f-.5)-.5);
  return (1.-smoothstep(.0,width+g*.6,d))*min(1.,width*2./g)*(1.-smoothstep(.52,.98,g));
}
float beat(float x){
  float r=abs(fract(x)-.5);
  return exp(-r*r*175.)+.8*exp(-r*r*2350.);
}
`,_n=hn+`
varying vec3 weave,view;
varying float lift;
varying float pressure;
void main(){
  weave=position;
  vec3 q=lace(position,pressure);
  vec4 s=modelViewMatrix*vec4(q,1.);
  view=s.xyz;
  lift=clearance(view);
  gl_Position=projectionMatrix*s;
}`,vn=hn+gn+`
varying vec3 weave,view;
varying float lift;
varying float pressure;
void main(){
  float t=weave.x,u=weave.y,k=weave.z;
  float a=u*.5+.5;
  float seed=k*1.484;
  float fade=smoothstep(.095,.285,t)*(1.-smoothstep(.65,1.,t))*smoothstep(4.,26.,-view.z);
  fade*=smoothstep(0.,.14,a)*(1.-smoothstep(.67,1.,a));
  vec3 n=normalize(cross(dFdx(view),dFdy(view)));
  float facing=max(.02,abs(dot(n,normalize(view))));
  float sheen=pow(1.-facing,3.);
  float crosslight=sin(13.*t+seed+1.4*a+clock*.18);
  float grain=a+.012*sin(15.*t+seed+clock*.23)+.004*cos(22.*t+13.*a-clock*.29);
  float pulse=beat(t*2.4-.04*clock+.11*drift+.09*a+seed);
  float dye=.54+.33*cos(grain*15.+t*7.+k)+.12*crosslight;
  vec3 col=spectrum(dye);
  float fine=thread(grain*74.,.092),broad=thread(grain*9.,.023);
  float tracer=thread(grain*117.+t*.84,.09);
  float under=thread(t*95.+a*.88,.036);
  float flare=.36+.64*sq(sin(grain*17.+3.7*t+.12*clock));
  float crossing=thread(grain*11.,.058)*thread(t*53.,.09);
  float flux=.25+.28*crosslight*crosslight+.29*pulse+.17*bend+min(pressure,1.)*.24;
  float body= (.058+.092*sheen+.14*fine+.075*tracer+.035*under)*flare;
  body+=.12*broad*(.27+flare)+.45*crossing;
  body+=.28*thread(grain*3.+.51,.008)*(.3+flare);
  body+=.12*exp(-sq((a-.55)*24.))*flare;
  float mercury=.5+hash(floor(a*79.)+k*41.)*.46;
  vec3 radiance=mix(col,vec3(.8,.95,1.),.31*sheen+.15*pulse)*flux*body*mercury;
  radiance+=col*sheen*.072;
  gl_FragColor=vec4(radiance*visibility*fade*glow*lift,1.);
}`,yn=hn+`
attribute float phase;
varying vec3 light;
void main(){
 float u=position.y,t=fract(position.x-.064*drift-.002*clock);
 float k=position.z;
 float press;
 float gauss=(hash(phase*1223.)-.5)*(hash(phase*291.)-.5);
 float taper=min(1.,t*5.);
 vec3 q=lace(vec3(t,u,k),press);
 float d=pow(phase,6.);
 q+=vec3(gauss,sin(phase*882.)*.7,cos(phase*1839.))*(.1+3.5*d)*taper;
 vec4 p=modelViewMatrix*vec4(q,1.);
 gl_Position=projectionMatrix*p;
 float size=clamp(76./max(8.,-p.z),.4,2.2);
 float flicker=.54+.46*sin(clock*.74+48.*u+phase*71.);
 float fade=smoothstep(.12,.32,t)*(1.-smoothstep(.66,.97,t))*smoothstep(4.,20.,-p.z);
 fade*=clearance(p.xyz);
 float beacon=pow(phase,112.);
 light=spectrum(.54+.42*cos(u*7.+k+t*7.7)+.15*phase)*visibility*fade*(.12+flicker*.44+beacon*.98)*(.41+.26*bend);
 gl_PointSize=(1.5+1.3*d+5.1*beacon)*size;
}`,bn=`
varying vec3 light;
void main(){
 vec2 p=gl_PointCoord-.5;
 float d=dot(p,p);
 gl_FragColor=vec4(light*(.8*exp(-d*23.)+.48*exp(-d*6.7))*(1.-smoothstep(.14,.25,d)),1.);
}`,xn=hn+`
varying vec2 base;
varying vec3 view;
varying float pressure;
void main(){
 base=position.xy;
 vec3 p=lapse(base,.0,pressure);
 vec4 s=modelViewMatrix*vec4(p,1.);view=s.xyz;gl_Position=projectionMatrix*s;
}`,Sn=hn+gn+`
varying vec2 base;
varying vec3 view;
varying float pressure;
void main(){
  float r=length(base);
  float wind=drift*.67+clock*.15;
  float fade=1.-smoothstep(31.,57.,r);
  fade*=smoothstep(4.,26.,-view.z);
  vec2 uv=base*.334;
  float x=thread(uv.x,.013),y=thread(uv.y,.013);
  float grid=max(x,y),knot=thread(uv.x,.06)*thread(uv.y,.059);
  float detail=max(thread(uv.x*4.,.013),thread(uv.y*4.,.013));
  float wave=beat(.048*r+.1*wind);
  float edge=smoothstep(.37,.87,pressure);
  vec3 col=spectrum(.29+edge*.53+.06*wave);
  float ink=.19*grid+.08*detail+.56*knot+.012+.045*wave*grid;
  float glowline=thread((r+wind*.41)*.119,.0038)*wave*.33;
  vec3 light=col*ink*(.56+wave*.26+pressure*.61+bend*.27)+vec3(.9,.93,.88)*glowline;
  gl_FragColor=vec4(visibility*fade*light*mix(.23,1.45,style),1.);
}`,Cn=_e.filter(e=>e.period);function wn(e,t){let n=[],r=[];for(let i=0;i<4;i++){let a=n.length/3;for(let o=0;o<=t;o++)for(let s=0;s<=e;s++)if(n.push(s/e,2*o/t-1,i),s<e&&o<t){let t=a+o*(e+1)+s;r.push(t,t+1,t+e+1,t+e+1,t+1,t+e+2)}}let i=new k;return i.setAttribute(`position`,new b(n,3)),i.setIndex(r),i}function Tn(e){let t=Y(1783),n=new Float32Array(3*e),r=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=t(),n[i*3+1]=(t()+t()-1)*1.05,n[i*3+2]=Math.floor(4*t()),r[i]=t();let i=new k;return i.setAttribute(`position`,new B(n,3)),i.setAttribute(`phase`,new B(r,1)),i}function En(e,t={}){let r=new a;r.name=`Fabric of Time`,r.visible=!1,e.add(r);let i={clock:X(),drift:X(),bend:X(),polarity:X(),crest:X(),visibility:X(),style:X(),glow:X(2.4),discs:X(Cn.map(()=>new n(0,0,-1,1e-4))),wells:X(Cn.map(e=>new n(0,0,1/(e.r*1.2+1)**2,.32+e.r*.4)))};function o(e,t,n,i,a,o){let s=new t(n,new R({name:e,defines:{MASS_COUNT:Cn.length},uniforms:o,vertexShader:i,fragmentShader:a,transparent:!0,side:2,depthWrite:!1,depthTest:!0,blending:2,forceSinglePass:!0}));return s.frustumCulled=!1,s.renderOrder=-3,r.add(s),s}let s={...i,visibility:X()},c=t.quality===`performance`||t.reduced||t.fx===`off`,u={...i,visibility:X()},d=o(`World lines`,l,new V(116,116,c?112:180,c?112:180),xn,Sn,u),f=o(`Tidal silk`,l,wn(c?110:168,c?24:46),_n,vn,s),p=o(`Airborne fibres`,z,Tn(c?15e3:36e3),yn,bn,s),m=mn(o,i),h=0,g=0,_=!0,v=1;function y({visible:e,dt:n=.016,days:a=0,velocity:o=0,force:c=0,direction:l=0,phase:y=0,nodes:b,camera:x,subject:S,mode:C=`silk`,echo:w=!0,anchor:T=null,low:E=!1}){if(!_)return;if(r.visible=!!e,!e){h=g=0,i.visibility.value=i.bend.value=0;return}let D=t.reduced||t.fx===`off`,O=D?1:1-Math.exp(-Math.min(.07,n)*5.6),k=i;h||(v=+!E,k.style.value=+(C===`geometry`)),h+=(1-h)*O,m(b,a,S,l||o,T,w,h,O);let A=C===`bare`||t.fx===`off`?0:1;k.visibility.value+=(A-k.visibility.value)*O,k.style.value+=(+(C===`geometry`)-k.style.value)*O,s.visibility.value=k.visibility.value*(1-k.style.value),D||(k.clock.value+=Math.min(.07,n)),k.bend.value+=((D?0:c)-k.bend.value)*O,k.polarity.value+=((l||Math.sign(o))-k.polarity.value)*O,g+=(Math.tanh(o/78)*1.65-g)*O,D||(k.drift.value+=g*Math.min(.07,n)),k.crest.value=y,v+=(+!E-v)*O,u.visibility.value=k.visibility.value*Math.max(v,k.style.value);for(let e=0;e<Cn.length;e++){let t=b[Cn[e].id].pos,n=k.wells.value[e];if(n.x=t.x,n.y=t.z,x){let n=k.discs.value[e].set(t.x,t.y,t.z,1).applyMatrix4(x.matrixWorldInverse);n.w=Cn[e].r}}f.visible=p.visible=s.visibility.value>.002,d.visible=u.visibility.value>.002,p.geometry.setDrawRange(0,9500+Math.round((p.geometry.attributes.position.count-9500)*v))}return{update:y,dispose(){_&&(_=!1,ve(r))}}}var Dn=(e,t)=>3.2+.17*Math.hypot(e.x-t.x,e.z-t.z);function On(e,t,n,r=new F){let i=e[t],a=e.earth,o=Math.max(0,Math.min(1,n));return r.lerpVectors(i.pos,a.pos,o),r.y+=1.08*(i.b.r+(a.b.r-i.b.r)*o)+Dn(i.pos,a.pos)*Math.sin(Math.PI*o),r}var kn=new F(0,1,0),{clamp:An,smoothstep:jn,lerp:Mn}=r,Nn=kn.clone().applyAxisAngle(new F(1,0,0),.378).applyAxisAngle(new F(0,0,1),-.289),Pn=new F,Fn=new F,In=new F,Ln=new F,Rn=new F;function zn(e,t,n,r,i,a=1){let o=t[n],s=t.earth;if(!o||!s||a<=0||o===s)return e;let c=An(r,0,1),l=An(a,0,1),u=Pn.subVectors(s.pos,o.pos).setY(0).length();if(u<1e-5)return e;Pn.multiplyScalar(1/u),Fn.crossVectors(Pn,kn),Fn.dot(s.pos)>0&&Fn.negate();let d=o.b.r,f=s.b.r,p=Math.min(.058,1.35*d/(u+10)),m=Math.min(.042,.81*f/(u+10)),h=c-c*Math.max(0,1-c/p)**2+(1-c)*Math.max(0,1-(1-c)/m)**2,g=1-jn(i,.54,1.25),_=jn(h,0,An(5*d/(u+10),.145,.315)),v=jn(h,1-An(7*f/(u+10),.21,.39),1),y=Math.sin(Math.PI*h),b=On(t,n,h),x=jn(h,.36,.795)*(1-jn(h,.845,1));b.y-=(1.08+.16*g)*d*(1-_)+(1.1+.25*g)*f*v+.77*x,b.addScaledVector(Pn,y*(.44*(1-.55*g)+1.15*jn(h,.48,.8))),In.copy(o.pos).normalize().negate();let S=Math.atan2(In.dot(Pn),In.dot(Fn)),C=n===`mercury`?S+(S>.32?-1.13:1.13):.28+.52*In.dot(Pn),w=-.16-.4*In.copy(s.pos).normalize().dot(Pn),T=jn(h,.015,.53),E=Mn(Mn(C,-1.12-.18*g,T),w,jn(h,.824,1));Rn.copy(Fn).multiplyScalar(Math.cos(E)).addScaledVector(Pn,Math.sin(E));let D=n===`mercury`?.48:n===`venus`?.31:.21;n===`saturn`&&(D=An((.285-Nn.dot(Rn))/Nn.y,.12,.9)),Rn.y=Mn(Mn(D,.32+.17*y,_),.45,v)+.61*x,Rn.normalize();let O=An(1/i,1,2.8),k=n===`saturn`||n===`uranus`,A=d*(k?5.52:4.38)*(1+(O-1)*(k?.95:.47)),ee=f*4.09*(1+.51*(O-1)),j=(1+.48*y*jn(h,.48,.77)+.32*jn(h,.8,.912)*(1-jn(h,.912,1)))*Mn(Mn(A,(4.35+.053*u)*(1+.32*g),_),ee,v),M=Mn(Mn(42,52,_),44,v)+g*2,te=Mn(-.105,.084,h)+.105*Math.sin(h*Math.PI*2),N=kn.clone().applyAxisAngle(Rn,te),P=Rn.clone().multiplyScalar(j).add(b);if(l<1){Ln.subVectors(e.eye,e.center);let t=Ln.length(),n=Math.atan2(Ln.x,Ln.z),r=Math.atan2(Rn.x,Rn.z)-n,i=n+l*Math.atan2(Math.sin(r),Math.cos(r)),a=Mn(Math.asin(An(Ln.y/t,-1,1)),Math.asin(Rn.y),l)+.2*Math.sin(Math.PI*l);b.lerpVectors(e.center,b,l),P.setFromSphericalCoords(t*(j/t)**l,Math.PI*.5-a,i).add(b),N.lerpVectors(e.up,N,l).normalize()}let ne=P.x-b.x,F=P.z-b.z,I=ne*ne+F*F||1;for(let e in t){let{pos:r,b:i}=t[e],a=r.x-b.x,o=r.z-b.z,s=e===n||e===`earth`?1:An((ne*a+F*o)/I,.34,1),c=i.r*2.26,u=1-((a-s*ne)**2+(o-s*F)**2)/(c*c);if(u<=0)continue;let d=(i.r*1.85*u**2-b.y*(1-s))/s-P.y,f=i.r*.45,p=Math.max(0,d)+Math.max(0,f-Math.abs(d))**2/(4*f);P.y+=p*jn(l,0,.2)*jn(u,0,.18)}return{eye:P,center:b,up:N,fov:Mn(e.fov,M,l)}}var Bn=`
uniform vec3 src,dst;
uniform vec2 radii;
uniform float loft,span,head,fade,age,flow,sideway,flight;
const float pi=3.141592654;
const float tau=6.283185307;
float bell(float x){return exp(-x*x);}

vec3 fire(float t){
  vec3 gold=vec3(1.,.558,.211);
  vec3 ice=vec3(.166,.721,1.);
  return mix(mix(gold,ice,smoothstep(.2,.8,t)),vec3(.83,.91,1.),.17+.31*bell(4.*(t-.51)));
}
vec3 route(float t){return mix(src,dst,t)+vec3(0.,loft*sin(pi*t),0.);}
mat3 axes(float t){
  vec3 tangent=normalize(dst-src+vec3(0.,pi*loft*cos(pi*t),0.));
  vec3 crosswise=normalize(cross(tangent,vec3(0.,1.,0.)));
  return mat3(crosswise,cross(crosswise,tangent),tangent);
}
// The front narrows where the light meets either atmosphere.
float cone(float t){return .11+.89*smoothstep(0.,2.84,span*min(t,1.-t));}
float wake(float t){
  float q=(head-t)*span*sideway;
  float factor=.11+.41*smoothstep(-1.37,.02,q)+.37*bell(q*.27)+.19*bell(q*.90);
  return factor*(.49+.51*smoothstep(.05,.39,abs(t-head)*span));
}
vec3 strand(float t,float u,float k){
  float s=span*t;
  float hook=(t-head)*span;
  float eddy=sin(.87*s-.91*age+.64*k+u*.66);
  float pitch=.78*s+1.945*k+.45*age+.58*eddy+.83*u;
  float a=pitch+.37*sin(2.14*s+k*.68-flow)+.12*sin(3.77*s-.72*age);
  float swell=.74+.26*sin(s*1.62-flow*1.49+k*.54+u*.71);
  float packet=(1.-bell(hook*2.86))*(.52+.74*bell(hook*.31))+.043;
  float reach=(.18+.059*k)*swell*packet*cone(t);
  float r=reach*(1.+u*.29+.21*eddy);
  float flutter=.10*u+.22*sin(s*.44+u*.9+k*8.-age*.32);
  return route(t)+axes(t)*vec3(r*cos(a),r*sin(a),reach*flutter);
}
`,Vn=Bn+`
varying vec3 st;
varying vec4 link;
void main(){
  float t=position.x,u=position.y,k=position.z;
  vec3 v=strand(t,u,k);
  float s=t*span;
  vec3 tint=mix(fire(t),mix(vec3(.56,.83,1.),vec3(1.,.69,.49),step(.44,fract(k*.618))),.41);
  float power=.68+.32*cos(1.55*s-k*.88+age+3.*u);
  vec4 eye=modelViewMatrix*vec4(v,1.);
  float energy=wake(t)*fade*power*smoothstep(.32,1.6,-eye.z);
  st=position;link=vec4(tint,energy);
  gl_Position=projectionMatrix*eye;
}`,Hn=Bn+`
varying vec3 st;
varying vec4 link;
float wire(float x,float w){
  float px=max(.0001,fwidth(x));
  float d=abs(fract(x-.5)-.5);
  return (1.-smoothstep(0.,w+.61*px,d))*min(1.,w*1.92/px)*(1.-smoothstep(.48,.97,px));
}
void main(){
  float x=st.x*span,u=st.y,k=st.z;
  float y=u+.024*sin(3.8*x+7.*u-.71*age+k);
  float weft=.5+.5*cos(x*2.-age*.92+k*.65+u*6.);
  float spark=bell(8.*(fract(x*.32-flow*.48+k*.55)-.5));
  float wisps=wire(y*17.35,.066)*.21+wire(y*4.84,.04)*.29;
  float glint=bell(24.*(y-.22*sin(1.74*x+age+k)))*(.38+.56*spark);
  float body=.047+.084*weft+.17*glint+wisps+.24*wire(y*1.84,.021);
  float edge=1.-smoothstep(.49,1.,abs(u));
  float intensity=body*link.a*edge*(.86+spark*.67);
  gl_FragColor=vec4(mix(link.rgb,vec3(1.),glint*.6)*intensity,1.);
}`,Un=Bn+`
varying vec2 uvRay;
varying vec4 glow;
void main(){
  float t=clamp(position.x,0.,1.);
  vec3 x=route(t);
  // Bridge each elevated photon position to the actual planetary limb.
  x.y-=abs(t-position.x)*mix(radii.x,radii.y,t)*.086;
  vec4 eye=modelViewMatrix*vec4(x,1.);
  vec2 d=normalize((modelViewMatrix*vec4(axes(t)[2],0.)).xy+vec2(.0001));
  eye.xy+=vec2(-d.y,d.x)*position.y*max(.27,-eye.z*.014);
  uvRay=vec2(t,position.y);
  glow=vec4(fire(t),fade*smoothstep(.12,.76,-eye.z)*(.10+.84*wake(t)));
  gl_Position=projectionMatrix*eye;
}`,Wn=Bn+`
varying vec2 uvRay;
varying vec4 glow;
void main(){
  float t=uvRay.x;
  float y=abs(uvRay.y),w=max(.028,fwidth(uvRay.y)*.72);
  float flash=bell(9.*(fract(t*span*.19-flow*.33)-.5));
  float axis=bell(y/w)*(.64+.55*flash);
  float mist=.19*bell(y*5.)+.077*bell(y*2.2);
  gl_FragColor=vec4((glow.rgb*mist+mix(glow.rgb,vec3(1.),.56)*axis)*glow.a,1.);
}`,Gn=Bn+`
attribute float seed;
varying vec3 radiance;
void main(){
  float h=seed;
  float t=fract(position.x+1.81*flow/span);
  float loose=pow(h,5.);
  float behind=fract(position.x+flow*.09);
  bool local=fract(h*125.)<.41;
  if(local){
    float q=(behind*behind*4.7-.23)*sideway;
    float tail=head>.5?-1.:1.;
    t=head-q/span;
    if(t<0.||t>1.)t=head+tail*abs(q)*.74/span;
    t=clamp(t,0.,1.);
  }
  vec3 v=strand(t,position.y,position.z);
  vec3 variance=vec3(sin(h*399.45),cos(h*1104.93),sin(h*140.31));
  v+=variance*(.018+1.19*loose)*(.10+.90*cone(t));
  float distanceToCore=abs(head-t)*span;
  float plasma=bell(distanceToCore*.6);
  float shimmer=.42+.58*pow(.5+.5*cos(age*3.39+seed*359.),3.);
  float firefly=pow(fract(h*718.),41.);
  float fadeEnds=smoothstep(.0,.38,min(t,1.-t)*span);
  vec4 eye=modelViewMatrix*vec4(v,1.);
  float brilliance=(.22+.62*firefly)*shimmer*fadeEnds*smoothstep(.4,1.4,-eye.z);
  float size=clamp(8./max(.2,-eye.z),.58,1.48);
  gl_PointSize=size*(1.44+loose+.62*plasma+firefly*3.9);
  radiance=mix(fire(t),vec3(.88,.91,1.),.42*plasma)*brilliance*fade*(.13+1.23*wake(t));
  if(local)radiance*=.47*(.24+.76*sin(pi*behind))*(.16+.84*abs(sideway));
  gl_Position=projectionMatrix*eye;
}`,Kn=`
varying vec3 radiance;
void main(){
  vec2 c=gl_PointCoord-.5;
  float r=dot(c,c);
  gl_FragColor=vec4(radiance*(.81*exp(-r*31.)+.28*exp(-r*9.))*(1.-smoothstep(.16,.25,r)),1.);
}`,qn=Bn+`
varying vec3 uvShell;
varying vec4 signalTint;
void main(){
  float a=tau*position.x,t=.5+.5*position.y,k=position.z;
  float phi=t*1.42;
  vec3 normalDir=vec3(cos(a)*sin(phi),cos(phi),sin(a)*sin(phi));
  float r=mix(radii.x,radii.y,k);
  float delay=(k==0.?head:1.-head)*span;
  vec3 center=mix(src,dst,k)-vec3(0.,r*1.08,0.);
  vec3 v=center+normalDir*r*(1.012+.002*sin(48.*phi-age*2.1));
  float intensity=.24*bell(delay*.20)+.76*bell(delay*.43);
  float facing=dot(normalDir,normalize(cameraPosition-v));
  signalTint=vec4(fire(k),fade*intensity*smoothstep(-.015,.1,facing));
  uvShell=vec3(a,t,k);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`,Jn=Bn+`
varying vec3 uvShell;
varying vec4 signalTint;
void main(){
  float a=uvShell.x,t=uvShell.y;
  float ripple=t*4.2-.41*age;
  float stripe=fract(ripple+.022*sin(a*9.+t*5.-age*.5)+.01*cos(21.*a-3.*age));
  float pulse=bell((stripe-.5)*7.)*.14+bell((stripe-.5)*32.)*.47;
  float gleam=.4+.6*pow(.5+.5*cos(a*6.+t*9.-age),2.);
  float power=bell(t*5.)*.46+(.021+gleam*pulse)*(1.-smoothstep(.02,.92,t));
  gl_FragColor=vec4(signalTint.rgb*signalTint.a*power,1.);
}`,Yn=Bn+`
varying vec3 harmonic;
varying vec4 waveform;
void main(){
  float a=position.x*tau,w=position.y,k=position.z;
  float q=fract(.36*age+k/4.);
  float d=q*(1.83+flight*.96);
  float s=sideway*(k==1.?-.37:1.);
  float taper=cone(head);
  float r=(.075+1.47*pow(q,.84))*(.24+.76*taper);
  float twist=a-1.6*q+.44*age;
  float shimmer=.034*sin(a*5.+age*1.24)+.009*cos(a*13.-age*2.1)+.055*cos(a*2.+age);
  r*=1.+w*.38+shimmer;
  float t=clamp(head-s*d/span,0.,1.);
  float fromTip=abs(t-head)*span/max(.01,d);
  float wave=cos(2.*twist+q);
  vec3 ray=vec3(cos(a)*r,sin(a)*r,s*(.44*w+.19*wave)*q);
  vec3 v=route(t)+axes(t)*ray;
  harmonic=vec3(twist,w,q);
  float energy=fade*bell(q*1.25)*smoothstep(.0,.15,q)*(1.-smoothstep(.64,1.,q))*fromTip*(1.21+.47*flight);
  waveform=vec4(mix(fire(head),vec3(.79,.91,1.),.36),energy);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`,Xn=Bn+`
varying vec3 harmonic;
varying vec4 waveform;
void main(){
  float a=harmonic.x,w=harmonic.y,q=harmonic.z;
  float crest=w+.08*cos(4.*a+age)+.023*sin(13.*a-2.*age);
  float spark=.16+pow(.5+.5*cos(a*3.+q*4.+.41*age),2.)*.95;
  float fine=bell(44.*crest)*.85+bell(8.*crest)*.26+bell(2.7*crest)*.14;
  float secondary=bell(53.*(crest-.24))*.34+bell(55.*(crest-.345))*.12;
  gl_FragColor=vec4(waveform.rgb*waveform.a*spark*(fine+secondary),1.);
}`,Zn=Bn+`
varying vec2 uvLight;
void main(){
  vec4 eye=modelViewMatrix*vec4(route(head),1.);
  vec2 tangent=normalize((modelViewMatrix*vec4(axes(head)[2],0.)).xy+vec2(.00001));
  uvLight=position.xy;
  float reach=(1.14+.17*flight)*clamp(-eye.z*.24,.48,1.25);
  eye.xy+=mat2(tangent,vec2(-tangent.y,tangent.x))*position.xy*reach;
  gl_Position=projectionMatrix*eye;
}`,Qn=Bn+`
varying vec2 uvLight;
void main(){
  vec2 v=uvLight;
  float r=length(v);
  float a=atan(v.y,v.x+.000001);
  float rays=pow(.5+.5*sin(a*9.+age*.65),3.)*.12+.04*sin(28.*a+age);
  float caustic=.123+.008*sin(4.*a+age*2.3)+.011*cos(2.*a-age*.64);
  float glint=bell((r-caustic)*94.)+.56*bell((r-caustic)*44.);
  float ring=glint*(.55+.45*cos(a*5.-1.7*age));
  float flare=bell(279.*v.y)*bell(1.94*v.x)*.54+.14*bell(42.*v.y)*bell(3.2*v.x);
  float spike=bell((v.x+.36*v.y)*143.)*bell(v.y*6.7)*.29;
  float heart=bell(r*23.)*2.47+bell(r*12.)*.47+bell(r*6.9)*.23;
  vec3 lum=fire(head);
  vec3 light=mix(lum,vec3(.98,.98,1.),.68)*heart;
  light+=lum*(.54*ring+.14*bell(r*2.83)*(1.+rays)+.043*bell(r*1.8));
  light+=mix(vec3(.58,.85,1.),lum,.39)*(flare+spike);
  gl_FragColor=vec4(light*(1.-smoothstep(.66,.98,r))*fade,1.);
}`;function $n(e,t,n,r=!1){let i=[],a=[];for(let o=0;o<n;o++){let n=i.length/3;for(let s=0;s<=e;s++)for(let c=0;c<=t;c++){let l=r?s===0?-1:s===e?2:(s-1)/(e-2):s/e;if(i.push(l,2*c/t-1,o),s<e&&c<t){let e=n+s*(t+1)+c;a.push(e,e+t+1,e+1,e+1,e+t+1,e+t+2)}}}let o=new k;return o.setAttribute(`position`,new b(i,3)),o.setIndex(a),o}function er(e){let t=new k,n=Y(351),r=new Float32Array(e*3),i=new Float32Array(e);for(let t=0;t<e;t++)r[t*3]=n(),r[t*3+1]=n()*2-1,r[t*3+2]=Math.floor(n()*8),i[t]=n();return t.setAttribute(`position`,new B(r,3)),t.setAttribute(`seed`,new B(i,1)),t}function tr(e,t={}){let n=new a;e.add(n),n.name=`Light echoes`,n.visible=!1;let i={src:X(new F),dst:X(new F),radii:X(new h),loft:X(),span:X(),head:X(),fade:X(),age:X(),flow:X(),sideway:X(1),flight:X()};function o(e,t,r,a,o=l){let s=new o(t,new R({name:e,uniforms:i,vertexShader:r,fragmentShader:a,transparent:!0,blending:2,side:2,depthWrite:!1,depthTest:!0,forceSinglePass:!0}));return s.frustumCulled=!1,s.renderOrder=4,n.add(s),s}let s=t.quality===`performance`||t.fx===`low`||t.reduced||globalThis.innerWidth<680,c=o(`Chromatic plasma`,$n(s?205:315,s?6:12,8),Vn,Hn);o(`Photon filament`,$n(258,1,1,!0),Un,Wn);let u=o(`Photon debris`,er(s?12500:28500),Gn,Kn,z),d=o(`Polar interference`,$n(112,38,2),qn,Jn),f=o(`Wavefronts`,$n(124,7,4),Yn,Xn);o(`Caustic`,new V(2,2),Zn,Qn);let p=null,m,g=1,_=1,v=!0;function y({visible:e,nodes:a,subject:o=`saturn`,p:s=0,blend:l=1,dt:h=.016,low:y=!1,quiet:b=!1,playing:x=!1,reverse:S=!1}){if(!v)return;if(n.visible=!!(e&&l>.001&&a?.[o]&&a?.earth&&o!==`earth`),!n.visible){p=null;return}let C=b||t.reduced||t.fx===`off`,w=Math.min(.09,Math.max(0,h)),T=C?1:-Math.expm1(-5.4*w),E=r.clamp(s,0,1),D=p===null||m!==o,O=D?0:E-p;D?(m=o,g=S?-1:1,_=+!y):x?g=S?-1:1:Math.abs(O)>1e-6&&(g=Math.sign(O)),p=E;let k=i;k.head.value=E,k.fade.value=l,k.loft.value=Dn(a[o].pos,a.earth.pos),k.radii.value.set(a[o].b.r,a.earth.b.r),On(a,o,0,k.src.value),On(a,o,1,k.dst.value),k.span.value=Math.max(2*k.loft.value,k.src.value.distanceTo(k.dst.value)),k.flight.value+=((!C&&(x||Math.abs(O)>1e-4)?1:0)-k.flight.value)*T,k.sideway.value+=(g-k.sideway.value)*T,C||(k.age.value+=w*(.72+.41*k.flight.value),k.flow.value+=w*(.28+.61*k.flight.value)*k.sideway.value),_+=(+!y-_)*T,u.geometry.setDrawRange(0,8200+Math.round((u.geometry.attributes.seed.count-8200)*_)),u.visible=f.visible=t.fx!==`off`,c.visible=t.fx!==`off`,d.visible=Math.min(E,1-E)*k.span.value<13}return{update:y,dispose(){v&&(v=!1,ve(n))}}}function nr(e){let t=[];for(let e=0;e<9;e++)for(let n=0;n<144;n++)t.push(n/144,e,0,(n+1)/144,e,0);let n=new k;n.setAttribute(`position`,new b(t,3));let r={a:{value:new F},b:{value:new F},rise:{value:0},pulse:{value:0},presence:{value:0}},i=new R({transparent:!0,blending:2,depthWrite:!1,uniforms:r,vertexShader:`
    uniform vec3 a,b;
    uniform float rise,pulse;
    varying float path,opacity;
    void main(){
      float t=position.x,k=position.y,pi=3.14159265;
      path=t;
      float bow=sin(pi*t);
      float ripple=k*2.399+4.*t+pulse*4.;
      vec3 p=mix(a,b,t);
      vec3 wing=normalize(cross(a-b,vec3(0.,1.,0.)));
      p+=wing*(.055*k*sin(ripple)*bow);
      p.y+=bow*(rise+.07*k*cos(ripple));
      opacity=k<.5?.68:.087;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    uniform float pulse,presence;
    varying float path,opacity;
    void main(){
       float d=fract(pulse-path);
       float line=exp(-d*17.)+1.22*exp(-d*102.)+.6*exp(-(1.-d)*125.);
       vec3 tint=mix(vec3(1.,.49,.14),vec3(.19,.74,1.),smoothstep(.29,.75,path));
       gl_FragColor=vec4(tint+vec3(.32*line),presence*opacity*(.48+1.4*line));
    }`}),a=new u(n,i);return a.frustumCulled=!1,a.renderOrder=1,e.add(a),{update(e,t,n,i){a.visible=i>.001,a.visible&&(On(e,t,0,r.a.value),On(e,t,1,r.b.value),r.rise.value=Dn(r.a.value,r.b.value),r.pulse.value=n*.16+.35,r.presence.value=i)},dispose(){n.dispose(),i.dispose(),a.removeFromParent()}}}var rr=`
  uniform float age,beat,front,pulse,energy,affinity,calm,fade;
  attribute vec4 skin;
  // Curvature travels out from each shoulder. The lateral arc contracts
  // on deep strokes to keep a constant apparent length along the edge.
  vec3 swim(vec3 p){
    float u=skin.x,v=skin.y,k=skin.z;
    float span=abs(p.x);
    float breath=.007*sin(beat*1.2+p.z*3.)+.006*pulse;
    if(k<.5){
      float s=max(0.,(span-.088)/.912);
      float t=beat-2.45*s-1.13*v+.081*p.x;
      float power=1.+.24*energy-.26*calm;
      float roll=power*(.523*sin(t)+.099*sin(t*2.+1.15))*s;
      p.x-=sign(p.x)*s*(1.-cos(roll))*.67;
      p.y+=s*(.048+.71*sin(roll))+.051*s*sin(t+1.56);
      p.y+=.045*s*v*v*sin(t*1.28-5.*v);
      p.z+=.046*s*s*sin(t-.58);
      p.y+=breath*(1.-s)*skin.w*sin(3.14159*v);
    }else if(k<1.5){
      p.x+=skin.w*(.019*sin(beat-u*1.17)+.012*energy)*u;
      p.y+=.035*u*sin(beat+.8-u*1.48)+breath;
      p.z+=.008*u*cos(beat);
    }else if(k<2.5){
      float q=age*1.48-5.32*u+.29*skin.w;
      p.x+=u*(.15*sin(q)+.031*sin(2.1*q+skin.w));
      p.y+=u*(.092*cos(q*.87)+.044*sin(q*1.62));
      p.z+=.041*u*sin(q+.35);
    }else if(k<3.5){
      float q=beat-u*2.65-abs(skin.w)*.31;
      p.x+=sign(skin.w)*u*.048*sin(q);
      p.y+=u*(.074*cos(q)+.013*sin(v*2.+q));
    }else p.y+=breath;
    return p;
  }
`,ir=rr+`
  varying vec4 st;
  varying vec3 eye;
  void main(){
    st=skin;
    eye=(modelViewMatrix*vec4(swim(position),1.)).xyz;
    gl_Position=projectionMatrix*vec4(eye,1.);
  }
`,ar=`
  varying vec4 st;
  varying vec3 eye;
  uniform float age,beat,front,pulse,energy,affinity,calm,fade;
  float bell(float x){return exp(-x*x);}
  float arc(float d,float width){
    float aa=max(fwidth(d)*.62,.00001);
    return (1.-smoothstep(width-aa,width+aa,abs(d)))*min(1.,width/aa);
  }
  float comb(float z,float width){
    float aa=max(.005,fwidth(z)*.56);
    return (1.-smoothstep(width-aa,width+aa,abs(fract(z+.5)-.5))) * min(1.,width/aa);
  }
  void main(){
    vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
    vec3 ray=normalize(eye);
    float edge=pow(1.-clamp(abs(dot(ray,n)),0.,1.),2.2);
    vec3 r=reflect(ray,n);
    float z=.38*r.x-.71*r.y-.33*r.z;
    float spec=.14*bell((z-.57)*2.8)+.65*bell((z-.67)*17.)+.22*bell((z+.41)*6.);
    vec3 gold=vec3(1.,.49,.112),teal=vec3(.23,.82,.94),opal=vec3(.79,.89,1.);
    float u=st.x,v=st.y,k=st.z;
    float light=.58+.19*affinity+.13*sin(beat-1.)+.34*pulse;
    vec3 color;
    float alpha;
    if(k<.5){
      if((gl_FrontFacing&&st.w<0.)||(!gl_FrontFacing&&st.w>0.))discard;
      float x=abs(2.*u-1.);
      float inner=bell(x*4.6);
      float crown=length(vec2(x/.18,(v-.337)/.263));
      float arch=pow(max(.001,x),.78)+.07*sin(v*4.+x*3.);
      float shell=bell((arch-.29)*10.);
      float veinPhase=arch*19.6+v*(.3+2.3*x)+.38*sin(x*12.+v*4.);
      float veins=comb(veinPhase,.036);
      float micro=comb(veinPhase*3.8+.4*sin(veinPhase*2.1),.048);
      float nerve=1.-smoothstep(.05,.48,abs(v-.57));
      float flow=bell((fract(.117*veinPhase-age*.16+.06*v)-.5)*12.);
      float cusp=arc(v-.08-.22*sin(3.14159*x),.005);
      float doppler=bell((x-.4-.35*sin(beat*.62))*7.);
      float caustic=bell((v-.26-.31*x)*7.);
      float ripple=.5+.5*sin(74.*v+4.2*sin(veinPhase*.57)+45.*arch-age*.86);
      float raycell=comb(veinPhase*(1.+smoothstep(.32,.98,v))+.21*sin(4.8*v+veinPhase),.037);
      float tide=1.-exp(-front*1.24);
      float radius=length(vec2(x,(v-.347)*(.67-.41*x)));
      float echo=bell((radius-1.385*tide)*22.)*smoothstep(.0,.12,tide);
      float line=arc(v-.035,.009)+.72*arc(v-.975,.004);
      float ridge=arc(arch-.28,.006)+.65*arc(arch-.324,.004);
      float gills=comb((v+.17*sin(8.*x))*23.,.125)*shell*nerve;
      vec3 shellColor=mix(vec3(.038,.117,.172),vec3(.073,.256,.327),caustic+.22*inner);
      color=shellColor*(.81+.26*inner+.57*doppler);
      float prism=.5+.5*cos(5.*x+4.*v+2.1*edge+sin(age*.49));
      color+=mix(vec3(.43,.56,.92),teal,prism)*(.20*edge+.23*light*shell);
      color+=opal*(spec*(.34+.29*prism)+.13*edge);
      color+=mix(teal,opal,flow)*(.64*veins+.19*micro)*(.31+.42*nerve+.73*flow+.44*pulse);
      color+=mix(opal,teal,prism)*(.28*cusp+.71*line+.49*ridge+.33*gills);
      color+=teal*(.38*raycell+.11*ripple)*smoothstep(.38,.64,v)*(.5+.7*flow);
      float synapse=bell((fract(veinPhase*.34+.13*sin(v*6.)-age*.096)-.5)*26.);
      color+=gold*(.18+.42*pulse)*synapse*nerve;
      color+=mix(gold,opal,.52)*(.29+.64*veins+.4*micro+.17*flow)*echo;
      float rim=bell(v*13.)+.48*bell((v-.965)*17.);
      color+=mix(teal,opal,.44)*rim*(.39+.22*light);
      // A luminous heart with a pair of shell ridges and a pulse
      // propagating down an articulated spine.
      float ring=arc(crown-.53-.03*sin(beat),.023)+.53*arc(crown-.76,.011);
      float spine=bell(x*43.)*(.61+.39*cos(v*46.-age*2.3))*smoothstep(.16,.7,v);
      float seed=bell(length(vec2(x*37.,(v-.347)*18.)));
      float wash=bell(crown*1.64);
      color*=1.-smoothstep(.08,.36,inner)*.16-.68*wash;
      color+=gold*(.57*ring+.71*spine+wash*.41+seed*.96+.21*ridge+.19*gills)*light;
      color+=mix(gold,vec3(1.),.43)*(.23*seed+.12*spine);
      alpha=clamp(.27+.37*inner+.19*edge+.23*rim+.11*micro+.38*veins+.21*spec+.41*line+.4*ridge+.2*shell+.28*wash+.25*echo+.1*light,.0,.97);
    }else if(k<1.5){
      float rim=bell(v*18.)+bell((v-1.)*18.);
      color=mix(vec3(.108,.375,.451),opal,.61*edge+spec+.69*rim+.28*u);
      color+=gold*(.43*bell((u-.87)*9.)+.08*comb(v*7.,.12));
      alpha=.51+.22*edge+.26*rim;
    }else if(k<3.5){
      float centre=bell((v-.5)*8.);
      float rim=bell(v*15.)+bell((v-1.)*15.);
      float dash=bell((fract(u*2.5-.41*age+.2*st.w)-.5)*7.);
      color=mix(teal,opal,.28+.7*spec);
      if(abs(st.w)<.5)color=mix(gold,opal,.23+.3*centre);
      color*=.71+.37*centre+.27*rim+.65*dash;
      alpha=(.18+.23*centre+.41*rim+.2*spec+.21*dash)*(1.-smoothstep(.59,1.,u))*(.84+.27*light);
      if(k>2.5)alpha*=.54;
    }else{
      color=mix(vec3(.016,.056,.078),mix(gold,teal,.3),.86*edge)+opal*spec;
      color+=teal*.51*arc(v-.57,.045);
      alpha=.95;
    }
    gl_FragColor=vec4(max(color,0.),clamp(alpha*fade,0.,1.));
  }
`,or=rr+`
  attribute vec4 lit;
  varying vec4 lamp;
  void main(){
    vec4 point=modelViewMatrix*vec4(swim(position),1.);
    gl_Position=projectionMatrix*point;
    float size=lit.x*length(modelViewMatrix[0].xyz)*projectionMatrix[1][1]*410./max(gl_Position.w,.04);
    float twinkle=.57+.43*sin(1.7*age+lit.w*83.+skin.x*2.);
    float bright=lit.z>.5?.62+.36*energy+.55*pulse+.12*twinkle:(.45+1.1*twinkle)*min(1.,size*.83);
    gl_PointSize=min(152.,max(1.24,size));
    if(lit.z>2.5){
      float count=affinity*7.;
      float rank=lit.z-2.;
      bright*=1.72*smoothstep(rank-.82,rank-.03,count);
    }
    if(lit.z>1.5){
      // The lower lens lives on the other side of the disc. Its light
      // comes through at grazing angles rather than casting a second sun.
      vec3 up=normalize(normalMatrix*vec3(0.,skin.w,0.));
      bright*=.56*smoothstep(-.28,.43,dot(normalize(-point.xyz),up));
    }
    lamp=vec4(lit.y,lit.z,bright*fade,lit.w);
  }
`,sr=`
  varying vec4 lamp;
  void main(){
    float d=length(2.*gl_PointCoord-1.);
    vec3 rgb=mix(vec3(.39,.85,1.),vec3(1.,.59,.224),lamp.x);
    float weight=(1.-smoothstep(.0,1.,d));
    if(lamp.y>.5)weight*=.69*exp(-5.9*d)+.3*exp(-d*d*6.);
    if(lamp.y>2.5){
      vec2 p=abs(gl_PointCoord*2.-1.);
      weight+=.93*exp(-21.*d*d)+.57*exp(-31.*min(p.x,p.y)-3.1*d);
      rgb=vec3(1.,.584,.206);
    }
    gl_FragColor=vec4(rgb,weight*lamp.z);
  }
`,cr=e=>Math.sin(e*Math.PI),lr=e=>Math.exp(-e*e);function ur(e,t,n){let r=Math.abs(e),i=lr(r*3.7),a=(1-r)**.61,o=.485-.7*r**1.42-.036*lr(r*10)-a*(.98-.94*r+.38*r*r-.155*lr((r-.5)*4.5))*t;return[e,n*(Math.sqrt(Math.max(0,cr(t)))*(.012*a+.087*i*(.84+.23*Math.cos((t-.38)*Math.PI))))+.022*cr(t)*a+.032*i*(1-2*t),o]}function dr(e,t,n){let r=(n-.52)*(2.4+2.63*t),i=.052*(1-t)**.4+.007,a=.157+.055*cr(t*.96)-.033*t+i*Math.sin(r),o=.015+.062*t-.046*cr(t)+i*(1-Math.cos(r)),s=.338+.32*t+.035*n*t;return[e*a,o,s]}function fr(e,t,n){let r=Math.abs(e),i=Math.sign(e),a=[1.65,1.29,.96,.68][r],o=Math.max(0,1-t)**.56*(r===0?.009+.018*lr((t-.77)*9):.018+.017*cr(t))+18e-5,s=t*8.6+Math.PI*r*.42;return[i*(r*.034+t*(.063+r*.045)+.052*cr(t*1.63)*cr(t))+(2*n-1)*o*Math.sin(s),-.019+.029*cr(t)*Math.cos(t*9+r)+(2*n-1)*o*Math.cos(s),-.29-t*a]}function pr(e,t,n){let r=Math.sign(e),i=Math.abs(e)-1,a=.123+i*.049+(.086+i*.021)*cr(t*.75),o=(1-t)**.68,s=-.177+.039*i-(.53-i*.043)*t;return[r*(a+(n-.5)*.098*o),.03*cr(t)*Math.cos(i*1.3)+(n-.5)*o*.038,s]}function mr(e,t,n){let r=Q*t,i=Math.PI*(n-.5),a=Math.cos(i);return[e*(.203+.023*a*Math.cos(r)),.041+.022*Math.sin(i),.355+.03*a*Math.sin(r)]}function hr(e){let t=[],n=[],r=[];function i(e,i,a,o,s){let c=n.length/4;for(let l=0;l<=i;l++){let u=l/i;for(let d=0;d<=e;d++){let f=d/e;if(t.push(...s(f,u)),n.push(f,u,a,o),d<e&&l<i){let t=c+l*(e+1)+d,n=t+e+1;r.push(t,t+1,n,n,t+1,n+1)}}}}for(let t of[-3,-2,-1,0,1,2,3])i(e?44:83,e?2:5,2,t,(e,n)=>fr(t,e,n));for(let t of[-3,-2,-1,1,2,3])i(e?19:33,e?2:6,3,t,(e,n)=>pr(t,e,n));for(let t of[-1,1])i(e?25:40,e?7:12,1,t,(e,n)=>dr(t,e,n));for(let t of[-1,1])i(e?64:112,e?20:42,0,t,(e,n)=>ur(2*e-1,n,t));for(let e of[-1,1])i(16,9,4,e,(t,n)=>mr(e,t,n));let a=new k;return a.setAttribute(`position`,new b(t,3)),a.setAttribute(`skin`,new b(n,4)),a.setIndex(r),a.boundingSphere=new E(new F(0,0,-.62),1.69),a}function gr(){let e=Y(1289),t=[],n=[],r=[];function i(i,a,o,s,c=0){t.push(...i),n.push(...a),r.push(o,s,c,e())}let a=[[0,.668],[-.325,.45],[.325,.45],[-.533,.552],[.533,.552],[-.762,.422],[.762,.422]];for(let e=0;e<a.length;e++){let[t,n]=a[e];for(let r of[-1,1]){let a=ur(t,n,r),o=[(t+1)*.5,n,0,r];i(a,o,.091,1,3+e),i(a,o,.021,1,3+e)}}for(let t of[-1,1]){if(t>0)for(let e of[-1,1]){let t=ur(0,.347,e);t[1]+=.003*e,i(t,[.5,.347,0,e],.205,1,2),i(t,[.5,.347,0,e],.042,1,2)}i(dr(t,.94,.38),[.94,.38,1,t],.064,.35,1),i(ur(t*.97,.06,1),[.5+t*.485,.06,0,1],.09,0,1);for(let n=0;n<34;n++){let r=(n+1)/35,a=.034+.012*cr(r*2);i(ur(t*r,a,1),[.5+t*r*.5,a,0,1],.004+e()*.006,n%4==0?.9:.03)}}for(let t=0;t<970;t++){let t=(e()-.5)*1.99,n=.036+.93*e(),r=e()>.45?1:-1,a=ur(t,n,r);a[1]+=.001*r,i(a,[(t+1)/2,n,0,r],.002+e()**3*.009,e()>.81?.9:.05)}for(let t=0;t<580;t++){let t=e(),n=e(),r=Math.floor(e()*7)-3,a=fr(r,t,n),o=.005+.071*t*t;a[0]+=o*(e()-.5),a[1]+=o*(e()-.5),i(a,[t,n,2,r],.002+e()**4*.007,r===0?.8:0)}let o=new k;return o.setAttribute(`position`,new b(t,3)),o.setAttribute(`skin`,new b(n,4)),o.setAttribute(`lit`,new b(r,4)),o.boundingSphere=new E(new F(0,0,-.62),1.69),o}function _r({low:e=!1}={}){let t=new a,n=e;t.name=`Wildlight • opaline ray`;let r=Object.fromEntries([`age`,`beat`,`front`,`pulse`,`energy`,`affinity`,`calm`,`fade`].map(e=>[e,{value:+(e===`fade`)}])),i={uniforms:r,transparent:!0,depthTest:!0,depthWrite:!1},o=new R({...i,name:`Opal mantle`,vertexShader:ir,fragmentShader:ar,side:2});o.forceSinglePass=!0;let s=new l(hr(e),o),c=new z(gr(),new R({...i,name:`Phosphorescent cells`,vertexShader:or,fragmentShader:sr,blending:2}));s.renderOrder=6,c.renderOrder=7,t.add(s,c);let u=!0,d=0,f=.73,p=!0,m=4,h=!1;function g({time:e=0,dt:i=.016,pulse:a=0,energy:o=0,affinity:s=0,calm:l=0,opacity:g=1,quiet:_=!1,low:v=n}={}){if(!u||(t.visible=g>.001,!t.visible))return;let y=Math.min(.09,Math.max(0,i)),b=_||p?1:-Math.expm1(-y*6);p&&!_&&(d=e,f+=e*1.67),p=!1,a>.43&&!h?(m=0,h=!0):a<.17&&(h=!1),m=_?4:Math.min(4,m+y),r.front.value=m,r.pulse.value+=(a-r.pulse.value)*(_?1:-Math.expm1(-y*18)),r.energy.value+=(o-r.energy.value)*b,r.affinity.value+=(s-r.affinity.value)*b,r.calm.value+=(l-r.calm.value)*b,_||(d+=y,f+=y*(1.67+.91*r.energy.value-.56*r.calm.value)),r.age.value=d,r.beat.value=f,r.fade.value=g,c.geometry.setDrawRange(0,v?540:c.geometry.attributes.lit.count)}return{root:t,update:g,dispose(){u&&(u=!1,ve(t))}}}function vr(e){let t=3700,n=Y(7162),r=new B(new Float32Array(t*3),3).setUsage(y),i=new Float32Array(t*4);for(let e=0;e<t;e++)r.setZ(e,-20),i.set([n(),n(),n(),e%4],e*4);let a=new k;a.setAttribute(`position`,r),a.setAttribute(`seed`,new B(i,4));let o={age:{value:0},ratio:{value:1},brightness:{value:1},px:{value:1}},s=new R({uniforms:o,depthWrite:!1,depthTest:!1,transparent:!0,blending:2,vertexShader:`
 attribute vec4 seed;uniform float age,ratio,brightness,px;varying vec4 colour;
 void main(){
   float t=age-position.z;
   if(t<0.||t>3.5){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;colour=vec4(0.);return;}
   vec3 p=vec3(position.x*ratio,position.y,0.);
   float loose=step(1.5,seed.w);
   float flow=position.z*5.+t*.68;
   float spread=(.002+.007*t)*seed.w+loose*t*.058;
   p.xy+=vec2(cos(flow+seed.x*4.),sin(flow+seed.x*4.))*spread;
   p.y+=t*t*.019*(.2+seed.y);
   p.z-=.07*t*seed.x;
   float fade=exp(-t*(.67+.23*seed.y))*(1.-smoothstep(2.2,3.5,t));
   float light=step(.92,seed.z);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=clamp(px*(1.78+2.2*seed.y+light*4.2+8.*(1.-step(.5,seed.w))),1.,18.);
   colour=vec4(mix(vec3(.43,.84,1.),vec3(1.,.67,.26),step(.6,seed.x)),fade*brightness*(.73+.65*light));
 }`,fragmentShader:`varying vec4 colour;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);
   gl_FragColor=vec4(colour.rgb,colour.a*(.27*exp(-4.*d)+.84*exp(-16.*d)));
 }`}),c=new z(a,s);c.frustumCulled=!1,c.renderOrder=10,e.add(c);let l=0,u=0,d=-10,f=0,p=!1,m=!1;function h(e,n,i,a){if(!p)return;i-d>.22&&(l=e,u=n);let o=Math.hypot((e-l)*a,n-u);if(o<.002&&i-d<.045)return;let s=Math.min(62,Math.max(1,Math.ceil(o*282)));for(let a=1;a<=s;a++){let o=a/s;for(let a=0;a<4;a++)r.setXYZ(f,l+(e-l)*o,u+(n-u)*o,i),f=(f+1)%t}l=e,u=n,d=i,m=!0}function g(e,t,n,i){p=n>.01,p||(d=-10),c.visible=p&&e-d<3.5,c.visible&&(o.age.value=e,o.ratio.value=t,o.brightness.value=n,o.px.value=i,m&&=(r.needsUpdate=!0,!1))}return{stamp:h,draw:g}}var yr=`
uniform float age,pulse,aspect,veil,pixels,time,known,span;
uniform vec3 head;
uniform vec2 contact;
uniform vec3 ink;
uniform vec3 history[40];
attribute vec4 seed;
varying vec3 tone;
varying float flash;
const float pi=3.14159265;
const float tau=6.2831853;
float bell(float x){return exp(-x*x);}
void main(){
  float a=seed.x,b=seed.y,c=seed.z,k=seed.w;
  float amp=1.,size=1.;
  vec3 w=vec3(0.);
  vec3 color=mix(vec3(.28,.77,1.),vec3(.88,1.,1.),c);
  if(position.x<.5){
    // Depth-partitioned shoals flutter in each other's wake.
    float j=floor(k*6.);
    float d=fract(time*(.018+.003*j)+.32*j+(a-.5)*.29);
    float route=d*tau;
    float y=.29+.45*cos(.63*j+time*.133)+.24*sin(route*2.+j*1.3);
    float swim=(b-.5)*.31*(.38+.6*c);
    w=vec3((d*2.-1.)*(aspect+.62),y+swim+.021*sin(a*27.+time*3.),-.26-.34*c);
    w.x+=.083*cos(time*.24+j*2.+b);
    vec3 delta=w-head;
    w+=delta*.64*exp(-4.1*dot(delta,delta));
    float beat=bell((d-.52)*2.4);
    amp=(.034+.59*pow(c,5.))*(.45+.55*beat)*(.55+.45*cos(time*1.42+b*73.));
    size=.75+2.36*pow(c,4.);
    color=mix(color,ink,.3+.3*sin(j));
  }else if(position.x<1.5){
    // Continuously sample the bent path left behind the wings.
    float u=fract(a+time*.083);
    float index=u*38.99;
    int i=int(floor(index));
    w=mix(history[i],history[i+1],fract(index));
    float side=k>.5?1.:-1.;
    float r=(.058+.33*u)*b;
    float theta=11.*u+tau*c+time*.43;
    w.x+=span*(.66*side*(1.-u)+r*cos(theta)-.8*u);
    w.y+=span*(.47*u+.16*sin(6.*u+time*.5+.61*side)+r*sin(theta));
    w.z-=span*(.43+.31*sin(5.*u))*u;
    amp=sin(u*pi)*(.11+.24*c)*(1.+1.3*pulse);
    size=.68+1.67*b*b;
    color=mix(color,ink,smoothstep(.5,1.,c));
  }else if(position.x<2.5){
    // Propagating signal and a softer, larger surface returning from the heart.
    float reply=step(.53,k);
    float t=(age-reply*1.035)/mix(1.42,2.67,reply);
    float angle=tau*a+.11*time;
    float r=(.025+1.64*(1.-exp(-max(0.,t)*1.58)))*mix(.67,1.,reply);
    r+=.024*sin(8.*angle+time)*r+.089*(b-.5)*r*c;
    vec2 origin=mix(contact,head.xy,reply);
    w=vec3(origin+vec2(cos(angle),sin(angle))*r,.02+.07*cos(angle*2.+t*3.));
    amp=sin(pi*clamp(t,0.,1.))*(.16+.56*b)*(.28+.89*pow(.5+.5*cos(angle*3.+t),3.));
    size=1.14+2.46*c;
    color=mix(ink,vec3(.63,.95,1.),reply);
  }else if(position.x<3.5){
    float t=clamp((age-a*.4)/.92,0.,1.);
    vec2 to=head.xy-contact;
    vec2 n=normalize(vec2(-to.y,to.x)+.001);
    float wave=sin(pi*t);
    w=vec3(contact+to*t+n*wave*(.145*cos(k*8.)+.033*b),head.z*t+.12*wave);
    amp=wave*(.22+.44*b);
    size=1.+1.88*c;
    color=mix(ink,vec3(.89,1.,1.),t);
  }else{
    // One persistent satellite per distinct reply, each with a tiny tail.
    float i=position.y;
    float f=position.z;
    float radius=(.81+.17*cos(i*2.3+time*.3))*span;
    float theta=i*2.39996+time*(.34+.025*i)-f*.41;
    w=head+vec3(cos(theta),.53*sin(theta)+.21*sin(time*.38+theta),.54*sin(theta))*radius;
    w.xy+=vec2((b-.5)*f,(c-.5)*f)*.036;
    color=mix(ink,vec3(1.,.96,.76),c);
    size=f<.001?13.:1.27+1.6*b;
    amp=step(i+.25,known)*((f<.001?1.27:.56)*(1.-f))*(.78+.27*sin(time*1.3+i));
  }
  vec4 mv=modelViewMatrix*vec4(w,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*pixels*.94/max(.2,1.-w.z*.38),1.,24.);
  tone=color*amp*veil*(position.x==2.?2.3:1.65);
  flash=step(5.,size);
}`,br=`varying vec3 tone;varying float flash;
void main(){
  vec2 d=gl_PointCoord*2.-1.;
  float rr=dot(d,d);
  float value=exp(-rr*4.)*.94;
  if(flash>.5)value=exp(-rr*39.)*1.4+.35*exp(-rr*3.5)+.58*exp(-min(abs(d.x),abs(d.y))*29.-rr*2.);
  gl_FragColor=vec4(tone*value,1.);
}`;function xr(e){let t=Y(73079),n=[],r=[];function i(e,i=0,a=0){n.push(e,i,a),r.push(t(),t(),t(),t())}for(let e=0;e<7;e++)for(let t=0;t<80;t++)i(4,e,t/80);for(let e=0;e<14e3;e++)i([0,2,0,1,2,0,1,3,0,1][e%10]);let a=new k;a.setAttribute(`position`,new b(n,3)),a.setAttribute(`seed`,new b(r,4));let o=Object.fromEntries([`age`,`pulse`,`aspect`,`veil`,`pixels`,`time`,`known`,`span`].map(e=>[e,{value:1}])),s=Array.from({length:40},()=>new F);o.history={value:s},o.head={value:new F},o.contact={value:new h},o.ink={value:new M};let c=new z(a,new R({vertexShader:yr,fragmentShader:br,uniforms:o,transparent:!0,depthWrite:!1,blending:2}));c.frustumCulled=!1,c.renderOrder=8,e.add(c);let l=-10;return function({time:e,age:t,dt:n,aspect:r,pixels:i,opacity:u,head:d,span:f,color:p,known:m,pos:h,pulse:g,low:_,reset:v}){if(v||e<l)for(let e of s)e.copy(d);if(e-l>.042||v){for(let e=39;e>0;e--)s[e].copy(s[e-1]);l=e}o.head.value.copy(d),s[0].copy(d),o.contact.value.set(h[0]*r,h[1]),o.ink.value.set(p),o.known.value=m,o.time.value=e,o.pulse.value=g,o.age.value=t,o.span.value=f,o.pixels.value=i,o.aspect.value=r,o.veil.value=u,c.visible=u>.001,a.setDrawRange(0,_?6600:14560)}}var{clamp:Sr,smoothstep:Cr,lerp:wr}=r,Tr={saturn:`#ffd697`,mercury:`#f6e8e6`,venus:`#f4a86b`,mars:`#ff916e`,jupiter:`#ffb281`,uranus:`#8bffe6`,neptune:`#6dbbff`},Er=new F,Dr=new F,Or=new F;function kr(e,t,n,r){let i=e.eye.distanceTo(e.center);Or.subVectors(e.eye,e.center).normalize(),Dr.crossVectors(e.up,Or).normalize(),Er.crossVectors(Or,Dr).normalize();let a=i*Math.tan(e.fov*Math.PI/360);return e.center.addScaledVector(Dr,-a*t*n.x*r),e.center.addScaledVector(Er,-a*n.y*r),e}function Ar(e,t,n,r,i,a){let o=zn(e,t,n.world,0,r,n.blend),s=n.blend*n.meet,c=Cr(r,.65,1.24),l=.018*Math.sin(a*.36),u=Math.exp(-(((n.age-2.72)/1.39)**2)),d=wr(.27,.535,c)+i.x*.052+l,f=wr(.37,.056,c)+i.y*.042-.017*Math.cos(.33*a);return o.fov+=s*((n.world===`saturn`?4.6:10.5)+u*2.4),kr(o,r,{x:d,y:f},s)}function jr(e,t){let n=new a,r=new a;n.name=`Wildlight • tide pool`,n.add(r),e.add(n);let o=_r({low:t.quality===`performance`||innerWidth<650});r.add(o.root);let s=xr(r),c=vr(r),l=new h,u=new h,d=new F,f=new i(0,0,0,`ZXY`),p=!1,m=!1,g=0,_=-20,v=0,y=0,b=0,x=-1,S=0,C=0,w=0,T=0,E=.5,D={x:0,y:0,visible:!1,r:.01},O=pe();function k(e,t,n){Number.isFinite(e)&&Number.isFinite(t)&&(v=Math.min(1,v+Math.hypot(e-l.x,t-l.y)*.64),l.set(e,t),_=g,n&&c.stamp(e,t,g,D.aspect||1))}function A(){n.visible=!1,m=!1,D.visible=!1}function ee({camera:e,dt:i,time:a,wild:h,signal:k,tempo:ee,overview:j,mode:M,low:te,height:N,width:P,arriving:ne,hover:F,quiet:I,world:L}){(h&&x!==h.callId||p&&!h)&&(O=pe(),x=h?.callId??-1),h?.answered&&O.bonds.length!==h.bonds.length&&(O=pe());let R=!!h,z=!m||p!==R,re=h?h.bonds.length:O.bonds.length;if(!R&&(!(re>0&&(M===`artifact`||M===`system`||M===`world`))||t.fx===`off`)){A(),p=R;return}n.visible=!0,p=R,m=!0;let ie=I?0:Math.min(.083,Math.max(i,0));g+=ie,v*=Math.exp(-ie*2.6);let B=e.aspect,ae=Math.tan(e.fov*Math.PI/360),oe=Cr(B,.61,1.27),V=I?0:g,H=h?.age??40,U=I?0:Cr(H,.12,1.45)*(1-Cr(H,3.5,6.4)),W=I?0:.76*Math.exp(-((((h?.note??30)-.35)/.34)**2))+Math.exp(-(((H-1.22)/.39)**2))+.53*Math.exp(-(((H-2.73)/.49)**2)),G=o.root,K=Math.min(1,Math.max(0,(g-_)/3.4)),se=R&&!I?1-Cr(g-_,.38,3.7):0;u.lerp(l,z||I?1:-Math.expm1(-ie*6.8));let ce=h?.pos??[0,0],q,le,J,ue;if(R){let e=wr(-.134,-.338,oe)+(.093+.05*oe)*Math.sin(V*.35-.13)+Math.sin(.81*V)*.022,t=wr(.005,.078,oe)+.096*Math.sin(.527*V+.69)+.028*Math.sin(1.39*V),n=wr(e,Sr(u.x,-.62,.58),.82*se),r=wr(t,Sr(u.y,-.32,.51),.83*se),i=.69*U*(1-.85*se);q=wr(n,Sr(ce[0],-.55,.48),i)*B,le=wr(r,Sr(ce[1],-.25,.51),i),J=Math.min(B*.625,.694)*(.94+.048*Math.sin(.41*V)+.26*U),ue=h.meet*(.17+.83*h.blend)}else{let e=M===`world`?1:-1,t=V*.22+(k?.p||0)*3.5;q=B*e*(.59+.145*Math.cos(t+.68)),le=.32+.17*Math.sin(t*1.41+.8),k&&(le+=.09*Math.sin(t*1.7),q*=.95),P<650&&(le=.37+.062*Math.sin(t),q*=.77),J=Math.min(B*.13,.155)*(1+.1*Math.sin(.49*V)),ue=ne?0:F?.27:.71}if(z||I)S=q,C=le,w=T=0,E=J,y=ue,b=0;else{let e=R?U>0?3.3:se>0?4.3:2.45:2.28,t=Math.exp(-e*ie),n=w+e*(S-q),r=T+e*(C-le);S=q+(S-q+n*ie)*t,C=le+(C-le+r*ie)*t,w=(w-n*e*ie)*t,T=(T-r*e*ie)*t,E+=(J-E)*-Math.expm1(-ie*2.75),y+=(ue-y)*-Math.expm1(-ie*5.3),b+=(Sr(w*.84,-.58,.58)-b)*-Math.expm1(-ie*3.45)}n.position.copy(e.position),n.quaternion.copy(e.quaternion),r.position.set(0,0,-.76),r.scale.setScalar(.76*ae),d.set(S,C,.048*Math.sin(V*.47)-.039),G.position.copy(d),G.scale.setScalar(E);let de=.73*Math.cos(.34*V+.4)+b+.12;f.set(.67+.12*Math.sin(V*.51)-.11*U,Sr(de,-1.02,1.02),-.235+.159*Math.sin(V*.38)+.42*b,`ZXY`),G.quaternion.setFromEuler(f);let fe=I?ue:Math.min(y,ue+.12),me=re/7;o.update({dt:ie,time:V,pulse:W,energy:Sr(.1+v*.46+U*.42+Math.abs(w)*.14,0,1),affinity:me,calm:K,opacity:fe,quiet:I,low:te}),s({time:V,dt:ie,age:H,aspect:B,pixels:Sr(N/840,.72,1.8),head:d,span:E,color:Tr[h?.world||k?.subject||L||O.last]||`#f3dbba`,known:re,pos:ce,pulse:W,low:te||!R,reset:z,opacity:t.fx===`off`?0:fe*(R?1:.35)}),c.draw(V,B,R&&!I?fe:0,Sr(N/890,.81,1.8));let he=1-d.z*ae;D.x=S/(B*he),D.y=C/he,D.visible=fe>.25,D.r=E*.85,D.aspect=B}function j(e,t){let n=D;return n.visible&&Math.hypot((e-n.x)*n.aspect,(t-n.y)*1.26)<n.r}return{draw:ee,hide:A,hit:j,pointer:k,dispose(){o.dispose(),ve(n)}}}var Mr=r.clamp,Nr=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,Pr=e=>{let t=Mr(e,0,1);return t*t*(3-2*t)},Fr=Math.PI/180;function Ir(t,n,i){let o=document.createElement(`canvas`),s=o.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!s)throw Error(`Graphics acceleration unavailable`);let c=new oe({canvas:o,context:s,antialias:!0,alpha:!1});c.setClearColor(198153),t.prepend(o),o.tabIndex=0,o.setAttribute(`aria-label`,`3D environment. Drag to orbit, pinch or scroll to zoom. Use the arrow keys to turn.`);let l=new ie,u=new e(46,1,.005,600),d=new AbortController,f=d.signal,p=X(0),m=Te(n),g=Ne(p,$,n),_=Ve(p,innerWidth<740),v=Ct(c,n,i),y=rt(l,n),b=Tt(c,n,v,y.optics),x=new h,S=new a;S.add(g.root,_.particles),l.add(m.sky,S);let C=Bt(l,p,n),w=on(l,C,p,i,c),T=Jt(l,n),E,D=pe().bonds.length,O=-1e3,k,ee,j,M=null,te=0,P=0,ne=0,F=Z(),I=_.u,L=Qt(l,n),R,z,re=!0,B=!1,ae=0,V=0,H=0,U=``,W=``,G=``,K=null,J=0,fe=!0,he=1,_e=0,ye=0,Y=0,be=0,xe=0,Se=0,Q=``,Ce=!1,we,Ee=!1,De=0,Oe=!1,ke=!1,Ae=0,je,Me=0,Pe=0,Fe=0,Ie=0,Le=0,Re=0,ze=!1,Be=0,He=0,Ue=new Map(Object.entries(ce(`cameras`,{})||{})),We=new Map,Ge=new h,Ke=new A,qe=Z(0,0,0),Je={yaw:0,pitch:.5,zoom:1},Ye={...Je},Xe={eye:Z(0,0,5),center:Z(0,0,0),up:Z(0,1,0),fov:46},Ze=new Map,Qe=new Map,$e=new Map,et=`http://www.w3.org/2000/svg`,tt=document.createElementNS(et,`svg`);tt.setAttribute(`aria-hidden`,`true`),tt.setAttribute(`class`,`guides`),t.append(tt);for(let e of q){let n=document.createElement(`button`);n.className=`orbtag`,n.hidden=!0,n.dataset.go=`world/`+e.id,n.innerHTML=`<i></i><span>`+e.name+`</span>`,n.setAttribute(`aria-label`,`Visit `+e.name),n.onpointerenter=()=>{Q=e.id,C.hover(Q),$()},n.onpointerleave=()=>{Q=``,C.hover(``),$()},t.append(n),Ze.set(e.id,n);let r=document.createElementNS(et,`line`);tt.append(r),Qe.set(e.id,r)}function $(){re||document.hidden||B||ae||(ae=requestAnimationFrame(_t))}function nt(){R=t.clientWidth||innerWidth,z=t.clientHeight||innerHeight,u.aspect=R/z,u.updateProjectionMatrix();let[e,r,i]=me[n.quality]||me.auto,a=Math.min(Math.max(devicePixelRatio,n.quality===`auto`?1:1.12),e,Math.sqrt((n.quality===`auto`?208e4:r*135e4)/(R*z)))*he;c.setPixelRatio(a),c.setSize(R,z,!1),I.pixels.value=Math.min(1.8,a*z/850+.24),_.setDensity(i*(n.fx===`low`?.66:1)*(n.quality===`auto`?.84*he:1)),$()}function it(){if(!we){let e=Object.assign({"./bodies.js":()=>se(()=>import(`./bodies-BauvtHy6.js`),__vite__mapDeps([8,1,2]),import.meta.url)})[`./bodies.js`];e&&(we=e().then(e=>C.setup(e,()=>{$()})).then(()=>{Ce=!0,W&&G&&!K&&C.mode(W,G),$()}).catch(e=>i.error(e)))}}function at(){(n.reduced||n.fx===`off`)&&_.reset(),n.reduced&&(Fe=0,Ie=0,fe=!1,Se=0,ut()),he=1,_e=ye=Y=be=xe=0,nt()}function ot(e,t,n,r={}){e.addEventListener(t,n,{...r,signal:f})}function st(){let e=Z(0,0,0),t=Z(0,1,0),r=le(W),i=u.aspect<.85,a=58.85*Math.max(1.045,(i?1.28:1.52)/u.aspect)*Math.max(1,de/35.66)/Ye.zoom,o=48;if(r){let t=C.nodes[r.id];e.copy(t.pos),a=([`saturn`,`uranus`].includes(r.id)?6.68:r.id===`sun`?4.22:3.96)*Math.max(1,(r.id===`saturn`?1.04:.94)/u.aspect)*r.r/Ye.zoom,a=Math.max(r.r*(r.id===`saturn`?2.6:1.15),a),o=41}let s=Z(Math.sin(Ye.yaw)*Math.cos(Ye.pitch),Math.sin(Ye.pitch),Math.cos(Ye.yaw)*Math.cos(Ye.pitch)),c=e.clone().addScaledVector(s,a);if(!n.reduced&&U!==`artifact`){let e=Se?0:r?.r*.042||.55;c.x+=e*(x.x+.48*Math.sin(H*.24)),c.y+=e*(x.y+.34*Math.sin(H*.36))}return r?i?e.y-=a*.092:e.addScaledVector(Z().crossVectors(s,t).normalize(),a*.147):(e.y-=a*(i?.029:.028),t.applyAxisAngle(s,i?-.85:-.14)),{eye:c,center:e,up:t,fov:o}}function ct(){U&&U!==`artifact`&&!G&&(Ue.set([U,W,G].join(`/`),{...Je}),ue(`cameras`,Object.fromEntries(Ue)))}function lt(e,t=!0){Ee=!1,Me=0,Oe=ke=!1,De=0,i.eclipse(!1),t&&ct();let[r,a,s]=e.split(`/`);D=pe().bonds.length,v.view(e);let c=U,l=W,d=!!(G||s),f=d&&a===l&&[`rings`,`skim`,`surface`,`flare`,`storm`,`pole`,`jezero`,`olympus`].includes(s||G)&&(!G||!s);d&&!f&&c&&t&&!n.reduced&&!n.fast&&b.hold(),W&&C.mode(W,`normal`),U=r,W=r===`world`?a:``,G=s||``,o.style.cursor=U===`artifact`?`pointer`:`grab`,Q=``,C.hover(``),w.reset(),Fe=Ie=0,ze=!1;for(let e of Ze.values())e.hidden=!0;if(tt.style.display=`none`,xt(U)){K=null,J=0,Se=0,Re=H,Ge.set(0,0),i.progress(0,!1),$();return}if(U===`artifact`){K=null,J=0,Be=H,_.reset(),Pe=0,Ge.set(0,0),Se=0,Re=H,i.progress(0,!1),$();return}it(),t||(Ue.delete([U,W,G].join(`/`)),ue(`cameras`,Object.fromEntries(Ue)));let p=W?{sun:-.35,mercury:.18,venus:.2,earth:-.22,moon:.11,mars:.32,saturn:-.15,jupiter:.16,uranus:-.42,neptune:.31,io:.28,europa:.32,titan:-.26}[W]??0:0,m=t&&Ue.get([U,W,G].join(`/`))||{yaw:p,pitch:W?W===`saturn`?.26:.14:.415,zoom:1};Object.assign(Je,m),Object.assign(Ye,Je),W&&G&&C.mode(W,G===`rings`?`normal`:G);let h=c===`artifact`&&r===`system`,g=c===`system`&&r===`system`||n.reduced||n.fast||!c||!t,y=H,x=!g&&!d&&c===`world`&&r===`world`&&n.fx!==`off`?Kt(le(l),le(W),q.length):null,S=!g&&!d&&c===`system`&&r===`world`&&n.fx!==`off`,T=r===`system`&&a!==`light`&&a!==`wild`&&!c&&t&&!n.reduced&&!n.fast&&n.fx!==`off`&&!window.atlasPaths?.active,E=T?3.35:g||xt(c)?0:x?x.duration:S?2.24:h?6.1:f?1.57:d?W===l?1.16:1.95:W===l?.72:W?2.84:2.12;E>1.2&&!n.reduced&&n.fx!==`off`&&i.warp?.(E,c===`artifact`,x),K=E?{start:y,duration:E,fold:x,approach:S,intro:h,entry:T,stageChange:d,continuity:f,from:u.position.clone(),look:Xe.center.clone(),up:u.up.clone(),fov:u.fov,fromBody:l}:null,Re=H+E,J=0,fe=!n.reduced,He=0,(!K||d)&&G&&C.mode(W,G),n.reduced&&G&&(J=G===`eclipse`||G===`shadow`?.5:G===`earthrise`?.87:G===`rings`?.47:.61),i.progress(0,!!K),$()}function ut(){v.moving&&v.skip(),K&&(G&&C.mode(W,G),K=null,Re=H),U===`artifact`&&(Be=H-15),Object.assign(Ye,Je),ze=!0,i.progress(1,!1),i.endWarp?.(),$()}function dt(e){if(!K)return e;let t=Mr((H-K.start)/K.duration,0,1);if(t>=1)return K=null,i.progress(1,!1),i.arrive(),e;if(i.progress(t,!0),K.intro||K.entry)return dn(e,C,K.entry?.52+.48*t:t,u.aspect,Ye);if(K.fold)return qt(K,e,t,u.aspect);if(K.stageChange)return e;let n=K.approach?1-(1-t*t)**4:Nr(t),a=Math.sin(n*Math.PI),o=e.eye.distanceTo(K.from),s=K.from.clone().lerp(e.eye,n);s.y+=a*o*.23,s.x+=a*o*.095*Math.sin((le(W)?.index||3)*2.1);let c=K.look.clone().lerp(e.center,K.approach?Pr(t*1.74):Pr(t*1.15)),l=K.up.clone().lerp(e.up,n);return l.x+=(K.approach?.23:.088)*a,{eye:s,center:c,up:l.normalize(),fov:r.lerp(K.fov,e.fov,n)+a*Math.min(o*.56,14)}}function ft(e,t){let n=C.nodes[W].pos,i=Pr(t),a=K.from.clone().sub(n),o=e.eye.clone().sub(n),s=a.length(),c=o.length(),l=new N().setFromUnitVectors(a.normalize(),o.normalize()),u=new N().slerp(l,i),d=r.lerp(s,c,i)+Math.min(c,s)*.065*Math.sin(Math.PI*i);return{eye:a.applyQuaternion(u).multiplyScalar(d).add(n),center:K.look.clone().lerp(e.center,i),up:K.up.clone().lerp(e.up,i).normalize(),fov:r.lerp(K.fov,e.fov,i)}}function pt(e){u.far=e.city?22e3:600,u.position.copy(e.eye),u.up.copy(e.up),u.fov=e.fov,u.near=G===`rings`?.001:G===`scale`?Mr(e.eye.distanceTo(e.center)*.035,.003,1.3):.012,u.updateProjectionMatrix(),u.lookAt(e.center),u.updateMatrixWorld(),Xe.eye.copy(e.eye),Xe.center.copy(e.center),Xe.up.copy(e.up),Xe.fov=e.fov,m.sky.position.copy(e.eye)}function mt(e,t){let a=H-Be,o=t?Pr(t/.58):0,s=n.reduced||ze||t?1:1-(1-Mr(a/4.35,0,1))**3.4,c=p.value,l=!t&&(Oe||ke)?1:0;De=e?r.damp(De,l,l?1.55:2.15,e):l;let d=Pr(De);i.formed(n.reduced||ze||a>1.28);let f=u.aspect<.91,h=Math.max(1,.616/u.aspect);x.lerp(Ge,1-Math.exp(-e*3.5));let v=x.x,y=x.y,b=(7.32-5.1*(1-s)-2.73*d)*h*(1-o*.829),C=(1-s)*.51+.055*v+.027*Math.sin(c*.24)-.22*d;pt({eye:Z(Math.sin(C)*b,.27+.14*y+(1-s)*.52,b*Math.cos(C)),center:Z((f?0:-.35)*s-.06*v,-.19-(f?.37:0)-.32*(1-s),-.16-o*2),up:Z(.047*(1-s),1,0),fov:43+o*28}),S.rotation.y=v*.069,g.update(c,o,Pe,v,y,s,i.energy(),d),I.umbra.value=d,g.root.visible=t<.55,g.root.rotation.z=.16*(1-s),I.fade.value=(.24+.76*s)*(1-Pr((t-.48)/.09)),I.pulse.value=i.energy(),I.open.value=o,I.aspect.value=u.aspect,I.slant.value=-.29+.085*v+o*.56+d*.59,I.bend.value=.22-.09*y+.064*Math.cos(.27*c)+o*.38+d*.35,I.swirl.value=Pe,_.step(e),m.intensity.value=.86+o*.12}function ht(e,t){if(tt.style.display=e?``:`none`,!e){$e.clear();for(let e of Ze.values())e.hidden||=!0;return}let n=[],r=R<720,i=r?37:48,a=[],o=!!document.getElementById(`app`).dataset.task,s=!!M,c=z<510,l=s?c?99:r?224:183:c?65:r?o?Math.min(221,.33*z):s?211:185:s?158:88,d=s?c?72:r?141:114:c?78:r?o?158:116:98;for(let e of q){if(e.parent&&window.atlasPaths?.active!==e.id){Ze.get(e.id).hidden||(Ze.get(e.id).hidden=!0,Qe.get(e.id).style.display=`none`);continue}let t=Ze.get(e.id),n=Qe.get(e.id),r=C.nodes[e.id],i=qe.copy(r.pos).project(u),o=(.5+i.x*.5)*R,s=(.5-.5*i.y)*z,c=e.r*z*.5/Math.tan(u.fov*Fr/2)/u.position.distanceTo(r.pos);i.z>1||o<0||o>R||s<-20||s>z+10?($e.delete(e.id),t.hidden=!0,n.style.display=`none`):a.push({b:e,x:o,y:s,r:c,el:t,line:n})}let f={mercury:[-34,-83],venus:[20,-53],sun:[-25,15],earth:[-17,70],mars:[54,-44],jupiter:[-27,-28],saturn:[3,32],uranus:[8,28],neptune:[-4,-34]};for(let{b:e,x:u,y:p,r:m,el:h,line:g}of a){let[_,v]=z<510&&e.id===`saturn`?[73,-10]:r?f[e.id]||[0,12]:{mercury:[-37,-46],venus:[24,-31],saturn:[-62,-50],mars:[31,22],jupiter:[-27,24],earth:[-17,24],sun:[0,24]}[e.id]||[0,16],y=Mr(u+_,i,R-i),b=p+(v<0?-1:1)*m+v,x=y,S=b,C=Math.max(d+55,z-l),w=1/0,T=r?74:88;for(let e=0;e<79;e++){let t=e*2.399963,l=e===0?0:17+Math.floor((e-1)/9)*20,u=Mr(b+Math.cos(t)*l,d,C),f=Mr(y+Math.sin(t)*l*1.18,i,R-i),p=Math.abs(u-b)+Math.abs(f-y)*.8;if(s&&u<(c?106:r?158:211)&&(f<(c?197:r?215:R*.29)||f>R-(r?155:204))&&(p+=860),n.some(([e,t])=>Math.abs(e-f)<T&&Math.abs(t-u)<(r?24:28))&&(p+=1300),!r&&f<R*(o?c?.47:.34:.275)&&u>z-(o?235:222)&&(p+=600),!s&&!o&&f>R-(r?70:114)&&Math.abs(u-z*.5)<107&&(p+=450),a.some(e=>Math.abs(e.x-f)<e.r*(e.b.id===`saturn`?1.72:1)+23&&Math.abs(e.y-u)<e.r+11)&&(p+=270),p<w&&(w=p,x=f,S=u),w<26||e>=26&&w<75)break}if(n.push([x,S]),s&&t){let n=$e.get(e.id);if(n&&Math.abs(n.x-x)+Math.abs(n.y-S)<R*.55){let e=-Math.expm1(-t*13.5);x=n.x+(x-n.x)*e,S=n.y+(S-n.y)*e}$e.set(e.id,{x,y:S})}else $e.delete(e.id);h.hidden=!1,h.classList.toggle(`lit`,Q===e.id),window.atlasPaths&&(h.classList.toggle(`is-target`,window.atlasPaths.active===e.id),h.classList.toggle(`is-kept`,window.atlasPaths.saved.includes(e.id))),h.style.transform=`translate3d(`+x.toFixed(1)+`px,`+S.toFixed(1)+`px,0) translate(-50%,-50%)`;let E=Math.hypot(x-u,S-p)||1;if(g.style.display=E>m+22?``:`none`,E>m+22){let e=(x-u)/E,t=(S-p)/E;g.setAttribute(`x1`,u+e*(m+2)),g.setAttribute(`y1`,p+t*(m+2)),g.setAttribute(`x2`,x-e*(11+Math.abs(e)*19)),g.setAttribute(`y2`,S-t*(11+Math.abs(e)*19))}}}function gt(){return U===`system`?M?.wild:null}function _t(e){if(ae=0,B||re||document.hidden)return;let t=Math.min(.14,Math.max(0,(e-V)/1e3));V=e,(!n.reduced||G&&fe)&&(H+=t);let r=n.reduced?0:t;p.value=n.reduced?0:H;let a=r?1-Math.exp(-r*11):1;m.motion.value=p.value;let s=K?Mr((H-K.start)/K.duration,0,1):0,c=K?.intro?s:0,d=!!(K?.intro||K?.entry),f=K?.entry?.52+.48*s:s,h=K?.fold?0:K?.approach?.26:K?.continuity?.015:d?1:K?.duration>2.6?.71:K?.stageChange?K.duration>1.8?.385:.115:K?.duration>1.8?.38:.03,_=W?(le(W)?.index||0)*.37%1:.33;T.reset();let O=null;L(f,H,u.aspect,K?.fold||K?.approach?0:K?h:0,_,x,d);let A=!1,N=U===`artifact`||K?.intro&&c<.52;m.chamber.value=N?1-Pr(c/.48):0,S.visible=!!N,C.group.visible=!N,C.galaxy.visible=!1,K?.intro&&n.fx===`off`?i.shutter(.5*Math.sin(Math.PI*Pr((c-.42)/.2))**2):i.shutter(0),N&&K?.intro&&i.progress(s,!0),!We.size&&!n.reduced&&(U===`artifact`?Pe+=Fe*r*60:K||(Je.yaw+=Fe*r*60,Je.pitch=Mr(Je.pitch+Ie*r*60,-1.4,1.4)),Fe*=Math.exp(-6*r),Ie*=Math.exp(-7*r)),St&&!St.active&&performance.now()-St.time>365&&(v.setPeel(!0,St.x,St.y),St.active=!0,Q=``,C.hover(``)),!M?.wild&&!M?.signal&&We.size===1&&!Oe&&!At&&!K&&!v.moving&&performance.now()-Ae>360&&(Oe=!0,v.setPeel(!0,Ot/R*2-1,1-kt/z*2),U===`artifact`&&i.eclipse(!0),C.hover(``));let I=C.resonance,ie=v.update(r,u.aspect,{tempo:M,target:W,hit:I?.id||Q,motion:I?.motion||0,scaled:he,background:!!K||!!window.atlasPaths?.active||!!G,special:G});if(ie)v.draw(),U===`singularity`&&H-Re>2.4&&it();else if(N)mt(r,c),U===`artifact`&&H-Be>1.3&&it();else{x.lerp(Ge,1-Math.exp(-3.8*r)),Se&&!K&&U!==`system`&&(Je.yaw+=r*Se*.12);for(let e of[`yaw`,`pitch`,`zoom`])Ye[e]+=(Je[e]-Ye[e])*a;let e=!!K,t=st();if(M&&U===`system`){let e=n.reduced?1:-Math.expm1(-3.6*r);te+=((n.reduced?0:M.force)-te)*e,P+=(+(M.view===`zenith`)-P)*e;let i=M.view===`follow`?C.nodes[M.subject]?.pos:null;F.lerp(i?i.clone().multiplyScalar(.86):Z(),e);let a=t.eye.clone().sub(t.center),o=a.length();P>1e-4&&a.lerp(Z(.001,.996,.089).multiplyScalar(o),P).setLength(o),ne+=((i?.86:0)-ne)*e;let s=ne;t.center.add(F),t.eye.copy(t.center).addScaledVector(a,1-.51*s-.17*te+.28*P);let c=o*P*.069;t.eye.z+=c,t.center.z+=c,t.fov+=te*4.9,t.up.applyAxisAngle(a.normalize(),te*.085*Math.sin(H*.74))}else F.set(0,0,0),te=P=ne=0;if(U===`system`&&Ye.zoom>1.18)for(let e of Object.values(C.nodes)){let n=e.b.r*1.28;t.eye.distanceToSquared(e.pos)<n*n&&t.eye.addScaledVector(t.eye.clone().sub(t.center).normalize(),n*2.1)}let c=U===`system`&&M?.signal,d=gt(),f=dt(d?Ar(t,C.nodes,d,u.aspect,x,p.value):c?zn(t,C.nodes,c.subject,c.p,u.aspect,c.blend):t),h=U===`system`,g=K?.fold;g&&(g.q=f.orientation,g.k=Pr(s/.47)*(1-Pr((s-.52)/.34)));let _=!!G&&(!K||K.stageChange);if(C.update(p.value,r,W,u,{overview:h,flight:e,signal:d?{subject:d.world,blend:d.blend,wild:!0}:c,peer:g?.a.id,transfer:g,context:_?G:``,showRing:n.fx!==`off`,spin:h?Se:0,science:n.science}),_){let e=w.length(G);fe&&(J=Mr((H-Re)/e+He,0,1)),J>=1&&fe&&(fe=!1,i.playing(!1)),f=w.draw(G,J,f,W,n,r,Ge),i.track(J)}if(K?.continuity&&(f=ft(f,s)),Me>0&&Ee)L(Me,H,u.aspect,1,.72,x);else if(Me>0&&W===`earth`){let e=C.nodes.earth.pos,t=f.eye.clone().sub(e).normalize();f.eye.lerp(e.clone().addScaledVector(t,1.5),Me),f.center.lerp(e,Me),f.fov+=Me*12,L(Me,H,u.aspect,.62,.2,x)}K?.stageChange&&!K.continuity&&(n.fx===`off`||n.quality===`performance`)&&i.shutter(.74*(1-s)**3),pt(f),A=f.city,K?.fold&&(O=T.compose(K,f,C.nodes,s,u.aspect,o.height));let v=!!M&&h,y=he<.83||R<680||n.quality===`performance`;v&&!j&&(j=nr(l)),j?.update(C.nodes,M?.subject,p.value,v&&!d&&!K&&M.mode!==`bare`&&n.fx!==`off`?1-(c?.blend||0):0),(c||d)&&!ee&&(ee=tr(l,n)),ee?.update({visible:!!c||!!d&&d.meet<1,nodes:C.nodes,camera:u,dt:r,time:p.value,low:y,quiet:n.reduced||n.fx===`off`,...d?{subject:d.world,p:0,blend:1-d.meet}:c}),v&&!k&&(k=En(l,n)),k?.update({days:0,velocity:0,force:0,direction:0,phase:0,mode:`silk`,subject:`mercury`,echo:!0,anchor:null,...M,visible:v,dt:r,time:p.value,nodes:C.nodes,camera:u,low:y}),ht(h&&!K&&(!M||M.labels!==!1),r),m.intensity.value=n.fx===`off`?.35:n.fx===`high`?1.48:h?1.18:.97}let oe=!!K&&!K.stageChange&&!N,se=d?Math.max(0,(f-.52)/.48):s,ce=oe?Pr(se/.32)*(1-Pr((se-.66)/.34)):0,q=U===`system`;y.update({dt:r,clock:H,camera:u,solar:C,mouse:Ge,hover:Q,tempo:M,zoom:Ye.zoom,overview:q,turn:Math.hypot(Fe,Ie)+.21*Math.abs(Je.yaw-Ye.yaw)+.24*Math.abs(Je.pitch-Ye.pitch),flight:ce,low:he<.83||R<680||n.quality===`performance`,active:!ie&&!N&&!G&&!Me&&!M?.wild&&!window.atlasPaths?.active&&!v.open&&(q||oe)});let ue=gt();if(!ie&&(ue||D)&&!window.atlasPaths?.active&&!G&&!Me?(E??=jr(l,n),E.draw({camera:u,dt:r,time:p.value,wild:ue,signal:M?.signal,tempo:M,overview:U===`system`,mode:U,low:he<.83||R<690||n.quality===`performance`,height:z,width:R,arriving:!!K,hover:Q,quiet:n.reduced||n.fx===`off`,world:W})):E?.hide(),!ie)try{b.draw(l,u,p.value,N,K?Math.sin(f*Math.PI)*h*(d?1-Pr((f-.53)/.23):1):Me>0?Math.sin(Me*Math.PI)*.62:0,K?.stageChange&&!K.continuity?s:1,A?w.renderCity:null,N?g.optical:null,O)}finally{O&&T.restore()}if(i.frame(t,J,!!K,Ce),je){let e=je;je=null,o.toBlob(e,`image/png`)}t>0&&n.quality===`auto`&&!K&&(Y=t>.067?Y+1:0,_e+=Math.min(t,.055),ye++,(Y>=5||ye>=44)&&(_e/ye>.022&&he>.62?(he=Math.max(.6,he*(Y>=5?.69:.81)),nt(),be=0,xe=H+12):he<1&&H>xe&&_e/ye<.0182&&!v.moving?(be+=_e,be>=6&&(he=Math.min(1,he+.09),be=0,xe=H+8,nt())):be=0,_e=ye=Y=0)),(!n.reduced||fe&&G||We.size&&!Oe||St&&!St.active)&&$()}function vt(e){K&&ut(),G&&G!==`sound`?(J=Mr(J+Math.log(e)*.19,0,1),fe=!1,i.playing(!1),$()):U===`artifact`?e>1.06&&i.go(`system`):(Je.zoom=Mr(Je.zoom*e,.66,W?3.35:4.8),$())}function yt(e,t){if(G&&G!==`sound`){J=Mr(J+e/R,0,1),fe=!1,i.playing(!1),$();return}let r=.0048;i.move(Mr(e*.04,-1,1)),U===`artifact`?Pe+=e*r:(Je.yaw-=e*r,Je.pitch=Mr(Je.pitch+t*r,-1.43,1.43)),Fe=Mr(e*r*.52,-.068,.068)*(U===`artifact`?1:-1),Ie=Mr(t*r*.45,-.037,.037),n.reduced&&(Fe=Ie=0),$()}function bt(e){let t=e.clientX/R*2-1,r=1-e.clientY/z*2;v.point(t,r),v.exclusive||v.open||v.moving?$():(!n.reduced&&n.fx!==`off`&&(Ge.set(t,r),U===`artifact`&&_.wake(t,r)),E?.pointer(t,r,M?.wild&&e.buttons===1),M?.wild?(o.style.cursor=`pointer`,$()):M?.signal?(o.style.cursor=`ew-resize`,$()):U===`system`&&!K?(Ke.setFromCamera({x:t,y:r},u),Q=Ke.intersectObjects(C.objects,!1)[0]?.object.userData.id||``,C.hover(Q,t,r,e.pointerType===`touch`),o.style.cursor=Q?`pointer`:`grab`):U===`world`&&!G&&!K&&C.hover(W,t,r,e.pointerType===`touch`))}let St=null,wt=null;ot(window,`pointerdown`,e=>{if(re||B||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(`#sky .orbtag,.sg-peel`);t&&(wt=null,St={id:e.pointerId,el:t,time:performance.now(),x:e.clientX/R*2-1,y:1-e.clientY/z*2,active:!1},$())},{capture:!0}),ot(window,`pointermove`,e=>{St?.id===e.pointerId&&(St.active?(v.point(2*e.clientX/R-1,1-2*e.clientY/z),$()):Math.hypot(e.clientX-R*(St.x+1)/2,e.clientY-z*(1-St.y)/2)>14&&(St=null))},{capture:!0});function Et(e){if(e.type!==`pointerup`||!v.open)return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.sg-breach button`);t&&i.go(t.dataset.go)}function Dt(e){e.type===`blur`&&e.target!==window||!St||e.pointerId!=null&&St.id!==e.pointerId||(St.active&&(Et(e),v.setPeel(!1),wt={el:St.el,until:performance.now()+510},$()),St=null)}for(let e of[`pointerup`,`pointercancel`,`blur`])ot(window,e,Dt,{capture:!0});ot(window,`click`,e=>{wt&&performance.now()<wt.until&&wt.el.contains(e.target)&&(wt=null,e.stopImmediatePropagation(),e.preventDefault())},{capture:!0});let Ot=0,kt=0,At=!1;ot(o,`pointerleave`,()=>{We.size||(Q=``,C.hover(``),Ge.set(0,0),$())}),ot(o,`pointerdown`,e=>{if(e.button===0){if(!n.reduced&&n.fx!==`off`){let t=e.clientX/R*2-1,n=1-e.clientY/z*2;b.strike(t,n,H),U===`artifact`&&_.strike(t,n,H)}if((K||v.moving)&&ut(),bt(e),$(),o.setPointerCapture(e.pointerId),o.dataset.pointing=`true`,o.focus({preventScroll:!0}),Ot=e.clientX,kt=e.clientY,We.set(e.pointerId,new h(e.clientX,e.clientY)),Fe=Ie=0,At=We.size>1,Ae=performance.now(),We.size===2){Oe=!1,v.setPeel(!1);let[e,t]=We.values();Le=e.distanceTo(t)}}}),ot(o,`pointermove`,e=>{bt(e);let t=We.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.set(e.clientX,e.clientY),M?.wild)Math.hypot(Ot-e.clientX,kt-e.clientY)>9&&(At=!0);else if(M?.signal)Math.abs(Ot-e.clientX)+Math.abs(kt-e.clientY)>5&&(At=!0),At&&i.lightSeek((n-r*.48)/R);else if(We.size===2){let[e,t]=We.values(),n=e.distanceTo(t);v.exclusive?v.wheel((Le-n)*3):vt(n/Math.max(Le,1)),Le=n}else Oe||v.open||(Math.abs(Ot-e.clientX)+Math.abs(kt-e.clientY)>(e.pointerType===`touch`?11:6)&&(At=!0),v.exclusive?v.drag(n,r):yt(n,r))}),ot(o,`pointerup`,e=>{We.delete(e.pointerId),e.pointerType===`touch`&&C.hover(``);let t=e.clientX/R*2-1,n=1-e.clientY/z*2;if(M?.wild)i.wildCall(t,n);else if(!At&&!Oe&&!v.open&&!v.moving&&!K&&!Q&&E?.hit(t,n)){let e=M?.subject||W;i.go(ge.includes(e)?`system/wild/`+e+`/`+(M?.days||0):`system/wild`)}else M?.signal?At||i.lightSeek(null):(Oe&&Et(e),Oe||v.open||!At&&performance.now()-Ae>355?(Oe=!1,v.setPeel(!1),i.eclipse(ke),$()):v.exclusive||(At?U===`artifact`&&kt-e.clientY>67&&kt-e.clientY>Math.abs(e.clientX-Ot)*1.2&&i.go(`system`):(bt(e),U===`artifact`?i.go(`system`):Q&&U===`system`&&i.go(`world/`+Q))))}),ot(o,`lostpointercapture`,e=>{We.delete(e.pointerId),Oe&&(Oe=!1,v.setPeel(!1),i.eclipse(ke),$())}),ot(o,`pointercancel`,e=>{We.delete(e.pointerId),Oe=!1,v.setPeel(!1),C.hover(``),$()}),ot(o,`contextmenu`,e=>{U===`artifact`&&e.preventDefault()});function jt(){ke=!ke,i.eclipse(ke),$()}ot(o,`blur`,()=>{Oe&&(Oe=!1,v.setPeel(!1),i.eclipse(ke),$())}),ot(o,`wheel`,e=>{e.preventDefault(),M?.wild?Math.abs(e.deltaY)>8&&performance.now()-O>2100&&(i.wildStep(Math.sign(e.deltaY)),O=performance.now()):M?.signal?i.lightSeek(Mr(e.deltaY,-110,110)/2500):v.exclusive?(v.wheel(e.deltaY),$()):U===`artifact`&&e.deltaY>10?i.go(`system`):K||vt(Math.exp(-Mr(e.deltaY,-150,150)*.00165))},{passive:!1}),ot(o,`blur`,()=>delete o.dataset.pointing),ot(o,`keydown`,e=>{delete o.dataset.pointing;let t=e.key;v.exclusive&&(t.startsWith(`Arrow`)||t===` `||t===`Enter`)?(e.preventDefault(),t===`Enter`?i.go(U===`singularity`?`matrix`:`system`):t===` `?v.act(`pin`):v.drag(t===`ArrowLeft`?40:t===`ArrowRight`?-40:0,t===`ArrowUp`?-38:t===`ArrowDown`?38:0),$()):(t.startsWith(`Arrow`)&&(e.preventDefault(),yt({ArrowLeft:-24,ArrowRight:24}[t]||0,{ArrowDown:-24,ArrowUp:24}[t]||0)),[`=`,`+`,`-`].includes(t)&&vt(t===`-`?.8:1.23),t===` `&&G&&G!==`sound`&&(e.preventDefault(),i.go(`playPass`)),t===` `&&U===`artifact`&&!e.repeat&&(e.preventDefault(),jt()),t===`Enter`&&U===`artifact`&&i.go(`system`))}),ot(o,`webglcontextlost`,e=>{e.preventDefault(),B=!0,i.lost()}),ot(document,`visibilitychange`,()=>{V=performance.now(),$()});let Mt=new ResizeObserver(nt);return Mt.observe(t),nt(),{view:lt,skip:ut,apply:at,zoom:vt,bend:jt,membrane(e,t){e===`seek`?v.seek(t):v.act(e),v.open&&C.hover(``),$()},get pinned(){return v.pinned},get crossing(){return v.moving},time(e,t){e??(j?.update(null,null,0,0),k?.update({visible:!1}),ee?.update({visible:!1})),M=e==null?null:{...t,days:e,force:t?.force||0},C.setDay(e),$()},invalidate:$,capture(e){je=e,$()},dock(e,t=!1){Me=e,Ee=t,$()},play(e){fe=e,He=J,Re=H,J===1&&e&&(He=J=0),$()},scrub(e){J=e,fe=!1,K&&ut(),$()},camera:()=>({mode:U,target:W,special:G,track:J,ready:Ce,quality:c.getPixelRatio(),calls:c.info.render.calls,triangles:c.info.render.triangles}),spin(e){Se=+!!e,$()},get playing(){return fe},pause(e){e&&(v.reset(),C.hover(``),i.spatial?.({}),We.clear(),St=null,Oe=!1),e&&!re&&ct(),re=e,V=performance.now(),e||$()},reaction(e){I.pulse.value=e,$()},dispose(){ct(),B=!0,cancelAnimationFrame(ae),d.abort(),Mt.disconnect(),w.dispose(),g.dispose(),E?.dispose(),j?.dispose(),ee?.dispose(),k?.dispose(),v.dispose(),b.dispose(),C.dispose(),m.dispose(),ve(l),c.dispose(),o.remove(),tt.remove();for(let e of Ze.values())e.remove()}}}export{Ir as startDirector};