import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {mockDB} from './mock-db.mjs';
import {mockZooBucket} from './mock-r2.mjs';
import site from '../worker/index.js';
const zoo=JSON.parse(readFileSync(new URL('../source/zoo-specimens.json', import.meta.url)));
const catalogue=zoo.filter(q=>!q.regionalSheet),worksheets=zoo.filter(q=>q.regionalSheet);
const db=mockDB(),BUCKET=mockZooBucket(),origin='https://bio.test';
const ids=new Set(),assets=new Set(),taxa=new Set();
const groups=['bird','skull','amphibian'];
for(const q of zoo){
 assert.ok(q.id&&!ids.has(q.id),`duplicate ID: ${q.id}`);ids.add(q.id);
 assert.ok(groups.includes(q.group)&&q.name&&q.latin&&q.explanation&&q.sources?.length&&q.images?.length,q.id);
 if(q.group!=='amphibian'&&!q.retired&&!q.regionalSheet){assert.ok(!taxa.has(q.latin),'Repeated taxon '+q.latin);taxa.add(q.latin)}
 if(q.group==='bird'&&!q.regionalSheet)for(const field of ['traits','features'])assert.ok(q[field]?.length>=4&&q[field].some(x=>x.correct)&&q[field].some(x=>!x.correct),q.id+' '+field);
 for(const a of q.images){assert.match(a.file,/^[a-z0-9_-]+\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|avif)$/);assert.ok(a.credit&&a.license&&/^https:\/\//.test(a.url)&&a.view,q.id);assert.ok(statSync(new URL('../source/zoo-assets/'+a.file,import.meta.url)).size>2000);assets.add(a.file)}
 if(q.group==='skull'){
  assert.ok(q.formula&&q.diet&&q.dietOptions.includes(q.diet),q.id);
  for(const a of [q.formula.upper,q.formula.lower])assert.ok(Array.isArray(a)&&a.length===4&&a.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=6),q.id);
 }else assert.ok(q.order&&q.family&&q.genus&&q.species,q.id);
 for(const field of ['traits','features'])for(const x of q[field]??[])assert.ok(typeof x.label==='string'&&typeof x.correct==='boolean'&&x.explanation,q.id);
}
for(const group of groups)assert.ok(catalogue.filter(q=>q.group===group).length>=6,`not enough ${group}`);
assert.deepEqual(worksheets.map(q=>q.id).sort(),['regional-amph-237','regional-hoopoe-239','regional-natterjack-240','regional-photo-247','regional-skull-257','regional-specimen-236']);
const worksheet=worksheets.find(q=>q.id==='regional-specimen-236');assert.equal(worksheet.id,'regional-specimen-236');assert.equal(worksheet.regionalSpecimen236,true);assert.equal(worksheet.group,'bird');assert.equal(worksheet.retired,undefined);
const template=catalogue.find(q=>q.id==='zoo-b17-v233');assert.ok(template&&!template.retired);assert.equal(worksheet.latin,template.latin);assert.deepEqual(worksheet.images.slice(0,3),template.images);assert.equal(worksheet.images.length,5);assert(!worksheet.kuznetsovPack);assert(!worksheet.revisionOf);
const wetWorksheet=worksheets.find(q=>q.id==='regional-amph-237');assert(wetWorksheet.regionalWet237&&wetWorksheet.regionalSpecimen236&&wetWorksheet.group==='amphibian');
const wetTemplate=catalogue.find(q=>q.id==='amph-009');assert(wetTemplate&&!wetTemplate.retired&&wetTemplate.wetSpecimenOnly&&wetTemplate.identificationRank==='species');
assert.equal(wetWorksheet.latin,wetTemplate.latin);assert.deepEqual(wetWorksheet.images.slice(0,3),wetTemplate.images);assert.equal(wetWorksheet.images.length,5);assert(wetWorksheet.images.every(a=>a.specimen===true));assert(!wetWorksheet.identificationRank&&!wetWorksheet.wetSpecimenOnly&&!wetWorksheet.kuznetsovPack);
const hoopoe=worksheets.find(q=>q.id==='regional-hoopoe-239');assert(hoopoe.regionalHoopoe239&&hoopoe.regionalSpecimen236&&hoopoe.group==='bird');
const hoopoeTemplate=catalogue.find(q=>q.id==='zoo-b120');assert(hoopoeTemplate&&!hoopoeTemplate.retired&&!hoopoeTemplate.speciesUncertain);
assert.equal(hoopoe.latin,hoopoeTemplate.latin);assert.deepEqual(hoopoe.images.slice(0,1),hoopoeTemplate.images);assert.equal(hoopoe.images.length,5);assert(!hoopoe.identificationRank&&!hoopoe.kuznetsovPack&&!hoopoe.revisionOf);
const natterjack=worksheets.find(q=>q.id==='regional-natterjack-240');assert(natterjack.regionalWet240&&natterjack.regionalSpecimen236&&natterjack.group==='amphibian');
const natterTemplate=catalogue.find(q=>q.id==='amph-014');assert(natterTemplate&&!natterTemplate.retired&&natterTemplate.identificationRank==='species');
assert.equal(natterjack.latin,natterTemplate.latin);assert.equal(natterjack.images.length,3);assert(natterjack.images.every(a=>a.specimen===true));assert(!natterjack.identificationRank&&!natterjack.wetSpecimenOnly&&!natterjack.kuznetsovPack&&!natterjack.revisionOf);
assert.equal(natterjack.images.filter(a=>a.url==='https://www.gbif.org/occurrence/4508896353').length,2);assert.equal(natterjack.images[2].url,'https://www.gbif.org/occurrence/858407165');assert(natterTemplate.images.some(a=>a.specimen===false)); // field picture excluded from the wet training sheet
const photo=worksheets.find(q=>q.id==='regional-photo-247'),photoTemplate=catalogue.find(q=>q.id==='zoo-b118-v2');assert(photo.regionalPhoto247&&photo.regionalSpecimen236&&photo.group==='bird');assert(photoTemplate.speciesUncertain&&!photoTemplate.retired);assert.deepEqual(photo.images,photoTemplate.images);assert(!photo.kuznetsovPack&&!photo.revisionOf);
const season=worksheets.find(q=>q.id==='regional-skull-257'),seasonTemplate=catalogue.find(q=>q.id==='skull-kuz-115');assert(season.regionalSeason257&&season.group==='skull'&&!season.kuznetsovPack&&!season.revisionOf);assert(!seasonTemplate.retired);assert.deepEqual(season.images,seasonTemplate.images);assert.deepEqual(season.formula,seasonTemplate.formula);
const request=async(path,{id='qa-user',body,originHeader=origin}={})=>{
 const headers={};if(id)headers['oai-authenticated-user-id']=id;
 if(body){headers.Origin=originHeader;headers['Content-Type']='application/json'}
 return await site.fetch(new Request(origin+path,{method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined}),{DB:db,BUCKET});
};
const first=zoo[0],entry={id:'zoo-test-event-123',group:first.group,taskId:first.id,title:'specimen',mode:'practice',at:Date.now(),score:1,total:2,answers:{name:'example'},results:[{label:'Таксон',answer:'a',expected:'a',correct:true,explanation:'yes'},{label:'Признак',answer:'b',expected:'c',correct:false,explanation:'why'}]};
assert.equal((await request('/api/zoo-progress',{id:null})).status,401);
assert.equal((await request('/api/zoo-progress',{body:entry})).status,409);
await request('/api/register',{body:{name:'QA'}});await request('/api/register',{id:'qa-other',body:{name:'Other'}});
const before=(await(await request('/api/bootstrap')).json());
assert.equal((await request('/api/zoo-progress',{body:entry,originHeader:'https://other.example'})).status,403);
assert.equal((await request('/api/zoo-progress',{body:{...entry,score:2}})).status,400);
assert.equal((await request('/api/zoo-progress',{body:{...entry,taskId:'unknown'}})).status,400);
assert.equal((await request('/api/zoo-progress',{body:entry})).status,200);
assert.equal((await request('/api/zoo-progress',{body:entry})).status,200);
const history=(await(await request('/api/zoo-progress')).json()).history;
assert.equal(history.length,1);assert.equal(history[0].taskId,entry.taskId);assert.equal(history[0].score,1);
assert.equal((await(await request('/api/zoo-progress',{id:'qa-other'})).json()).history.length,0);
// An old mastered station remains visible after hundreds of attempts on another station.
const other=zoo.find(q=>q.id!==first.id);const otherEntry={...entry,group:other.group,taskId:other.id,id:'zoo-old-mastered',at:Date.now()-1000000,score:2,results:entry.results.map(r=>({...r,correct:true}))};
assert.equal((await request('/api/zoo-progress',{body:otherEntry})).status,200);
for(let i=0;i<202;i++)assert.equal((await request('/api/zoo-progress',{body:{...entry,id:`zoo-later-${i.toString().padStart(4,'0')}`,at:Date.now()-5000+i}})).status,200);
const restored=(await(await request('/api/zoo-progress')).json()).history;assert.equal(restored.length,201);assert.ok(restored.some(a=>a.id===otherEntry.id&&a.score===a.total));
const after=(await(await request('/api/bootstrap')).json());assert.deepEqual(before,after);
const report=(await(await request('/api/attempts?mode=zoology')).json());assert.equal(report.total,204);assert.equal(report.attempts[0].partsTotal,2);assert.equal(report.attempts[0].answer[1].correct,false);
const countsBefore=(await(await request('/api/progress')).json()).zoology;
const written={class236:'Aves',order236:'Passeriformes',family236:'Passeridae',genus236:'Passer',species236:'Passer montanus',role236:'Консумент',orders236:'1, 2','fact236-0':'Гнездится в полостях деревьев'};
const special={id:'zoo-regional-written-v236',group:'bird',taskId:worksheet.id,mode:'exam',at:Date.now(),answers:written,score:15.5,total:15.5,results:[],manualEligible236:false};
assert.equal((await request('/api/zoo-progress',{body:special})).status,200);
assert.equal((await request('/api/zoo-progress',{body:special})).status,200); // idempotent
const savedSpecial=(await(await request('/api/zoo-progress?attempt_id='+special.id)).json()).attempt;
assert.equal(savedSpecial.score,9.5);assert.equal(savedSpecial.total,9.5);assert.equal(savedSpecial.manualMax236,6);assert.equal(savedSpecial.manualEligible236,true);assert.equal(savedSpecial.answers['fact236-0'],written['fact236-0']);
assert.equal((await request('/api/zoo-progress?attempt_id='+special.id,{id:'qa-other'})).status,404);
const countsAfter=(await(await request('/api/progress')).json()).zoology;
for(const k of ['total','mastered','activeAttempts','archivedTotal','archivedMastered','archivedAttempts'])assert.equal(countsAfter[k],countsBefore[k],k);
assert.deepEqual(countsAfter.sections,countsBefore.sections);
assert.equal(countsAfter.attempts,countsBefore.attempts+1);
const writtenReport=(await(await request('/api/attempts?mode=zoology')).json()).attempts.find(a=>a.id===special.id);
assert.ok(writtenReport&&writtenReport.answer.some(x=>x.answer===written['fact236-0']&&x.correct===null));
const wetWritten={class236:'Amphibia',order236:'Urodela',family236:'Salamandridae',genus236:'Salamandra',species236:'Salamandra salamandra',role236:'Консумент',orders236:'2,3','fact236-0':'Паротидные железы служат химической защите'};
const wetSpecial={...special,id:'zoo-regional-wet-v237',taskId:wetWorksheet.id,group:'amphibian',answers:wetWritten};
assert.equal((await request('/api/zoo-progress',{body:wetSpecial})).status,200);
assert.equal((await request('/api/zoo-progress',{body:wetSpecial})).status,200);
const wetSaved=(await(await request('/api/zoo-progress?attempt_id='+wetSpecial.id)).json()).attempt;
assert.equal(wetSaved.score,9.5);assert.equal(wetSaved.total,9.5);assert.equal(wetSaved.manualMax236,6);assert.equal(wetSaved.manualEligible236,true);assert.equal(wetSaved.answers['fact236-0'],wetWritten['fact236-0']);
assert.equal((await request('/api/zoo-progress?attempt_id='+wetSpecial.id,{id:'qa-other'})).status,404);
const wetCounts=(await(await request('/api/progress')).json()).zoology;
for(const k of ['total','mastered','activeAttempts','archivedTotal','archivedMastered','archivedAttempts'])assert.equal(wetCounts[k],countsBefore[k],k);
assert.deepEqual(wetCounts.sections,countsBefore.sections);
assert.equal(wetCounts.attempts,countsBefore.attempts+2);
const wetReport=(await(await request('/api/attempts?mode=zoology')).json()).attempts.find(a=>a.id===wetSpecial.id);
assert.ok(wetReport&&wetReport.answer.some(x=>x.answer===wetWritten['fact236-0']&&x.correct===null));
const sharedRound='qa-regional-cabinet-238';
const entries238=[
 {...special,id:'qa-cabinet-skull-238',taskId:'regional-skull-a-235',group:'skull',roundId:sharedRound,score:400,total:400,answers:{animal:'Rodentia',formula:[1,0,1,3,1,0,1,3],diet:'Травянистые растения'}},
 {...special,id:'qa-cabinet-bird-238',roundId:sharedRound,score:400,total:400},
 {...wetSpecial,id:'qa-cabinet-amph-238',roundId:sharedRound,score:400,total:400}
];
for(const e of entries238){assert.equal((await request('/api/zoo-progress',{body:e})).status,200);assert.equal((await request('/api/zoo-progress',{body:e})).status,200)}
const combined=(await(await request('/api/zoo-progress')).json()).history.filter(x=>x.roundId===sharedRound);
assert.equal(combined.length,3);assert.equal(combined.reduce((n,x)=>n+x.score,0),28);assert.equal(combined.reduce((n,x)=>n+x.total,0),28);assert.equal(combined.reduce((n,x)=>n+(x.manualMax236||0),0),12);
assert.equal((await(await request('/api/zoo-progress',{id:'qa-other'})).json()).history.filter(x=>x.roundId===sharedRound).length,0);
const combinedCounts=(await(await request('/api/progress')).json()).zoology;
for(const k of ['total','mastered','activeAttempts','archivedTotal','archivedMastered','archivedAttempts'])assert.equal(combinedCounts[k],countsBefore[k],k);
assert.deepEqual(combinedCounts.sections,countsBefore.sections);
assert.equal(combinedCounts.attempts,countsBefore.attempts+5);
const alternateRound='qa-regional-cabinet-239';
const hoopoeWritten={class236:'Aves',order236:'Bucerotiformes',family236:'Upupidae',genus236:'Upupa',species236:'Удод',role236:'Консумент',orders236:'II III','fact236-0':'Самка наносит секрет копчиковой железы на скорлупу'};
const entries239=[
 {...entries238[0],id:'qa-cabinet-skull-239',taskId:'regional-skull-b-235',roundId:alternateRound,answers:{animal:'Carnivora',formula:[3,1,4,2,3,1,4,2],diet:'Смешанное питание'}},
 {...entries238[1],id:'qa-cabinet-bird-239',taskId:hoopoe.id,roundId:alternateRound,answers:hoopoeWritten},
 {...entries238[2],id:'qa-cabinet-amph-239',roundId:alternateRound}
];
for(const e of entries239){assert.equal((await request('/api/zoo-progress',{body:e})).status,200);assert.equal((await request('/api/zoo-progress',{body:e})).status,200)}
const altHistory=(await(await request('/api/zoo-progress')).json()).history,alt=altHistory.filter(x=>x.roundId===alternateRound);
assert.equal(alt.length,3);assert.equal(alt.reduce((n,x)=>n+x.score,0),28);assert.equal(alt.reduce((n,x)=>n+x.total,0),28);assert.equal(alt.reduce((n,x)=>n+(x.manualMax236||0),0),12);
assert(alt.some(x=>x.taskId===hoopoe.id&&x.answers['fact236-0']===hoopoeWritten['fact236-0']));
assert.equal(altHistory.filter(x=>x.roundId===sharedRound).length,3);assert(altHistory.some(x=>x.roundId===sharedRound&&x.taskId===worksheet.id));
assert.equal((await(await request('/api/zoo-progress',{id:'qa-other'})).json()).history.filter(x=>x.roundId===alternateRound).length,0);
const alternateCounts=(await(await request('/api/progress')).json()).zoology;
for(const k of ['total','mastered','activeAttempts','archivedTotal','archivedMastered','archivedAttempts'])assert.equal(alternateCounts[k],countsBefore[k],k);
assert.deepEqual(alternateCounts.sections,countsBefore.sections);
assert.equal(alternateCounts.attempts,countsBefore.attempts+8);
const wetAlternateRound='qa-regional-cabinet-240';
const natterWritten={class236:'Amphibia',order236:'Anura',family236:'Bufonidae',genus236:'Epidalea',species236:'Bufo calamita',role236:'Консумент',orders236:'II III','fact236-0':'Мелкий временный водоём быстро прогревается'};
const entries240=[
 {...entries239[0],id:'qa-cabinet-skull-240',roundId:wetAlternateRound},
 {...entries239[1],id:'qa-cabinet-bird-240',roundId:wetAlternateRound},
 {...entries239[2],id:'qa-cabinet-wet-240',taskId:natterjack.id,roundId:wetAlternateRound,answers:natterWritten}
];
for(const e of entries240){assert.equal((await request('/api/zoo-progress',{body:e})).status,200);assert.equal((await request('/api/zoo-progress',{body:e})).status,200)}
const wetAltHistory=(await(await request('/api/zoo-progress')).json()).history,wetAlt=wetAltHistory.filter(x=>x.roundId===wetAlternateRound);
assert.equal(wetAlt.length,3);assert.equal(wetAlt.reduce((n,x)=>n+x.score,0),28);assert.equal(wetAlt.reduce((n,x)=>n+x.total,0),28);assert.equal(wetAlt.reduce((n,x)=>n+(x.manualMax236||0),0),12);
assert(wetAlt.some(x=>x.taskId===natterjack.id&&x.answers['fact236-0']===natterWritten['fact236-0']));
assert.equal(wetAltHistory.filter(x=>x.roundId===sharedRound).length,3);assert.equal(wetAltHistory.filter(x=>x.roundId===alternateRound).length,3);assert(wetAltHistory.some(x=>x.roundId===alternateRound&&x.taskId===wetWorksheet.id));
assert.equal((await(await request('/api/zoo-progress',{id:'qa-other'})).json()).history.filter(x=>x.roundId===wetAlternateRound).length,0);
const wetAlternateCounts=(await(await request('/api/progress')).json()).zoology;
for(const k of ['total','mastered','activeAttempts','archivedTotal','archivedMastered','archivedAttempts'])assert.equal(wetAlternateCounts[k],countsBefore[k],k);
assert.deepEqual(wetAlternateCounts.sections,countsBefore.sections);
assert.equal(wetAlternateCounts.attempts,countsBefore.attempts+11);
const beforeKey=(await(await request('/api/progress')).json()).zoology;
const keyRound241='qa-zoology-key-241',keyFields241=[['01','А','Artiodactyla','Растительноядный'],['02','Б','Lagomorpha','Растительноядный'],['03','В','Rodentia','Растительноядный'],['04','Г','Chiroptera','Плотоядный'],['05','Д','Carnivora','Плотоядный']];
for(const [n,letter,order,diet] of keyFields241){const e={...entries238[0],id:'qa-key-round-241-'+n,taskId:'regional-key-'+n+'-241',roundId:keyRound241,score:400,total:400,manualMax236:999,manualEligible236:true,answers:{letter241:letter,class241:'Mammalia',order241:order,diet241:diet}};assert.equal((await request('/api/zoo-progress',{body:e})).status,200);assert.equal((await request('/api/zoo-progress',{body:e})).status,200)}
const keyHistory=(await(await request('/api/zoo-progress')).json()).history.filter(x=>x.roundId===keyRound241);assert.equal(keyHistory.length,5);assert.equal(keyHistory.reduce((n,x)=>n+x.score,0),20);assert(keyHistory.every(x=>x.total===4&&x.score===4&&x.manualMax236===0&&x.results.length===4));
assert.equal((await(await request('/api/zoo-progress',{id:'qa-other'})).json()).history.filter(x=>x.roundId===keyRound241).length,0);
const afterKey=(await(await request('/api/progress')).json()).zoology;for(const k of ['total','mastered','activeAttempts','archivedTotal','archivedMastered','archivedAttempts'])assert.equal(afterKey[k],beforeKey[k],k);assert.deepEqual(afterKey.sections,beforeKey.sections);assert.equal(afterKey.attempts,beforeKey.attempts+5);
const beforeSeason=(await(await request('/api/progress')).json()).zoology;
const seasonAttempt={...entries238[0],id:'qa-regional-season-257',taskId:season.id,roundId:'season-independent',score:400,total:400,manualMax236:999,manualEligible236:true,answers:{animal:'Lagomorpha',formula:[2,0,3,3,1,0,2,3],formulaScope:'half',diet257:[2]}};
assert.equal((await request('/api/zoo-progress',{body:seasonAttempt})).status,200);assert.equal((await request('/api/zoo-progress',{body:seasonAttempt})).status,200);
const savedSeason=(await(await request('/api/zoo-progress?attempt_id='+seasonAttempt.id)).json()).attempt;
assert.equal(savedSeason.score,16);assert.equal(savedSeason.total,18);assert.equal(savedSeason.manualMax236,0);assert.equal(savedSeason.manualEligible236,false);assert.equal(savedSeason.results.at(-1).points,2);assert.deepEqual(savedSeason.answers.diet257,[2]);
assert.equal((await request('/api/zoo-progress?attempt_id='+seasonAttempt.id,{id:'qa-other'})).status,404);
const afterSeason=(await(await request('/api/progress')).json()).zoology;for(const k of ['total','mastered','activeAttempts','archivedTotal','archivedMastered','archivedAttempts'])assert.equal(afterSeason[k],beforeSeason[k],k);assert.deepEqual(afterSeason.sections,beforeSeason.sections);assert.equal(afterSeason.attempts,beforeSeason.attempts+1);
assert.match(await(await request('/')).text(),/href="\/zoology"/);
assert.match(await(await request('/game')).text(),/href="\/zoology"/);
assert.match(await(await request('/zoology')).text(),/zoo-ui\.js/);
assert.equal((await request('/zoo-data.js')).status,200);
for(const file of assets){let response=await request('/zoo-assets/'+file);assert.equal(response.status,200);assert.match(response.headers.get('content-type'),/^image\//);assert.ok((await response.arrayBuffer()).byteLength>2000)}
assert.equal((await request('/zoo-assets/'+first.images[0].file,{id:null})).headers.get('Content-Type'),'text/html; charset=utf-8');
const migrated=[...assets].find(f=>f.endsWith('.avif'));if(migrated){const alias=await request('/zoo-assets/'+migrated.replace(/\.avif$/,'.webp'));assert.equal(alias.status,200);assert.equal(alias.headers.get('Content-Type'),'image/avif')}
console.log(`PASS:  ${catalogue.length} specimen records + ${worksheets.length} independent written worksheets, ${assets.size} photos, 3 groups, taxon/dental data, authenticated asset routes, validated idempotent submissions, independent account history and old snapshot intact.`);
