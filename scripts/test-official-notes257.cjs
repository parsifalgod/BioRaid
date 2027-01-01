const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../source/base.html'),'utf8');
const clip=h=>h.split('// BEGIN OFFICIAL SHEET 236\n')[1].split('\n// END OFFICIAL SHEET 236')[0];
const x=new Function(clip(html)+';return {data:officialSheets236,score:officialSheet236Score,fields:officialSheet236Fields,key:officialSheet236StorageKey};')();
const target=x.data.filter(p=>p.stage==='final'&&['2024/25','2025/26'].includes(p.season));assert.equal(target.length,2);
const a=target.find(p=>p.season==='2024/25'),b=target.find(p=>p.season==='2025/26');let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
eq(a.sections[4].scoring.mode,'compare-only');eq(b.sections[4].scoring.mode,'compare-only');eq(a.sections[4].scoring.sourceLabel,'Оригинальный чистый бланк');eq(a.sections[4].scoring.sourceSha256,'b6924e9b94f9c0a14d428b1924a1e0ef5b8f91acecac7e9e00f34e5d6ba6407e');assert(decodeURIComponent(a.sections[4].scoring.sourceUrl).endsWith('/Листы_ответов_Био_ЗЭ-25_10кл.pdf'));assert(a.sections[4].scoring.guide.includes('одно числовое поле'));assert(b.sections[4].scoring.guide.includes('место для решения'));const last=b.sections[4].perQuestion[3];assert(last.inputNote.includes('4.1 — 1 балл; 4.2 — 2 балла; 4.3 — 2 балла'));assert(!last.note.includes('разбивка 5 баллов по ним не опубликована'));eq(last.answer,['40','66','54']);eq(last.scoring.mode,'compare-only');eq(last.selfCheckOnly,true);eq(last.max,5);
function full(p){return Object.fromEntries(p.sections.flatMap(s=>s.perQuestion.map(q=>[s.part+':'+q.n,x.fields(s,q).answer])))}
for(const p of target){const r=x.score(p,full(p));eq(r.points,null);eq(r.confirmedMax,p===a?133:68);eq(r.max,p===a?217:211);eq(r.parts[4].points,null);eq(r.parts[4].confirmedMax,0);eq(r.parts[4].rows.every(q=>q.points===null),true);}
if(process.argv[3]){
 const o=new Function(clip(fs.readFileSync(process.argv[3],'utf8'))+';return {data:officialSheets236,score:officialSheet236Score,fields:officialSheet236Fields,key:officialSheet236StorageKey};')();
 eq(x.data.filter(p=>!target.includes(p)),o.data.filter(p=>p.stage!=='final'||!['2024/25','2025/26'].includes(p.season)));
 for(const p of x.data){const old=o.data.find(z=>z.stage===p.stage&&z.season===p.season);eq(x.key(p),o.key(old));const f=full(p);eq(x.score(p,{}),o.score(old,{}));eq(x.score(p,f),o.score(old,f));
  // Many partial mixed masks; exact old score, answer comparisons, and no new points.
  for(let n=0;n<40;n++){const mixed=Object.fromEntries(Object.entries(f).map(([k,v],i)=>[k,v.map((answer,j)=>(i*31+j*19+n*7)%11<n%7?answer:['','ВН','garbage',null,{}][(i+j+n)%5])]));eq(x.score(p,mixed),o.score(old,mixed));}
  if(target.includes(p)){const copy=structuredClone(p);copy.sections[4].scoring=old.sections[4].scoring;if(p===b){delete copy.sections[4].perQuestion[3].inputNote;copy.sections[4].perQuestion[3].note=old.sections[4].perQuestion[3].note;}eq(copy,old);}
 }
}
console.log(checks,'exact metadata and unchanged scoring checks, no new auto points, all old keys/storage IDs intact');
