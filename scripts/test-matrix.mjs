import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const {type26,mark26,matrixScore69}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+'\n({type26,mark26,matrixScore69})');
const f={type:'tf',answer:[0,1,1,0,1],options:['a','b','c','d','e'],olympPart:3};
assert.equal(matrixScore69(f,undefined).points,0);
assert.equal(matrixScore69(f,[null,null,null,null,null]).points,0);
for(let n=0;n<=5;n++){const v=f.answer.map((a,i)=>i<n?a:null);assert.equal(matrixScore69(f,v).points,[0,0,1,2,3,5][n]);assert.equal(mark26(f,v),n===5);}
assert.equal(matrixScore69({...f,olympPart:2},[0,1,null,0,0]).points,1.5);
assert.equal(matrixScore69({type:'match',answer:[0,2,1]},[0,null,1]).points,1);
console.log('PASS: explicit V/N, omitted statements no credit, part II/III progressive scale and half-point matching.');
const ui=vm.runInNewContext(clip('function matchOrder89(','function matchDisplay89(')+clip('function key26(','function explain26(')+clip('function issue26(','function graph26(')+'\n({tfOrder94,tfSegments94,tfExplanation94,key26,issue26})',{type26:f=>f.type});
const p={...f,options:['first','second','third','fourth','fifth'],explanation:'1. First reason. 2. Second reason. 3. Third reason. 4. Fourth reason. 5. Fifth reason.'};
const order=Array.from(ui.tfOrder94(p,3,'stable-case'));
assert.deepEqual([...order].sort((a,b)=>a-b),[0,1,2,3,4]);assert.notDeepEqual(order,[0,1,2,3,4]);
assert.deepEqual(Array.from(ui.tfOrder94(p,3,'stable-case')),order);
const reasons=['First','Second','Third','Fourth','Fifth'];
for(const [n,j] of order.entries()){
 const label=String.fromCharCode(1040+n)+') ';
 assert(ui.key26(p,3,'stable-case').includes(label+(p.answer[j]?'Верно':'Неверно')+' — '+p.options[j]));
 assert(ui.tfExplanation94(p,3,'stable-case').includes(label+reasons[j]+' reason.'));
 const wrong=p.answer.slice();wrong[j]=1-wrong[j];assert.equal(ui.issue26(p,wrong,3,'stable-case'),'Проверь отметки: '+label+'ошибка.');
}
assert.deepEqual(Array.from(ui.tfOrder94({...p,explanation:'1,2 — верно; 3,4,5 — нет.'},3,'stable-case')),[0,1,2,3,4]);
const json=JSON.parse(h.slice(h.indexOf('const data22=')+'const data22='.length,h.indexOf(';\n',h.indexOf('const data22='))));
let eligible=0,changed=0,total=0;
for(const q of json.tasks)for(const [i,m] of (q.fields||[]).entries())if(m.type==='tf'){
 total++;const o=Array.from(ui.tfOrder94(m,i,q.id));
 assert.deepEqual([...o].sort((a,b)=>a-b),m.options.map((_,j)=>j));
 assert(mark26(m,m.answer));
 if(ui.tfSegments94(m)){eligible++;if(o.some((j,n)=>j!==n))changed++;}
 assert.deepEqual(Array.from(ui.tfOrder94(m,i,q.id)),o);
 for(const [n,j] of o.entries())assert(ui.key26(m,i,q.id).includes(String.fromCharCode(1040+n)+') '+(m.answer[j]?'Верно':'Неверно')+' — '+m.options[j]));
}
assert(eligible>100&&changed>100);
assert.match(h,/data-tf="'\+i\+'" data-at="'\+j\+'/);
console.log('PASS:',eligible,'matrices with safe explanatory permutation;',changed,'non-identity display orders of',total,'canonical matrices; answer keys, labels and old draft indices preserved.');
const revised=vm.runInNewContext(clip('function tfVersion95(','function olympExamQuestion73(')+'\ntfVersion95');
let changedLegacy=0;
for(const q of json.tasks.filter(q=>q.fields?.some(f=>f.legacyTf95))){
 changedLegacy++;
 const j=q.fields.findIndex(f=>f.legacyTf95),f=q.fields[j],legacy=f.legacyTf95;
 assert.notDeepEqual(f.answer,legacy.answer);
 const oldDraft={fields:{[j]:legacy.answer.slice()}};
 const oldView=revised(q,oldDraft);assert(oldView.legacyTfView95);assert.equal(mark26(oldView.fields[j],legacy.answer),true);
 assert.equal(oldDraft.tfBank95,undefined);assert.deepEqual(oldDraft.fields[j],legacy.answer);
 const fresh={fields:{}},latest=revised(q,fresh);assert.equal(latest,q);assert.equal(fresh.tfBank95,true);
 fresh.fields[j]=f.answer.slice();assert.equal(revised(q,fresh),q);assert.equal(mark26(q.fields[j],f.answer),true);
 const cleared={fields:{},lastSubmission:JSON.stringify([{[j]:legacy.answer},{},null])};
 assert(revised(q,cleared).legacyTfView95);
 assert.equal(mark26(revised(q,null,true).fields[j],legacy.answer),true);
 assert.equal(revised(q,null,false),q);
}
assert.equal(changedLegacy,25);
console.log('PASS: 25 revised matrices, old partially answered drafts and already-started exam keys remain intact; fresh attempts use revised statements.');
