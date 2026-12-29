import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../dashboard.html',import.meta.url),'utf8');
const clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
function el(tag,text,cls){return {tag,text,cls,children:[],append(...x){this.children.push(...x)}}}
const compare=vm.runInNewContext(clip('function textValue(','function attemptCard(')+'\ncompareParts',{el});
const cards=compare({answer:{fields:[{part:'Одинаковая подпись',answer:'a',correct:true},{part:'Одинаковая подпись',answer:'b',correct:true}]},expected:{fields:[{part:'Одинаковая подпись',key:'a'},{part:'Одинаковая подпись',key:'b'}]}});
assert.equal(cards.children.length,3);
assert.equal(cards.children[1].children[1].children[1].children[1].text,'a');
assert.equal(cards.children[2].children[1].children[1].children[1].text,'b');
assert.match(cards.children[2].children[0].children[0].text,/Часть 2/);
console.log('PASS: duplicate labels no longer show an incorrect reference in dashboard review.');
