import assert from 'node:assert/strict';
import fs from 'node:fs';import vm from 'node:vm';
const h=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const {plantSections20,plantPage20}=vm.runInNewContext(clip('const plantPageSize20=','function plantLabPage(')+'\n({plantSections20,plantPage20})');
const i=h.indexOf('const data22=')+'const data22='.length,tasks=JSON.parse(h.slice(i,h.indexOf(';\n',i))).tasks;
const list=tasks.filter(q=>q.plantLab||/^botphoto\d+$/.test(q.id)),archive=list.filter(q=>q.legacyAmbiguous132),active=list.filter(q=>!q.legacyAmbiguous132),sections=plantSections20(list),terms=new Map(list.map(q=>[q.id,(q.title+' '+q.topic+' '+q.text).toLowerCase().replace(/ё/g,'е')]));
assert(archive.length>=5);assert.equal(sections.flatMap(([,rows])=>rows).length,list.length);
const draw=(mode,page,done={},journal={},query='')=>plantPage20(sections,terms,query,mode,done,journal,page);
const all=[];let view=draw('all',0);assert.equal(view.total,active.length);
for(let p=0;p<view.pages;p++){const rows=draw('all',p).groups.flatMap(([,r])=>r);assert(rows.length<=24);all.push(...rows.map(q=>q.id));assert(rows.every(q=>!q.legacyAmbiguous132))}
assert.deepEqual(new Set(all),new Set(active.map(q=>q.id)));assert.equal(all.length,active.length);
view=draw('archive',0);assert.equal(view.total,archive.length);assert.deepEqual(new Set(view.groups.flatMap(([,r])=>r.map(q=>q.id))),new Set(archive.map(q=>q.id)));
const id=archive[0].id;assert.equal(draw('done',0,{[id]:true}).total,1);assert.equal(draw('errors',0,{}, {[id]:{fixed:false}}).total,0);assert.equal(draw('archive',0,{}, {[id]:{fixed:false}}).total,archive.length);
assert(!draw('fresh',0).groups.flatMap(([,r])=>r).some(q=>q.legacyAmbiguous132));
assert.match(h,/Архивная версия/);assert.match(h,/active.length\+' станций · микроскопия'|filter\(q=>!q.legacyAmbiguous132\).length\+' станций · микроскопия'/);
console.log('PASS '+active.length+' active practice stations, '+archive.length+' explicit archival versions, all pages exactly once; archived completed/error records remain accessible.');
