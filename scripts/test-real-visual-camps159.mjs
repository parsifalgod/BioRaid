import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

// Pin the original 31/147 cohort instead of constraining growth of the whole bank.
const file=n=>new URL('../'+n,import.meta.url),h=fs.readFileSync(file('source/base.html'),'utf8'),cohort=JSON.parse(fs.readFileSync(new URL('./real-visual-cohort159.json',import.meta.url),'utf8'));
const clip=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i+a.length);assert(i>=0&&j>i,a);return h.slice(i,j)},parse=(s,p)=>{const i=s.indexOf(p);assert(i>=0,p);const n=i+p.length;return JSON.parse(s.slice(n,s.indexOf(';\n',n)))};
const data=parse(h,'const data22='),bank=parse(h,'const olympBank73='),by=new Map(data.tasks.map(q=>[q.id,q])),bankIds=new Set(bank.map(r=>r.id));
assert.equal(by.size,data.tasks.length,'task IDs must be unique');
const campSource=clip('const course=[],chapters=[];','// Separate lesson progress'),normalizeMarker=/\/\/ BEGIN camp grouping 248[\s\S]*?\/\/ END camp grouping 248\n/;
assert(normalizeMarker.test(campSource),'late science lesson grouping missing');
function executeCamp(source){const c={safe:String,chart:()=>'<svg/>',fmt:String,document:{addEventListener:()=>{}}};vm.runInNewContext(source+'\nthis.campChapter158=campChapter158;this.allCourse=course;this.course=course.filter(x=>x.science);this.chapters=chapters;',c);return c;}
const c=executeCamp(campSource),before=executeCamp(campSource.replace(normalizeMarker,''));
const pure=x=>JSON.stringify(x),exceptChapter=l=>{const {ch,lab,...rest}=l;return rest};
assert.equal(pure(c.chapters.map(x=>x.title)),pure(before.chapters.map(x=>x.title)),'numeric chapter selections and existing titles unchanged');
assert.equal(pure(c.allCourse.map(exceptChapter)),pure(before.allCourse.map(exceptChapter)),'lesson content, keys, IDs and progress references must not change during grouping');
for(let i=0;i<c.chapters.length;i++){assert.equal(pure(c.chapters[i].list.filter(l=>!l.science).map(l=>l.key)),pure(before.chapters[i].list.filter(l=>!l.science).map(l=>l.key)),`non-science order changed in chapter ${i}`);assert(c.chapters[i].list.every(l=>l.ch===i),`lesson chapter/list mismatch ${i}`);}
const grouped=c.chapters.flatMap(x=>x.list.map(l=>l.key));assert.equal(grouped.length,c.allCourse.length,'lesson grouping duplicates or omissions');assert.equal(new Set(grouped).size,c.allCourse.length,'duplicate lesson in chapter lists');
const moved=before.course.filter(l=>before.chapters[l.ch].title!==before.campChapter158[l.track]).length;

const lessons=new Map(c.course.map(l=>[l.key,l])),allLessons=new Set(c.allCourse.map(l=>l.key));
assert.equal(allLessons.size,c.allCourse.length,'lesson keys must be unique');assert.equal(lessons.size,c.course.length,'science lesson keys must be unique');
assert.equal(cohort.lessons.length,31);assert.equal(new Set(cohort.lessons.map(l=>l.key)).size,31);assert.equal(cohort.tasks.length,147);assert.equal(new Set(cohort.tasks.map(t=>t.id)).size,147);
assert.equal(cohort.historicalChapterTitles.length,19);assert.equal(Object.keys(cohort.historicalCampChapterTitles).length,13);
// Chapter numbers may change if new content is inserted; the exact historical routes must still exist.
const chapterSet=new Set(c.chapters.map(x=>x.title));for(const title of cohort.historicalChapterTitles)assert(chapterSet.has(title),`missing historical chapter ${title}`);
for(const [track,title] of Object.entries(cohort.historicalCampChapterTitles))assert.equal(c.campChapter158[track],title,`historical camp route ${track}`);

const nonempty=x=>typeof x==='string'&&x.trim().length>0,https=x=>nonempty(x)&&x.startsWith('https://');
function activeSuccessor(id){
 const seen=new Set();let q=by.get(id);assert(q,`missing linked task ${id}`);
 while(q.legacyAmbiguous132){
  assert(!seen.has(q.id),`cyclic history ${id} → ${q.id}`);seen.add(q.id);assert(!bankIds.has(q.id),`archived task ${q.id} in active exam pool`);
  assert(nonempty(q.correctedVersion135)&&nonempty(q.qualityReviewReason),`undocumented archived task ${q.id}`);
  const next=by.get(q.correctedVersion135);assert(next,`missing successor of ${q.id}`);assert.equal(next.qualityRevisionOf,q.id,`wrong immediate predecessor for ${next.id}`);q=next;
 }
 return q;
}
function visual(q){
 const p=q.photo;assert(p&&nonempty(p.author)&&nonempty(p.license)&&https(p.url),`missing source/license ${q.id}`);
 const path=file(`source/histo/${p.id}.jpg`);assert(fs.existsSync(path),`missing published photo ${p.id}`);
 return path;
}
// Exact historical task identifiers, source provenance and immediate predecessor mapping;
// later revisions must preserve this chain rather than replacing/deleting its history.
for(const old of cohort.tasks){
 const q=by.get(old.id),pred=by.get(old.predecessor);assert(q&&pred,`missing historical pair ${old.predecessor} → ${old.id}`);
 assert.equal(q.qualityRevisionOf,old.predecessor,`historical predecessor changed ${q.id}`);assert(pred.legacyAmbiguous132,`old predecessor ${pred.id} no longer archived`);
 assert.equal(pred.correctedVersion135,old.id,`historical successor changed ${pred.id}`);assert(!bankIds.has(pred.id),`old predecessor ${pred.id} in active pool`);
 assert.equal(q.photo?.id,old.photoId,`historical photo changed ${q.id}`);for(const [k,v] of Object.entries(old.photoSource))assert.equal(q.photo[k],v,`historical photo ${k} changed ${q.id}`);
 visual(q);assert(!q.fields.some(f=>f.svg),`original real-image cohort regressed to vector ${q.id}`);
 const active=activeSuccessor(q.id);visual(active);assert(!active.fields.some(f=>f.svg),`active real-image successor regressed to vector ${active.id}`);
}
// The only known historical lesson migration was audited and committed in wave218.
// A future migration must add another explicit historical record, not replace by arbitrary ID.
const revisions=new Map(cohort.lessonRevisions.map(r=>[`${r.lessonKey}:${r.from}`,r]));assert.equal(revisions.size,cohort.lessonRevisions.length);const applied=new Set();
for(const old of cohort.lessons){
 const l=lessons.get(old.key);assert(l,`historical science lesson disappeared ${old.key}`);assert.equal(l.track,old.track);assert.equal(c.chapters[l.ch].title,old.chapter);
 assert.deepEqual([...l.scienceSources.map(s=>s.url)],old.sourceUrls,`historical source links changed ${l.key}`);
 const expected=old.ids.map(id=>{const r=revisions.get(`${old.key}:${id}`);if(!r)return id;applied.add(`${r.lessonKey}:${r.from}`);const pred=by.get(id),next=by.get(r.to);assert(pred?.legacyAmbiguous132&&next,`missing lesson revision ${id}`);assert.equal(pred.correctedVersion135,r.to);assert.equal(next.qualityRevisionOf,id);assert(!next.legacyAmbiguous132,`revision ${r.to} is no longer active; document next intended mapping`);assert(!bankIds.has(id));assert.equal(activeSuccessor(id).id,r.to);return r.to;});
 assert.deepEqual([...l.ids],expected,`historical linked tasks changed ${l.key}`);assert(l.ids.every(id=>by.has(id)&&!by.get(id).legacyAmbiguous132));
 // Preserve all original lesson-shape and 3-distinct-scenario assertions just for the historic cohort.
 assert.equal(l.steps.length,4);assert.equal(l.test[1].length,3);assert.equal(l.scienceWrong.length,2);assert(l.scienceSources.every(s=>https(s.url)));
 const lab=l.dials[0];assert.equal(lab[2],2);const seen=new Set();for(let x=0;x<=2;x++){const [p,a,n]=l.lab(x);assert(p.includes(lab[5][x]));assert(a.length>15&&n.length>15);seen.add(p)}assert.equal(seen.size,3);
}
assert.equal(applied.size,revisions.size,'unused historical lesson revision record');

// Current flexible invariants, not a count or shape lock on future author camps.
const w=fs.readFileSync(file('worker/index.js'),'utf8'),workerKeys=parse(w,'const LESSON_KEYS='),workerSet=new Set(workerKeys);assert.equal(workerKeys.length,workerSet.size,'duplicate cloud lesson key');
const regs=JSON.parse(fs.readFileSync(file('SCIENCE-CAMPS-29DEC.json'),'utf8')),reg=new Map(regs.map(r=>[r.key,r]));assert.equal(regs.length,reg.size,'duplicate science camp manifest key');
for(const r of regs){const l=lessons.get(r.key);assert(l,`orphan science camp manifest ${r.key}`);assert.equal(l.track,r.track);assert.equal(l.title,r.title);assert.deepEqual([...l.ids],r.ids);assert.deepEqual(JSON.parse(JSON.stringify(l.scienceSources)),r.sources);}
// Older inline camps predate the optional JSON mirror; every camp, old or new, must be
// registered in LESSON_KEYS. Where a visual manifest exists, verify its actual asset hash.
const imgs=JSON.parse(fs.readFileSync(file('REAL-VISUAL-SOURCES-29DEC.json'),'utf8')),imageBy=new Map(imgs.map(m=>[m.photo?.id||m.id,m]));assert.equal(imgs.length,imageBy.size,'duplicate visual manifest ID');const checked=new Set();
for(const l of c.course){
 assert(nonempty(l.key)&&workerSet.has(l.key),`cloud lesson key missing ${l.key}`);assert(nonempty(l.title)&&c.chapters[l.ch]?.title===c.campChapter158[l.track],`missing camp route ${l.key}`);
 assert(Array.isArray(l.steps)&&l.steps.length>0&&l.steps.every(s=>Array.isArray(s)&&s.length>=2&&s.every(nonempty)),`incomplete lesson steps ${l.key}`);
 assert(Array.isArray(l.test)&&nonempty(l.test[0])&&Array.isArray(l.test[1])&&l.test[1].length>=2&&l.test[1].every(nonempty)&&nonempty(l.test[2])&&nonempty(l.test[3]),`incomplete quiz/explanation ${l.key}`);
 assert(Array.isArray(l.scienceWrong)&&l.scienceWrong.length===l.test[1].length-1&&l.scienceWrong.every(nonempty),`missing wrong-choice explanation ${l.key}`);
 assert(Array.isArray(l.scienceSources)&&l.scienceSources.length>0&&l.scienceSources.every(s=>nonempty(s.title)&&https(s.url)),`missing science source ${l.key}`);
 assert(Array.isArray(l.ids)&&l.ids.length>0&&new Set(l.ids).size===l.ids.length,`missing or repeated lesson task ${l.key}`);
 assert(Array.isArray(l.dials)&&l.dials.length>0&&typeof l.lab==='function',`missing science scenarios ${l.key}`);const d=l.dials[0],labels=d[5];assert(Array.isArray(labels)&&labels.length>0&&labels.every(nonempty),`missing scenario labels ${l.key}`);assert(d[4]>0&&labels.length===Math.round((d[2]-d[1])/d[4])+1,`scenario range mismatch ${l.key}`);const seen=new Set();for(let i=0;i<labels.length;i++){const controls=l.dials.map(v=>v[3]);controls[0]=d[1]+i*d[4];const [p,a,n]=l.lab(...controls);assert(nonempty(p)&&p.includes(labels[i])&&nonempty(a)&&nonempty(n),`incomplete scenario ${l.key}/${i}`);seen.add(p)}assert.equal(seen.size,labels.length,`duplicate scenario ${l.key}`);
 for(const id of l.ids){const q=activeSuccessor(id);assert(q.fields?.length&&q.fields.every(f=>nonempty(f.explanation)),`missing linked-task feedback ${q.id}`);if(!q.photo)continue;const path=visual(q);const m=imageBy.get(q.photo.id);if(!m||checked.has(q.photo.id))continue;checked.add(q.photo.id);const meta=m.photo||m;for(const k of ['author','license','url'])assert.equal(meta[k],q.photo[k],`manifest ${k} mismatch ${q.photo.id}`);const expected=m.sha256||m.outputSHA256;if(expected){assert(/^[a-f0-9]{64}$/i.test(expected),`invalid image hash ${q.photo.id}`);assert.equal(createHash('sha256').update(fs.readFileSync(path)).digest('hex'),expected,`asset hash mismatch ${q.photo.id}`);}}
}
const origin=vm.runInNewContext(clip('function isPlantCabinet88(','function caseKinds22(')+'\n({hasVisual88,catalogKind88})',{caseKinds22:()=> 'Соответствие'});assert(origin.catalogKind88(by.get(cohort.tasks[0].id),'Подлинные фото / рисунки'));assert(!origin.catalogKind88({fields:[{svg:'<svg/>'}]},'Подлинные фото / рисунки'));assert(origin.catalogKind88({fields:[{svg:'<svg/>'}]},'Авторские схемы / модели'));
assert(h.includes("lesson.scienceWrong?.[graded-1]||tip"));assert(h.includes("lesson.scienceWrong?.[graded-1]||lesson.test[3]"));assert(h.includes("'lessons-'+k"));
console.log(`PASS pinned 31 science lessons / 93 scenarios / 62 option-specific wrong-answer explanations, all 13 historical direction routes, 147 original real-image replacements, 1 documented lesson migration; ${c.course.length} current science camps / ${checked.size} linked visual manifest records, ${moved} misrouted science lessons repaired; all history, sources and cloud registries verified.`);
