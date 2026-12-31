import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import {createHash} from 'node:crypto';
const file=n=>new URL('../'+n,import.meta.url),h=fs.readFileSync(file('source/base.html'),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const start=h.indexOf('const data22=')+'const data22='.length,q=JSON.parse(h.slice(start,h.indexOf(';\n',start))).tasks.find(t=>t.id==='anregion246-wood-key');
const m=JSON.parse(fs.readFileSync(file('REAL-VISUAL-SOURCES-29DEC.json'),'utf8')).find(r=>r.taskId===q.id);assert.equal(createHash('sha256').update(fs.readFileSync(file(m.path))).digest('hex'),m.sha256);assert.deepEqual(q.photo,m.photo);assert(q.plantLab&&q.track==='botany');
assert(fs.statSync(file(m.path)).size<900*1024);assert(m.originals.length===3&&m.originals.every(x=>x.license==='CC BY 4.0'&&x.author&&x.source&&x.sha256.length===64));assert(m.dataOriginals[0].sha256.length===64);assert.equal(q.photo.panels.length,4);assert(q.photo.panels.every(x=>x.label.length<=20));
const {mark26}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),'({mark26})'].join('\n'));
const pt=(p,x,y)=>{const a=m.cropCoordinates.find(r=>r.panel===p).placement;return [(a[0]+x)/q.photo.width*100,(a[1]+y)/q.photo.height*100]};
for(const pt0 of [[285,46],[341,53],[286,89],[342,118]])assert(mark26(q.fields[1],pt('А',...pt0)));for(const pt0 of [[46,293],[165,350],[305,62],[270,70]])assert(!mark26(q.fields[1],pt('А',...pt0)));
assert(mark26(q.fields[2],pt('Б',150,525)));for(const pt0 of [[150,128],[99,376],[66,560],[290,533]])assert(!mark26(q.fields[2],pt('Б',...pt0)));
assert(mark26(q.fields[3],'230','мкм')&&!mark26(q.fields[3],'100','мкм'));assert.equal(Math.ceil((210/68)**2)/Math.ceil((83/62)**2),q.fields[5].value);assert(mark26(q.fields[5],'5','раз')&&!mark26(q.fields[5],'2','раз'));
for(const [i,key] of [[0,[1,0,2]],[4,[2,0,1]],[6,0],[7,[1,0,1,0,1]]]){assert.deepEqual(q.fields[i].answer,key);assert(mark26(q.fields[i],key));assert(!mark26(q.fields[i],Array.isArray(key)?key.slice(1):1))}
console.log('PASS authentic published wood images, small asset, exact source manifest, diagnostic-key grading, verified ROI interiors/exclusions, scaled measurement and area model, inference limits.');
