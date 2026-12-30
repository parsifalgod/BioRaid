import fs from 'node:fs';
const src=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),start=src.indexOf('const data22=')+'const data22='.length;
const {tasks}=JSON.parse(src.slice(start,src.indexOf(';\n',start)));
const names={dna:'Молекулярная биология',photo:'Фотохимия',plant:'Физиология растений',carbon:'Биохимия',human:'Физиология человека',micro:'Микробиология',gen:'Генетика',histo:'Гистология',botany:'Ботаника',zoo:'Зоология позвоночных',inv:'Зоология беспозвоночных',eco:'Экология, эволюция и этология',cell:'Цитология и развитие'};
const type=f=>f.type==='diagram'?(f.responseType||f.mode||(f.left?'match':f.options?Array.isArray(f.answer)?'multi':'choice':'text')):f.type||(f.accept?'text':'num');
const any=(q,fn)=>(q.fields||[]).some(fn);
const metrics=rows=>({
 total:rows.length,
 match:rows.filter(q=>any(q,f=>type(f)==='match')).length,
 structured:rows.filter(q=>q.networks||any(q,f=>['match','order','tf','point','curve','sequence'].includes(type(f))||f.type==='diagram')).length,
 multi:rows.filter(q=>any(q,f=>type(f)==='multi'||type(f)==='tf')).length,
 partII:rows.filter(q=>any(q,f=>type(f)==='tf'&&f.olympPart===2)).length,
 partIII:rows.filter(q=>any(q,f=>type(f)==='tf'&&f.olympPart===3)).length,
 visual:rows.filter(q=>q.photo||q.plot||q.networks||any(q,f=>f.svg||f.diagram||f.plot||['point','curve','diagram'].includes(f.type))).length,
 table:rows.filter(q=>q.table).length,
 photos:rows.filter(q=>q.photo).length,
 missing100:Math.max(0,100-rows.length),
 missing20:Math.max(0,20-rows.filter(q=>q.networks||any(q,f=>['match','order','tf','point','curve','sequence'].includes(type(f))||f.type==='diagram')).length)
});
console.log('| Раздел | Всего | Соответствие | Интерактивные | В/Н II | В/Н III | Визуальные | Фото | До 100 | До 20 инт. |\n|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
for(const [id,label] of Object.entries(names)){
 const m=metrics(tasks.filter(q=>q.track===id));console.log('| '+[label,m.total,m.match,m.structured,m.partII,m.partIII,m.visual,m.photos,m.missing100,m.missing20].join(' | ')+' |');
}
const lab=tasks.filter(q=>q.track==='botany'&&(q.plantLab||/^botphoto\d+$/.test(q.id)));
const theory=metrics(tasks.filter(q=>q.track==='botany'&&!lab.includes(q)));
const allZooRecords=JSON.parse(fs.readFileSync(new URL('../source/zoo-specimens.json',import.meta.url),'utf8'));const z=allZooRecords.filter(q=>!q.regionalSheet),regionalWritten=allZooRecords.filter(q=>q.regionalSheet);
const photoCount=lab.filter(q=>q.photo).length, uniquePhotoCount=new Set(lab.filter(q=>q.photo).map(q=>q.photo.id)).size, supplements=photoCount-uniquePhotoCount;
console.log('\nОсновной банк: '+tasks.length+' записей ('+(tasks.length-supplements)+' самостоятельных + '+supplements+' дополнительных заданий на уже встречавшихся фото). Анатомия растений: '+lab.length+' станций, '+(lab.length-supplements)+' самостоятельных (включены в ботанику; '+photoCount+' фото-станций, '+uniquePhotoCount+' различных фотографий).');
console.log('Ботаника вне кабинета: '+theory.total+' самостоятельных задач; '+theory.match+' на соответствие, '+theory.visual+' визуальных; до 100: '+theory.missing100+'.');
console.log('Зоопрактикум отдельно: '+z.length+' станций, '+new Set(z.flatMap(q=>q.images.map(a=>a.file))).size+' фотографий: '+Object.entries(Object.fromEntries(['bird','skull','amphibian'].map(g=>[g,z.filter(q=>q.group===g).length]))).map(([g,n])=>g+'='+n).join(', ')+'.');
console.log('Отдельные письменные бланки РЭ: '+regionalWritten.length+' (не включены в число таксонов/обычных станций).');
console.log('Интерактивные считаются по уникальным задачам, а не полям; обычный multiple choice без других механик сюда не включается.');
