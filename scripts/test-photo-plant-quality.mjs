import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const {type26,mark26,matrixScore69}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+'\n({type26,mark26,matrixScore69})');
const {tfVersion98}=vm.runInNewContext(clip('function tfVersion98(','function olympExamQuestion73(')+'\n({tfVersion98})');
const {tfOrder94,tfSegments94,tfExplanation94,key26,issue26}=vm.runInNewContext(clip('function matchOrder89(','function matchDisplay89(')+clip('function key26(','function explain26(')+clip('function issue26(','function graph26(')+'\n({tfOrder94,tfSegments94,tfExplanation94,key26,issue26})',{type26:f=>f.type});
const data=JSON.parse(h.slice(h.indexOf('const data22=')+'const data22='.length,h.indexOf(';\n',h.indexOf('const data22='))));
const revised=data.tasks.filter(q=>q.fields?.some(f=>f.legacyTf98));
assert.equal(revised.length,10);
for(const q of revised){
 const j=q.fields.findIndex(f=>f.legacyTf98),f=q.fields[j],legacy=f.legacyTf98;
 const oldDraft={tfBank95:true,fields:{[j]:legacy.answer.slice()}};
 const oldView=tfVersion98(q,oldDraft);assert(oldView.legacyTfView98);
 assert.deepEqual(oldView.fields[j].options,legacy.options);assert.equal(mark26(oldView.fields[j],legacy.answer),true);
 assert.equal(oldDraft.tfBank98,undefined);
 const latestDraft={tfBank95:true,fields:{}};
 assert.equal(tfVersion98(q,latestDraft),q);assert.equal(latestDraft.tfBank98,true);
 latestDraft.fields[j]=f.answer.slice();assert.equal(tfVersion98(q,latestDraft),q);
 assert.equal(mark26(q.fields[j],latestDraft.fields[j]),true);
 assert.equal(matrixScore69(f,f.answer).points,5);
 const cleared={tfBank95:true,fields:{},lastSubmission:JSON.stringify([{[j]:legacy.answer},{},null])};
 assert(tfVersion98(q,cleared).legacyTfView98);
 assert.equal(mark26(tfVersion98(q,null,true).fields[j],legacy.answer),true);
 assert.equal(tfVersion98(q,null,false),q);
 assert(tfSegments94(f));
 const o=Array.from(tfOrder94(f,j,q.id));assert.deepEqual([...o].sort((a,b)=>a-b),[0,1,2,3,4]);
 for(const [p,k] of o.entries()){
  assert(key26(f,j,q.id).includes(String.fromCharCode(1040+p)+') '+(f.answer[k]?'Верно':'Неверно')+' — '+f.options[k]));
  const wrong=f.answer.slice();wrong[k]=1-wrong[k];assert.equal(issue26(f,wrong,j,q.id),'Проверь отметки: '+String.fromCharCode(1040+p)+') ошибка.');
 }
}
assert.match(h,/q=tfVersion98\(q,null,!e\.tfBank98\)/);
assert.match(h,/q=tfVersion98\(q,work22\)/);
assert.equal((h.match(/studioState\.exam28=\{tfBank95:true,tfBank98:true,/g)||[]).length,2);
console.log('PASS 10 revised Part III matrices, 50 independently evaluated propositions, old v95-marked draft and exam snapshots / fresh v98 draft, partial points and shuffled labels.');
