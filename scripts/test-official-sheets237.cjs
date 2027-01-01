const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../source/base.html'),'utf8');
const src=html.split('// BEGIN OFFICIAL SHEET 236\n')[1].split('\n// END OFFICIAL SHEET 236')[0];
const {data:allData,fields,score,numeric}=new Function(src+';return {data:officialSheets236,fields:officialSheet236Fields,score:officialSheet236Score,numeric:officialSheet237Numeric};')();
const data=allData.filter(p=>['2024/25','2025/26'].includes(p.season));
let checks=0;function eq(a,b){assert.deepEqual(a,b);checks++;}
eq(data.length,4);
for(const p of data){
 const full={};for(const sec of p.sections)for(const q of sec.perQuestion)full[sec.part+':'+q.n]=fields(sec,q).answer;
 const scored=score(p,full),empty=score(p,{}),malformed=score(p,Object.fromEntries(Object.keys(full).map(k=>[k,['garbage','ВН','',0,null,{},'javascript:']])));
 const is24=p.season==='2024/25',final=p.stage==='final';
 const expectedMax=final?(is24?217:211):(is24?201:165),expectedAuto=final?(is24?133:68):(is24?201:165);
 // If newer regional methodology becomes available, exact official totals may differ.
 const autoExpected=!final&&p.sections[1].scoring.mode==='per-choice'?expectedMax:expectedAuto;
 eq(scored.max,expectedMax);eq(scored.confirmedPoints,autoExpected);eq(scored.confirmedMax,autoExpected);
 eq(scored.filled,scored.fields);eq(empty.confirmedPoints,0);eq(malformed.confirmedPoints,0);eq(empty.filled,0);
 eq(scored.points,autoExpected===expectedMax?expectedMax:null);
 for(const sec of p.sections){
  for(const q of sec.perQuestion){
   let f=fields(sec,q);
   if(f.numeric)continue;
   for(let i=0;i<f.answer.length;i++){
    const wrong=f.options[i].find(x=>x!==f.answer[i])??'';
    const only={};const input=f.answer.map((v,j)=>j===i?wrong:v);only[sec.part+':'+q.n]=input;
    const r=score(p,only).parts[sec.part-1].rows[q.n-1];
    eq(r.units,r.count-1);
    if(sec.scoring.mode==='exact')eq(r.points,0);
    if(sec.scoring.mode==='per-choice')eq(r.points,q.max-sec.scoring.pointsPerChoice);
    if(sec.scoring.mode==='per-unit')eq(r.points,q.max-q.unitPoints);
    if(sec.scoring.mode==='by-correct-count')eq(r.points,3);
    if(sec.scoring.mode==='compare-only')eq(r.points,null);
    only[sec.part+':'+q.n]=f.answer.map((v,j)=>j===i?'':v);
    eq(score(p,only).parts[sec.part-1].rows[q.n-1].units,r.count-1);
   }
  }
 }
 if(final&&is24){
  const q=p.sections[2].perQuestion[0];for(let n=0;n<=5;n++){
   const ans=q.answer.map((c,i)=>i<n?c:'');
   eq(score(p,{'3:1':ans}).parts[2].rows[0].points,[0,0,1,2,3,5][n]);
   eq(score(p,{'3:1':ans}).confirmedPoints,[0,0,1,2,3,5][n]);
  }
  const pair=p.sections[3].perQuestion[14],f=fields(p.sections[3],pair);
  eq(score(p,{'4:15':[f.answer[0]]}).parts[3].rows[14].points,.5);
  eq(score(p,{'4:15':[f.answer[0],f.answer[1]]}).parts[3].rows[14].points,1);
 }
 if(final&&!is24){
  const part3=p.sections[2].perQuestion[0];eq(score(p,{'3:1':part3.answer}).parts[2].rows[0].points,null);
  const part4=p.sections[3],q=part4.perQuestion[8],f=fields(part4,q);eq(score(p,{'4:9':[f.answer[0]]}).parts[3].rows[8].points,1);
  for(const v of ['4237500','999500','4 237 500','999 500','04237500.00']){const r=score(p,{'5:2':[v]}).parts[4].rows[1];eq(r.correct,[true]);eq(r.points,null);}
  for(const v of ['0.6','0,6','0,6000','60%','60.00%']){const r=score(p,{'5:3':[v]}).parts[4].rows[2];eq(r.correct,[true]);eq(r.points,null);}
  for(const v of ['','0,6%','60','6e-1','abc','0.6xyz','0,6,0',[],null]){const r=score(p,{'5:3':[v]}).parts[4].rows[2];eq(r.correct,[false]);eq(r.points,null);}
  const r=score(p,{'5:4':['40%', '66', '53']}).parts[4].rows[3];eq(r.correct,[true,true,false]);eq(r.points,null);
  eq(score(p,{'5:4':['40','66','54']}).confirmedPoints,0);
 }
 console.log(p.stage,p.season,scored.parts.map(x=>x.points),scored.confirmedPoints+'/'+scored.confirmedMax,scored.fields+' controls');
}
console.log(checks,'checks passed');
