import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const tasks=JSON.parse(clip('const data22=',';\n').slice('const data22='.length)).tasks;
const issue=vm.runInNewContext(clip('function issue26(','function graph26(')+'\nissue26',{type26:f=>f.type});
const zoo=tasks.find(q=>q.id==='zoo262-desman-evidence'),dna=tasks.find(q=>q.id==='mol2601').fields.find(f=>f.type==='sequence');
for(const f of zoo.fields.filter(f=>f.type==='sequence')){
 assert.match(issue(f,'9999'),/порядок чисел и сумму позиций/i);
 assert.doesNotMatch(issue(f,'9999'),/5′|3′|буквы|3143|2153/);
 assert.match(issue(f,''),/пока не введён/);
}
assert.match(issue(dna,'AAAA'),/5′ и 3′/);
assert.match(issue(zoo.fields[0],[1,1]),/указанный в условии объект/);
assert.doesNotMatch(issue(zoo.fields[0],[1,1]),/ткан|стоп|кист/);
console.log('PASS contextual feedback for numerical sequences and anatomical points; existing nucleotide hint preserved, no answer revealed.');
