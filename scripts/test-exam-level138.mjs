import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const {shortExamPool138:pool,shortExamPick138:pick,qualityOrigin139:origin}=vm.runInNewContext(clip('function qualityOrigin139(','function selectOlymp73(')+clip('function shortExamPool138(','function examPlan28(')+'\n({shortExamPool138,shortExamPick138,qualityOrigin139})');
const i=h.indexOf('const data22=')+'const data22='.length,tasks=JSON.parse(h.slice(i,h.indexOf(';\n',i))).tasks,byId=new Map(tasks.map(q=>[q.id,q]));
const a=pool(tasks,'','A'),e=pool(tasks,'','evidence');assert(a.length>50&&e.length>100);assert(a.every(q=>q.levelCalibration?.grade==='A'&&!q.legacyAmbiguous132));assert(e.every(q=>q.qualityEvidence&&!['C','review'].includes(q.levelCalibration?.grade)&&!q.legacyAmbiguous132));
for(const level of ['all','A','evidence'])for(let n=0;n<100;n++){
 const chosen=Array.from(pick(pool(tasks,'',level),20,byId,{}));assert.equal(chosen.length,20);
 const seen=new Set();for(const id of chosen){const q=byId.get(id),keys=['case:'+origin(q,byId).id,...((q.calibrationGroup||origin(q,byId).calibrationGroup)?['group:'+(q.calibrationGroup||origin(q,byId).calibrationGroup)]:[]),...(q.photo?[...new Set([q.photo.id,...(q.compositeSourceIds||[])])].map(id=>'photo:'+id):[])];assert(keys.every(k=>!seen.has(k)));keys.forEach(k=>seen.add(k));}
 assert.equal(new Set(chosen.map(id=>byId.get(id).track)).size,new Set(pool(tasks,'',level).map(q=>q.track)).size);
}
const small=[{id:'p',track:'plant',photo:{id:'h1'}},{id:'r',track:'plant',qualityRevisionOf:'p',photo:{id:'h1'}},{id:'c',track:'plant',photo:{id:'h3'},compositeSourceIds:['h1','h2']},{id:'x',track:'plant',photo:{id:'h2'}}],map=new Map(small.map(q=>[q.id,q]));
const result=Array.from(pick(small,3,map,{p:0,r:1,c:2,x:3},()=>0));assert.deepEqual(result,['p','x']);
const reversed=Array.from(pick(small,3,map,{p:10,r:11,c:0,x:3},()=>0));assert.deepEqual(reversed,['c']);
assert.match(h,/id="examLevel"/);assert.match(h,/level,goalMin/);
console.log('PASS 300 quality-filtered short controls; all eligible tracks, distinct origin/photo composites and calibration evidence; no archival cases.');

const lineage=[{id:'p0',track:'dna'},{id:'p1',track:'dna',qualityRevisionOf:'p0'},{id:'p2',track:'dna',qualityRevisionOf:'p1'}],lineageMap=new Map(lineage.map(q=>[q.id,q]));assert.equal(pick(lineage,3,lineageMap,{},()=>0).length,1);assert.equal(origin(lineage[2],lineageMap).id,'p0');
