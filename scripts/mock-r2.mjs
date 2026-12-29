import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const zoo=JSON.parse(readFileSync(new URL('../source/zoo-specimens.json', import.meta.url)));
export function mockZooBucket(){
 const files=[...new Set(zoo.flatMap(q=>q.images.map(a=>a.file)))];
 const entries=new Map();
 for(const f of files){const data=readFileSync(new URL('../source/zoo-assets/'+f,import.meta.url));entries.set('zoo/'+createHash('sha256').update(data).digest('hex'),data)}
 for(const f of readdirSync(new URL('../source/histo/',import.meta.url)).filter(x=>x.endsWith('.jpg'))){const data=readFileSync(new URL('../source/histo/'+f,import.meta.url));entries.set('histo/'+createHash('sha256').update(data).digest('hex'),data)}
 return {async get(key){const data=entries.get(key);return data&&{size:data.length,body:data,arrayBuffer:async()=>data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength)}},async put(){throw new Error('Verification must not write after migration')}};
}
