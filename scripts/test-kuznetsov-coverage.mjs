import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=file=>JSON.parse(readFileSync(new URL('../source/'+file,import.meta.url),'utf8'));
const c=read('kuznetsov-coverage.json'),z=read('zoo-specimens.json'),byId=new Map(z.map(q=>[q.id,q]));
assert.equal(c.amphibian.records.length,c.amphibian.denominator);
assert.equal(new Set(c.amphibian.records.map(x=>x.historicalName)).size,c.amphibian.denominator);
for(const q of c.amphibian.records){
 for(const id of q.speciesStationIds){const s=byId.get(id);assert.equal(s.group,'amphibian');assert.equal(s.identificationRank,'species')}
 for(const id of q.partialStationIds){const s=byId.get(id);assert.equal(s.group,'amphibian');assert.notEqual(s.identificationRank,'species')}
 for(const id of q.museumReferenceStationIds||[]){const s=byId.get(id);assert.equal(s.group,'amphibian');assert((s.museumReferenceOnly||s.wetSpecimenOnly&&q.supersededPartialStationIds?.includes(id))&&s.images.some(x=>x.specimen===true)&&s.identificationRank!=='species');assert(!q.speciesStationIds.includes(id))}
}
assert.equal(c.amphibian.records.filter(q=>q.speciesStationIds.length).length,c.amphibian.speciesStationCount);
assert.equal(c.amphibian.records.filter(q=>q.partialStationIds.length).length,c.amphibian.partialCount);
assert.equal(new Set(c.bird.records.map(q=>q.historicalName)).size,c.bird.records.length);
assert.equal(c.bird.records.filter(q=>q.speciesIdentification==='candidate-awaits-blind-review').length,c.bird.candidateCount);
for(const q of c.bird.records){const station=byId.get(q.stationId);assert.equal(station.group,'bird');assert.equal(station.latin,q.modernName);if(station.speciesUncertain)assert.equal(q.speciesIdentification,station.familyUncertain?'family-only':'genus-only')}
assert.equal(c.bird.strictCount,c.bird.candidateCount===0?c.bird.strictCountLowerBound:null); // full-bank historical candidates reviewed
assert.equal(c.bird.records.filter(q=>q.speciesIdentification==='verified-species').length,c.bird.strictCountLowerBound);
assert.equal(c.skull.stationCandidates.filter(q=>q.status==='verified-species').length,c.skull.strictCountLowerBound);
for(const q of c.skull.stationCandidates){assert.equal(byId.get(q.stationId).group,'skull')}
console.log('PASS: historical concept IDs, amphibian species/partial distinction, bird uncertainty and candidate-only census.');
