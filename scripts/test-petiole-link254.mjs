import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),line=h.match(/function regionalWood247\(\)\{return [^\n]+?;\}/)[0],make=(ids)=>vm.runInNewContext(line+'\nregionalWood247()', {byId22:new Set(ids),bxLink:(id,label)=>'<a data-route="'+id+'">'+label+'</a>'});
const wood='anregion246-wood-key',petiole='anregion254-petiole';
assert.equal(make([]),'');const w=make([wood]),p=make([petiole]),both=make([wood,petiole]);
assert(w.includes('case-'+wood)&&!w.includes(petiole)&&w.includes('8 заданий'));
assert(p.includes('case-'+petiole)&&!p.includes(wood)&&p.includes('2022/23')&&p.includes('6 заданий')&&p.includes('Не полный кабинет на 50 баллов')&&p.includes('без кабинетного таймера'));
assert.equal(both,w+p);assert.equal((h.match(/regionalWood247\(\)/g)||[]).length,3,'both existing menus must call the same feature-gated list');
assert(h.includes("bxLink('plant-regional-'+y")&&h.includes("const plantRegional239Storage='bioraid-plant-regional-cabinet-v1'"));
if(process.argv[2]){const before=fs.readFileSync(process.argv[2],'utf8'),old=before.match(/function regionalWood247\(\)\{return [^\n]+?;\}/)[0];assert.equal(h.replace(line,old),before,'one function only');const sole=vm.runInNewContext(old+'\nregionalWood247()', {byId22:new Set([wood]),bxLink:(id,label)=>'<a data-route="'+id+'">'+label+'</a>'});assert.equal(w,sole,'old wood link unchanged exactly')}
console.log('PASS optional wood and petiole navigation in both menus; original wood HTML unchanged and no scoring/timer/route state edits.');
