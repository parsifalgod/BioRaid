import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url)),json=p=>JSON.parse(read(p)),sha=b=>createHash('sha256').update(b).digest('hex');
const h=read('source/base.html').toString('utf8');const clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)};const get=n=>JSON.parse(clip('const '+n+'=',';\n').slice(n.length+7));
const d=get('data22'),bk=get('olympBank73'),grades=get('olympProjectedGrades154'),id='mol-rpl22b-splice-real243',by=new Map(d.tasks.map(q=>[q.id,q])),q=by.get(id),manifest=json('REAL-VISUAL-SOURCES-29DEC.json').find(x=>x.taskId===id);
const {mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,type26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'});
assert(q.realData&&q.photo.license==='CC BY 4.0'&&q.photo.id==='h4278');
assert.equal(sha(read('source/histo/h4278.jpg')),manifest.sha256);assert.deepEqual(manifest.photo,q.photo);assert.deepEqual(manifest.originals.map(x=>[x.kind,x.figure]),[['supp',4],['supp',6],['fig',5],['fig',6]]);
assert.equal(d.tasks.filter(x=>x.photo?.id==='h4278').length,1);assert(q.fields.every(f=>f.explanation&&!f.svg&&!f.diagram));
let n=0;function cart(size,r,cb,p=[]){if(size===0){cb(p);return}for(let i=0;i<r;i++)cart(size-1,r,cb,[...p,i])}
// Primary numeric labels in S4/S6, read independently: TAN1 #1/#2, GCR1 *C/*D.
const raw=[[1,0,3.6,.7],[.7,0,4.8,.6],[5.2,0,1.4,5.1],[10.5,9.4,5.1,.4],[.8,13.7,18.7,2.3],[32.3,8.7,3.9,18.6]];
const profiles=raw.map(([a,b,c,d])=>[a/(a+b)*100,a+b,c,d]);const cutoff=[10,3,3,3];const signatures=[[0,1],[3,5],[0,3],[3,4],[0,2]].map(([a,b])=>profiles[b].map((x,i)=>Math.abs(x-profiles[a][i])>cutoff[i]?x>profiles[a][i]?'↑':'↓':'=').join(''));
assert.deepEqual(signatures,['====','↑↑=↑','↓↑==','↓↓↑=','=↑=↑']);const answer=signatures.map(sig=>q.fields[0].right.findIndex(x=>x.replace(/[^=↑↓]/g,'')===sig));assert.deepEqual(answer,q.fields[0].answer);
for(const [j,key,r] of [[0,[5,4,0,3,2],8],[1,[1,0,1,0,1],2]]){const f=q.fields[j];assert.deepEqual(f.answer,key);cart(key.length,r,v=>{assert.equal(mark26(f,v),v.every((x,j)=>x===key[j]));n++});assert(!mark26(f,key.slice(1)));n++}
const f=q.fields[2];for(let i=0;i<4;i++){assert.equal(mark26(f,i),i===0);n++}
const proj=bk.filter(x=>x.id===id);assert.deepEqual(proj.map(x=>[x.index,x.part]),[[0,4],[1,3]]);
assert.equal(grades[id+':4:0'],'A');assert.equal(grades[id+':3:1'],'B');assert(!Object.hasOwn(grades,id+':1:2'));assert(!bk.some(x=>x.id===id&&x.index===2));assert.equal(q.levelCalibration.grade,'B');
for(const c of proj){assert(olympCandidate73(by,c));const ex=olympExamQuestion73(q,{ids:[id],selection73:{[id]:c},tfBank95:true,tfBank98:true});assert.equal(ex.fields.length,1);assert(ex.text.includes('RPL22B')&&ex.text.includes('TAN1'));assert(ex.photo.id==='h4278');const f=ex.fields[0],exact=olympScore73(c.part,f,f.answer);assert.equal(exact.score,exact.max);for(let mask=0;mask<32;mask++){const v=f.answer.map((a,i)=>mask&(1<<i)?a:(a+1)%(c.part===4?8:2)),sc=olympScore73(c.part,f,v);assert.equal(sc.score,c.part===4?v.filter((a,j)=>a===f.answer[j]).length*.5:[0,0,1,2,3,5][v.filter((a,j)=>a===f.answer[j]).length]);if(mask===0)assert.equal(sc.score,0);if(mask===31)assert.equal(sc.score,sc.max);n++}n++}
const l=json('SCIENCE-CAMPS-29DEC.json').find(x=>x.key==='mol-splice-decay243');
assert.deepEqual(l.ids,[id]);assert.equal(l.steps.length,4);assert.equal(l.scenarios.length,3);assert.equal(l.quiz.wrongWhy.length,2);assert(l.quiz.tip&&l.modelNote&&l.quiz.options[0].startsWith('Различие'));
const w=read('worker/index.js').toString('utf8'),keyline=w.match(/^const LESSON_KEYS=(.*?);$/m);assert.equal(JSON.parse(keyline[1]).filter(x=>x===l.key).length,1);
console.log('PASS splicing: '+n+' actual exact/partial projection and practice checks; CC BY 4.0 four source figures; original tasks unaffected.');
