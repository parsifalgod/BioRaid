import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import {createHash} from 'node:crypto';
const site=new URL('../',import.meta.url),h=fs.readFileSync(new URL('source/base.html',site),'utf8'),clip=(start,end)=>{let a=h.indexOf(start), b=h.indexOf(end,a+start.length);assert(a>=0&&b>a);return h.slice(a,b)};
const d=JSON.parse(clip('const data22=',';\n').slice('const data22='.length)), {mark26,tfSegments94}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('function tfSegments94(','function tfOrder94('),'({mark26,tfSegments94})'].join('\n'));
const ids=['fruit262-cuticle-resistance','carbon262-acetate-partition'];let n=0;
const [tom,ac]=ids.map(id=>{const qq=d.tasks.filter(t=>t.id===id);assert.equal(qq.length,1);return qq[0]});
for(const q of [tom,ac]){
 assert(q.realData&&q.sources.length>=2&&q.table.length>=4&&q.fields.length===4&&q.why.length>=100);
 for(const f of q.fields){assert(f.explanation.length>=100);
 if(f.type==='num'){
   for(const v of [f.value.toString(),f.value.toFixed(2),f.value.toFixed(1),f.value.toFixed(1).replace('.',','),f.value.toExponential(3)]){assert(mark26(f,v,f.unit),q.id+': '+v);n++}
   for(const v of ['0','NaN','',null,'-9']){assert(!mark26(f,v,f.unit));n++}
   assert(!mark26(f,String(f.value),'ч'));n++;
 }else{
   if(f.type==='tf'){assert.equal(tfSegments94(f).length,5);assert.equal(f.options.length,5)}
   const choices=f.type==='match'?f.right.length:2, row=[]; function comb(){if(row.length===f.answer.length){assert.equal(mark26(f,row),f.answer.every((x,j)=>x===row[j]));n++;return}for(let a=0;a<choices;a++){row.push(a);comb();row.pop()}}comb();assert(!mark26(f,[]));n++;
 }
 }
}
const read=x=>Number(x.split(' ')[0].replace(',','.')),p=[...tom.table.slice(1).map(r=>r.slice(1).map(read))];
assert.deepEqual(p,[[.9,7.2],[3,13.5],[27.6,48.6],[132.3,184.9]]);
let [r0,r1,r2]=p.map(row=>1/row[0]); assert(Math.abs(100*(r1-r2)/r0-tom.fields[1].value)<1e-8);
let f=tom.fields[2].value/100; assert(Math.abs(p[0][0]*(1-f)+p[2][0]*f-p[0][1])<1e-8);
let totals=ac.table[1].slice(1).map(read), co=ac.table[5].slice(1).map(read); assert.deepEqual(totals,[105.2,61.1,57.5]);assert.deepEqual(co,[36.4,40.3,40.5]);
let gases=totals.map((v,k)=>v*co[k]/100);assert(Math.abs(100*(gases[0]-gases[1])/gases[0]-ac.fields[0].value)<1e-8);
assert.equal((2*(3+3*16) - (2*3*16/4))/6,ac.fields[2].value);
for(const [field,wrongs] of [[tom.fields[1],[89.1,70,30.8]],[tom.fields[2],[8,26.7,80]],[ac.fields[0],[3.9,40.3,64.3]],[ac.fields[2],[12,17,26]]])for(const w of wrongs){assert(!mark26(field,String(w),field.unit));n++}
const manifest=JSON.parse(fs.readFileSync(new URL('REAL-VISUAL-SOURCES-29DEC.json',site)));const records=manifest.filter(q=>q.taskId===tom.id);
assert.equal(records.length,1);let m=records[0];assert.deepEqual(tom.photo,m.photo);assert.equal(tom.photo.license,'CC BY 4.0');assert(tom.photo.width>=1000&&tom.photo.height>=1000);
const bytes=fs.readFileSync(new URL(m.path,site));assert.equal(createHash('sha256').update(bytes).digest('hex'),m.sha256);assert.equal(bytes.length,m.size);
assert(tom.dataNote.includes('не снимки образцов'));assert(ac.text.includes('не все фракции'));
console.log('PASS: 2 new cases, 8 production fields;',n,'correct/incorrect tests; numerical keys independently reconstructed, photo + license manifest and byte hash verified.');
