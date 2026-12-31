import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),read=n=>fs.readFileSync(new URL(n,root),'utf8'), h=read('source/base.html');
const id='realphoto242-phf1-rootcap', key='photo-phf1-rootcap242',clip=(a,b)=>{const i=h.indexOf(a), j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b].join(' → '));return h.slice(i,j)},obj=k=>JSON.parse(clip('const '+k+'=',';\n').slice(k.length+7));
const by=new Map(obj('data22').tasks.map(q=>[q.id,q])),q=by.get(id),f=q.fields[0],projs=obj('olympBank73').filter(c=>c.id===id);
const {mark26,olympCandidate73,olympExamQuestion73,olympScore73}=vm.runInNewContext([clip('const norm22=','function cofactor22('),clip('function realText22(','const tracks22='),clip('function type26(','function picture26('),clip('const olympBank73=','function startOlymp73('),'({mark26,olympCandidate73,olympExamQuestion73,olympScore73})'].join('\n'),{isPlantCabinet88:q=>q.track==='botany'&&!!q.plantLab});
assert.equal(q.track,'photo');assert.equal(q.fields.length,4);assert.equal(f.type,'match');assert.deepEqual(f.answer,[5,7,6,0,2,4]);assert.equal(f.right.length,9);assert.equal(new Set(f.right).size,9);assert.equal(projs.length,1);assert(olympCandidate73(by,projs[0]));
const ex=olympExamQuestion73(q,{ids:[id],selection73:{[id]:projs[0]},tfBank95:true,tfBank98:true});assert.equal(ex.fields.length,1);assert.equal(ex.title,'Задание 1');assert.equal(ex.table,q.table);assert.equal(ex.text,q.text);assert.equal(ex.realData,false);assert.equal(ex.photo.id,'h4276');
let n=0;for(let i=0;i<9**6;i++){let j=i;const a=Array.from({length:6},()=>{const r=j%9;j=Math.floor(j/9);return r;});const count=a.reduce((n,y,k)=>n+(y===f.answer[k]),0);assert.equal(mark26(f,a,null),count===6);assert.equal(olympScore73(4,f,a).score,count*.5);n++;}
for(const a of [[],[5,7,6,0,2],[5,7,6,0,2,'4'],[5,7,6,0,2,9],[5,7,6,0,2,4,1]])assert(!mark26(f,a));
// Independent recomputation from the table, not copied from the answer field.
const num=s=>Number(s.replace(',','.')),R=(vals,i)=>(vals[i]-vals[0])/(vals.at(-1)-vals[0]),sign=x=>x>.20?'↑':x<-.20?'↓':'≈';
const U=q.table[1].slice(1).map(num),B=q.table[2].slice(1).map(num),P=q.table.slice(3,5).map(row=>[1,2,5].map(k=>num(row[k]))),G=new Map(q.table.slice(5).map(row=>[row[0],[1,2,5].map(k=>{const [a,b]=row[k].split(' / ').map(num);return Math.log2(a/b)})]));
const ru=i=>R(U,i),rb=i=>R(B,i),rg=k=>R(G.get(k),1);
const pairs=[[rb(1)-ru(1),rb(2)-ru(2)],[R(P[0],1)-ru(1),R(P[1],1)-ru(1)],[rg('SQD2')-ru(1),rg('AT1G17710')-ru(1)],[rg('AT1G67810')-ru(1),rg('AT5G67080')-ru(1)],[(85-15)/(100-15),-1],[rg('AT3G55970')-ru(1),rg('AT4G23700')-ru(1)]];
assert.deepEqual(f.answer.map(x=>f.right[x]),pairs.map(a=>a.map(sign).join(' | ')));
assert(Math.abs(q.fields[1].value-100*(rg('SQD2')-R(P[0],1)))<.02);assert(Math.abs(q.fields[2].value-((85-15)/(100-15))/ru(1))<.02);
for(const i of [1,2]){const k=q.fields[i];assert(mark26(k,String(k.value),k.unit));assert(!mark26(k,String(k.value*2),k.unit));}
assert.deepEqual(q.fields[3].answer,[1,0,1,0,1]);assert(mark26(q.fields[3],[1,0,1,0,1]));assert(!mark26(q.fields[3],[0,0,1,0,1]));
const m=JSON.parse(read('REAL-VISUAL-SOURCES-29DEC.json')).filter(a=>a.photo?.id==='h4276');assert.equal(m.length,1);assert.equal(m[0].sha256,crypto.createHash('sha256').update(fs.readFileSync(new URL('source/histo/h4276.jpg',root))).digest('hex'));assert.equal(m[0].photo.license,'CC BY 4.0');assert(m[0].photo.author.includes('Kanno'));assert.equal(m[0].originals.length,4);assert.equal(m[0].dataOriginals.length,3);assert(m[0].dataOriginals.every(x=>x.sha256.length===64&&x.bytes>1000));assert.equal(m[0].cropCoordinates.length,4);
assert.equal(q.photo.panels.length,4);for(const p of q.photo.panels)assert(p.label.length<=20&&p.x>=0&&p.y>=0&&p.w>0&&p.h>0&&p.x+p.w<=1.00001&&p.y+p.h<=1.00001);
const camps=JSON.parse(read('SCIENCE-CAMPS-29DEC.json')).filter(a=>a.key===key);assert.equal(camps.length,1);assert.deepEqual(camps[0].ids,[id]);assert.equal(camps[0].quiz.options.length,3);assert.equal(camps[0].quiz.wrongWhy.length,2);
const wk=JSON.parse(read('worker/index.js').match(/const LESSON_KEYS=([^;]*);/)[1]);assert.equal(wk.filter(k=>k===key).length,1);assert.equal(h.split("scienceLesson('"+key+"',").length,2);assert.equal(obj('olympProjectedGrades154')[id+':4:0'],'A');
console.log('PASS',id,n,'actual exact grader + partial scores, independent recovery model and keys, blind renderer, source/license and camp registry.');
