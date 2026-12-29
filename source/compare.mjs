// node compare.mjs oldDir newDir outPrefix   same view from two versions side by side, 20 pairs per sheet. A pair that looks the same is a place that is not finished
import fs from 'fs';import {execFileSync} from 'child_process';
const[a,b,o='compare']=process.argv.slice(2),N=fs.readdirSync(b).filter(f=>f.endsWith('.jpg')&&fs.existsSync(a+'/'+f)),me=new URL('sheet.mjs',import.meta.url).pathname;
for(let i=0;i<N.length;i+=20){const f=`${o}${i/20+1}.jpg`;execFileSync('node',[me,f,'4','480',...N.slice(i,i+20).flatMap(n=>[a+'/'+n,b+'/'+n])]);console.log(f,N.slice(i,i+20).map(n=>n.slice(0,-4)).join(' '))}
