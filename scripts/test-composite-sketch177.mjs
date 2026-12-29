import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),a=h.indexOf('function sketchMarkup69('),b=h.indexOf('function setupSketch69(',a);
const render=vm.runInNewContext(h.slice(a,b)+'\nsketchMarkup69',{bxLink:()=>'<button>Рисунок целого среза</button>'});
const full=render(),blind=render(true),composite=render(false,true);
assert(full.includes('Рисунок анатомического среза от руки')&&full.includes('до 8 баллов по образцу финала')&&!full.includes('data-zoom-casephoto'));
assert(blind.includes('open')&&!blind.includes('Критерии самопроверки'));
assert(composite.includes('Эскиз отдельного микрофото')&&composite.includes('не оценивай его как анатомический срез')&&composite.includes('всю сравнительную панель по ним не оценивают')&&composite.includes('data-zoom-casephoto')&&!composite.includes('до 8 баллов по образцу финала'));
assert(h.includes('sketchMarkup69(false,!!q.photo?.composite)'));assert(h.includes("quick.closest('.zCase')?.querySelector('figure.photo28[data-zoom-source]')"));
console.log('PASS composite educational sketch uses one selected micrograph, no whole-cut rubric misrepresentation; independent blind section remains unchanged; source shortcut keeps actual panel accessible.');
