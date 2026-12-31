import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'), pinned=JSON.parse(fs.readFileSync(new URL('./plantphys-quality251-pinned.json',import.meta.url),'utf8'));
const get=(s,k)=>{const a=s.indexOf('const '+k+'=')+k.length+7;return JSON.parse(s.slice(a,s.indexOf(';\n',a)))};
const data=get(h,'data22'),by=new Map(data.tasks.map(q=>[q.id,q])),bank=get(h,'olympBank73'),grades=get(h,'olympProjectedGrades154');
const idrow=r=>[r.id,r.part,r.index].join(':');
const removed=pinned.sample.filter(r=>r.action==='practice-only');
assert.equal(pinned.sample.length,16);assert.equal(removed.length,2);
for(const r of pinned.sample){
 const q=by.get(r.row.id);assert(q&&!q.legacyAmbiguous132);assert.equal(q.text,r.caseText);assert.deepEqual(q.fields[r.row.index],r.field);
 assert.equal(grades[r.key],r.action==='practice-only'?'C':r.grade);
 const actual=bank.find(x=>idrow(x)===r.key);assert.deepEqual(actual,r.action==='practice-only'?undefined:r.row);
}
const p=by.get('realplant163-fes1').photo; assert.deepEqual(p,{...pinned.FESPhotoBefore,width:2100,height:2040,panels:pinned.panels});
const manifest=JSON.parse(fs.readFileSync(new URL('../REAL-VISUAL-SOURCES-29DEC.json',import.meta.url),'utf8')),m=manifest.find(x=>x.id==='h3690');
assert.deepEqual(m.panels,p.panels);assert.equal(m.sourcePanels.length,8);
const file=fs.readFileSync(new URL('../source/histo/h3690.jpg',import.meta.url));assert.equal(crypto.createHash('sha256').update(file).digest('hex'),m.outputSHA256);assert.equal(m.outputSHA256,'f13fbfdb4466208063691cecd6d7041f5373891d8dbb62c4d87a97d66c61f840');
assert.equal(p.panels.length,11);for(const r of p.panels){assert(r.label.length<=20&&r.x>=0&&r.y>=0&&r.w>0&&r.h>0&&r.x+r.w<=1.001&&r.y+r.h<=1.001);}
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const helpers=clip('function type26(','function norm26(')+clip('function realText22(','const tracks22=')+clip('function mark26(','function picture26(')+clip('const olympBank73=','function startOlymp73(')+clip('function photoPanels178(','function showPhotoPanels178(');
const {mark26,gradeField22,selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympExamQuestion73,olympCaseScore100,photoPanels178}=vm.runInNewContext(helpers+'\n({mark26,gradeField22,selectOlymp73,selectOlymp100,selectOlympVerified189,selectOlympHard220,olympRequirements73,olympExamQuestion73,olympCaseScore100,photoPanels178})',{isPlantCabinet88:()=>false});
assert.equal(photoPanels178({dataset:{photoPanels:JSON.stringify(p.panels)},hasAttribute:()=>true},2040/2100).length,11);
const close=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' vs '+b);
close(100*((1/(1/.52-.328)-.55)/.55-(1/(1/.46-.328)-.59)/.59),by.get('realplant187-c4-co2-aquaporin').fields[2].value);
const k=.82/.18/3.54;close(100*(k/(k+1/.87)-.43),by.get('realplant191-astaxanthin-psii').fields[2].value);
close((20*160)/(10*70),by.get('realplant183-pi-root-hair').fields[2].value);
close(20/5*.4,by.get('realplant163-fes1').fields[4].value);
close((81.247-72.356)-(56.426-44.574)-((42.208-7.328)-(30.692-10.087)),by.get('realplant205-ammonium-endodermis').fields[1].value);
for(const r of pinned.sample){
 const q=by.get(r.row.id),f=q.fields[r.row.index],correct=f.answer??String(f.value);assert(mark26(f,correct,f.unit??''),r.key);
 const e={ids:[q.id],selection73:{[q.id]:r.row},tfBank95:true,tfBank98:true,olympQuality142:{B:1,fieldAware154:true}},view=olympExamQuestion73(q,e);
 assert.equal(view.fields[0].label,f.label);const w={fields:{0:correct},units:{0:f.unit??''}};
 assert.equal(olympCaseScore100(view,w).score,olympCaseScore100(view,w).max);assert.equal(e.olympQuality142.B,1);
}
for(const [id,i,s,unit] of [['realplant163-fes1',4,'1,6','мкмоль'],['realplant183-pi-root-hair',2,'4,57','раза'],['realplant187-c4-co2-aquaporin',2,'22.17','п.п.'],['realplant191-astaxanthin-psii',2,'9.82','п.п.'],['realplant205-ammonium-endodermis',1,'-17.24','мкмоль N/(г сух. массы корня·ч)']])assert(gradeField22(by.get(id).fields[i],s,unit),id);
function rng(seed){let a=seed;return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
for(let i=1;i<=16;i++)for(const r of [selectOlymp73(bank,by,olympRequirements73,rng(i)),selectOlymp100(bank,by,rng(i)),selectOlympVerified189(bank,by,rng(i)),selectOlympHard220(bank,by,rng(i))]){
 assert(r.complete);assert(!r.selected.some(c=>removed.some(x=>x.key===idrow(c))));assert.equal(new Set(r.selected.map(c=>c.id)).size,r.selected.length)
}
if(process.argv[2]){
 const before=fs.readFileSync(process.argv[2],'utf8'),bdata=get(before,'data22'),bbank=get(before,'olympBank73'),bgrades=get(before,'olympProjectedGrades154');
 assert.deepEqual(data,{...bdata,tasks:bdata.tasks.map(q=>q.id==='realplant163-fes1'?{...q,photo:p}:q)});
 assert.deepEqual(bank,bbank.filter(c=>!removed.some(r=>r.key===idrow(c))));
 assert.deepEqual(grades,{...bgrades,...Object.fromEntries(removed.map(r=>[r.key,'C']))});
 const hide=s=>s.replace(/const (data22|olympBank73|olympProjectedGrades154)=.*?;\n/gs,'SECTION\n');assert.equal(hide(h),hide(before),'only defined 3 sections changed');
}
console.log('PASS 16 pinned exact scientific fields; 2 answer-given timed projections excluded, saved choices/keys/quality preserved; 64 complete timed rounds, exact source SHA and 11 native P1–8 jumps.');
