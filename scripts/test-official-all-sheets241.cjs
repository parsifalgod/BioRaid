const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../source/base.html'),'utf8');
const src=html.split('// BEGIN OFFICIAL SHEET 236\n')[1].split('\n// END OFFICIAL SHEET 236')[0];
const {data,fields,score}=new Function(src+';return {data:officialSheets236,fields:officialSheet236Fields,score:officialSheet236Score};')();
let checks=0;function eq(a,b){assert.deepEqual(a,b);checks++;}
const exp={'regional:2019/20':[145,145],'regional:2020/21':[165,164],'final:2020/21':[242.5,230],'final:2021/22':[209.5,199.5],'regional:2021/22':[173.5,173.5],'regional:2022/23':[180,180],'regional:2023/24':[121.5,121.5],'regional:2024/25':[201,201],'regional:2025/26':[165,165],'final:2022/23':[237,167.5],'final:2023/24':[226.5,208.5],'final:2024/25':[217,133],'final:2025/26':[211,68]};
eq(data.length,13);
for(const p of data){
 const full={};for(const sec of p.sections)for(const q of sec.perQuestion){const f=fields(sec,q);full[sec.part+':'+q.n]=f.answer.map((v,i)=>v==='?'?f.options[i][0]:f.range?String(f.range.min):v);}
 const r=score(p,full),empty=score(p,{}),malformed=score(p,Object.fromEntries(Object.keys(full).map(k=>[k,['garbage','ВН','',0,null,{},'javascript:']])));
 let [max,auto]=exp[p.stage+':'+p.season];
 if(p.stage==='regional'&&p.season==='2025/26'&&p.sections[1].scoring.mode==='per-choice')auto=max;
 eq(r.max,max);eq(r.confirmedMax,auto);eq(r.confirmedPoints,auto);eq(r.points,max===auto&&!p.denominatorUnconfirmed?max:null);eq(r.fields,r.filled);eq(empty.confirmedPoints,0);eq(malformed.confirmedPoints,0);
 for(const sec of p.sections)for(const q of sec.perQuestion){
  const f=fields(sec,q),k=sec.part+':'+q.n;
  if(q.excluded){eq(f.answer,[]);eq(score(p,{[k]:['г']}).parts[sec.part-1].rows[q.n-1].points,0);continue;}
  if(f.numeric)continue;
  for(let i=0;i<f.answer.length;i++){
   const only={},wrong=f.options[i].find(v=>v!==f.answer[i])??'';
   only[k]=f.answer.map((v,j)=>j===i?wrong:v);
   const v=score(p,only).parts[sec.part-1].rows[q.n-1],prev=r.parts[sec.part-1].rows[q.n-1];
   if(q.compareOnlyFields?.includes(i)){eq(v.correct[i],null);eq(v.errors,0);eq(v.points,null);eq(v.units,prev.units);continue;}
   eq(v.units,prev.units-1);
   const rule=q.scoring||sec.scoring;
   if(rule.mode==='exact')eq(v.points,0);
   if(rule.mode==='per-choice')eq(v.points,q.max-rule.pointsPerChoice);
   if(rule.mode==='per-unit')eq(v.points,q.max-q.unitPoints);
   if(rule.mode==='by-correct-count')eq(v.points,rule.pointsByCorrectCount[prev.units-1]);
   if(rule.mode==='compare-only')eq(v.points,null);
   only[k]=f.answer.map((v,j)=>j===i?'':v);eq(score(p,only).parts[sec.part-1].rows[q.n-1].units,v.units);
  }
 }
 if(p.stage==='regional'&&p.season==='2020/21'){
  const sec=p.sections[2],q=sec.perQuestion[10],f=fields(sec,q);eq(f.options[0].length,8);eq(f.options[0].includes('∅'),true);
  eq(score(p,{'3:11':['БА','ВА','В','ВБА','В','А']}).parts[2].rows[10].points,6);
  eq(score(p,{'3:11':['АА','АВ','В','АБВ','В','А']}).parts[2].rows[10].points,5);
  eq(score(p,{'3:11':['','АВ','В','АБВ','В','А']}).parts[2].rows[10].points,5);
  eq(score(p,{'3:11':['∅','АВ','В','АБВ','В','А']}).parts[2].rows[10].points,5);
  const hypothetical={sections:[{part:3,type:'matching',scoring:{mode:'per-unit'},perQuestion:[{n:1,columnLabels:['1'],options:['А','Б','В'],answer:[''],multiple:true,max:1,unitPoints:1}]}]};
  eq(score(hypothetical,{'3:1':['∅']}).points,1);eq(score(hypothetical,{}).points,0);
  eq(r.denominatorUnconfirmed,true);eq(r.points,null);eq(r.confirmedMax,164);eq(r.max,165);
 }
 if(p.stage==='regional'&&p.season==='2019/20'){
  const f=fields(p.sections[2],p.sections[2].perQuestion[2]);eq(f.options[0],['А','Б','В','Г']);eq(f.options[1],['Д','Е','Ж','З']);eq(score(p,{'3:3':['Г','З']}).parts[2].rows[2].points,1);
 }
 if(p.stage==='final'&&p.season==='2020/21'){
  const q=p.sections[3].perQuestion[12],f=fields(p.sections[3],q);eq(score(p,{'4:13':[f.answer[0]]}).parts[3].rows[12].points,.25);
  for(const v of ['150','350','250','200,00']){const r=score(p,{'5:3':[v]}).parts[4].rows[2];eq(r.correct,[true]);eq(r.points,null);}
  for(const v of ['149','351','150–350','150%','abc',''])eq(score(p,{'5:3':[v]}).parts[4].rows[2].correct,[false]);
 }
 if(p.stage==='final'&&p.season==='2021/22'){
  eq(p.sections.length,4);for(const n of [3,11]){const q=p.sections[2].perQuestion[n-1],r=score(p,{['3:'+n]:q.answer}).parts[2].rows[n-1];eq(r.correct[3],null);eq(r.points,null);}
 }
 if(p.stage==='final'&&['2022/23','2023/24'].includes(p.season)){
  const s=p.sections[1],q=s.perQuestion[0];for(let n=0;n<=5;n++){
   const ans=q.answer.map((v,i)=>i<n?v:'');const rr=score(p,{'2:1':ans});eq(rr.parts[1].rows[0].points,[0,0,.5,1,1.5,2.5][n]);eq(rr.confirmedPoints,[0,0,.5,1,1.5,2.5][n]);
  }
 }
 if(p.stage==='final'&&p.season==='2022/23'){
  const q=p.sections[3].perQuestion[0];eq(score(p,{'4:1':fields(p.sections[3],q).answer}).parts[3].rows[0].points,null);
  eq(score(p,{'5:2':['60','93,1','нет','да','НЕТ','ДА']}).parts[4].rows[1].correct,[true,true,true,true,true,true]);
  eq(score(p,{'2:32':['Н','Н','Н','В','В']}).parts[1].rows[31].correct,[true,true,true,true,null]);
 }
 if(p.stage==='final'&&p.season==='2023/24'){
  const q=p.sections[3].perQuestion[3];eq(fields(p.sections[3],q).labels,['A','B','C','D','1','2','3','4']);
  const rr=score(p,{'2:23':['В','Н','В','Н','В'],'2:30':['В','Н','В','Н','В']});eq(rr.parts[1].rows[22].correct,[true,true,true,true,null]);eq(rr.parts[1].rows[29].correct,[null,null,null,null,null]);eq(rr.parts[1].rows[29].errors,0);
 }
 console.log(p.stage,p.season,r.confirmedPoints+'/'+r.confirmedMax,'full max',r.max,r.fields+' controls');
}
console.log(checks,'checks passed');
