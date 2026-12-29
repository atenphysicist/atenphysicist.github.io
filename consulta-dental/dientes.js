/* Dientes de la demo: forma y pintura. Se calcula una sola vez y fuera del hilo de la página, para no trabar el equipo. Diseño propio. */
"use strict";
(function(G){
/* medidas en mm: A y B mitad del ancho y del fondo; H corona; R raíces: x0,z0,x1,z1,rx,rz,largo */
const hs=(x,y,z)=>{let n=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(z|0,2147483647);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295};
const ns=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let a=x-i,b=y-j,c=z-k;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);const m=(p,q,t)=>p+(q-p)*t;return m(m(m(hs(i,j,k),hs(i+1,j,k),a),m(hs(i,j+1,k),hs(i+1,j+1,k),a),b),m(m(hs(i,j,k+1),hs(i+1,j,k+1),a),m(hs(i,j+1,k+1),hs(i+1,j+1,k+1),a),b),c)};
const fb=(x,y,z)=>ns(x,y,z)*.58+ns(x*2.3,y*2.3,z*2.3)*.28+ns(x*4.9,y*4.9,z*4.9)*.14;
const m3=(k=1,L=12.5)=>[[2.3,2.6,3.2,3.9,2,2.1,L],[-2.2,2.6,-2.9,3.6,1.8,2,L*.95],[.2,-2.5,.3,-4.6,2.4,2.1,L*1.03]].map(r=>r.map((v,i)=>i<6?v*k:v)),m2=(k=1,L=14)=>[[2.6,0,3.2,0,1.8,3.5,L],[-2.5,0,-3.3,0,1.75,3.2,L*.94]].map(r=>r.map((v,i)=>i<6?v*k:v));
const cS=[[.5,.52,1],[-.46,.52,.94],[.44,-.5,1],[-.5,-.54,.74]],cI=[[.56,.52,1],[-.06,.56,.96],[-.62,.4,.8],[.5,-.52,1],[-.42,-.54,.94]];
const S={u1:{A:4.3,B:3.5,H:10.5,R:[[0,0,-.4,-.3,2.9,2.8,13]]},u2:{A:3.35,B:3.1,H:9.2,R:[[0,0,-.7,-.3,2.2,2.5,13]]},u3:{A:3.85,B:4,H:10.2,can:1,R:[[0,0,-.7,-.2,2.6,3.4,16.5]]},u4:{A:3.55,B:4.6,H:8.4,cu:[[0,.5,1],[0,-.52,.86]],R:[[0,1.7,-.3,2.5,2.1,1.9,13.5],[0,-1.7,-.3,-2.3,2,1.8,13]]},u5:{A:3.45,B:4.5,H:8.2,cu:[[0,.5,1],[0,-.52,.92]],R:[[0,0,-.6,0,2.1,3.6,14]]},u6:{A:5.1,B:5.6,H:7.6,cu:cS,R:m3()},u7:{A:4.8,B:5.5,H:7.2,cu:cS,R:m3(.93,11.5)},u8:{A:4.3,B:5,H:6.6,cu:cS.slice(0,3),R:m3(.8,10)},
l1:{A:2.7,B:3,H:9,R:[[0,0,-.2,-.2,1.7,2.6,12.5]]},l2:{A:2.95,B:3.1,H:9.4,R:[[0,0,-.4,-.2,1.8,2.7,13.5]]},l3:{A:3.45,B:3.9,H:10.8,can:1,R:[[0,0,-.6,-.2,2.3,3.3,15.5]]},l4:{A:3.5,B:3.9,H:8.6,cu:[[0,.36,1],[0,-.6,.5]],R:[[0,0,-.5,0,2.2,3.1,14]]},l5:{A:3.6,B:4.1,H:8.2,cu:[[0,.45,1],[.35,-.52,.84],[-.42,-.52,.7]],R:[[0,0,-.6,0,2.3,3.2,14.3]]},l6:{A:5.6,B:5.2,H:7.5,cu:cI,R:m2()},l7:{A:5.3,B:5.1,H:7.1,cu:[[.5,.52,1],[-.5,.52,.95],[.5,-.52,1],[-.5,-.52,.95]],R:m2(.93,13)},l8:{A:5,B:4.8,H:6.7,cu:cI,R:m2(.85,11)},
tu1:{A:3.3,B:2.6,H:6.2,R:[[0,0,-.2,.5,2.1,2,10]]},tu2:{A:2.65,B:2.5,H:5.8,R:[[0,0,-.3,.4,1.7,1.9,10.5]]},tu3:{A:3.4,B:3.4,H:6.7,can:1,R:[[0,0,-.4,.3,2.2,2.6,12.5]]},tu4:{A:3.65,B:4.2,H:5.2,cu:[[.1,.5,1],[0,-.52,.9]],R:m3(.72,9)},tu5:{A:4.1,B:4.8,H:5.8,cu:cS,R:m3(.86,10)},
tl1:{A:2.15,B:2.1,H:5.2,R:[[0,0,-.1,.2,1.4,1.7,9]]},tl2:{A:2.2,B:2.2,H:5.4,R:[[0,0,-.2,.2,1.4,1.8,9.5]]},tl3:{A:2.6,B:2.6,H:6.2,can:1,R:[[0,0,-.3,.1,1.8,2.1,11]]},tl4:{A:3.9,B:3.5,H:6,cu:[[.45,.5,1],[-.5,.5,.85],[.45,-.5,.9],[-.5,-.5,.75]],R:m2(.72,9)},tl5:{A:4.8,B:4.3,H:5.7,cu:cI,R:m2(.86,10)}};
for(const k in S)if(k[0]==="t")S[k].tmp=1;
const cl=(x,a,b)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},mx=(a,b,t)=>a+(b-a)*t,smin=(a,b,k)=>{const h=cl(.5+.5*(b-a)/k,0,1);return mx(b,a,h)-k*h*(1-h)};
function corte(s,x,y,z){const n=(fb(x*.9+3,y*.9,z*.9)-.5)*.16;return s.cu?y/s.H*.75+.42*x/s.A+.42*z/s.B-1.02+n:y/s.H+.42*x/s.A-1.05+n}
function campo(s,fr){const{A,B,H,R,cu,can}=s,lean=cu?0:.55;return(x,y,z)=>{const t=cl(y/H,0,1);let a,b,n,zc=0,top;
 if(cu){a=A*(mx(.78,1,ss(0,.55,t))-.13*ss(.62,1,t));b=B*(mx(.84,1,ss(0,.4,t))-.2*ss(.5,1,t));n=2.7;const nx=x/A,nz=z/B,r=Math.max(Math.abs(nx),Math.abs(nz)),D=cu.length>3?2.5:2.7,sg=cu.length>2?.085:.12;let e=0;for(const c of cu){const v=c[2]*Math.exp(-(((nx-c[0])**2)/(cu.length>2?1:3.2)+(nz-c[1])**2)/(2*sg));e+=v**4}e=e**.25;const ri=.62*ss(.4,.78,r);e=Math.max(e,ri)+.12*Math.min(e,ri);top=H-D+D*e}
 else{a=A*(mx(can?.72:.68,1,ss(0,.72,t))-(can?.3:.035)*ss(.7,1,t));b=B*mx(.88,1,ss(0,.16,t))*mx(1,can?.36:.2,Math.pow(ss(.12,1.02,t),.85));zc=lean*t*1.5;n=2.35;const u=x/A;top=can?H-1.9*Math.pow(Math.abs(u),1.25):H-.12-.55*Math.pow(Math.abs(u),4)-(u<0?.25*u*u:0)}
 const u=Math.abs(x)/a,w=Math.abs(z-zc)/b,q=Math.pow(Math.pow(u,n)+Math.pow(w,n),1/n);let f=(q-1)*Math.min(a,b);const g=(y-top)*.8;const k=.7,hh=cl(.5-.5*(g-f)/k,0,1);f=mx(g,f,hh)+k*hh*(1-hh);f=Math.max(f,-y-1.2);
 for(const r of R){const v=cl(-y/r[6],0,1),e=Math.pow(v,1.25),sc=(1-.62*v)*Math.sqrt(Math.max(.02,1-Math.pow(v,5))),rx=r[4]*sc,rz=r[5]*sc,dx=(x-mx(r[0],r[2],e))/rx,dz=(z-mx(r[1],r[3],e))/rz;let fq=(Math.sqrt(dx*dx+dz*dz)-1)*Math.min(rx,rz);fq=Math.max(fq,-y-r[6],y-1.5);f=smin(f,fq,1)}if(fr&&y>0)f=Math.max(f,corte(s,x,y,z)*H*.8);return f}}

const mallas={};
/* superficie por redes; devuelve triángulos ordenados: corona, cuello y raíz, para dibujar solo lo que se ve */
function malla(k,c,fr){const cl0=k+c+(fr?"f":"");if(mallas[cl0])return mallas[cl0];const s=S[k],f=campo(s,fr),L=Math.max(...s.R.map(r=>r[6]))+1,X=s.A+1.2,Z=s.B+1.4,nx=Math.ceil(2*X/c)+1,ny=Math.ceil((L+s.H+1.5)/c)+1,nz=Math.ceil(2*Z/c)+1,v=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)v[I(i,j,k)]=f(-X+i*c,-L+j*c,-Z+k*c);
 const id=new Int32Array(v.length).fill(-1),pos=[],nor=[],K=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],of=K.map(o=>o[0]+nx*(o[1]+ny*o[2])),g=new Float32Array(8),tr=[[],[],[]],e=.12;
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const b0=I(i,j,k);let neg=0;for(let q=0;q<8;q++){g[q]=v[b0+of[q]];if(g[q]<0)neg++}if(!neg||neg===8)continue;let x=0,y=0,z=0,n=0;for(const[a,b]of E)if(g[a]<0!==g[b]<0){const t=g[a]/(g[a]-g[b]);x+=mx(K[a][0],K[b][0],t);y+=mx(K[a][1],K[b][1],t);z+=mx(K[a][2],K[b][2],t);n++}
  id[b0]=pos.length/3;x=-X+(i+x/n)*c;y=-L+(j+y/n)*c;z=-Z+(k+z/n)*c;const a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),d=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(a,b,d)||1;pos.push(x,y,z);nor.push(a/l,b/l,d/l)}
 const cara=(p,q,r)=>{const y=Math.max(pos[p*3+1],pos[q*3+1],pos[r*3+1]);tr[y>-.4?0:y>-6.2?1:2].push(p,q,r)},ax=[[1,0,0,[[0,-1,-1],[0,0,-1],[0,0,0],[0,-1,0]]],[0,1,0,[[-1,0,-1],[-1,0,0],[0,0,0],[0,0,-1]]],[0,0,1,[[-1,-1,0],[0,-1,0],[0,0,0],[-1,0,0]]]];
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=v[I(i,j,k)]<0;for(const o of ax){if(a===v[I(i+o[0],j+o[1],k+o[2])]<0)continue;const r=o[3].map(w=>id[I(i+w[0],j+w[1],k+w[2])]);if(a){cara(r[0],r[1],r[2]);cara(r[0],r[2],r[3])}else{cara(r[0],r[2],r[1]);cara(r[0],r[3],r[2])}}}
 return mallas[cl0]={pos:new Float32Array(pos),nor:new Float32Array(nor),idx:new Uint16Array(tr[0].concat(tr[1],tr[2])),n0:tr[0].length,n1:tr[0].length+tr[1].length}}
const cual=(s,x,y,z)=>{if(y<.15)return-1;const an=!s.cu,a=x/s.A,b=(z-(an?.82*y/s.H:0))/s.B;if(an){if(y>s.H*.8)return 0;if(Math.abs(a)>.66)return a>0?1:2;return b>0?3:4}if(y>s.H*.55&&Math.max(Math.abs(a),Math.abs(b))<.62)return 0;return Math.abs(a)>Math.abs(b)?(a>0?1:2):(b>0?3:4)};
/* distancia normalizada al centro de la zona k: menor que 1 es adentro */
function zona(s,k,x,y,z,R,su,cer){const a=x/s.A,b=(z-(s.cu?0:.82*y/s.H))/s.B,h=y/s.H;
 if(k===0)return s.cu?Math.max(Math.hypot(a,b)/R-su*.55,(.62-h)*5):Math.hypot(a*.8,(1-h)*3.2)/R;
 if(k<3)return Math.hypot(b/.85,(h-.52)/(s.cu?.42:.3))/R+Math.max(0,.6-(k===1?a:-a))*3.2;
 return Math.hypot(a/1.05,(h-(cer?.2:.36))/(cer?.2:.34))/R+Math.max(0,.3-(k===3?b:-b))*4}
/* q: C código por cara, M material por cara, F caras elegidas, cor, endo, fr, ret, ext, pc, clin, sem */
function pinta(k,q){const s=S[k],{A,B,H}=s,det=q.endo||q.fr||q.C.some(c=>c&&c!==4)||(q.clin&&(q.ext||q.ret)),m=malla(k,q.hd?(det?.3:.44):det?.38:.66,q.fr),n=m.pos.length/3,col=new Uint8Array(n*3),pos=m.pos.slice();let nor=m.nor,mov=false;const c=[0,0,0],mz=(r,g,b,t)=>{c[0]+=(r-c[0])*t;c[1]+=(g-c[1])*t;c[2]+=(b-c[2])*t},por=t=>{c[0]*=t;c[1]*=t;c[2]*=t},sm=q.sem||0;
 for(let i=0;i<n;i++){const x=m.pos[i*3],y=m.pos[i*3+1],z=m.pos[i*3+2],px=x+sm*7.3,py=y+sm*3.1,pz=z+sm*5.7,rr=Math.max(Math.abs(x/A),Math.abs(z/B)),su=s.cu&&y>H*.4?ss(.55,2.3,H-y)*(1-ss(.5,.72,rr)):0;let hun=0;
  c[0]=.82;c[1]=.72;c[2]=.55;mz(.90,.86,.76,ss(0,H*.7,y));if(!s.cu)mz(.74,.78,.80,ss(H*.78,H,y)*.6);por(.97+.06*ns(px*1.6,py*.5,pz*1.6));por(1-.40*su);if(!s.tmp)mz(.42,.27,.13,ss(.72,1,su)*.38);else mz(.92,.91,.88,.6);
  {const t=1-ss(-.7,.35,y),h=.92+.16*ns(px*2,py*.6,pz*2);mz(.66*h,.48*h,.28*h,t)}
  if(q.fr&&y>0){const t=corte(s,x,y,z);if(t>-.03){const h=.85+.3*fb(px*1.7,py*1.7,pz*1.7);mz(.70*h,.47*h,.22*h,ss(-.03,-.008,t))}}
  if(q.endo&&y<.4){let d=9;for(const r of s.R){const v=cl(-y/r[6],0,1);if(v<.93&&Math.abs(z-mx(r[1],r[3],Math.pow(v,1.25)))<3.2)d=Math.min(d,Math.abs(x-mx(r[0],r[2],Math.pow(v,1.25))))}const t=1-ss(.38,.62,d);q.clin?mz(.03,.13,.68,t):mz(.85,.25,.14,t)}
  if(!q.clin){
   if(q.cor===2){if(y>-.2){c[0]=.80;c[1]=.83;c[2]=.86;por(1-.25*su)}}
   else if(q.cor){if(y>.1){c[0]=.90;c[1]=.87;c[2]=.80;por(1-.28*su);por(1-.45*(1-ss(.12,.5,y)))}}
   else for(let k=0;k<5;k++){const t=q.C[k];if(!t||t===4||t===7)continue;const f=fb(px*1.15+k*9,py*1.15,pz*1.15)-.5;
    if(t===1||t===5||t===6){const e6=t===6,d=zona(s,k,x,y,z,e6?.66:.40,su*(t===1?1.1:.5),1)+f*(e6?.55:.8);if(d>2.2)continue;
     if(t===5){mz(.97,.96,.93,(1-ss(.55,1.15,d))*.75);if(!k)mz(.24,.11,.035,ss(.55,.95,su)*(1-ss(.7,1.2,d))*.85)}
     else{const ha=1-ss(.85,e6?1.55:1.7,d),bo=1-ss(.72,.98,d),ce=1-ss(.2,.8,d),h=.7+.7*fb(px*3.1,py*3.1,pz*3.1);mz(c[0]*.6,c[1]*.5,c[2]*.42,ha*.75);mz(.20*h,.082*h,.026*h,bo);mz(.028,.012,.006,ce*(e6?.95:.7));hun=Math.max(hun,bo*(e6?.75:.35)+ce*(e6?.7:.25))}}
    else if(t===2){const d=zona(s,k,x,y,z,k?.78:.62,su*.55,0)+f*.1;if(d>1.2)continue;const u=1-ss(.94,1.02,d),bd=ss(.86,.97,d)*(1-ss(1,1.1,d)),M=q.M[k],h=.75+.5*fb(px*4,py*4,pz*4);
     if(M===1){mz(.30*h,.33*h,.37*h,u);por(1-.4*bd)}else if(M===2){mz(.88,.80,.60,u);mz(.45,.33,.18,bd*.4)}else{const g=1-.22*su;mz(.93*g,.89*g,.81*g,u);mz(.40,.27,.15,bd*(M===3?.25:.45))}}
    else if(t===3){const d=zona(s,k,x,y,z,.6,su*.9,0);mz(.97,.98,.97,(1-ss(.75,1,d))*ss(.12,.5,su)*.85)}
    else if(t===8){const d=zona(s,k,x,y,z,1,0,1)+f*.22,u=1-ss(.75,1,d);mz(.74,.52,.26,u*.9);hun=Math.max(hun,u*.55)}
    else if(t===9){const d=zona(s,k,x,y,z,.8,0,0)+f*1.1,u=1-ss(.7,.92,d),w=ss(-.1,.25,f);mz(mx(.84,.52,w),mx(.70,.30,w),mx(.42,.10,w),u*.9)}}
  }else{const w=cual(s,x,y,z),t=w<0?0:q.C[w],ra=Math.abs(((x+y*.9+z)*.5%1+1)%1-.5)*2;
   if(q.cor&&y>-.1)y<1.2?mz(.03,.13,.68,1):mz(.45,.58,.95,1);
   else if(t===1)ra>.5?mz(.62,.03,.02,1):mz(.90,.42,.36,1);else if(t===5){if(ra>.72)mz(.62,.03,.02,1)}else if(t===6)mz(.42,.012,.01,1);else if(t===2)mz(.03,.13,.68,1);else if(t===3)mz(.45,.64,.98,1);else if(t===4){if(ra>.6)mz(.03,.13,.68,1)}else if(t===7||t===8){if(ra>.4)mz(.70,.05,.03,1)}else if(t===9)mz(.80,.58,.25,1);
   if(q.ext&&y>0&&ra>.5)mz(.62,.03,.02,.85);if(q.ret&&y>0&&y<1.6)mz(.62,.03,.02,1);if(!q.cor&&q.pc&&y>0&&y<1.4)mz(.03,.13,.68,1)}
  if(q.F&&q.F.length){const w=cual(s,x,y,z);if(w>=0&&q.F.includes(w))mz(.03,.56,.60,.5)}
  if(hun>.01){mov=true;pos[i*3]-=m.nor[i*3]*hun;pos[i*3+1]-=m.nor[i*3+1]*hun;pos[i*3+2]-=m.nor[i*3+2]*hun}
  for(let a=0;a<3;a++)col[i*3+a]=cl(c[a]*262,0,255)}
 if(mov){nor=new Float32Array(pos.length);const ix=m.idx;for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,d=ix[i+2]*3,ux=pos[b]-pos[a],uy=pos[b+1]-pos[a+1],uz=pos[b+2]-pos[a+2],vx=pos[d]-pos[a],vy=pos[d+1]-pos[a+1],vz=pos[d+2]-pos[a+2],X=uy*vz-uz*vy,Y=uz*vx-ux*vz,Z=ux*vy-uy*vx;for(const w of[a,b,d]){nor[w]+=X;nor[w+1]+=Y;nor[w+2]+=Z}}for(let i=0;i<nor.length;i+=3){const l=Math.hypot(nor[i],nor[i+1],nor[i+2])||1;nor[i]/=l;nor[i+1]/=l;nor[i+2]/=l}}
 const n8=new Int8Array(nor.length);for(let i=0;i<nor.length;i++)n8[i]=nor[i]*127;return{pos,nor:n8,col,idx:m.idx.slice(),n0:m.n0,n1:m.n1}}
const hace=(k,q)=>q?pinta(k,q):(m=>({pos:m.pos.slice(),idx:m.idx.slice(),n0:m.n0,n1:m.n1}))(malla(k,1.2));
G.Dientes={S,cl,ss,mx,hace};
if(typeof document==="undefined")G.onmessage=e=>{const{id,k,q}=e.data,r=hace(k,q);G.postMessage({id,r},[r.pos.buffer,r.idx.buffer].concat(r.nor?[r.nor.buffer,r.col.buffer]:[]))};
})(typeof self!=="undefined"?self:window);
