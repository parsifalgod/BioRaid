const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../source/base.html'),'utf8');const src=html.split('// BEGIN PLANT REGIONAL 239\n')[1].split('\n// END PLANT REGIONAL 239')[0];
const x=new Function(src+';return {data:plantRegional239Data,questions:plantRegional239Questions,clock:plantRegional239Clock};')();
let checks=0;function eq(a,b){assert.deepEqual(a,b);checks++;}
for(const [y,d] of Object.entries(x.data)){
 const full=d.keys.map(k=>k.map(v=>Array.isArray(v)?v[0]:v)),rows=x.questions(y,full);
 eq(rows.map(r=>r.points),[1,1,1,2.5,2.5,4]);eq(rows.reduce((a,r)=>a+r.points,0),12);
 eq(x.questions(y,{}).reduce((a,r)=>a+r.points,0),y==='2025-26'?.5:0);
 for(let i=0;i<6;i++)for(let j=0;j<full[i].length;j++){
  const wrong=structuredClone(full);wrong[i][j]='INVALID';eq(x.questions(y,wrong)[i].points,rows[i].max-(i<3?1:.5));
  wrong[i][j]=null;eq(x.questions(y,wrong)[i].points,rows[i].max-(i<3?1:.5));
 }
 if(y==='2025-26'){
  for(const a of ['Д','','ничего'])for(const b of ['Е','Д','Е, Д','Д+Е']){
   const ans=structuredClone(full);ans[5][2]=a;ans[5][6]=b;eq(x.questions(y,ans)[5].points,4);
  }
  const bad=structuredClone(full);bad[5][2]='ЕД';bad[5][6]='ЖД';eq(x.questions(y,bad)[5].points,3);
  const blanks=structuredClone(full);blanks[5][2]='';blanks[5][6]='';eq(x.questions(y,blanks)[5].points,3.5);
 }
}
eq(x.clock({ms:0,from:0}),'45:00');eq(x.clock({ms:2701000,from:0}),'+00:01');
console.log(checks,'exact practice answer/timer checks passed');
