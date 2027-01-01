import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));const at=h.indexOf('const data22=')+'const data22='.length,tasks=JSON.parse(h.slice(at,h.indexOf(';\n',at))).tasks;
const review=vm.runInNewContext(clip('function explain26(','function issue26(')+'\nexplain26',{type26:f=>f.type,key26:f=>f.answer,safe:String,isPlantCabinet88:()=>false,srcLink:()=>''});let partial=0,strict=0;
for(const q of tasks.filter(q=>q.drawingRubric?.criteria?.length===4)){
 const html=review({fields:[],drawingRubric:q.drawingRubric},true);assert(html.includes('не автоматический балл'));assert(html.includes('частичное и нулевое выполнение оцениваются по указанной шкале'));assert(!html.includes('иначе 0.'));
 for(const c of q.drawingRubric.criteria){assert(html.includes('2 балла: '+c.full));if(c.partial){assert(html.includes(c.partial));if(c.partial.startsWith('1 балл:'))partial++;else strict++;}else strict++;if(c.zero)assert(html.includes(c.zero));}
 if(q.drawingRubric.criteria.every(c=>!c.partial||!c.partial.startsWith('1 балл:')))assert(!html.includes('1 балл:'),'strict 0/2 must not claim partial credit');
}
assert(partial>0&&strict>0);console.log(`PASS ${partial} partial-credit criteria and ${strict} strict criteria shown exactly, no contradiction or automatic grade change`);
