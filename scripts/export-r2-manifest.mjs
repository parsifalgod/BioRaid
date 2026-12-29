// Portable manifest for migrating the media store. Does not connect to any service or access a player's data.
import fs from 'node:fs';import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),records=JSON.parse(fs.readFileSync(new URL('source/zoo-specimens.json',root),'utf8')),entries=new Map();
function add(prefix,path){const bytes=fs.readFileSync(new URL(path,root)),sha256=crypto.createHash('sha256').update(bytes).digest('hex'),key=prefix+'/'+sha256;if(!entries.has(key))entries.set(key,{key,path,size:bytes.length,sha256})}
for(const f of fs.readdirSync(new URL('source/histo/',root)).filter(f=>/^h\d+\.jpg$/.test(f)).sort())add('histo','source/histo/'+f);
for(const f of new Set(records.flatMap(q=>q.images.map(im=>im.file))))add('zoo','source/zoo-assets/'+f);
process.stdout.write(JSON.stringify([...entries.values()],null,2)+'\n');
