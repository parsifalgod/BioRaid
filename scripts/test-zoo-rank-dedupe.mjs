import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
const src=readFileSync(new URL('../worker/zoo-ui.js',import.meta.url),'utf8');
const all=JSON.parse(readFileSync(new URL('../source/zoo-specimens.json',import.meta.url),'utf8'));
const birds=all.filter(q=>q.group==='bird'&&!q.retired&&!q.regionalSheet),oldBirds=all.filter(q=>q.group==='bird'&&q.retired);
const ctx={ZOO_SPECIMENS:all,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(src,ctx);
const {chooseRank,rankToken,rankOptions,filterRank,grade,norm,speciesUncertainChoice,genusUncertainChoice}=ctx.module.exports;
const keys=['order','family','genus','species'];
const expected=(q,k)=>q[k]||(k==='species'?q.name:'');
const sanctioned=(q,k)=>[expected(q,k),...(q.rankAliases?.[k]||[])].filter(Boolean);
const globally=Object.fromEntries(keys.map(k=>[k,new Set(birds.flatMap(q=>sanctioned(q,k)))]));
const commonSignature=Object.fromEntries(keys.map(k=>[k,chooseRank(birds[0],k,'').map(x=>x.label).join('\n')]));
let optionChecks=0,gradeChecks=0,draftChecks=0;
for(const q of [...birds,...oldBirds]){
  const canonical={...Object.fromEntries(keys.map(k=>[k,expected(q,k)])),traits:q.traits?.flatMap((x,i)=>x.correct?[i]:[]),features:q.features?.flatMap((x,i)=>x.correct?[i]:[])};
  for(const [i,k] of keys.entries()){
    const rows=chooseRank(q,k,''),tokens=rows.map(x=>rankToken(k,x.label));
    assert.equal(new Set(tokens).size,rows.length,q.id+' rank '+k+' duplicate');
    assert.equal(new Set(rows.map(x=>x.value)).size,rows.length);
    if(!q.retired)assert.equal(rows.map(x=>x.label).join('\n'),commonSignature[k],q.id+' visible labels vary by correct answer');
    const accepted=sanctioned(q,k),acceptedNorms=accepted.map(norm);
    for(const row of rows){
      optionChecks++;const t=rankToken(k,row.label);
      assert.equal(rankToken(k,row.value),t,'visible label and underlying value must represent same rank/name');
      const sameName=accepted.some(v=>rankToken(k,v)===t);
      assert.equal(acceptedNorms.includes(norm(row.value)),sameName||acceptedNorms.includes(norm(row.label)),q.id+' rank '+k+' new acceptance beyond prior exact names');
    }
    const correct=rows.find(x=>rankToken(k,x.label)===rankToken(k,canonical[k]));
    assert(correct&&grade(q,{...canonical,[k]:correct.value}).results[i].correct);gradeChecks++;
    for(const priorValue of sanctioned(q,k)){
      const old=chooseRank(q,k,priorValue).filter(x=>rankToken(k,x.label)===rankToken(k,priorValue));
      assert.equal(old.length,1);assert.equal(old[0].value,priorValue);assert.equal(old[0].label,priorValue);
      assert.match(rankOptions(old,priorValue,'Выбери'),/ selected>/);
      assert.equal(grade(q,{...canonical,[k]:old[0].value}).results[i].correct,true);draftChecks++;
    }
  }
  assert.equal(grade(q,canonical).score,grade(q,canonical).total);
}
const b=birds.find(q=>q.family?.endsWith('Corvidae'));
const famRows=chooseRank(b,'family','');
assert.equal(famRows.filter(o=>o.label.endsWith('Corvidae')).length,1);
assert.equal(filterRank(famRows,'вороновые','').filter(o=>o.label.endsWith('Corvidae')).length,1);
assert.equal(filterRank(famRows,'врановые','').filter(o=>o.label.endsWith('Corvidae')).length,1);
assert.equal(filterRank(famRows,'ополовниковые','').filter(o=>o.label.endsWith('Aegithalidae')).length,1);
assert.equal(filterRank(famRows,'длиннохвостые синицы','').filter(o=>o.label.endsWith('Aegithalidae')).length,1);
// Historical different Latin names, even with same Russian label, remain separate (distinct concepts may be broad/split).
const species=chooseRank(b,'species','');
for(const latin of ['Chlamydotis macqueenii','Chlamydotis undulata','Muscicapa albicollis','Ficedula albicollis'])assert(species.some(x=>x.label.endsWith(latin)),latin);
assert.notEqual(rankToken('species','Chlamydotis macqueenii'),rankToken('species','Chlamydotis undulata'));
assert.equal(chooseRank(b,'order','').filter(o=>o.label.endsWith('Falconiformes')).length,1);
for(const q of birds.filter(x=>x.family==='Совиные — Strigidaе')){const owls=chooseRank(q,'family','').filter(x=>rankToken('family',x.label)==='latin:Strigidae');assert.equal(owls.length,1);assert.equal(owls[0].label,'Совиные — Strigidae');assert.equal(owls[0].value,q.family);assert(grade(q,{family:owls[0].value}).results[1].correct)}
assert.notEqual(rankToken('genus','Strigidaе'),rankToken('genus','Strigidae'));
const wrongCurrent='Falconiformes'; // Wrong exact legacy draft stays byte-for-byte, even if a duplicate label is hidden.
const wrong=chooseRank(b,'order',wrongCurrent);assert.equal(wrong.filter(x=>x.value===wrongCurrent).length,1);assert.equal(filterRank(wrong,'Passeriformes',wrongCurrent).filter(x=>x.value===wrongCurrent).length,1);
for(const value of ['Странный старый ответ','Falconiformes','Ополовник']){const rows=chooseRank(b,'species',value);assert.equal(rows.filter(x=>x.value===value).length,1);assert.match(rankOptions(rows,value,'Выбери'),/ selected>/)}
assert(chooseRank(b,'species','').some(x=>x.value===speciesUncertainChoice));assert(chooseRank(b,'genus','').some(x=>x.value===genusUncertainChoice));
assert.equal(grade(b,{order:b.order,family:b.family,genus:b.genus,species:'Фальшивый вид'}).results[3].correct,false);
console.log(`PASS ${birds.length} active + ${oldBirds.length} archived birds, ${optionChecks} option groups, ${gradeChecks} canonical and ${draftChecks} accepted draft grades; exact Latin only, uniform fresh display labels, alias search and unknown choices retained.`);
console.log(keys.map(k=>`${k}: ${globally[k].size} strings -> ${chooseRank(b,k,'').length} options incl uncertainty where relevant`).join(', '));
