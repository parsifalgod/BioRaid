import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
const base=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',base),'utf8');
const readData=(src)=>JSON.parse(src.slice(src.indexOf('const data22=')+'const data22='.length,src.indexOf(';\n',src.indexOf('const data22='))));
const q=readData(h).tasks.filter(t=>t.id==='anregion237-sorghum');assert.equal(q.length,1);
const [task]=q;assert.equal(task.plantLab,true);assert.equal(task.photo.id,'h4271');assert.equal(task.fields.length,7);
assert.equal(task.photo.panels.length,3);assert.equal(task.photo.license,'CC BY 4.0');
const check=vm.runInNewContext(h.slice(h.indexOf('function pointInRegion31('),h.indexOf('function mark26('))+'\npointInRegion31');
const accepts=(i,u)=>task.fields[i].regions.some(r=>check(u,r));
const p=task.photo.panels;
const pt=(panel,x,y,cw,ch)=>[100*(panel.x+panel.w*x/cw),100*(panel.y+panel.h*y/ch)];
const b=(x,y)=>pt(p[1],x,y,330,281),c=(x,y)=>pt(p[2],x,y,1471,289);
const targets=[[0,b(212,193)],[0,b(128,259)],[1,b(153,216)],[2,b(265,235)],[3,c(10,100)]];
for (const [i,v] of targets) {assert(accepts(i,v), 'correct point '+i);}
for(const [i,v] of [[0,b(153,216)],[0,b(265,235)],[1,b(212,193)],[2,b(212,193)],[3,c(800,100)]])assert(!accepts(i,v),'wrong tissue '+i);
for(let i=0;i<4;i++){assert(!accepts(i,[-1,20]));assert(!accepts(i,[20,200]));}
assert.deepEqual(task.fields[5].answer,[2,0,3,4,5,1]);assert.equal(task.fields[5].left.length,6);
assert.deepEqual(task.fields[6].answer,[1,0,1,0,1]);
assert.equal(task.fields[4].value,31);assert.equal(task.fields[4].tol,6);
const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',base),'utf8')).filter(x=>x.photo?.id==='h4271');
assert.equal(manifest.length,1);const [row]=manifest;assert.equal(crypto.createHash('sha256').update(fs.readFileSync(new URL(row.path,base))).digest('hex'),row.sha256);
assert(row.originals.every(x=>x.license==='CC BY 4.0'&&x.sha256.length===64&&x.imageSha256.length===64));
console.log('Regional sorghum: anatomical point anchors, distractor anchors, data/answer shape, asset rights and SHA verified.');
