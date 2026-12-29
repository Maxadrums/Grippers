// The house itself: stone below, leaning timber above, a bald head for a roof, floors and two flights of stairs.
import {lite,V,T,rnd,pick,clamp,mix,sstep,noise,fbm,col,vary,lerpc,at,withM,emit,geo,box,bx,beam,tube,cyl,ball,ring,lathe,surf,plate,poly,clip,cutOut,uvo,part,seed,setWarp,noCast,steps} from './lib.mjs';
import * as P from './plan.mjs';import {roof} from './scalp.mjs';import {tufts} from './cloth.mjs';
const{N0,D,roofY,wall,on,pt,panel,stones,voussoirs,reveal,leaded,colBox,colRamp,light,lean}=P;
export const oak=col('#5a3d30'),oakD=col('#33222a'),oakR=col('#74452f'),purple=col('#8a789f'),grey=col('#807a94'),plum=col('#4a1c22');
export const W={front:wall('x',0,1),jet:wall('x',D.jet,1),back:wall('x',D.x0,-1),left:wall('z',D.z1,1),right:wall('z',D.z0,-1),fi:wall('x',-.45,-1),ji:wall('x',.1,-1),li:wall('z',4.05,-1),ri:wall('z',-1.15,1),bi:wall('x',-10.15,1),
 pg:wall('x',-6.7,1),pk:wall('x',-6.86,-1),pw:wall('x',-6.0,1),pc:wall('x',-6.16,-1)};
/** the window in the gable is his eye, and it is tired: almond outline, counter-clockwise from outside */
const EY=8.95,EW=1.28;const eye=(()=>{const p=[],n=14;for(let i=0;i<n;i++){const t=i/n*2-1;p.push([D.rz+t*EW,EY-.62*(1-t*t)**.85-.10*t])}for(let i=0;i<n;i++){const t=1-i/n*2;p.push([D.rz+t*EW,EY+.40*(1-t*t)**.8-.10*t])}return p})();
export const EYE={y:EY,w:EW};
export const H={door:{a0:-.64,a1:.64,y0:.17,y1:2.62,arch:true},win:{a0:1.3,a1:3.9,y0:.78,y1:2.72},bdoor:{a0:-.98,a1:.04,y0:.17,y1:2.42,arch:true},
 u1:{a0:.02,a1:1.02,y0:4.95,y1:6.25},u2:{a0:1.9,a1:2.9,y0:4.95,y1:6.25},eye:{poly:eye},sl:{a0:-1.95,a1:-1.0,y0:4.4,y1:5.8},sk:{a0:-9.4,a1:-8.1,y0:1.25,y1:2.45},sb:{a0:-9.3,a1:-8.2,y0:4.5,y1:5.8},sr:{a0:-8.9,a1:-7.9,y0:4.6,y1:5.8},b1:{a0:2.9,a1:3.7,y0:4.7,y1:5.8},bg:{a:D.rz,y:9.3,r:.62}};
export const TB=(a,b,w=.2,h=.2,c=oakD,o)=>beam(a,b,w,h,vary(c,.15),{wob:.014,...o});
export function shell(){part(N0);setWarp(P.slump);seed(11);steps({walls:()=>lite(.55,walls,.008),timber,roof,inside:()=>lite(.8,inside,.003),floors:()=>lite(.85,floors,.003),stairs,mossy});setWarp(null)}
const mossC=[.17,.26,.05],mort=(w,o)=>panel(w,{y0:-.2,top:()=>3.3,cell:.4,mat:'stone',d:-.122,c:[.09,.075,.11],...o});
function walls(){const o={y0:-.2,y1:3.3,hs:[.3,.5],ws:[.42,.95],dep:.2},tint=(a,y)=>rnd()<.14?col('#a08c96'):rnd()<.2?col('#6a6488'):purple;
 mort(W.front,{a0:D.z0,a1:D.z1,holes:[H.door,H.win]});stones(W.front,{a0:D.z0-.04,a1:D.z1+.04,...o,holes:[{...H.door,gap:.3},H.win],tint});voussoirs(W.front,H.door,{tint:col('#a497b4'),w:.3,n:11,out:.09,dep:.3});
 mort(W.left,{a0:D.x0,a1:-.1,holes:[H.sk]});stones(W.left,{a0:D.x0+.15,a1:-.17,...o,holes:[H.sk],tint:()=>grey});mort(W.right,{a0:D.x0,a1:-.1});stones(W.right,{a0:D.x0+.15,a1:-.17,...o,tint});
 mort(W.back,{a0:D.z0,a1:D.z1,holes:[H.bdoor]});stones(W.back,{a0:D.z0-.04,a1:D.z1+.04,...o,holes:[{...H.bdoor,gap:.27}],tint:()=>grey});voussoirs(W.back,H.bdoor,{tint:grey,out:.08,dep:.26});
 const rv=[.27,.23,.3];for(const[w,h]of[[W.front,H.door],[W.front,H.win],[W.back,H.bdoor],[W.left,H.sk]])reveal(w,h,.46,'stone',rv);
 // the big window is mostly clear, so the curtains can be seen
 leaded(W.front,H.win,{lat:.26,depth:.2,frame:.12,fd:.13,wood:oak,clear:(x,y)=>{const a=-x;return a>H.win.a0+.26&&a<H.win.a1-.26&&y>H.win.y0+.12&&y<H.win.y1-.52},mull:[[[2.6,.78],[2.6,2.72]],[[1.3,2.22],[3.9,2.22]]]});
 on(W.front,2.6,H.win.y0,0,()=>{const w=2.6;bx('wood',-w/2-.16,w/2+.16,-.13,.024,-.12,.24,oak,{bev:.02,seg:[6,1,1],rough:.008});bx('stone',-w/2-.2,w/2+.2,1.924,2.22,-.1,.09,vary(purple),{bev:.03,seg:[6,2,1],rough:.014})});
 leaded(W.left,H.sk,{});
 // upstairs: sallow plaster, damp at the bottom, one long crack
 seed(21);const pc=col('#c2ad84'),disp=(a,y)=>.022*fbm(a*1.1,y*1.1)+.006*noise(a*6,y*6),shade=(a,y)=>{const b=fbm(a*.8+4,y*.8),k=(1+b*.24)*mix(.62,1,sstep(3.3,4.3,y+noise(a*2)*.35));const c=pc.map(v=>v*k),d=sstep(.32,.6,fbm(a*.9+9,y*.5,2));return lerpc(c,[.10*k,.115*k,.045*k],d*.7)},U={y0:3.3,cell:.22,disp,shade};
 panel(W.jet,{...U,a0:D.z0+.02,a1:D.z1-.02,top:roofY,kinks:[D.rz],cell:.13,holes:[H.u1,H.u2,H.eye]});panel(W.back,{...U,a0:D.z0+.02,a1:D.z1-.02,top:roofY,kinks:[D.rz],holes:[H.b1,H.bg],cell:.17});
 panel(W.left,{...U,a0:D.x0+.02,a1:.48,top:()=>D.P,holes:[H.sl,H.sb]});panel(W.right,{...U,a0:D.x0+.02,a1:.48,top:()=>D.P,holes:[H.sr]});
 const curt=(m,o)=>(x,y)=>Math.abs(-x-m-o)<.13+.05*Math.abs(y-5.6)?(rnd()<.6?'yellow':'sick'):'curt';
 const iris=(x,y)=>{const a=-x-(D.rz+.34),b=y-(EY-.02),r=Math.hypot(a,b*1.05);return r<.25?'dim':r<.56?(rnd()<.6?'acid':'olive'):rnd()<.7?'pale':'yellow'};
 for(const[w,h,o={}]of[[W.jet,H.u1,{lat:.2,kinds:curt(.52,.10)}],[W.jet,H.u2,{lat:.2,kinds:curt(2.4,-.08)}],[W.jet,H.eye,{lat:.155,asp:1.0,kinds:iris}],[W.left,H.sl],[W.left,H.sb],[W.right,H.sr],[W.back,H.b1],[W.back,H.bg]]){reveal(w,h,.4,'plaster',[.35,.29,.18]);const e=h.poly,m=h.r||e?[]:[[[(h.a0+h.a1)/2,h.y0],[(h.a0+h.a1)/2,h.y1]]];leaded(w,h,{depth:e?.04:.1,frame:e?.15:h.r?.15:.1,fd:e?.26:.2,wood:oakD,mull:m,...o});if(!h.r&&!e)on(w,(h.a0+h.a1)/2,h.y0,0,()=>{const q=(h.a1-h.a0)/2;bx('wood',-q-.14,q+.14,-.12,.014,-.1,.15,vary(oak),{bev:.014,seg:[4,1,1],rough:.006});bx('wood',-q-.2,q+.2,h.y1-h.y0-.014,h.y1-h.y0+.16,-.08,.1,vary(oakD),{bev:.016,seg:[5,1,1],rough:.008})})}
 for(const[a,b,c,d,e,f]of[[-.45,0,-.2,3.4,D.z0,-.64],[-.45,0,-.2,3.4,.64,D.z1],[-.45,0,2.62,3.4,-.66,.66],[D.x0,.1,-.2,3.4,4.05,D.z1],[D.x0,.1,-.2,3.4,D.z0,-1.15],[D.x0,-10.15,-.2,3.4,.04,D.z1],[D.x0,-10.15,-.2,3.4,D.z0,-.98],[D.x0,-10.15,2.42,3.4,-1,.1]])colBox(a,b,c,d,e,f);
 for(const[y,Y]of[[3.4,4.9],[4.9,6.5],[6.5,8]]){colBox(.1,.5,y,Y,D.z0,D.z1);colBox(D.x0,-10.15,y,Y,D.z0,D.z1);colBox(D.x0,.1,y,Y,4.05,D.z1);colBox(D.x0,.1,y,Y,D.z0,-1.15)}}
function timber(){seed(31);const x=D.jet+.03,z0=D.z0,z1=D.z1;
 for(let z=z0+.25;z<z1;z+=.58)TB([-.2,3.2,z],[D.jet+.17+rnd(.05),3.2,z],.15,.2,oak);TB([D.jet+.02,3.46,z0-.14],[D.jet+.02,3.46,z1+.14],.27,.28);TB([x,6.62,z0-.02],[x,6.58,z1+.02],.2,.24);TB([x,7.62,z0-.02],[x,7.6,z1+.02],.18,.2);
 for(const z of[z0+.12,1.46,z1-.12])TB([x,3.58,z],[x,6.55,z],.2,.18);for(const z of[z0+.12,-.35,3.25,z1-.12])TB([x,6.7,z],[x,7.55,z],.17,.15);TB([x,3.65,-.95],[x,4.8,-1.42],.13,.13);TB([x,3.65,3.85],[x,4.8,4.3],.13,.13);TB([x,4.82,z0+.2],[x,4.80,z1-.2],.15,.16);
 TB([x,7.72,.1],[x,8.5,.1],.15,.14);TB([x,7.72,2.8],[x,8.5,2.8],.15,.14);TB([x,10.05,.05],[x,10.03,2.85],.17,.17);TB([x,10.1,D.rz],[x,12.6,D.rz],.17,.16);TB([x,7.75,-.85],[x,9.2,.0],.15,.13);TB([x,7.75,3.75],[x,9.2,2.9],.15,.13);
 // the eyelid: three heavy curved timbers, half closed
 for(let k=0;k<3;k++){const p=[];for(let i=0;i<=12;i++){const t=i/6-1;p.push([D.jet+.13+.05*k,EY+(.80-.20*k)*(1-t*t)**.7-.10*t+.13,D.rz+t*(EW+.10)])}tube('wood',p,t=>.135*(.5+.5*Math.sin(t*3.14)),vary(k?oak:oakD,.12),{sides:8,curve:true,seg:22})}
 {const p=[];for(let i=0;i<=10;i++){const t=i/5-1;p.push([D.jet+.1,EY-.62*(1-t*t)**.85-.10*t-.16,D.rz+t*(EW*.86)])}tube('wood',p,t=>.075*(.4+.6*Math.sin(t*3.14)),vary(oak),{sides:7,curve:true,seg:18})}
 // brackets under the jetty
 for(const z of[z0+.14,.95,z1-.14])tube('wood',[[.06,2.1,z],[.1,2.55,z],[.28,2.92,z],[.56,3.14,z]],.1,vary(oak,.1),{sides:7,curve:true,seg:9});
 for(const[w,z]of[[W.left,z1],[W.right,z0]]){const s=z>1?1:-1,q=z+s*.01;TB([D.x0-.1,3.46,q],[.55,3.46,q],.24,.26);TB([D.x0-.1,6.62,q],[.55,6.62,q],.2,.2);TB([D.x0-.1,7.62,q],[.55,7.62,q],.2,.2);for(const X of[D.x0+.12,-7.4,-5.0,-2.6,.32])TB([X,3.58,q],[X,7.55,q],.2,.16);TB([-9.9,3.65,q+0],[-10.35,5.4,q],.14,.12);TB([-7.2,3.65,q],[-5.2,6.5,q],.15,.13);TB([-2.4,6.4,q],[.1,3.7,q],.15,.12)}
 {const X=D.x0-.02;TB([X,3.46,z0-.1],[X,3.46,z1+.1],.24,.26);TB([X,6.62,z0-.02],[X,6.62,z1+.02],.2,.22);TB([X,7.62,z0-.02],[X,7.62,z1+.02],.18,.2);for(const z of[z0+.12,.55,2.45,z1-.12])TB([X,3.6,z],[X,7.55,z],.2,.17);TB([X,10.35,.1],[X,10.35,2.8],.17,.17);TB([X,10.4,D.rz],[X,12.6,D.rz],.17,.16);TB([X,7.7,-.6],[X,10.2,.7],.15,.14);TB([X,7.7,3.5],[X,10.2,2.2],.15,.14);TB([X,3.65,-1.3],[X,6.5,.4],.14,.12)}}
/** boards of one roof slope: plan rectangle, height fn, cut regions */
export function deck(y,x0,x1,z0,z1,alongX,cuts,c,keep=[]){const lines=(a,b,s)=>{const n=Math.max(1,Math.round((b-a)/s));return[...Array(n+1)].map((_,i)=>mix(a,b,i/n))};const X=lines(x0,x1,alongX?.35:.17),Z=lines(z0,z1,alongX?.17:.35);const cc={};
 for(let i=0;i<X.length-1;i++)for(let j=0;j<Z.length-1;j++){let ps=[[[X[i],Z[j]],[X[i+1],Z[j]],[X[i+1],Z[j+1]],[X[i],Z[j+1]]]];for(const f of keep)ps=ps.map(p=>clip(p,f)).filter(p=>p.length);for(const h of cuts)ps=ps.flatMap(p=>cutOut(p,h));const row=alongX?j:i,k=cc[row]??=[vary(c,.22),rnd(9),rnd(9)];const e=.01,mx=(X[i]+X[i+1])/2,mz=(Z[j]+Z[j+1])/2,gx=(y(mx+e,mz)-y(mx-e,mz))/(2*e),gz=(y(mx,mz+e)-y(mx,mz-e))/(2*e),l=Math.hypot(gx,1,gz),n=[-gx/l,1/l,-gz/l];
  for(const p of ps)for(const s of[-1,1]){const h=s>0?.045*l:0,P=[],N=[],U=[],I=[];for(const q of p){P.push(q[0],y(q[0],q[1])+h,q[1]);N.push(n[0]*s,n[1]*s,n[2]*s);U.push(...(alongX?[q[1]*Math.hypot(1,gz)+k[1],q[0]+k[2]]:[q[0]*Math.hypot(1,gx)+k[1],q[1]+k[2]]))}for(let t=1;t<p.length-1;t++)I.push(0,t,t+1);const a=V(P[3]-P[0],P[4]-P[1],P[5]-P[2]),b=V(P[I[2]*3]-P[0],P[I[2]*3+1]-P[1],P[I[2]*3+2]-P[2]);if(a.cross(b).dot(V(N[0],N[1],N[2]))<0)for(let t=0;t<I.length;t+=3){const w=I[t+1];I[t+1]=I[t+2];I[t+2]=w}emit('wood',P,N,U,s>0?[.05,.04,.045]:k[0],I)}}}
/** shingles on one slope. eave = [a,yBottom] start, dir = plan direction going up, along = plan direction along the eave */
export function shingles(o){const{org,up,al,len,run,slope,ok,tint,mat='slate',ex=.2,ws=[.17,.3],th=.016,tw=1.6}=o;const L=run*Math.hypot(1,slope),ang=Math.atan(slope),n=Math.ceil((L-ex*1.3)/ex);for(let r=0;r<n;r++){let a=-rnd(.15);while(a<len){const w=rnd(...ws),s=Math.min(r*ex+rnd(-.02,.02),L-.05),m=a+w/2;const hz=s*Math.cos(ang),hzc=(s+ex*.55)*Math.cos(ang),px=org[0]+up[0]*hz+al[0]*m,pz=org[2]+up[1]*hz+al[1]*m,cx=org[0]+up[0]*hzc+al[0]*m,cz=org[2]+up[1]*hzc+al[1]*m;a+=w;if(m<0||m>len||!ok(cx,cz,w))continue;const py=org[1]+hz*slope+.05/Math.cos(ang),lift=rnd()<.05?rnd(.03,.07):rnd(.0,.012);const lx=ex*1.55;
  const m4=new T.Matrix4(),U=V(up[0]*Math.cos(ang),Math.sin(ang),up[1]*Math.cos(ang)),A=V(al[0],0,al[1]),N=V().crossVectors(U,A);let S=A.clone();if(N.y<0){N.negate();S.negate()}m4.makeBasis(S,U,N);m4.setPosition(px,py,pz);const c=vary(tint(cx,cz,s),.2),g=.006;withM(m4,()=>at([0,0,0],[-(3.2+lift*60),0,rnd(-tw,tw)],()=>{const x=w/2-g,e=[rnd(-.018,.012),rnd(-.022,.004),rnd(-.018,.012)],T0=th*rnd(.8,1.5);const top=[[-x,e[0]],[0,e[1]],[x,e[2]],[x,lx],[-x,lx]];const P=[],N=[],U=[],I=[],[ua,ub]=uvo();for(const q of top){P.push(q[0],q[1],T0+.012);N.push(0,0,1);U.push(q[0]+ua,q[1]+ub)}I.push(0,1,4,1,3,4,1,2,3);for(const[i,j]of[[0,1],[1,2],[2,3],[4,0]]){const b=P.length/3,A=top[i],B=top[j],nx=B[1]-A[1],ny=-(B[0]-A[0]),l=Math.hypot(nx,ny);for(const[q,z]of[[A,T0+.012],[A,-.012],[B,-.012],[B,T0+.012]]){P.push(q[0],q[1],z);N.push(nx/l,ny/l,0);U.push(q[0]+ua+z,q[1]+ub+z)}I.push(b,b+1,b+2,b,b+2,b+3)}emit(mat,P,N,U,c,I)}))}}}

// ---------------- inside
/** plum boards with a rail, up to 1.25 m */
export const boardsW=(w,{a0,a1,y0,h=1.25,holes=[]})=>{panel(w,{a0,a1,y0,top:()=>y0+h,holes,cell:.4,mat:'cloth',c:[.03,.012,.024],d:.002});for(let a=a0;a<a1-.03;){const q=Math.min(rnd(.17,.25),a1-a),m=a+q/2;let p0=a+.003,p1=a+q-.003;for(const o of holes)if(o.a0<p1&&o.a1>p0&&o.y0<y0+h){if(o.a0>p0)p1=Math.min(p1,o.a0);else if(o.a1<p1)p0=Math.max(p0,o.a1);else p1=p0}if(p1-p0>.03)on(w,(p0+p1)/2,y0+h/2,.012,()=>box('wood',p1-p0,h,.022,vary(plum,.2),{bev:.005,seg:[1,3,1],skip:'-z'}));a+=q}let R=[[a0,a1]];for(const o of holes)if(o.y0<y0+h)R=R.flatMap(([p,q])=>o.a1<=p||o.a0>=q?[[p,q]]:[[p,o.a0],[o.a1,q]].filter(r=>r[1]-r[0]>.04));for(const[p,q]of R){on(w,(p+q)/2,y0+h+.03,.03,()=>box('wood',q-p,.07,.06,vary(oakR,.1),{bev:.012,seg:[Math.ceil((q-p)/.6),1,1],skip:'-z',rough:.003}));on(w,(p+q)/2,y0+.08,.03,()=>box('wood',q-p,.16,.045,vary(oakD,.1),{bev:.01,seg:[Math.ceil((q-p)/.6),1,1],skip:'-z'}))}};
export const boards=(y,x0,x1,z0,z1,{down=false,c=col('#7a4c40'),hole=null,along='x'}={})=>{for(let z=z0,i=0;z<z1-.02;i++){const w=Math.min(rnd(.2,.34),z1-z);let x=x0-(i%3)*.8;while(x<x1){const l=rnd(2,3.6),a=Math.max(x,x0),b=Math.min(x+l,x1);x+=l;if(b-a<.05)continue;let S=[[a,b]];if(hole&&z+w/2>hole[2]&&z+w/2<hole[3])S=S.flatMap(([p,q])=>[[p,Math.min(q,hole[0])],[Math.max(p,hole[1]),q]].filter(r=>r[1]-r[0]>.04));for(const[p,q]of S)at([(p+q)/2,y+(down?-1:0)*rnd(.004)-(down?0:rnd(.004)),z+w/2],[0,0,0],()=>box('wood',q-p-.006,.032,w-.009,vary(c,.2),{bev:.006,seg:[Math.max(1,Math.round((q-p)/.8)),1,1],skip:down?'+y':'-y',grain:0}))}z+=w}};
/** the wallpaper: his own design. drink = how brown the damp is */
export const paperW=(w,{a0,a1,y0,top,holes=[],kinks=[],cell=.35,c=col('#b08a34'),d=0})=>panel(w,{a0,a1,y0,top,holes,kinks,cell,mat:'paper',d,shade:(a,y)=>{const k=1+.13*fbm(a*.7,y*.7),s=sstep(.38,.7,fbm(a*.5+3,y*.4+7,3))*.55,e=.72+.28*sstep(0,.7,y-y0+.35);return lerpc(c,[c[0]*.42,c[1]*.34,c[2]*.4],s).map(v=>v*k*e)}});
const frameIn=(w,h)=>on(w,(h.a0+h.a1)/2,h.y0,.01,()=>{const a=(h.a1-h.a0)/2,t=h.y1-h.y0;for(const s of[-1,1])bx('wood',s<0?-a-.12:a-.024,s<0?-a+.024:a+.12,-.02,t+.02,-.03,.03,vary(oakR,.12),{bev:.008,seg:[1,3,1]});bx('wood',-a-.17,a+.17,t-.024,t+.13,-.03,.04,vary(oakR,.12),{bev:.008,seg:[4,1,1]});bx('wood',-a-.17,a+.17,-.1,.024,-.03,.12,vary(oakR,.12),{bev:.01,seg:[4,1,1]})});
/** a partition: two papered faces and a cased doorway */
const PD={a0:.3,a1:1.36};export const door1={...PD,y0:D.F1,y1:2.37},door2={...PD,y0:D.F2,y1:5.55};
const casing=(x0,x1,h)=>{for(const s of[-1,1]){const z=s<0?h.a0:h.a1;bx('wood',x0-.05,x1+.05,h.y0,h.y1+.0,s<0?z-.13:z-.022,s<0?z+.022:z+.13,vary(oakR,.1),{bev:.012,seg:[1,6,1],rough:.003})}bx('wood',x0-.065,x1+.065,h.y1-.02,h.y1+.17,h.a0-.18,h.a1+.18,vary(oakR,.1),{bev:.014,seg:[1,1,4],rough:.003});bx('wood',x0-.02,x1+.02,h.y0-.02,h.y0+.012,h.a0,h.a1,vary(oakD),{bev:.004})};
export const LIV=col('#b58c2c'),KIT=col('#8f9a5e'),WARD=col('#7d8a4a'),GRIP=col('#a4502e');
function inside(){seed(51);const F=D.F1,C=3.14;
 bx('cloth',-10.2,-.4,.09,.135,-1.2,4.1,[.02,.013,.018],{bev:0,skip:'-y'});boards(F-.016,-6.78,-.02,-1.18,4.08,{c:col('#6e4430')});bx('stone',-.5,.06,-.1,F-.03,-.64,.64,vary(purple),{bev:.02,seg:[1,1,4]});
 // kitchen floor: worn stone flags in two colours
 for(let i=0;i<9;i++)for(let j=0;j<14;j++){const s=.378,x=-10.17+i*s,z=-1.16+j*s,x1=Math.min(x+s,-6.8),z1=Math.min(z+s,4.08);if(x1-x<.04||z1-z<.04)continue;bx('stone',x+.004,x1-.004,.1,F+rnd(-.0035,.002),z+.004,z1-.004,vary((i+j)&1?col('#b9ac86'):col('#6d2f2c'),.13),{bev:.008,skip:'-y'})}
 const fh=[H.door,H.win];boardsW(W.fi,{a0:-1.15,a1:4.05,y0:F,holes:fh,h:.6});paperW(W.fi,{a0:-1.15,a1:4.05,y0:F+.6,top:()=>C+.14,holes:fh,cell:.25,c:LIV});voussoirs(W.fi,H.door,{tint:col('#8d7a9c'),w:.2,out:.05,dep:.14,n:11,legs:true});
 frameIn(W.fi,H.win);
 boardsW(W.li,{a0:-6.7,a1:-.45,y0:F,h:1.0});paperW(W.li,{a0:-6.7,a1:-.45,y0:F+1,top:()=>C+.14,c:LIV});boardsW(W.ri,{a0:-6.7,a1:-.45,y0:F,h:1.0});paperW(W.ri,{a0:-6.7,a1:-.45,y0:F+1,top:()=>6.52,c:LIV});
 // partition living room / kitchen: whole wall from the stairs to the left wall
 boardsW(W.pg,{a0:-.17,a1:4.05,y0:F,holes:[door1],h:1});paperW(W.pg,{a0:-.17,a1:4.05,y0:F+1,top:()=>C+.14,holes:[door1],c:LIV});
 const kt=(a,y)=>{const k=1+.14*fbm(a,y);return lerpc(KIT.map(v=>v*k),[.22,.15,.06],sstep(.35,.7,fbm(a*.7+5,y*.7,8))*.6)},kp=(w,o)=>{panel(w,{y0:F+1.1,top:()=>C+.14,mat:'plaster',cell:.3,shade:kt,...o});boardsW(w,{a0:o.a0,a1:o.a1,y0:F,h:1.1,holes:o.holes||[]})};
 kp(W.pk,{a0:-1.15,a1:4.05,holes:[door1]});kp(W.bi,{a0:-1.15,a1:4.05,holes:[H.bdoor]});kp(W.li,{a0:-10.15,a1:-6.86,holes:[H.sk]});kp(W.ri,{a0:-10.15,a1:-6.86});frameIn(W.li,H.sk);casing(-6.86,-6.7,door1);voussoirs(W.bi,H.bdoor,{tint:grey,w:.17,out:.04,dep:.1,n:9});
 bx('wood',-6.86,-6.7,2.0,3.2,-1.15,-.2,oakD,{bev:0});
 // first floor
 const C2=6.24,w2=(w,o,c)=>{boardsW(w,{a0:o.a0,a1:o.a1,y0:D.F2,h:.85,holes:o.holes||[]});paperW(w,{y0:D.F2+.85,top:()=>C2+.14,c,...o})};
 w2(W.ji,{a0:-1.15,a1:4.05,holes:[H.u1,H.u2]},WARD);w2(W.li,{a0:-6,a1:.1,holes:[H.sl]},WARD);paperW(W.ri,{a0:-.45,a1:.1,y0:D.F2,top:()=>C2+.14,c:WARD});
 w2(W.pw,{a0:-.12,a1:4.05,holes:[door2]},WARD);w2(W.pc,{a0:-.12,a1:4.05,holes:[door2]},GRIP);casing(-6.16,-6.0,door2);bx('wood',-6.17,-5.99,3.4,C2,-.17,-.08,oakR,{bev:.01,seg:[1,6,1]});
 w2(W.li,{a0:-10.15,a1:-6.16,holes:[H.sb]},GRIP);w2(W.bi,{a0:-1.15,a1:4.05,holes:[H.b1]},GRIP);w2(W.ri,{a0:-10.15,a1:-6.7,holes:[H.sr]},GRIP);for(const[w,h]of[[W.ji,H.u1],[W.ji,H.u2],[W.li,H.sl],[W.li,H.sb],[W.bi,H.b1],[W.ri,H.sr]])frameIn(w,h);
 // attic: rough lime wash, as far as it goes
 const at2=(a,y)=>{const k=1+.16*fbm(a*.9,y*.9);return lerpc(col('#8a7a86').map(v=>v*k),[.12,.075,.06],sstep(.3,.6,fbm(a*.8+2,y*.8,4))*.7)},G={y0:D.F3,mat:'plaster',cell:.3,shade:at2};
 panel(W.li,{...G,a0:-10.15,a1:.1,top:()=>roofY(4.05)});panel(W.ri,{...G,a0:-10.15,a1:.1,top:()=>roofY(-1.15)});panel(W.bi,{...G,a0:-1.15,a1:4.05,top:roofY,kinks:[D.rz],holes:[H.bg]});panel(W.ji,{...G,a0:-1.15,a1:4.05,top:roofY,kinks:[D.rz],holes:[H.eye],cell:.16});
 for(const h of[H.eye,H.bg]){const p=P.outline(h,18),w=h.poly?W.ji:W.bi;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];beam(pt(w,a[0],a[1],.02),pt(w,b[0],b[1],.02),h.poly?.08:.17,.14,vary(oakR,.12),{seg:.7})}}
 colBox(-6.86,-6.7,F,3.2,-.17,.3);colBox(-6.86,-6.7,F,3.2,1.36,4.05);colBox(-6.86,-6.7,2.37,3.2,.3,1.36);colBox(-6.86,-6.7,F,3.2,-1.15,-.17);colBox(-6.16,-6,D.F2,6.4,-.17,.3);colBox(-6.16,-6,D.F2,6.4,1.36,4.05);colBox(-6.16,-6,5.55,6.4,.3,1.36);colBox(D.x0,0,-.2,F,D.z0,D.z1)}
// ---------------- floors with their beams
export const HO1=[-6.65,-3.0,-1.15,-.17],HO2=[-6.43,-3.2,-1.15,-.17];
/** a turned finger: bony baluster */
export const bony=(h,c=col('#8a5638'))=>lathe('wood',[[.001,0],[.03,0],[.032,.03],[.018,.05],[.016,h*.22],[.027,h*.30],[.027,h*.34],[.016,h*.42],[.015,h*.58],[.025,h*.65],[.025,h*.69],[.014,h*.77],[.019,h*.9],[.024,h*.95],[.016,h],[.001,h]],vary(c,.14),{seg:8});
function floors(){seed(71);for(const[F,ho,x1,cu,cd]of[[D.F2,HO1,.13,'#7a4c38','#4a3028'],[D.F3,HO2,.13,'#6a5148','#54382f']]){for(const[a,b,c,d]of[[-10.15,ho[0],-1.15,4.05],[ho[0],ho[1],-.17,4.05],[ho[1],x1,-1.15,4.05]]){bx('cloth',a+.03,b-.03,F-.13,F-.06,c+.03,d-.03,[.012,.008,.01],{bev:0});colBox(a,b,F-.3,F,c,d)}
  boards(F-.016,-10.15,x1,-1.15,4.05,{hole:ho,c:col(cu)});boards(F-.145,-10.15,F>5?x1:-.45,-1.15,4.05,{hole:ho,down:true,c:col(cd)});
  for(let x=-9.7;x<-.3;x+=.86){const z0=x>ho[0]-.1&&x<ho[1]+.1?-.17:-1.15;TB([x,F-.25,z0],[x,F-.25,4.05],.14,.18,oak,{seg:.8})}TB([-10.15,F-.25,-.12],[-.4,F-.25,-.12],.14,.26,oakD);
  for(const x of[ho[0]-.03,ho[1]+.03])TB([x,F-.16,-1.15],[x,F-.16,-.1],.08,.26,oakD)}
 bx('wood',-.52,.12,3.2,3.26,-1.15,4.05,vary(oakR),{bev:.012,seg:[1,1,8]});
 const rail=(F,a,b,skip=0)=>{const L=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.round(L/.17);for(let i=0;i<=n-skip;i++){const t=i/n;at([mix(a[0],b[0],t),F+.03,mix(a[1],b[1],t)],[0,0,0],()=>bony(.86))}beam([a[0],F+.93,a[1]],[b[0],F+.93,b[1]],.1,.08,vary(oakR,.1),{ch:.3,wob:.006});beam([a[0],F+.02,a[1]],[b[0],F+.02,b[1]],.1,.05,vary(oakD,.1),{wob:.003});colBox(Math.min(a[0],b[0])-.05,Math.max(a[0],b[0])+.05,F,F+1,Math.min(a[1],b[1])-.05,Math.max(a[1],b[1])+.05)};
 rail(D.F2,[-6.0,-.13],[-3.0,-.13]);rail(D.F3,[-3.2,-1.1],[-3.2,-.13]);rail(D.F3,[-6.4,-.13],[-3.2,-.13],1);
 // tie beams and rafters in the attic
 for(const x of[-2.9,-7.6]){TB([x,10.05,-.2],[x,10.05,3.1],.18,.22,oak);TB([x,10.1,D.rz],[x,12.6,D.rz],.16,.16,oak);for(const s of[-1,1])TB([x,8.35,D.rz+s*2.55],[x,10.0,D.rz+s*1.25],.12,.14,oak)}
 for(let x=-9.9;x<.2;x+=.98)for(const s of[-1,1])TB([x,roofY(D.rz+s*2.6)-.09,D.rz+s*2.6],[x,roofY(D.rz+s*.05)-.09,D.rz+s*.05],.11,.15,oak,{seg:.9})}
function flight(n,x0,y0,y1,tr,c,close){const rh=(y1-y0)/n,z0=-1.13,z1=-.2;for(let i=0;i<n;i++){const x=x0-i*tr,y=y0+(i+1)*rh;if(i<n-1)bx('wood',x-tr-.03,x+.03,y-.05,y,z0,z1,vary(c,.16),{bev:.013,seg:[1,1,4],rough:.006,grain:2});bx('wood',x-.03,x,y-rh,y-.05,z0+.02,z1-.02,vary(oak,.12),{bev:.003,grain:2,seg:[1,1,3]})}
 beam([x0+.06,y0,z1+.02],[x0-(n-1)*tr,y1-.18,z1+.02],.07,.4,oakD,{wob:.006});for(let i=0;i<n-1;i++)at([x0-(i+.5)*tr,y0+(i+1)*rh,z1-.03],[0,0,0],()=>bony(.86));beam([x0+.1,y0+1.0,z1-.03],[x0-(n-1)*tr-.05,y1+.93,z1-.03],.09,.08,oakR,{wob:.005,ch:.3});
 // worn red runner
 for(let i=0;i<n-1;i++){const x=x0-i*tr,y=y0+(i+1)*rh,r=col('#7d1420');bx('cloth',x-tr,x+.036,y-.002,y+.007,z0+.2,z1-.2,vary(r,.1),{bev:.003});bx('cloth',x,x+.012,y-rh+.007,y,z0+.2,z1-.2,r.map(v=>v*.7),{bev:0});tube('metal',[[x+.015,y-rh+.012,z0+.16],[x+.015,y-rh+.012,z1-.16]],.007,col('#c9973f'),{sides:5})}
 colRamp(x0+.08,y0,x0-(n-1)*tr-.08,y1,z0-.02,z1+.03);for(let i=2;i<n;i+=2){const x=x0-i*tr;colBox(x-tr*2,x,y0+(i-1)*rh-.1,y0+i*rh+.9,z1-.03,z1+.03)}
 if(close)for(let x=x0-.1;x>x0-(n-1)*tr;x-=.21){const t=y0+(x0-x)/tr*rh-.14;if(t-y0>.12)bx('wood',x-.205,x,y0,Math.min(t,y1-.2),z1-.0,z1+.03,vary(plum,.2),{bev:.006,seg:[1,Math.ceil(t/.5),1]})}
 else{const a=[],b=[];surf('wood',10,3,(u,v)=>{const x=mix(x0,x0-(n-1)*tr,u);return[x,y0+(x0-x)/tr*rh-.13,mix(z0,z1,v)]},oakD,{uv:(u,v)=>[v,u*5],flip:false})}}
const newel=(x,y)=>at([x,y,-.23],[0,0,0],()=>{bx('wood',-.07,.07,0,1.08,-.07,.07,oakD,{bev:.015,seg:[1,4,1]});lathe('wood',[[.09,1.08],[.1,1.1],[.1,1.13],[.05,1.15],[.04,1.17],[.001,1.18]],oakR,{seg:14})});
export const NEW=[[-2.2,D.F1],[-2.24,D.F2]];
function stairs(){seed(81);flight(18,-2.3,D.F1,D.F2,.255,oakR,true);flight(17,-2.35,D.F2,D.F3,.255,oakR,false);for(const[x,y]of NEW)newel(x,y);
 colBox(-6.65,-4.2,D.F1,1.9,-.2,-.17)}
function mossy(){seed(91);const G=[];for(let i=0;i<120;i++){const w=pick([0,0,1,2,3]),a=rnd();const p=w==0?[rnd(.05,.2),0,mix(D.z0,D.z1,a)]:w==1?[mix(D.x0,0,a),0,D.z1+rnd(.05,.2)]:w==2?[mix(D.x0,0,a),0,D.z0-rnd(.05,.2)]:[D.x0-rnd(.05,.2),0,mix(D.z0,D.z1,a)];if(w==0&&Math.abs(p[2])<1)continue;at(p,[0,rnd(360),0],()=>geo('moss',new T.IcosahedronGeometry(rnd(.08,.2),1).scale(1.2,.5,1),vary(col('#6f8a2c'),.25),{rough:.03,freq:9}));if(i%2)G.push({p:V(...p).add(V(0,.05,0)),n:V(0,1,0)})}tufts(G,{len:.17,n:9,w:.009})}
