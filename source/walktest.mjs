// node walktest.mjs   walks every route on the collision mesh of the .glb, as a person and as the dog
import fs from 'fs';import {Vector3} from 'three';import {collider,step} from './walk.mjs';
const b=fs.readFileSync(new URL('../SM_D_grippers.glb',import.meta.url)),jl=b.readUInt32LE(12),J=JSON.parse(b.subarray(20,20+jl)),bin=b.subarray(28+jl);
const rd=a=>{const A=J.accessors[a],v=J.bufferViews[A.bufferView],n=A.count*{SCALAR:1,VEC3:3}[A.type],o=(v.byteOffset||0)+(A.byteOffset||0);return Array.from({length:n},(_,i)=>A.componentType==5126?bin.readFloatLE(o+i*4):A.componentType==5125?bin.readUInt32LE(o+i*4):bin.readUInt16LE(o+i*2))};
const pr=J.meshes.find(m=>m.name=='SM_D_grippers_col').primitives[0],col=collider({p:rd(pr.attributes.POSITION),i:rd(pr.indices)});
const E=.17,U=3.4,A=6.5,s1=[[-1,0,E],[-1.7,-.1,E],[-1.95,-.66,E],[-6.9,-.62,U]],s2=[...s1,[-7.0,.75,U],[-5.6,.80,U],[-3.0,.62,U],[-2.45,.35,U],[-1.92,-.62,U]],s3=[...s2,[-6.75,-.15,A],[-7.1,.75,A]],routes={
 'street, living room, kitchen, back yard':[[4.5,0,0],[-1,0,E],[-3,.55,E],[-6.3,.82,E],[-7.5,.7,E],[-9.4,-.45,E],[-11.0,-.47,.165],[-12.6,-.47,0]],
 'the doctor and his fireplace':[[-1,0,E],[-3,.8,E],[-5.3,1.2,E],[-5.6,2.4,E]],
 'the window and the settee':[[-1,0,E],[-1.6,1.5,E]],
 'operating table and the stool':[[-1,0,E],[-3,.55,E],[-7.5,.8,E],[-7.35,1.7,E]],
 'stairs, grip machine, pharmacy':[...s1,[-7.4,.6,U],[-7.5,2.6,U],[-7.5,3.2,U]],
 'ward, periscope, log':[...s1,[-7.0,.75,U],[-5.6,.80,U],[-3.0,1.2,U],[-2.4,2.2,U],[-1.3,2.4,U]],
 'all the way up, press':[...s3,[-5.0,.88,A],[-3.0,.95,A],[-2.2,1.5,A]],
 'university, class and faculty':[...s3,[-7.2,2.6,A],[-8.4,2.7,A],[-9.6,2.6,A]],
 'round the house':[[4.5,0,0],[3.4,7.4,0],[-6,8,0],[-15,6,0],[-16,-4,0],[-8,-7,0],[2,-7,0]]};
let bad=0;for(const[who,r,h]of[['person',.24,1.7],['dog',.17,.33]])for(const n in routes){const R=routes[n],f=new Vector3(R[0][0],R[0][2]??(R[0][0]>0?0:E),R[0][1]);let ok=true;for(const[x,z,y]of R.slice(1)){let last=1e9,stuck=0;for(let i=0;i<900;i++){const dx=x-f.x,dz=z-f.z,d=Math.hypot(dx,dz);if(d<.12)break;const s=Math.min(.05,d);step(col,f,dx/d*s,dz/d*s,r,h);if(last-d<.002)stuck++;else stuck=0;last=d;if(stuck>40)break}
 if(Math.hypot(x-f.x,z-f.z)>.2||Math.abs(f.y-y)>.06){ok=false;console.log('  STOPPED',who,n,'wanted',x,z,y,'at',f.x.toFixed(2),f.z.toFixed(2),f.y.toFixed(2));break}}if(!ok)bad++;console.log(ok?'ok  ':'FAIL',who,'-',n)}
console.log(bad?bad+' routes failed':'all routes walkable');
