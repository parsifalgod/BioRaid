import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>{let i=h.indexOf(a),j=h.indexOf(b,i+1);assert(i>=0&&j>i);return h.slice(i,j)};
const {type26,mark26,matrixScore69,olympScore73,olympCandidate73,matchOrder89,matchDisplay89,key26,issue26}=vm.runInNewContext(clip('function realText22(','const tracks22=')+clip('function type26(','function norm26(')+clip('function mark26(','function picture26(')+clip('function olympScore73(','function olympCaseScore100(')+clip('function olympCandidate73(','function selectOlymp73(')+clip('function matchOrder89(','function matchMarkup79(')+clip('function key26(','function explain26(')+clip('function issue26(','function graph26(')+'\n({type26,mark26,matrixScore69,olympScore73,olympCandidate73,matchOrder89,matchDisplay89,key26,issue26})',{olympRequirements73:{1:20,2:30,3:12,4:15,5:3}});
const start=h.indexOf('const data22=')+'const data22='.length,tasks=JSON.parse(h.slice(start,h.indexOf(';\n',start))).tasks.filter(q=>q.id.startsWith('qualityw16-'));const cs=h.indexOf('const olympBank73=')+'const olympBank73='.length,c=JSON.parse(h.slice(cs,h.indexOf(';\n',cs))).filter(q=>q.id.startsWith('qualityw16-'));
const byId=new Map(tasks.map(t=>[t.id,t]));assert.equal(tasks.length,5);assert.equal(c.length,10);assert(c.every(x=>olympCandidate73(byId,x)));
let tested=0,pairs=0,numeric=0,tf=0;
const ui=vm.runInNewContext(clip("function matchOrder89(","function matchDisplay89(")+clip("function key26(","function explain26(")+"\n({tfOrder94,tfSegments94,tfExplanation94,key26})",{type26:f=>f.type});
for(const q of tasks){
 const f=q.fields[0];if(f.olympPart===3){
 assert.equal(type26(f),'tf');const seg=ui.tfSegments94(f);assert(seg,q.id+' segments');
 for(let i=0;i<32;i++){const v=Array.from({length:5},(_,j)=>(i>>j)&1),right=v.filter((x,j)=>x===f.answer[j]).length;assert.equal(mark26(f,v),right===5);assert.equal(matrixScore69(f,v).points,[0,0,1,2,3,5][right]);assert.equal(olympScore73(3,f,v,f.unit).score,[0,0,1,2,3,5][right]);tf++;}
 const order=Array.from(ui.tfOrder94(f,0,q.id));assert.deepEqual([...order].sort((a,b)=>a-b),[0,1,2,3,4]);for(const [n,j] of order.entries()){assert(ui.key26(f,0,q.id).includes(String.fromCharCode(1040+n)+') '+(f.answer[j]?'Верно':'Неверно')+' — '+f.options[j]));assert(ui.tfExplanation94(f,0,q.id).includes(String.fromCharCode(1040+n)+') '));}
 }else{assert.equal(type26(f),'match');assert.equal(f.olympPart,4);assert(f.svg&&f.alt);assert.equal(f.left.length,f.answer.length);assert.equal(new Set(f.right).size,f.right.length);pairs+=f.left.length;
 const order=Array.from(matchOrder89(f,0,q.id));assert.deepEqual([...order].sort((a,b)=>a-b),f.right.map((_,i)=>i));
 for(const k of f.answer){const p=order.indexOf(k)+1;assert.equal(matchDisplay89(f,k,order),p+'. '+f.right[k]);}
 const solution=key26(f,0,q.id);for(let j=0;j<f.left.length;j++){assert(solution.includes(f.left[j]+' → '+f.right[f.answer[j]]));assert(f.explanation.includes(f.left[j]+': '+f.right[f.answer[j]]))}
 function test(v){const right=v.filter((x,j)=>x===f.answer[j]).length;assert.equal(mark26(f,v),right===f.answer.length);const m=matrixScore69(f,v);assert.equal(m.correct,right);assert.equal(m.points,right*.5);assert.equal(m.max,f.left.length*.5);const score=olympScore73(4,f,v,f.unit);assert.equal(score.score,right*.5);assert.equal(score.max,f.left.length*.5);tested++;}
 function run(a){if(a.length===f.left.length){test(a);return}for(let i=0;i<f.right.length;i++)run([...a,i]);}
 run([]);
 const blank=f.left.map(()=>null);assert(!mark26(f,blank));assert.equal(matrixScore69(f,blank).points,0);
 for(let j=0;j<f.left.length;j++){const v=[...f.answer];v[j]=null;assert(!mark26(f,v));assert.equal(matrixScore69(f,v).points,(f.left.length-1)*.5);assert(issue26(f,v).includes(f.left[j]));}
} if(q.fields.length>1){const n=q.fields[1];assert.equal(type26(n),'num');assert(mark26(n,String(n.value),n.unit));assert(mark26(n,String(n.value).replace('.',','),n.unit));if(!Number.isInteger(n.value))assert(mark26(n,n.value.toFixed(2),n.unit));assert(!mark26(n,String(n.value+1),n.unit));assert.equal(olympScore73(5,n,String(n.value),n.unit).score,3);numeric++;}
}
assert.equal(pairs,10);assert.equal(tf,96);assert.equal(numeric,5);assert.equal(tested,2*6**5);
console.log('PASS',tested,'complete submissions via actual engine, 10 matching positions and 96 TF submissions, all blanks/one missing, display order/key/feedback, Part III/IV/V candidate validation and exact numerical grade.')
