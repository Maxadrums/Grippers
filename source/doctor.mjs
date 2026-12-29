// Dr Grippers himself. Face after the concept sketch: tiny cap, swept hair, heavy lids, long drooping nose, sly smile.
import {T,V,rnd,pick,clamp,mix,sstep,noise,fbm,col,vary,lerpc,at,withM,emit,box,tube,ball,ring,cyl,lathe,surf,geo,noCast,seed} from './lib.mjs';
import {Sculpt,stamp,frameY} from './sculpt.mjs';import {handG,skinG,hand} from './hands.mjs';import {curve,patch,piping,edge,strap,over} from './cloth.mjs';import {cells} from './atlas.mjs';import * as P from './plan.mjs';
const S0={};const draw=(key,mk,o,mat='cloth')=>{stamp(key,()=>{S0[key]=mk();return S0[key].mesh({...o,id:key})},mat);return S0[key]??=mk()};
// ---------- head: ears at 0, face +z, chin near -.15, crown near .14
const MO=(t)=>{// mouth line, t -1..1. the left corner (t=1) sneaks up into the cheek
 const x=t*.037+.003,y=-.1035+(t>0?.0175*t*t:.004*t*t)-.0015*Math.sin(t*3),z=.0985-.030*t*t;return[x,y,z]};
export const headG=s=>{s.tag='a';
 s.ell([0,.056,-.014],[.0745,.088,.094],.02);s.ell([0,.074,.028],[.064,.055,.058],.03);s.ell([0,-.02,.03],[.056,.075,.05],.03);s.ell([0,-.075,.036],[.044,.055,.046],.03);
 for(const q of[-1,1]){s.ell([q*.046,-.021,.055],[.0195,.0135,.02],.018);s.cap([q*.056,-.05,.0],[q*.018,-.13,.06],.0175,.014,.025);s.ell([q*.063,-.072,.05],[.017,.032,.026],.022,true,'none');s.ell([q*.071,.03,.036],[.013,.026,.022],.02,true,'none');
  // brow bone, arched high and tired
  const b=[[.011,.0245,.083],[.027,.0375,.0835],[.043,.035,.0755],[.0565,.021,.06]];for(let i=0;i<3;i++)s.cap([q*b[i][0],b[i][1]+(q>0?.0035:0),b[i][2]],[q*b[i+1][0],b[i+1][1]+(q>0?.0035:0),b[i+1][2]],.0078,.007,.012)}
 // jaw and chin
 s.cap([-.012,-.137,.066],[.012,-.137,.066],.0155,.0155,.02);s.ell([0,-.146,.076],[.017,.0125,.013],.012);s.ell([0,-.121,.092],[.02,.0055,.009],.009,true,'none');s.ell([0,-.092,.07],[.036,.026,.028],.018);
 // the nose: a long slope that gives up near the end
 s.cap([0,.02,.081],[0,-.018,.104],.0082,.0105,.014);s.cap([0,-.018,.104],[.001,-.052,.123],.0105,.0125,.012);s.cap([.001,-.052,.123],[.002,-.082,.1305],.0125,.0145,.01);s.ell([.0025,-.0885,.1305],[.0152,.0158,.0152],.007);s.ell([0,-.016,.107],[.0086,.012,.0072],.008);s.ell([0,-.055,.1],[.0145,.03,.018],.014);
 for(const q of[-1,1]){s.ell([q*.0165,-.0705,.109],[.0095,.0118,.0155],.008);s.ell([q*.0115,-.0835,.1135],[.0042,.0036,.0075],.003,true,'dark')}s.cap([0,-.066,.096],[0,-.077,.108],.014,.012,.012);
 // eyes: sockets, heavy upper lids, two bags each
 for(const q of[-1,1]){const e=[q*.0312,.0015,.0655];s.ell([q*.0318,.0,.094],[.0215,.0165,.0205],.012,true,'none');s.lid(e,.0216,[0,.93,-.36],q>0?-.0063:-.0072,.0045);s.lid(e,.0212,[0,-1,.12],.0085,.0045);
  s.ell([q*.033,-.0185,.0805],[.0172,.0062,.0085],.006);s.ell([q*.036,-.0285,.0765],[.0165,.005,.0075],.007);s.cap([q*.018,-.0245,.0875],[q*.047,-.0235,.077],.0011,.0011,.0035,true,'crease');s.cap([q*.02,-.035,.0835],[q*.05,-.031,.0705],.001,.001,.004,true,'crease');s.cap([q*.014,.0145,.0835],[q*.034,.0195,.0865],.0011,.0011,.003,true,'crease');s.cap([q*.034,.0195,.0865],[q*.053,.009,.0715],.0011,.0011,.003,true,'crease');
  for(let i=0;i<3;i++)s.cap([q*.0555,.003-i*.006,.0615],[q*.066,.009-i*.0105,.047],.0009,.0006,.003,true,'crease');
  // smile folds: from the nose round the mouth
  const f=q>0?[[.0195,-.066,.107],[.034,-.08,.0915],[.044,-.097,.0755],[.041,-.115,.069]]:[[.0195,-.068,.107],[.033,-.086,.0905],[.0385,-.106,.0775],[.034,-.123,.072]];for(let i=0;i<3;i++)s.cap([q*f[i][0],...f[i].slice(1)],[q*f[i+1][0],...f[i+1].slice(1)],.0021,.0019,.007,true,'none');s.ell([q*.0405,-.06,.0725],[.0125,.018,.0115],.018);
  // ears, big ones
  s.ell([q*.0795,-.004,-.012],[.0082,.040,.0245],.006,false,'a',[0,q*30,q*-6]);s.ell([q*.0775,-.041,-.004],[.007,.0125,.0105],.008);s.ell([q*.0885,.004,-.003],[.0062,.0265,.0145],.004,true,'none',[0,q*30,q*-6]);s.cap([q*.0855,.017,-.006],[q*.0845,-.016,-.007],.003,.0032,.004);s.ell([q*.083,-.006,.007],[.004,.008,.004],.004)}
 // forehead: three worried lines
 for(const[y,d]of[[.053,0],[.067,.6],[.081,1.3]])for(let i=0;i<8;i++){const g=t=>{const x=(t/8-.5)*(.092-(y-.05)*.6);const yy=y+.0045*Math.sin(t*1.25+d)+(x>0?.003:0);return[x,yy,Math.sqrt(Math.max(0,1-(x/.0655)**2-((yy-.074)/.0565)**2))*.0585+.0285]};s.cap(g(i),g(i+1),.0010,.0010,.0065,true,'none')}
 // lips: thin, pressed together, one corner knows something
 for(let i=0;i<10;i++){const g=(u,o,z=0)=>{const t=u/5-1,p=MO(t);return[p[0],p[1]+o*(1-t*t*.85),p[2]+z*(1-t*t)]};s.cap(g(i,.0032),g(i+1,.0032),.0036,.0036,.005,false,'lip');s.cap(g(i,-.0046,.001),g(i+1,-.0046,.001),.0048,.0048,.005,false,'lip')}
 for(let i=0;i<10;i++){const g=u=>{const t=(u/5-1)*1.08,p=MO(t);return[p[0],p[1],p[2]+.0055-.002*t*t]};s.cap(g(i),g(i+1),.0016,.0016,.0018,true,'dark')}
 s.ell([.045,-.083,.069],[.008,.012,.008],.012);
 return s};
const facePaint=(tag,p,n)=>{const[x,y,z]=p;if(tag=='lip')return lerpc([.40,.17,.13],[.30,.10,.09],clamp(.5+noise(x*190,y*50,z*60)));let c=skinG(4)(tag,p,n);if(tag=='crease'||tag=='dark')return c;const A=Math.abs(x),spot=(X,Y,Z,r)=>sstep(r,r*.2,Math.hypot(A-X,y-Y,z-Z));
 c=lerpc(c,[.26,.12,.15],spot(.0325,-.014,.083,.029)*.95);c=lerpc(c,[.40,.22,.22],spot(.03,.012,.082,.018)*.5);c=lerpc(c,[.62,.21,.13],sstep(.034,.006,Math.hypot(x-.003,y+.088,z-.138))*.75);c=lerpc(c,[.60,.24,.16],spot(.047,-.034,.07,.024)*.45);c=lerpc(c,[.60,.25,.17],spot(.088,.012,-.015,.03)*.5);
 // grey stubble on jaw and lip
 const st=sstep(-.062,-.1,y)*sstep(.0,.03,z)*sstep(.036,.012,Math.hypot(x*.0,y+.1,(z-.15)*1.4)-.0)*0+sstep(-.066,-.105,y+A*.25)*sstep(-.01,.03,z)*(z<.127?1:0);c=lerpc(c,[.23,.2,.2],clamp(st+.55*sstep(.03,.005,Math.hypot((A-.058)*.8,(y+.075)*.7,z-.05)))*(.42+.3*noise(x*420,y*420,z*420)));
 return c};
const eyeB=(r,look)=>{const th=[0,.24,.26,.55,.6,.85,1.2,1.75],n=18,A=[],C=[],I=[],m=new T.Matrix4().makeRotationFromEuler(new T.Euler(look[0],look[1],0,'YXZ')),v=V();th.forEach((t,j)=>{for(let i=0;i<=n;i++){const a=i/n*6.2832;v.set(Math.sin(t)*Math.cos(a)*r,Math.sin(t)*Math.sin(a)*r,Math.cos(t)*r).applyMatrix4(m);A.push(v.x,v.y,v.z);C.push(...(t<.25?[.004,.004,.005]:t<.57?(i%2?[.30,.26,.05]:[.42,.38,.10]):lerpc([.80,.74,.56],[.62,.26,.16],sstep(.75,1.4,t))))}});for(let j=0;j<th.length-1;j++)for(let i=0;i<n;i++){const e=j*(n+1)+i;I.push(e,e+n+1,e+1,e+1,e+n+1,e+n+2)}emit('satin',A,A.map(x=>x/r),new Array(A.length/3*2).fill(0),C,I);const g=V(.28,.33,.9).normalize().multiplyScalar(r*.985).applyMatrix4(m);at(g.toArray(),[0,0,0],()=>ball('satin',r*.11,[1,1,1],{seg:[7,5]}))};
const HC=[.31,.28,.245],HD=[.10,.085,.08];
/** hair: a comb-over that starts at one ear, crosses under the cap and escapes on the other side */
const hairG=s=>{const L=[];let k=7;const r=()=>(k=(k*16807)%2147483647)/2147483647,R=(a,b)=>a+(b-a)*r();
 // a point on the skull: az from -1 (his right ear) to 1 (his left), el = 0 front hairline .. 1 back
 const pt=(a,e,o)=>{const t=a*1.5,f=mix(.98,2.5,e);const X=Math.sin(t),Y=Math.cos(t);const z=.058-e*.13;const w=Math.sqrt(Math.max(.05,1-((z+.014)/.108)**2));return[X*(.0765*w+o),.056+Y*(.0885*w+o)-(a*a*.012),z]};
 for(let i=0;i<38;i++){const e=(i+.5)/38*.97,o=R(.007,.0145)+.008*Math.sin(e*3),q=[];const a0=-.8+R(-.06,.08),a1=mix(.42,.80,r());for(let j=0;j<=8;j++){const t=j/8;q.push(pt(mix(a0,a1,t),clamp(e+.03*Math.sin(t*3+i*2.4)+t*.05),o*(.55+.75*Math.sin(t*2.6))))}
  // the end flicks up and out
  const z=q[8],f=R(.6,1.25);q.push([z[0]+.018*f,z[1]-.004,z[2]-.003],[z[0]+.042*f,z[1]+.004*f,z[2]-.008],[z[0]+.063*f,z[1]+R(.012,.03),z[2]-.014]);const w=R(.0072,.0105);for(let j=0;j<q.length-1;j++){const W=t=>w*Math.min(1,.55+t*2.2)*(t>.7?Math.max(.06,1-(t-.7)/.3):1);s.cap(q[j],q[j+1],W(j/(q.length-1)),W((j+1)/(q.length-1)),.0022)}}
 // front roll, brushed up from the forehead
 for(let i=0;i<9;i++){const a=mix(-.72,.62,i/8),b=pt(a,-.03,.001),m=pt(a+.12,-.04,.021),e=pt(a+.34,.12,.026),w=.0098;const f=pt(a+.62,.2,.016+.012*r());s.cap(b,m,w*.6,w,.002);s.cap(m,e,w,w*.95,.002);s.cap(e,f,w*.95,w*.35,.002)}
 // sides: short, dark, over the ears and round the neck
 s.tag='b';for(const q of[-1,1])for(let i=0;i<40;i++){const u=i/39,th=mix(60,181,u)/57.3,X=.0755*Math.sin(th),Z=-.014+.0985*Math.cos(th),y=.052+R(-.004,.004),l=(u<.14?.05-u*.12:u<.36?.034:.062+.03*sstep(.36,.9,u))+R(-.006,.006),y1=y-l,m=y-l*.5,k2=1-.12*sstep(.03,-.06,y1);s.cap([q*(X-.003*Math.sin(th)),y+.03,Z],[q*X,m,Z],.0066,.006,.004);s.cap([q*X,m,Z],[q*X*k2,y1,Z*k2-.002],.006,.0022,.003)}return s};
const hairPaint=(tag,p,n)=>{const[x,y,z]=p,f=noise(x*40,z*420,y*30),g=noise(x*25,z*150,y*40);let c=lerpc(HC,[.47,.43,.37],clamp(.4+f*.5+g*.4));if(tag=='b')c=lerpc(HD,[.2,.17,.16],clamp(.3+f*.6));return c};
/** tiny cap, brim forward */
export const capG=()=>{const c=col('#8c1524'),R=.048,H=.05;const f=(u,v)=>{const a=u*6.2832,t=v*1.5708,r=R*Math.max(0,Math.cos(t))**.8;return[Math.sin(a)*r,H*Math.sin(t)*(1+.12*Math.cos(a)*(1-v)),Math.cos(a)*r]};surf('cloth',36,12,f,c,{shade:(u,v)=>(Math.abs(((u*6)%1)-.5)>.47?.55:1),uv:(u,v)=>[u*.3,v*.1]});
 lathe('cloth',[[R*1.02,-.006],[R*1.05,-.004],[R*1.05,.008],[R*1.0,.01]],col('#4d0d16'),{seg:36});surf('satin',18,5,(u,v)=>{const a=(u-.5)*2.3,r=R*1.0+v*.036*Math.cos(a*.95);return[Math.sin(a)*r,.0+.004-.013*v*v-.010*Math.sin(a)**2*v,Math.cos(a)*r]},col('#d8b43a'),{two:true});at([0,H,0],[0,0,0],()=>ball('satin',.0055,col('#d8b43a'),{s:[1,.6,1],seg:[8,5]}));
 if(cells.cap){const[x,y,w,h]=cells.cap,S=2048;surf('print',12,6,(u,v)=>{const a=(u-.5)*1.75,t=mix(.12,.78,v),p=f(((a/6.2832)+1)%1,t/1.5708);return[p[0]*1.022,p[1]+.0005,p[2]*1.022]},[.62,.62,.6],{uv:(u,v)=>[(x+2+u*(w-4))/S,(y+h-2-v*(h-4))/S]})}};
const cap=()=>at([.014,.158,.012],[-12,14,-9],capG);
const brows=S=>{seed(77);for(const q of[-1,1])for(let i=0;i<46;i++){const t=(i+rnd())/46,x=q*mix(.009,.058,t),y=.031+(q>0?.0045:0)+.0135*Math.sin(Math.min(1,t*1.25)*2.5)-.016*sstep(.7,1,t)+rnd(-.0035,.0035),h=S.hit([x,y,.16],[0,0,-1],.2);if(!h||h.p[2]<.03)continue;const b=h.p;tube('cloth',[b,[b[0]+q*.005,b[1]+.0035,b[2]+.0035],[b[0]+q*rnd(.009,.015),b[1]+rnd(.0,.006),b[2]+.001]],t=>.0011*(1-t*.75),vary([.42,.38,.33],.25),{sides:3,caps:false})}};
/** the whole head with hair and cap. look = eye turn [down, to his left] */
export const head=({look=[.06,.42],hair=true,hat=true,eyes=true}={})=>{const S=draw('gr_head',()=>headG(new Sculpt()),{h:.0019,tris:12500,cw:.35,err:.0022,cav:.72,hot:[.30,.075,.075],paint:facePaint});if(eyes)for(const q of[-1,1])at([q*.0312,.0015,.0655],[0,0,0],()=>eyeB(.0200,look));brows(S);if(hair)draw('gr_hair',()=>hairG(new Sculpt()),{h:.0022,tris:8500,cw:.35,cav:.85,paint:hairPaint});if(hat)cap();return S};

// ---------- the body: thin, stooped, a suit from better days
const TW=[.150,.108,.150],TR=[.085,.070,.080];
const HP=[0,1.655,.115],HR=[8,-24,-5];
const R1=[[-.185,1.385,-.01],[-.30,1.13,.09],[-.315,1.36,.265]],L1=[[.185,1.385,-.01],[.30,1.12,-.07],[.085,1.02,-.20]];
const trunk=s=>{s.tag='a';s.cap([-.135,1.40,-.03],[.135,1.40,-.03],.062,.062,.06);s.ell([0,1.27,-.03],[.165,.20,.118],.06);s.ell([0,1.36,-.075],[.12,.12,.08],.06);s.ell([0,1.04,-.005],[.148,.20,.112],.07);s.ell([0,.86,-.01],[.168,.13,.125],.06);s.plane([0,.775,0],[0,-1,0],.006,'hem');return s};
const suitS=s=>{trunk(s);const arm=(a,e,w,q)=>{s.ell(a,[.066,.07,.064],.035);s.cap(a,e,.058,.05,.03);s.ell(e,[.052,.052,.052],.02);const k=e.map((v,i)=>mix(v,w[i],.96));s.cap(e,k,.05,.046,.012);
  const d=V(...w).sub(V(...e)).normalize(),c=e.map((v,i)=>mix(v,w[i],1.0));s.tag='c';s.cap(c,[c[0]+d.x*.012,c[1]+d.y*.012,c[2]+d.z*.012],.0385,.0405,.002);s.tag='a'};arm(...R1,-1);arm(...L1,1);
 // trousers
 s.tag='b';for(const q of[-1,1]){s.cap([q*.075,.84,-.01],[q*.088,.47,.005],.082,.062,.03);s.cap([q*.088,.47,.005],[q*.098,.10,-.02],.062,.055,.03);s.cap([q*.098,.13,-.02],[q*.098,.075,-.012],.058,.064,.02)}
 s.disp=(x,y,z)=>{const e=(x+.30)**2+(y-1.13)**2+(z-.09)**2,f=(x-.30)**2+(y-1.12)**2+(z+.07)**2,kn=Math.abs(y-.47)<.12&&y<.8?1:0,an=y<.24?1:0;return .0035*Math.sin((x*.6+y+z*.7)*150+noise(x*9,y*9,z*9)*5)*Math.max(Math.exp(-e*70),Math.exp(-f*70))+.003*Math.sin(y*130+noise(x*12,y*7,z*12)*4)*(kn*.8+an*1.2)+.0045*fbm(x*8,y*5,z*8)};return s};
const suitC=col('#6f5f7c'),trC=col('#51455c');
const suitPaint=(tag,p,n)=>{const[x,y,z]=p;const t=.92+.1*noise(x*260,y*260,z*260)+.12*fbm(x*7,y*7,z*7),ch=(Math.abs(((x*11+z*11)%1+1)%1-.5)>.465||Math.abs(((y*11)%1+1)%1-.5)>.465)?.82:1;if(tag=='c')return col('#ddd3bb').map(v=>v*t);if(tag=='hem')return suitC.map(v=>v*.4);const c=tag=='b'?trC:suitC;const w=sstep(.05,.0,Math.hypot(x+.30,y-1.13,z-.03)-.02)*0;return c.map(v=>v*t*ch+w)};
const neckS=s=>{s.cap([0,1.38,-.03],[0,1.60,.075],.05,.044,.03);for(const q of[-1,1])s.cap([q*.03,1.575,.075],[q*.012,1.43,.045],.0085,.0085,.012);s.ell([0,1.515,.093],[.0115,.017,.0125],.012);for(let i=0;i<4;i++)s.cap([-.03,1.50+i*.02,.075+i*.009],[.03,1.497+i*.02,.075+i*.009],.0011,.0011,.005,true,'none');return s};
/** slipper with a worn plaid and a pompom, toes +z */
const slipper=(q)=>at([q*.10,0,.02],[0,q*13,0],()=>{stamp('slip',()=>{const s=new Sculpt();s.tag='a';s.ell([0,.035,-.055],[.043,.05,.055],.03);s.ell([0,.032,.075],[.048,.045,.095],.04);s.cap([0,.04,-.04],[0,.045,.08],.04,.042,.03);s.plane([0,.004,0],[0,-1,0],.002,'sole');s.ell([0,.105,-.04],[.034,.06,.062],.012,true,'in');return s.mesh({h:.0045,tris:700,id:'slip',paint:(t,p)=>t=='sole'?[.05,.03,.02]:t=='in'?[.6,.5,.36]:(Math.abs(((p[0]*28)%1+1)%1-.5)>.36?[.55,.42,.08]:Math.abs(((p[2]*28)%1+1)%1-.5)>.36?[.10,.12,.05]:[.34,.03,.045]).map(v=>v*(1+.25*noise(p[0]*200,p[1]*200,p[2]*200)))})},'cloth');at([0,.075,.1],[0,0,0],()=>{for(let i=0;i<46;i++){const a=rnd(6.28),b=rnd(1.5),r=rnd(.017,.024);tube('cloth',[[0,0,0],[Math.sin(b)*Math.cos(a)*r,Math.cos(b)*r,Math.sin(b)*Math.sin(a)*r]],.0022,vary([.7,.55,.16],.3),{sides:3,caps:false})}})});
const wristM=(c,dir,palm,fn)=>withM(frameY(c,dir,palm),fn);
export const doctor=()=>{seed(501);const B=S0.trunk??=trunk(new Sculpt());draw('gr_suit',()=>suitS(new Sculpt()),{h:.0062,tris:11000,cw:.3,err:.003,paint:suitPaint});draw('gr_neck',()=>neckS(new Sculpt()),{h:.0032,tris:1500,paint:(t,p,n)=>{let c=skinG(4)(t,p,n);const k=sstep(1.62,1.52,p[1]);return lerpc(c,c.map(v=>v*.62),k)}});
 const ax=()=>[0,0],o={R:.15,axis:ax,far:.6};const shirt=col('#e2d8c0'),tieC=[.018,.014,.022];
 // shirt in the opening, tie, lapels with a roll, two buttons
 patch('cloth',B,[['a',[[-.052,1.445],[.052,1.445]]],['a',[[.052,1.445],[.040,1.28],[0,1.03]]],['a',[[0,1.03],[-.040,1.28],[-.052,1.445]]]],.014,shirt,{...o,off:.004});
 patch('satin',B,[['a',[[-.019,1.425],[.019,1.425]]],['a',[[.019,1.425],[.013,1.395]]],['a',[[.013,1.395],[.026,1.16],[0,1.075]]],['a',[[0,1.075],[-.026,1.16],[-.013,1.395]]],['a',[[-.013,1.395],[-.019,1.425]]]],.009,tieC,{...o,off:.0095});
 {const h=B.hit([0,1.415,.6],[0,0,-1],.8);at([0,1.42,h.p[2]+.013],[-14,0,0],()=>ball('satin',.02,[.03,.022,.034],{s:[1.0,.85,.6],seg:[10,8]}))}
 for(const q of[-1,1]){const L=[[.050,1.455],[.095,1.42],[.128,1.345],[.098,1.33],[.112,1.30],[.052,1.12],[.004,1.015],[.024,1.16],[.040,1.28]].map(([x,y])=>[q*x,y]);const g=patch('cloth',B,[['e',L],['e',[L[8],L[0]]]],.012,suitC.map(v=>v*.82),{...o,off:.0125});for(const r of g.runs)piping(edge(g,r[2]),.0024,suitC.map(v=>v*.5),{mat:'cloth',sides:5})}
 for(const y of[1.0,.92]){const h=B.hit([.014,y,.6],[0,0,-1],.8);at([.014,y,h.p[2]+.007],[90,0,0],()=>lathe('satin',[[.001,-.004],[.0125,-.004],[.0125,.002],[.009,.004],[.001,.002]],[.07,.04,.03],{seg:14}))}
 {const e=over(B,[[0,1.015],[.02,.93],[.05,.80]],{off:.006,axis:ax,far:.6});piping(e,.0035,suitC.map(v=>v*.4),{mat:'cloth'});for(const q of[-1,1]){const f=over(B,[[q*.50,.965],[q*1.05,.95]],{off:.006,axis:ax,far:.6});strap('cloth',f,.034,suitC.map(v=>v*.72))}}
 // handkerchief that is a doily, collar wings
 for(const q of[-1,1])surf('cloth',4,4,(u,v)=>{const a=q*mix(.12,1.9,u),r=.0565+.012*v,y=1.462-.040*v*(1-u*.6)+.012*Math.sin(u*3);return[Math.sin(a)*r,y,-.012+Math.cos(a)*r*1.06+.018]},shirt,{two:true});
 // the badge
 {const a=-.72,h=B.hit([Math.sin(a)*.6,1.265,Math.cos(a)*.6],[-Math.sin(a),0,-Math.cos(a)],.8);at([h.p[0]+h.n[0]*.014,1.265,h.p[2]+h.n[2]*.014],[-4,Math.atan2(h.n[0],h.n[2])*57.3,-7],()=>{box('cloth',.098,.066,.004,[.75,.7,.55],{bev:.0015});at([0,0,.0005],[0,0,0],()=>P.print(cells,'badge',.094,{frame:true,back:false}));box('metal',.018,.026,.008,[.4,.4,.42],{bev:.002});at([0,.036,0],[0,0,0],()=>box('metal',.014,.022,.007,[.45,.45,.48],{bev:.002}))})}
 // right hand up: nothing to see here. left hand behind the back, fingers crossed
 wristM(R1[2],[-.02,1,.10],[-.16,.05,1],()=>at([0,.03,0],[0,0,0],()=>hand('dr_wave',{curl:[[4,9,6],[1,6,4],[3,8,6],[9,14,9]],spread:[-8,-1,6,16],thumb:{out:52,fwd:8,bend:[4,-22,2]}},{k:1.16,tris:3400,h:.0019})));
 wristM(L1[2],[-.95,.12,-.22],[-.15,.05,-1],()=>at([0,.03,0],[0,0,0],()=>hand('dr_cross',{left:true,curl:[[6,10,8],[18,14,10],[62,86,50],[66,88,52]],spread:[11,-9,3,6],thumb:{out:20,fwd:52,bend:[-10,6,30]}},{k:1.12,tris:2600,h:.002})));
 slipper(1);slipper(-1);
 at(HP,HR,()=>head({look:[.02,.62]}))};
