// The brand of the house: hands with very long fingers. One sculpted hand, many poses, in skin, oak, brass or plaster.
import {T,V,rnd,clamp,mix,sstep,noise,fbm,col,vary,lerpc,at,withM,tube,emit} from './lib.mjs';
import {Sculpt,stamp} from './sculpt.mjs';
const D=180/Math.PI;
/** finger table: x of the knuckle, y of the knuckle, lengths of three bones, radius */
const F=[[.0305,.094,[.056,.039,.030],.0092],[.0100,.101,[.066,.046,.033],.0096],[-.0108,.097,[.060,.043,.032],.0091],[-.0300,.085,[.046,.033,.027],.0080]];
/** curls that lay the fingers on a bar of radius R lying across the palm */
export const wrapOn=(R,k=1,open=0)=>F.map(([, ,L,r])=>{const q=R/k+r*.95,a=(l,m)=>(Math.atan(l/2/q)+Math.atan(m/2/q))*D;return[Math.min(88,a(.03,L[0]))-open,Math.min(100,a(L[0],L[1]))-open*.6,Math.min(80,a(L[1],L[2]))-open*.4]});
/** wrist at 0, fingers along +y, palm +z, thumb towards +x. curl = [mcp,pip,dip] in degrees per finger */
export const handG=(s,{curl=[[4,8,5],[2,6,4],[3,8,5],[6,10,6]],spread=[-9,-2,5,14],thumb={out:48,fwd:12,bend:[6,-14]},nail=1,cord=1,wrist=.06,fat=1}={})=>{const kn=[];
 // wrist and the two bones that show
 if(wrist){s.cap([0,-wrist,0],[0,.006,0],.0195*fat,.0205*fat,.012);s.ell([-.019,-.004,-.009],[.0075,.009,.0075],.009);s.ell([.018,.0,-.004],[.006,.008,.007],.009)}
 // palm: four bones, two pads and a hollow
 F.forEach(([x,y],i)=>{s.cap([x*.42,.008,0],[x,y,0],.0135*fat,.0105*fat,.012);if(cord)s.cap([x*.4,.02,-.0125],[x*.97,y-.012,-.0098],.0032,.0036,.0065)});
 s.ell([.021,.036,.0095],[.0155,.032,.0135],.012,false,s.tag,[0,0,-16]);s.ell([-.0225,.036,.007],[.0125,.034,.0115],.012);s.ell([0,.088,.0055],[.036,.0095,.0085],.01);if(nail){s.ell([-.002,.055,.0225],[.0165,.026,.0105],.012,true,'none');
 for(const[a,b]of[[[-.03,.074,.0145],[.012,.083,.0155]],[[.03,.077,.0135],[-.022,.058,.0145]],[[.027,.074,.0145],[.005,.02,.0165]]])s.cap(a,b,.0008,.0008,.0035,true,'crease');}else s.ell([-.002,.055,.0265],[.0165,.026,.0105],.016,true,'none');
 F.forEach(([x,y,L,r],i)=>{const c=curl[i];s.at([x,y,0],[0,0,-(spread[i]===undefined?0:-spread[i])],()=>{const go=j=>s.at([0,0,0],[c[j],0,0],()=>{const l=L[j],r0=r*(1-j*.085),r1=r*(.9-j*.11);
    // bone thin in the middle, thick at the joints
    s.cap([0,0,0],[0,l,0],r0*.86,r1*.84,.004);s.ell([0,l*.42,r*.22],[r0*.82,l*.33,r0*.75],.006);
    if(j==0)s.ell([0,0,-.0028],[r*1.16,r*1.2,r*1.05],.005);
    if(j<2){s.ell([0,l,-.0012],[r1*1.16,r1*1.2,r1*1.13],.0035);for(const q of[-.0022,.0014])s.cap([-r*.5,l+q,-r1*1.12],[r*.5,l+q,-r1*1.12],.0005,.0005,.0016,true,'crease');s.cap([-r*.6,l+.0004,r1*1.02],[r*.6,l+.0004,r1*1.02],.0004,.0004,.0022,true,'none');s.at([0,l,0],[0,0,0],()=>go(j+1))}
    else{s.ell([0,l*.93,r1*.15],[r1*.95,r1*1.15,r1*.98],.004);if(nail){const w=r1*.8;s.ell([0,l*.72,-r1*.62],[w*1.06,r1*1.25,r1*.42],.0015,true,'none');s.cap([0,l*.55,-r1*.60],[0,l+.0065+.004*nail,-r1*.52],w*.86,w*.5,.0004,false,'nail');}}});go(0)})});
 // thumb: long, bends backwards like in the drawing
 const t=thumb;s.at([.021,.024,.006],[t.fwd,28,-t.out],()=>{s.cap([0,0,0],[0,.042,0],.0135*fat,.0102,.012);s.ell([0,.043,-.001],[.0118,.0122,.0114],.004);s.at([0,.043,0],[0,0,-t.bend[0]*-1],()=>{s.cap([0,0,0],[0,.037,0],.0092,.0088,.004);s.ell([0,.0375,-.001],[.0108,.011,.0104],.004);s.at([0,.0375,0],[t.bend[2]??4,0,t.bend[1]],()=>{s.cap([0,0,0],[0,.027,0],.0092,.0072,.003);s.ell([0,.02,.002],[.0088,.0125,.0078],.004);if(nail){s.ell([0,.02,-.0062],[.0072,.0105,.0032],.0015,true,'none');s.cap([0,.016,-.0058],[0,.0345,-.0046],.0066,.0042,.0004,false,'nail')}})})});return s};
/** skin of the doctor: sallow, red joints, veins, long yellow nails */
export const skinG=(seed=0,k=1)=>(tag,p,n)=>{const x=p[0]*k,y=p[1]*k,z=p[2]*k;if(tag=='nail')return lerpc([.70,.60,.34],[.46,.34,.13],clamp(.45+noise(x*160,y*160,z*160)*.5));if(tag=='crease')return[.40,.19,.12];if(tag=='dark')return[.035,.012,.016];
 const b=fbm(x*14+seed,y*14,z*14),g=noise(x*90,y*90+seed,z*90);let c=lerpc([.60,.42,.27],[.52,.30,.20],clamp(b+.45));c=c.map(v=>v*(1+g*.05));const v=Math.abs(noise(x*17+seed*3,y*9,z*17+4));c=lerpc(c,[.36,.31,.30],sstep(.055,0,v)*.4);const sp=noise(x*62+seed,y*62,z*62);return lerpc(c,[.30,.15,.06],sstep(.62,.72,sp)*.7)};
export const oakG=(c0=[.30,.16,.075],c1=[.15,.07,.035],nailC=[.55,.40,.12])=>(tag,p,n)=>{const[x,y,z]=p;if(tag=='nail')return nailC;if(tag=='crease'||tag=='dark')return c1.map(v=>v*.4);const r=Math.sin((x*170+noise(x*30,y*6,z*30)*5)+(z*110));return lerpc(c0,c1,clamp(.35+.35*r+.5*fbm(x*24,y*5,z*24)))};
export const metalG=(c=[.55,.36,.12],d=[.20,.12,.05])=>(tag,p,n)=>{if(tag=='crease'||tag=='dark')return d.map(v=>v*.5);const[x,y,z]=p;return lerpc(c,d,clamp(.18+.5*fbm(x*22,y*22,z*22)-.0*n[1]))};
/** draws one hand at the origin, k times life size. mk may add more shapes (cuff, arm) */
export const hand=(key,o={},{k=1,paint=null,mat='cloth',tris=2600,h=.0022,add=null,seed=1}={})=>withM(new T.Matrix4().makeScale(o.left?-k:k,k,k),()=>stamp('hand_'+key,()=>{const s=new Sculpt();handG(s,o);add&&add(s);return s.mesh({h,tris,paint:paint||skinG(seed),id:key,err:.003,cw:.35,cav:.66,hot:paint?null:[.30,.075,.06]})},mat));
