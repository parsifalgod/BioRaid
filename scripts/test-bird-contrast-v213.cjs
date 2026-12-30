const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{createHash,webcrypto}=require('node:crypto');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f)),J=f=>JSON.parse(read(f));
const zoo=J('source/zoo-specimens.json'),pairs=J('source/zoo-contrasts.json'),manifest=J('source/ZOO-CONTRAST-SOURCES-V213.json');
const newIds=new Set(manifest.pairs.map(q=>q.id)),newPairs=pairs.filter(q=>newIds.has(q.id)),previous=pairs.filter(q=>Object.prototype.hasOwnProperty.call(manifest.oldPairHashes,q.id));
assert.equal(previous.length,53);assert.equal(previous.reduce((n,p)=>n+p.questions.length,0),153);assert.equal(newPairs.length,5);assert.equal(newPairs.reduce((n,p)=>n+p.questions.length,0),15);
const canon=v=>v!==null&&typeof v==='object'?(Array.isArray(v)?v.map(canon):Object.fromEntries(Object.keys(v).sort().map(k=>[k,canon(v[k])]))):v;
for(const p of previous){const q={...p};delete q.historicalPhotoReference;assert.equal(createHash('sha256').update(JSON.stringify(canon(q))).digest('hex'),manifest.oldPairHashes[p.id]);}
const nodes=new Map();
function node(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:false,disabled:false,textContent:'',focus(){},querySelector(){return null}});return nodes.get(id);}
const storage=new Map();
const localStorage={get length(){return storage.size},key(i){return [...storage.keys()][i]},getItem(k){return storage.get(k)||null},setItem(k,v){storage.set(k,String(v))},removeItem(k){storage.delete(k)}};
const ctx=vm.createContext({ZOO_SPECIMENS:zoo,ZOO_CONTRASTS:pairs,ZOO_REGIONAL_IDS:J('source/zoo-regional-ids.json'),module:{exports:{}},URL,crypto:webcrypto,localStorage,document:{getElementById:node},window:{},requestAnimationFrame(){},setTimeout});
const source=read('worker/zoo-ui.js').toString('utf8');assert.equal(source.split('module.exports={grade,').length,2);
vm.runInContext(source.replace('module.exports={grade,','module.exports={renderContrastList,grade,'),ctx);
const api=ctx.module.exports;
assert.equal(api.contrastById.size,59);
api.setContrastScope(null);api.renderContrastList();const html=node('contrastBody').innerHTML;
assert.match(html,/<h3>Земноводные<\/h3>/);assert.match(html,/<h3>Птицы<\/h3>/);assert.match(html,/<h3>Черепа<\/h3>/);
assert.equal((html.match(/data-contrast-pair=/g)||[]).length,59);
let total=0,photos=0;
const active=new Set(zoo.filter(q=>!q.retired).map(q=>q.id));
const l=J('source/kuznetsov-coverage.json').bird.records;
for(const p of newPairs){
 assert.match(html,new RegExp('data-contrast-pair="'+p.id+'"'));
 const live=api.contrastById.get(p.id),key=p.questions.map(q=>q.answer);
 const score=(i,a)=>{if(i===3){assert.equal(api.contrastGrade(live,a),a.filter((x,j)=>x===key[j]).length);total++;return}for(let j=0;j<p.questions[i].options.length;j++)score(i+1,[...a,j]);};score(0,[]);
 assert.equal(api.contrastGrade(live,[null,0,0]),null);
 api.renderContrastPair(p.id);
 const pre=node('contrastBody').innerHTML;assert.match(pre,/id="contrastForm"/);assert.match(pre,/<span class="tag">Птицы<\/span>/);assert.doesNotMatch(pre,/Верный ответ|Последняя проверка|Границы определения/);
 for(const [side,files] of api.contrastPhotoSets(live).entries())for(const [i,f] of files.entries()){
  const m=manifest.assets.find(x=>x.file===f),s=zoo.find(x=>x.id===p.stationIds[side]),im=s.images.find(x=>x.file===f);
  assert(active.has(s.id)&&m.license===im.license&&m.license.startsWith('CC0')&&im.specimen===true);
  assert(l.some(r=>r.stationId===s.id&&r.historicalName&&r.page));
  assert.equal(createHash('sha256').update(read('source/zoo-assets/'+f)).digest('hex'),m.sha256);
  const a=api.contrastImageMarkup(live,side,i,false,true),b=api.contrastImageMarkup(live,side,i,true,true);
  assert(a.includes(f));assert(!pre.includes(im.credit));assert(!pre.includes(s.latin));assert(!pre.includes(s.name));assert.match(a,/alt="Образец [AB], ракурс \d"/);
  if(im.masksBeforeAnswer){assert.match(a,/data-contrast-masked/);assert.doesNotMatch(b,/data-contrast-masked/);}
  photos++;
 }
 const credits=api.contrastCredits(live);assert.equal((credits.match(/<li>/g)||[]).length,api.contrastPhotoSets(live).flat().length+p.sources.length);
 const oldOrdinary=storage.get('bioraid-zoology-v1:offline');const attempt=api.commitContrastAttempt(live,key);
 assert(attempt&&attempt.score===3);assert.equal(storage.get('bioraid-zoology-v1:offline'),oldOrdinary);
 api.renderContrastPair(p.id);assert.match(node('contrastBody').innerHTML,/Последняя проверка: 3 \/ 3/);
}
assert.equal(total,320);assert.equal(photos,20);assert.equal(api.contrastHistory().length,5);
console.log('PASS 53 exact previous contrast pairs/153 questions plus 5 new bird pairs/15 fields; '+total+' production grading combinations, '+photos+' true CC0 images, no taxon reveal before answer, independent history and full UI availability.');
