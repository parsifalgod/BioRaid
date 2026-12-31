import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url)),json=p=>JSON.parse(read(p)),sha=b=>createHash('sha256').update(b).digest('hex');
const h=read('source/base.html').toString('utf8');const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const get=n=>JSON.parse(clip('const '+n+'=',';\n').slice(n.length+7));
const d=get('data22'),bk=get('olympBank73'),grades=get('olympProjectedGrades154'),id='inv-cubomedusa-cpg-real241',by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),manifest=json('REAL-VISUAL-SOURCES-29DEC.json').find(x=>x.taskId===id);
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
assert(q.realData&&q.photo.license==='CC BY 4.0'&&q.photo.id==='h4275');
assert.equal(sha(read('source/histo/h4275.jpg')),manifest.sha256);assert.deepEqual(manifest.photo,q.photo);assert.deepEqual(manifest.originals.map(x=>x.figure),[1,3,7]);
assert.equal(d.tasks.filter(x=>x.photo?.id==='h4275').length,1);assert(q.fields.every(f=>f.explanation&&!f.svg&&!f.diagram));
let n=0;function cart(size,r,cb,p=[]){if(size===0){cb(p);return}for(let i=0;i<r;i++)cart(size-1,r,cb,[...p,i])}
// Explicit numeric cross-check from original graph central values (visual readings).
const exp=[.77,.92],short=[[.78,.95],[.75,.95],[.94,1],[.95,1],[.90,.94]],tail=[.0422,.011],modelTail=[[.015,0],[.013,0],[0,0],[0,0],[.001,0]],t=['allns','allns','allsig','allsig','sd'];
const classification=t.map((v,i)=>{const S=short[i].map((x,j)=>Math.abs(x-exp[j])<=.05),L=modelTail[i].every((x,j)=>Math.abs(x-tail[j])<=[.010,.004][j]);assert(!L);if(v==='allns'&&S.every(Boolean))return 3;if(v==='allsig'&&S.every(x=>!x))return 4;if(v==='sd'&&!S[0]&&S[1])return 1;throw Error('classification changed')});
assert.deepEqual(classification,q.fields[0].answer);
for(const [j,key,r] of [[0,[3,3,4,4,1],8],[1,[1,1,0,0,1],2]]){const f=q.fields[j];assert.deepEqual(f.answer,key);cart(key.length,r,v=>{assert.equal(mark26(f,v),v.every((x,j)=>x===key[j]));n++});assert(!mark26(f,key.slice(1)));n++}
const f=q.fields[2],v=(.0422-.011)/.25*1000;assert(Math.abs(f.value-v)<1e-8);
for(const x of ['124.8','124,8','124.800','124.80','124.79999']){assert(mark26(f,x));n++}
for(const x of ['124.2','31.2','168.8','44','0.1248']){assert(!mark26(f,x));n++}
const proj=bk.filter(x=>x.id===id);assert.deepEqual(proj.map(x=>[x.index,x.part]),[[0,4],[1,3]]);
assert.equal(grades[id+':4:0'],'A');assert.equal(grades[id+':3:1'],'B');assert(!Object.hasOwn(grades,id+':5:2'));assert(!bk.some(x=>x.id===id&&x.index===2));assert.equal(q.levelCalibration.grade,'B');assert.match(read('INV-CUBOMEDUSA-REAL241.md').toString('utf8'),/V B \(практика\)/);
for(const c of proj){assert(olympCandidate73(by,c));const ex=olympExamQuestion73(q,{ids:[id],selection73:{[id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.fields.length,1);assert(ex.text.includes('параметры')||ex.text.includes('Параметры'));assert(ex.photo.id==='h4275');assert.deepEqual(JSON.parse(JSON.stringify(ex.table)),q.table);const f=ex.fields[0],exact=olympScore73(c.part,f,f.answer);assert.equal(exact.score,exact.max);for(let mask=0;mask<32;mask++){const v=f.answer.map((a,i)=>mask&(1<<i)?a:(a+1)%(c.part===4?8:2)),sc=olympScore73(c.part,f,v);assert.equal(sc.score,c.part===4?v.filter((a,j)=>a===f.answer[j]).length*.5:[0,0,1,2,3,5][v.filter((a,j)=>a===f.answer[j]).length]);if(mask===0)assert.equal(sc.score,0);if(mask===31)assert.equal(sc.score,sc.max);n++}n++}
const l=json('SCIENCE-CAMPS-29DEC.json').find(x=>x.key==='inv-cubomedusa-cpg241');
assert.deepEqual(l.ids,[id]);assert.equal(l.steps.length,4);assert.equal(l.scenarios.length,3);assert.equal(l.quiz.wrongWhy.length,2);assert(l.quiz.tip&&l.modelNote&&l.quiz.options[0].startsWith('Сохранить'));
const w=read('worker/index.js').toString('utf8'),keyline=w.match(/^const LESSON_KEYS=(.*?);$/m);assert.equal(JSON.parse(keyline[1]).filter(x=>x===l.key).length,1);
console.log('PASS cubomedusa: '+n+' actual exact/partial projection and rounding checks; CC BY 4.0 and three source images; original tasks unaffected.');
