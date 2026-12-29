import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
import site from '../worker/index.js';import {mockDB} from './mock-db.mjs';import {mockZooBucket} from './mock-r2.mjs';
const DB=mockDB(),BUCKET=mockZooBucket(),origin='https://bio.test';
const q=await site.fetch(new Request(origin+'/zoo-data.js',{headers:{'oai-authenticated-user-id':'qa-ref'}}),{DB,BUCKET});assert.equal(q.status,200);const ctx={window:{}};vm.runInNewContext(await q.text(),ctx);
const z=ctx.window.ZOO_SPECIMENS,byId=new Map(z.map(q=>[q.id,q])),h=ctx.window.ZOO_HISTORICAL;
assert(h&&Object.keys(h).length>500);
for(const [id,r] of Object.entries(h)){const q=byId.get(id);assert(q&&!q.retired,r.historicalName);assert(r.historicalName&&r.scope&&r.modernName===q.latin)}
assert.equal(h['zoo-b692'].historicalName,'Muscicapa albicollis');assert.equal(h['zoo-b692'].modernName,'Ficedula albicollis');assert(h['zoo-b692'].page);
assert.equal(h['zoo-b698'].historicalName,'Lanius cristatus');assert.equal(h['zoo-b698'].modernName,'Lanius collurio');assert.match(h['zoo-b698'].note,/широкого исторического концепта/);
const coverage=JSON.parse(fs.readFileSync(new URL('../source/kuznetsov-coverage.json',import.meta.url),'utf8'));
for(const x of coverage.skull.stationCandidates.filter(q=>q.status==='outside-or-domestic-bonus'))assert.equal(h[x.stationId],undefined);
for(const x of coverage.bird.records)assert.equal(h[x.stationId].historicalName,x.historicalName);
assert.equal(ctx.window.ZOO_CONTRASTS.length,48);assert.equal(ctx.window.ZOO_CONTRASTS.length,JSON.parse(fs.readFileSync(new URL('../source/zoo-contrasts.json',import.meta.url),'utf8')).length);
console.log('PASS '+Object.keys(h).length+' active historical reference mappings only: correct split/synonym, excluded bonuses and no retired stations.');
assert.equal(h['zoo-b780'].historicalName,'Gavia immer sensu Kuznetsov (1974)');assert.equal(h['zoo-b780'].modernName,'Gavia adamsii');assert.match(h['zoo-b780'].scope,/не увеличивает охват/);assert(!coverage.bird.records.some(q=>q.stationId==='zoo-b780'));assert.equal(h['zoo-b766'].modernName,'Serinus serinus');assert.equal(h['zoo-b768'].modernName,'Oenanthe pleschanka');for(const id of ['zoo-b766','zoo-b768'])assert.match(h[id].note,/широкого исторического концепта/);console.log('PASS supplemental yellow-billed loon does not add historical concept; two broad historic names not modern synonyms.');
assert.equal(h['zoo-b792'].historicalName,'Macrorhamphus griseus');assert.equal(h['zoo-b792'].modernName,'Limnodromus scolopaceus');assert.match(h['zoo-b792'].note,/не равно виду L\. griseus/);assert.match(h['zoo-b792'].scope,/ограничено родом/);console.log('PASS historical Russian population of broad old dowitcher concept not claimed equal modern L. griseus.');
