import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const {selectOlymp73,olympExamQuestion73,olympCandidate73,olympScore73,olympTotals73}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+clip('const olympBank73=','function startOlymp73(')+'\n({selectOlymp73,olympExamQuestion73,olympCandidate73,olympScore73,olympTotals73})',{gradeField22:(f,v)=>+v===f.value,isPlantCabinet88:q=>q.track==='botany'&&(q.plantLab||/^botphoto\d+$/.test(q.id))});
const q=(id)=>({id,title:'Секретное название',topic:'Секретная тема',fields:[{type:'choice',options:['a','b','c','d'],answer:0},{type:'match',left:['a','b'],right:['a','b'],answer:[0,1]},{type:'tf',options:['a','b','c','d','e'],answer:[1,0,1,1,0],olympPart:3},{type:'num',value:42},{type:'diagram',responseType:'choice',options:['a','b','c','d'],answer:1,svg:'<svg/>'}],text:'context',networks:[{}]});
const byId=new Map(['a','b','c','d'].map(id=>[id,q(id)]));
const c=(id,index,part,referenceIndices=[])=>({id,index,part,referenceIndices});
const pool=[c('a',0,1),c('b',0,1),c('a',1,4),c('c',1,4),c('c',2,3),c('d',3,5)];
const selected=selectOlymp73(pool,byId,{1:1,3:1,4:1,5:1},()=>.5);
assert(selected.complete);assert.equal(new Set(selected.selected.map(x=>x.id)).size,4);
assert(!selectOlymp73(pool,byId,{1:2,3:1,4:1,5:1},()=>.5).complete);
const photoMap=new Map([['a',{...q('a'),photo:{id:'h01'}}],['b',{...q('b'),photo:{id:'h01'}}]]);assert(!selectOlymp73([c('a',0,1),c('b',0,1)],photoMap,{1:2},()=>.5).complete);
assert(!olympCandidate73(byId,c('a',0,2)));assert(!olympCandidate73(byId,c('a',1,4,[0])));
const projection=olympExamQuestion73(byId.get('a'),{ids:['a'],selection73:{a:c('a',1,4,[4])}});
assert.equal(projection.fields.length,1);assert.equal(projection.title,'Задание 1');assert.equal(projection.examOriginalTitle73,'Секретное название');assert.equal(projection.examVisual73[0].svg,'<svg/>');assert.equal(projection.networks,null);assert.equal(byId.get('a').fields.length,5);
const f=byId.get('a').fields[2];
assert.equal(olympScore73(3,f,[1,0,1,null,null]).score,2);assert.equal(olympScore73(3,f,[1,0,null,null,null]).score,1);
assert.equal(olympScore73(4,byId.get('a').fields[1],[0,null]).score,.5);
assert.equal(olympScore73(5,byId.get('a').fields[3],'42').score,3);
const total=olympTotals73({a:{olymp73:{part:3,score:2,max:5}},b:{olymp73:{part:4,score:1,max:2}}});
assert.equal(total.score,3);assert.equal(total.max,7);
console.log('PASS: curated projections, unique case allocation including conflicts, no blank points, five-part scoring and original bank preservation.');
const start=h.indexOf('const data22=')+'const data22='.length,realTasks=JSON.parse(h.slice(start,h.indexOf(';\n',start))).tasks;
const realById=new Map(realTasks.map(q=>[q.id,q]));const cstart=h.indexOf('const olympBank73=')+'const olympBank73='.length,catalog=JSON.parse(h.slice(cstart,h.indexOf(';\n',cstart)));
assert(catalog.every(c=>olympCandidate73(realById,c)),'Every curated field exists, has the correct format and valid visual references');
const check=selectOlymp73(catalog,realById);
if(process.env.REQUIRE_FULL_OLYMP==='1')assert(check.complete,'The full variant cannot be offered until all 80 independent projections are present');
if(check.complete){
 for(let trial=0;trial<8;trial++){
  const result=selectOlymp73(catalog,realById);assert(result.complete);assert.equal(result.selected.length,80);
  const keys=result.selected.map(c=>realById.get(c.id).photo?'photo:'+realById.get(c.id).photo.id:'case:'+c.id);
  assert.equal(new Set(keys).size,80);assert.equal(new Set(result.selected.map(c=>realById.get(c.id).track)).size,13,'All 13 tracks must be represented in a full mixed mock');assert.equal(result.counts[1],20);assert.equal(result.counts[2],30);assert.equal(result.counts[3],12);assert.equal(result.counts[4],15);assert.equal(result.counts[5],3);
 }
 console.log('PASS: full 80-question curated author variant, unique task/photo keys across eight separate draws.');
}else console.log('Curated draft readiness',check.counts);

const shortPlant={track:'botany',id:'anatlab-test',plantLab:true,title:'Корень кукурузы',topic:'Тип корня',photo:{alt:'Корень кукурузы'},fields:[{type:'diagram',svg:'<svg/>',alt:'Корень'}]};
const shortBlind=olympExamQuestion73(shortPlant,{ids:['anatlab-test']});
assert.equal(shortBlind.title,'Станция 1');assert.equal(shortBlind.topic,'Анатомический практикум');
assert.equal(shortBlind.photo.alt,'Учебный микропрепарат без названия');assert.equal(shortBlind.fields[0].alt,'Схема к заданию');
assert.equal(shortBlind.examOriginalTitle73,shortPlant.title);
assert.equal(olympExamQuestion73(shortPlant,{ids:['anatlab-test'],finishedAt:1}),shortPlant);
console.log('PASS: short plant anatomy exam hides diagnostic title and alt until graded.');const revised=realTasks.find(q=>q.fields?.some(f=>f.legacyTf95));
const idx=revised.fields.findIndex(f=>f.legacyTf95),newField=revised.fields[idx],oldField=newField.legacyTf95;
const e={ids:[revised.id],selection73:{[revised.id]:{index:idx,part:newField.olympPart||2,referenceIndices:[]}}};
assert.deepEqual(olympExamQuestion73(revised,e).fields[0].answer,oldField.answer);
assert.deepEqual(olympExamQuestion73(revised,{...e,tfBank95:true}).fields[0].answer,newField.answer);
assert.deepEqual(olympExamQuestion73(revised,{...e,finishedAt:1}).fields[0].options,oldField.options);
console.log('PASS: existing active and completed exam projections preserve original statements and their key.');
