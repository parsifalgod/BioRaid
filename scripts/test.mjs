import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import site from '../worker/index.js';
import {mockDB} from './mock-db.mjs';
import {mockZooBucket} from './mock-r2.mjs';
const baseSource=readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),bankStart=baseSource.indexOf('const data22=')+'const data22='.length;
const bank=JSON.parse(baseSource.slice(bankStart,baseSource.indexOf(';\n',bankStart))).tasks;
const countTrack=id=>bank.filter(q=>q.track===id).length;
const DB=mockDB(),BUCKET=mockZooBucket(),origin='https://bioraid.test';
async function req(path,{id='user-A',body,method=body?'POST':'GET',orig=origin}={}){
 const h=body?{'Content-Type':'application/json','Origin':orig}:{};if(id)h['oai-authenticated-user-id']=id;
 const r=await site.fetch(new Request(origin+path,{method,headers:h,body:body?JSON.stringify(body):undefined}),{DB,BUCKET});
 return {status:r.status,body:await r.json()};
}
const snapshot={run:{qid:0,hp:5,max:5,enemy:3,atp:2,stage:0,streak:1,right:1,total:1,route:[0,1,6],history:[0],selected:[0],removed:[],options:['a','b']},stats:{wins:0,cleared:0,top:1,mastered:0,seen:{0:{all:1,right:1}},errors:[]},practicum:{done:{dna1:true},drafts:{},attempts:{dna1:1},journal28:{}},camp:{done:['amount','human-filtration','inv-silk-geometry167'],page:{},values:{}},bx:{done:{},drafts:{},contracts:{},bosses:{}}};
const event={id:'test-event-00001',at:Date.now(),mode:'practice',taskId:'dna1',topic:'Молбио',title:'Тест',correct:true,prompt:'Условие',answer:[{part:'Число',answer:'49,29'}],expected:'49,285714',reasoning:'Сначала делю суммарную величину на число объектов, затем округляю.',errors:[],explanation:'Разбор'};
assert.equal((await req('/api/progress',{id:null})).status,401);
assert.equal((await req('/api/register',{body:{name:'A'},orig:'https://evil.test'})).status,403);
assert.equal((await req('/api/register',{body:{name:'Коля'}})).status,200);
assert.equal((await req('/api/register',{id:'user-B',body:{name:'Другой'}})).status,200);
const packet={expectedRev:0,nonce:'sync-nonce-0001',save:snapshot,events:[event]};
assert.equal((await req('/api/sync',{body:packet})).body.revision,1);
assert.equal((await req('/api/sync',{body:packet})).body.revision,1);
assert.equal((await req('/api/sync',{body:{...packet,nonce:'sync-nonce-0002'}})).status,409);
assert.equal((await req('/api/progress')).body.totals.attempts,1);
assert.equal((await req('/api/progress')).body.metrics.practiceDone,1);
const initialMetrics=(await req('/api/progress')).body.metrics;
assert.equal(initialMetrics.lessonsTotal,[...baseSource.matchAll(/^(?:L|plant|humanLesson|scienceLesson)\(['"]([^'"]+)['"]/gm)].length);
assert.equal(initialMetrics.lessonsDone,3);
const tracks=initialMetrics.sections.find(x=>x.id==='botany'),cab=bank.filter(q=>q.track==='botany'&&(q.plantLab||/^botphoto\d+$/.test(q.id)));
assert.equal(initialMetrics.plantAnatomy.total,cab.length);
assert.equal(initialMetrics.plantAnatomy.uniquePhotos,new Set(cab.filter(q=>q.photo).map(q=>q.photo.id)).size);
const activeCab=cab.filter(q=>!q.legacyAmbiguous132);assert.equal(initialMetrics.plantAnatomy.activeStations,activeCab.length);assert.equal(initialMetrics.plantAnatomy.archiveStations,cab.length-activeCab.length);assert.equal(initialMetrics.plantAnatomy.uniqueOriginalPhotos,new Set(activeCab.filter(q=>q.photo&&!q.photo.composite).map(q=>q.photo.id)).size);assert.equal(initialMetrics.plantAnatomy.compositePanels,new Set(activeCab.filter(q=>q.photo?.composite).map(q=>q.photo.id)).size);
assert.equal(initialMetrics.plantAnatomy.primaryStations+initialMetrics.plantAnatomy.repeatPhotoStations,initialMetrics.plantAnatomy.total);
assert.equal(initialMetrics.botanyTheory.total+initialMetrics.plantAnatomy.total,tracks.total);
assert.equal(initialMetrics.botanyTheory.solved+initialMetrics.plantAnatomy.solved,tracks.solved);
console.log('PASS: plant anatomy and general botany are distinct subcounts, no double-counting.');
console.log('PASS: all active lesson keys count equally, including human physiology and plant physiology.');
assert.equal((await req('/api/progress',{id:'user-B'})).body.totals.attempts,0);
assert.equal((await req('/api/attempts')).body.attempts[0].answer[0].answer,'49,29');
assert.equal((await req('/api/attempts')).body.attempts[0].reasoning,event.reasoning);
assert.equal((await req('/api/sync',{body:{...packet,expectedRev:1,nonce:'reasoning-oversize-001',events:[{...event,reasoning:'x'.repeat(601)}]}})).status,400);
assert.equal((await req('/api/attempts?status=wrong')).body.total,0);
assert.equal((await req('/api/attempts?topic=Молбио')).body.total,1);
assert.deepEqual((await req('/api/bootstrap')).body.snapshot,snapshot);
assert.equal((await req('/api/bootstrap',{id:'user-B'})).body.snapshot,null);
assert.equal((await req('/api/import',{body:{snapshot}})).status,409);
assert.equal((await req('/api/import',{id:'user-B',body:{snapshot}})).status,200);
assert.equal((await req('/api/backup',{id:'user-B'})).body.snapshot.run.hp,5);
const mcpBody={jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'bioraid_progress',arguments:{}}};
const mcpResult=(await req('/mcp',{body:mcpBody})).body;
assert.equal(JSON.parse(mcpResult.result.content[0].text).totals.attempts,1);
assert.equal(JSON.parse((await req('/mcp',{id:'user-B',body:mcpBody})).body.result.content[0].text).totals.attempts,0);
assert.equal((await req('/mcp',{id:null,body:mcpBody})).body.result.isError,true);
assert.equal((await req('/mcp',{body:{jsonrpc:'2.0',id:2,method:'tools/list'}})).body.result.tools.length,2);
assert.equal((await req('/mcp',{body:{jsonrpc:'2.0',id:3,method:'server/discover'}})).body.result.supportedVersions[0],'2026-07-28');
console.log('PASS: registration, origin checks, identity isolation, persistent snapshot, CAS conflict, retry idempotency, events, dashboard filtering, no overwrite on import, MCP read-only.');
const now=Date.now();
const events2=[
 {...event,id:'test-learning-wrong-01',at:now+1,taskId:'dna2',correct:false},
 {...event,id:'test-learning-right-02',at:now+2,taskId:'dna2',correct:true},
 {...event,id:'test-learning-right-03',at:now+3,mode:'lesson',taskId:'dna2',correct:true},
 {...event,id:'test-learning-wrong-04',at:now+4,mode:'lesson',taskId:'dna2',correct:false}
];
assert.equal((await req('/api/sync',{body:{...packet,expectedRev:1,nonce:'sync-nonce-0003',events:events2}})).body.revision,2);
const learning=(await req('/api/progress')).body.learning;
assert.deepEqual([learning.distinct,learning.firstCorrect,learning.corrected,learning.unresolved,learning.lastCorrect],[3,2,1,1,2]);
assert.deepEqual(learning.latestWrong.map(x=>[x.mode,x.taskId]),[['lesson','dna2']]);
assert.equal(learning.days.length,7);
assert.equal(learning.days.reduce((n,x)=>n+x.attempts,0),5);
assert.equal(learning.topics[0].firstCorrect,2);
assert.equal((await req('/api/progress',{id:'user-B'})).body.learning.distinct,0);
assert.equal((await req('/api/attempts?task_id=dna2&mode=lesson')).body.total,2);
console.log('PASS: first attempt vs correction vs latest error, cross-mode IDs, 7-day counts, task filter, account isolation.');
const human=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='human');
assert.ok(human&&human.total===countTrack('human')&&human.total>=60);
assert.equal(human.solved,0);
console.log('PASS: physiology branch exposed in progress API.');
const micro=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='micro');
assert.ok(micro&&micro.total>=12);
assert.equal(micro.solved,0);
console.log('PASS: microbiology branch exposed in progress API.');
const partEvents=[
 {...event,id:'test-practice-part-001',taskId:'human01',at:now+5,correct:false,partsTotal:4,partsCorrect:1,hintUsed:false,solutionRevealed:false},
 {...event,id:'test-practice-part-002',taskId:'human01',at:now+6,correct:true,partsTotal:4,partsCorrect:4,hintUsed:true,solutionRevealed:true},
 {...event,id:'test-practice-part-003',taskId:'micro01',at:now+7,correct:false,partsTotal:3,partsCorrect:2,hintUsed:false,solutionRevealed:false}
];
assert.equal((await req('/api/sync',{body:{...packet,expectedRev:2,nonce:'sync-nonce-0004',events:partEvents}})).body.revision,3);
assert.deepEqual((await req('/api/progress')).body.learning.practiceParts,{measuredTasks:2,correct:6,total:7,latestCorrectAssisted:1,latestCorrectAfterReveal:1});
assert.deepEqual((await req('/api/progress',{id:'user-B'})).body.learning.practiceParts,{measuredTasks:0,correct:0,total:0,latestCorrectAssisted:0,latestCorrectAfterReveal:0});
console.log('PASS: partial-component metrics, assistance, legacy attempt exclusion, identity.');
const examEvent={...event,id:'test-exam-part-001',taskId:'dna1',at:now+8,mode:'exam',correct:false,partsTotal:3,partsCorrect:1,hintUsed:false,solutionRevealed:false};
assert.equal((await req('/api/sync',{body:{...packet,expectedRev:3,nonce:'sync-nonce-0005',events:[examEvent]}})).body.revision,4);
const examAttempts=(await req('/api/attempts?mode=exam')).body;
assert.equal(examAttempts.total,1);
assert.ok((await req('/api/progress')).body.learning.latestWrong.some(x=>x.mode==='exam'&&x.taskId==='dna1'));
assert.deepEqual((await req('/api/progress')).body.learning.practiceParts,{measuredTasks:2,correct:6,total:7,latestCorrectAssisted:1,latestCorrectAfterReveal:1});
assert.equal((await req('/api/attempts?mode=exam',{id:'user-B'})).body.total,0);
console.log('PASS: exam mode separate from practice, partial score and identity.');
const gen=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='gen');
assert.ok(gen&&gen.total===countTrack('gen')&&gen.total>=18&&gen.solved===0);
console.log('PASS: genetics branch exposed in progress API.');
const histo=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='histo');
assert.ok(histo&&histo.total===countTrack('histo')&&histo.total>=12&&histo.solved===0);
const jpg=await site.fetch(new Request(origin+'/histo/h01.jpg',{headers:{'oai-authenticated-user-id':'user-A'}}),{DB,BUCKET});
assert.equal(jpg.headers.get('Content-Type'),'image/jpeg');
assert.deepEqual([...new Uint8Array(await jpg.arrayBuffer()).slice(0,3)],[255,216,255]);
const offline=await site.fetch(new Request(origin+'/download-migration',{headers:{'oai-authenticated-user-id':'user-A'}}),{DB,BUCKET});
assert.equal(offline.status,200);assert.match(offline.headers.get('Content-Disposition'),/attachment; filename=BioRaid-3.1-offline[.]html/);
// Verify the same exact byte sequence without materializing the large offline document twice.
const expectedTemplate=readFileSync(new URL('../offline.html',import.meta.url),'utf8'),offlineSlot=expectedTemplate.indexOf('<script>\n');
assert(offlineSlot>=0);
const expectedHash=createHash('sha256');let expectedBytes=0;
function expectedChunk(chunk){expectedHash.update(chunk);expectedBytes+=Buffer.byteLength(chunk,'utf8')}
expectedChunk(expectedTemplate.slice(0,offlineSlot));
for(const f of readdirSync(new URL('../source/histo/',import.meta.url)).filter(f=>f.endsWith('.jpg')).sort()){
 const id=f.slice(0,-4),data=readFileSync(new URL('../source/histo/'+f,import.meta.url)).toString('base64');
 expectedChunk('<script type="application/octet-stream" id="br-photo-'+id+'">'+data+'</script>\n');
}
expectedChunk(expectedTemplate.slice(offlineSlot));
const actualHash=createHash('sha256');let actualBytes=0;
for await(const chunk of offline.body){actualHash.update(chunk);actualBytes+=chunk.byteLength}
assert.equal(actualBytes,expectedBytes,'standalone HTML reconstructed byte length with photographs');
assert.equal(actualHash.digest('hex'),expectedHash.digest('hex'),'standalone HTML reconstructed byte-exact SHA256 with photographs');
const offlineHome=await site.fetch(new Request(origin+'/',{headers:{'oai-authenticated-user-id':'user-A'}}),{DB,BUCKET});
const offlineHomeText=await offlineHome.text(),offlineMB=Math.ceil(expectedBytes/1000000);
assert.match(offlineHomeText,/href="\/download-migration" download="BioRaid-3.1-offline.html"/);assert(offlineHomeText.includes('≈'+offlineMB+' МБ'));assert(offlineHomeText.includes('Зоопрактикум и облачный журнал доступны в онлайн-версии.'));
const offlineDashboard=await site.fetch(new Request(origin+'/progress',{headers:{'oai-authenticated-user-id':'user-A'}}),{DB,BUCKET});assert((await offlineDashboard.text()).includes('≈'+offlineMB+' МБ'));
console.log('PASS: histology branch, authenticated image routing, offline photo assets.');
const botany=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='botany');
assert.ok(botany&&botany.total===countTrack('botany')&&botany.total>=73&&botany.solved===0);
console.log('PASS: botany branch exposed in progress API.');
const counters=(await req('/api/progress')).body.metrics;
assert.equal(counters.practiceBossTotal,91);
assert.equal(typeof counters.practiceBossWins,'number');
assert.equal(counters.reviewPlanned,counters.practiceDone);
assert(counters.reviewDue<=counters.reviewPlanned);
console.log('PASS: practice-boss and review counters.');

const zoo=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='zoo');
assert.ok(zoo&&zoo.total===countTrack('zoo')&&zoo.total>=9&&zoo.solved===0);
console.log('PASS: vertebrate zoology branch exposed in progress API.');

const inv=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='inv'); assert.ok(inv&&inv.total===countTrack('inv')&&inv.total>=9&&inv.solved===0); console.log('PASS: invertebrate zoology branch exposed in progress API.');

assert.equal((await req('/api/progress')).body.metrics.bookmarked,0);
await req('/api/register',{id:'user-P',body:{name:'Pins'}});
const pinSnapshot=structuredClone(snapshot);Object.assign(pinSnapshot.run,{total:0,selected:[],atp:2});pinSnapshot.stats.seen={};pinSnapshot.practicum={done:{},drafts:{},attempts:{},pins31:{dna1:Date.now(),unknown:Date.now()}};
assert.equal((await req('/api/sync',{id:'user-P',body:{expectedRev:0,nonce:'sync-pins-0001',save:pinSnapshot,events:[]}})).status,200);
const pinned=(await req('/api/progress',{id:'user-P'})).body;assert.equal(pinned.metrics.bookmarked,1);assert.equal(pinned.totals.attempts,0);assert.equal(pinned.profile.canImport,false);assert.equal((await req('/api/progress')).body.metrics.bookmarked,0);console.log('PASS: personal bookmark counts and no fake attempt, import guard, isolation.');

const eco=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='eco');assert.ok(eco&&eco.total===countTrack('eco')&&eco.total>=15&&eco.solved===0);console.log('PASS: ecology, evolution and ethology branch.');

const dnaReal=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='dna');assert.ok(dnaReal&&dnaReal.total===countTrack('dna')&&dnaReal.total>=45);console.log('PASS: primary-data molecular biology extension.');

const cell=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='cell');assert.ok(cell&&cell.total===countTrack('cell')&&cell.total>=31&&cell.solved===0);console.log('PASS: cytology and development branch.');

const carbon=(await req('/api/progress')).body.metrics.sections.find(x=>x.id==='carbon');assert.ok(carbon&&carbon.total===countTrack('carbon')&&carbon.total>=40);console.log('PASS: new carbon and nitrogen chemical network tasks.');
const csvUser='csv-user';
assert.equal((await req('/api/register',{id:csvUser,body:{name:'CSV'}})).status,200);
const csvEvent={...event,id:'test-csv-event-001',title:'=1+1',answer:'@cmd "quoted"; text',correct:false};
assert.equal((await req('/api/sync',{id:csvUser,body:{...packet,events:[csvEvent],nonce:'csv-test-nonce-01'}})).status,200);
async function csv(path,id=csvUser){return site.fetch(new Request(origin+path,{headers:id?{'oai-authenticated-user-id':id}:{}}),{DB})}
assert.equal((await csv('/api/attempts.csv',null)).status,401);
const csvResponse=await csv('/api/attempts.csv?status=wrong');
assert.match(csvResponse.headers.get('content-type'),/^text\/csv/);
assert.match(csvResponse.headers.get('cache-control'),/no-store/);
const csvText=await csvResponse.text();
assert.ok(csvText.includes('Дата и время (Самара)')&&csvText.includes('"\'=1+1"')&&csvText.includes('"\'@cmd ""quoted""; text"'));
assert.ok(!(await(await csv('/api/attempts.csv?status=correct')).text()).includes('test-csv-event-001'));
assert.ok(!(await(await csv('/api/attempts.csv','user-A')).text()).includes('test-csv-event-001'));
console.log('PASS: filtered CSV export, account isolation, authentication and spreadsheet formula safety.');
const cosUser='cosmetic-user';
assert.equal((await req('/api/register',{id:cosUser,body:{name:'Костюм'}})).status,200);
const cosSave=structuredClone(snapshot);cosSave.run.total=0;cosSave.run.right=0;cosSave.run.history=[];cosSave.run.selected=[];cosSave.stats.seen={};cosSave.practicum={done:{},drafts:{},attempts:{}};cosSave.bx={done:{},drafts:{},contracts:{},bosses:{},cosmetics:{8:true}};
assert.equal((await req('/api/sync',{id:cosUser,body:{...packet,save:cosSave,events:[],nonce:'cosmetic-nonce01'}})).status,200);
assert.equal((await req('/api/bootstrap',{id:cosUser})).body.profile.canImport,false);
console.log('PASS: cosmetic ownership survives snapshot and prevents destructive legacy import.');
const examUser='exam-history-user';
assert.equal((await req('/api/register',{id:examUser,body:{name:'History'}})).status,200);
const exEvents=[{...event,id:'history-event-001',mode:'exam',examId:'session-one-0001',olymp73:{part:3,score:2,max:5}},{...event,id:'history-event-002',mode:'exam',examId:'session-two-0002'},{...event,id:'history-event-003',mode:'practice',examId:'session-one-0001'}];
assert.equal((await req('/api/sync',{id:examUser,body:{...packet,events:exEvents,nonce:'history-test-nonce'}})).status,200);
const exact=(await req('/api/attempts?mode=exam&exam_id=session-one-0001',{id:examUser})).body;
assert.equal(exact.total,1);assert.equal(exact.attempts[0].id,'history-event-001');
const exactCsv=await (await csv('/api/attempts.csv?exam_id=session-one-0001',examUser)).text();
assert.ok(exactCsv.includes('history-event-001')&&!exactCsv.includes('history-event-002')&&!exactCsv.includes('history-event-003'));
assert.equal((await req('/api/attempts?exam_id=session-one-0001',{id:'user-A'})).body.total,0);
console.log('PASS: exact exam session filter in journal and CSV, no cross-mode or cross-profile leakage.');
const projectionUser='projection-history-user';assert.equal((await req('/api/register',{id:projectionUser,body:{name:'Projection QA'}})).status,200);
const projected=[{...event,id:'projection-event-001',mode:'exam',taskId:'same-source',correct:false,expected:{fields:[{part:'Часть I',key:'A'}]}},{...event,id:'projection-event-002',mode:'exam',taskId:'same-source',at:event.at+1,correct:true,expected:{fields:[{part:'Часть IV',key:'B'}]}}];assert.equal((await req('/api/sync',{id:projectionUser,body:{...packet,nonce:'projection-test-nonce',events:projected}})).status,200);
let projectionAnalytics=(await req('/api/progress',{id:projectionUser})).body.learning;assert.deepEqual([projectionAnalytics.distinct,projectionAnalytics.corrected,projectionAnalytics.unresolved,projectionAnalytics.lastCorrect],[2,0,1,1]);assert.equal(projectionAnalytics.latestWrong[0].projectionLabel,'Часть I');
assert.equal((await req('/api/sync',{id:projectionUser,body:{...packet,expectedRev:1,nonce:'projection-test-retry',events:[{...projected[0],id:'projection-event-003',at:event.at+2,correct:true}]}})).status,200);
projectionAnalytics=(await req('/api/progress',{id:projectionUser})).body.learning;assert.deepEqual([projectionAnalytics.distinct,projectionAnalytics.corrected,projectionAnalytics.unresolved,projectionAnalytics.lastCorrect],[2,1,0,2]);assert.equal((await req('/api/attempts?mode=exam&task_id=same-source',{id:projectionUser})).body.total,3);
console.log('PASS distinct exam projections cannot falsely resolve one another; same projected answer correction remains tracked.');
