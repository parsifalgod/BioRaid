const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(process.argv[2]||path.join(__dirname,'../worker/zoo-ui.js'),'utf8');
const stations=JSON.parse(fs.readFileSync(process.argv[3]||path.join(__dirname,'../source/zoo-specimens.json'),'utf8'));
const pairs=JSON.parse(fs.readFileSync(process.argv[4]||path.join(__dirname,'../source/zoo-contrasts.json'),'utf8'));
const ctx={ZOO_SPECIMENS:stations,ZOO_CONTRASTS:pairs,module:{exports:{}},URL};vm.runInNewContext(src,ctx);
const api=ctx.module.exports;
assert.equal(api.contrastById.size,pairs.length);let qCount=0,photos=0,combinations=0;
for(const p of pairs){
 const key=p.questions.map(q=>q.answer);assert.equal(api.contrastGrade(p,key),key.length);
 qCount+=key.length;
 const test=(i,arr)=>{
  if(i===key.length){assert.equal(api.contrastGrade(p,arr),arr.filter((x,j)=>x===key[j]).length);combinations++;return}
  for(let j=0;j<p.questions[i].options.length;j++)test(i+1,[...arr,j])
 };
 test(0,[]);
 for(const [side,files] of api.contrastPhotoSets(p).entries())for(const [index,file] of files.entries()){
  photos++;const html=api.contrastImageMarkup(p,side,index,false,true),q=stations.find(x=>x.id===p.stationIds[side]);assert(html.includes(file));assert(!html.includes(q.latin));assert(!html.includes(q.images.find(x=>x.file===file).credit));assert.match(html,/alt="Образец [AB], ракурс \d"/)
 }
 const html=api.contrastCredits(p);assert.equal((html.match(/<li>/g)||[]).length,api.contrastPhotoSets(p).flat().length+p.sources.length);
}
assert.equal(pairs.length,59);assert.equal(qCount,171);console.log('PASS actual bank: '+pairs.length+' pairs, '+qCount+' questions, '+photos+' evidence views, '+combinations+' complete combinations, all exact local grading and preanswer image neutrality.');
