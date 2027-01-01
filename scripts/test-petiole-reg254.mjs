import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import {createHash} from 'node:crypto';
const file=n=>new URL('../'+n,import.meta.url),h=fs.readFileSync(file('source/base.html'),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1)),parse=p=>{const i=h.indexOf(p)+p.length;return JSON.parse(h.slice(i,h.indexOf(';\n',i)))};const data=parse('const data22='),q=data.tasks.find(t=>t.id==='anregion254-petiole');
assert(q.plantLab&&q.strictDrawingExcluded&&!q.legacyAmbiguous132&&q.track==='botany');assert(!parse('const olympBank73=').some(t=>t.id===q.id));assert.equal(data.tasks.filter(t=>t.id===q.id).length,1);assert.equal(q.drawingRubric.maxScore,6);assert.equal(q.drawingRubric.criteria.length,3);assert(q.drawingRubric.limits.includes('50 баллов')&&q.drawingRubric.limits.includes('III/IV'));
const m=JSON.parse(fs.readFileSync(file('REAL-VISUAL-SOURCES-29DEC.json'),'utf8')).find(r=>r.taskId===q.id);assert.equal(createHash('sha256').update(fs.readFileSync(file(m.path))).digest('hex'),m.sha256);assert.deepEqual(q.photo,m.photo);assert(m.originals.length===2&&m.originals.every(x=>x.license==='CC BY 4.0'&&x.author&&x.source&&x.sha256.length===64));assert(m.sourceDocument.sha256.length===64&&m.licenseEvidence.sha256.length===64&&m.regionalSource.length===2);
assert.equal(q.photo.panels.length,4);assert(q.photo.panels.every(x=>x.label.length<=20&&x.x+x.w<=1.001&&x.y+x.h<=1.001));assert(fs.statSync(file(m.path)).size<850*1024);
const {mark26}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),'({mark26})'].join('\n'));
const pt=(x,y)=>[x/q.photo.width*100,y/q.photo.height*100];
assert(mark26(q.fields[1],pt(1139,1241)));for(const t of [[1382,982],[963,1225],[1157,1265],[1350,1200],[373,470]])assert(!mark26(q.fields[1],pt(...t)));
for(const t of [[1382,982],[963,1225]])assert(mark26(q.fields[2],pt(...t)));for(const t of [[1139,1241],[1340,1110],[1290,1250],[373,470]])assert(!mark26(q.fields[2],pt(...t)));
assert(Math.abs(q.fields[3].value-(534/173)/(693/138))<1e-8);assert(mark26(q.fields[3],'0,61','раза')&&mark26(q.fields[3],'0,6','раза')&&!mark26(q.fields[3],'0,77','раза')&&!mark26(q.fields[3],'1,6','раза'));
for(const [i,key] of [[0,[1,0,3,2]],[4,[0,0,0,0,1,1,1,2]],[5,[1,0,1,0,1]]]){assert.deepEqual(q.fields[i].answer,key);assert(mark26(q.fields[i],key));assert(!mark26(q.fields[i],key.slice(1)))}
const renderRubric=s=>vm.runInNewContext(s.slice(s.indexOf('function explain26('),s.indexOf('function issue26('))+'\nexplain26',{type26:f=>f.type,key26:f=>f.answer,safe:String,isPlantCabinet88:()=>false,srcLink:()=>''});
const review=renderRubric(h),rubric=review({fields:[],drawingRubric:q.drawingRubric,photo:q.photo},true);
assert(rubric.includes('Самопроверка рисунка всего среза I · 0–6')&&rubric.includes('не автоматический балл')&&!rubric.includes('1 балл:'));
for(const c of q.drawingRubric.criteria)assert(rubric.includes(c.full)&&rubric.includes(c.zero));
if(process.argv[2]){
 const before=fs.readFileSync(process.argv[2],'utf8'),i=before.indexOf('const data22=')+'const data22='.length,old=JSON.parse(before.slice(i,before.indexOf(';\n',i)));assert.deepEqual({...data,tasks:data.tasks.filter(t=>t.id!==q.id)},old);
 const oldReview=renderRubric(before);
 for(const t of old.tasks.filter(t=>t.drawingRubric)){const v={fields:[],drawingRubric:t.drawingRubric,photo:t.photo};assert.equal(review(v,true),oldReview(v,true),'old exact rubric changed '+t.id)}
 const hide=s=>s.replace(/const data22=.*?;\n/s,'DATA\n').replace(/if\(\[3,4\]\.includes\(q\.drawingRubric\?\.criteria\?\.length\)&&q\.drawingRubric\.maxScore===2\*q\.drawingRubric\.criteria\.length\)\{/,'if(q.drawingRubric?.criteria?.length===4){').replace("safe(r.heading||(q.photo?.composite?'сравнительного рисунка':'рисунка сектора'))+' · 0–'+r.maxScore+'","(q.photo?.composite?'сравнительного рисунка':'рисунка сектора')+' · 0–8");
 assert.equal(hide(h),hide(before),'only data22 and rubric renderer changed');
}
console.log('PASS regional-style authentic petiole/stem; exact source hashes + licenses, fair point lumens, calibrated physical ratio, observed/unobserved/unknown matrix, real manual rubric distinct from auto and no historical changes.');
