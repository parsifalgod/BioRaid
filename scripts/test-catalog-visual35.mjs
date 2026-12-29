import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8');
// Only the specific existing selectors + the scoped cascade are being tested;
// this is a source-CSS regression, not browser pixel rendering.
const css=[...html.matchAll(/<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g,'');
function* rules(s,w){
 let i=0;
 while(i<s.length){const a=s.indexOf('{',i);if(a<0)return;const sel=s.slice(i,a).trim();let depth=1,b=a+1;for(;b<s.length&&depth;b++){if(s[b]==='{')depth++;if(s[b]==='}')depth--;}
 const body=s.slice(a+1,b-1);i=b;if(sel.startsWith('@media')){const bounds=[...sel.matchAll(/\((min|max)-width:\s*(\d+)px\)/g)];if(bounds.length&&bounds.every(m=>m[1]==='max'?w<=+m[2]:w>=+m[2]))yield* rules(body,w);}else if(!sel.startsWith('@')){const props=new Map(body.split(';').map(d=>{const c=d.indexOf(':');return[d.slice(0,c).trim(),d.slice(c+1).trim()]}));for(const selector of sel.split(','))yield [selector.trim(),props];}}
}
function style(width,selectors){const scores=new Map(selectors),out={},seen={};for(const [selector,props] of rules(css,width)){const score=scores.get(selector);if(score==null)continue;for(const [key,value] of props)if(!seen[key]||score>=seen[key]){out[key]=value;seen[key]=score;}}return out;}
const cat='.cat28:has(#catQuery)';
const gridBase=[['.catControls',10],[`${cat} .catControls`,120]],second=[...gridBase,[`${cat} #catCount+.catControls`,220]];
const cols=(s)=>s?.trim()==='1fr'?1:s?.match(/repeat\((\d+),/)?.[1]*1 || (s?.match(/minmax\(/g)||[]).length;
const track=[['.catControls label',11],[`${cat} .catControls>label:nth-child(-n+2)`,131]],box=[['.cat28 input',11],['.cat28 .catPin31 input',21],[`${cat} input`,111],[`${cat} .catPin31 input`,121]],label=[['.cat28 label',11],['.cat28 .catPin31',20],[`${cat} .catPin31`,120]];
const filterInput=[['.cat28 select',11],[`${cat} select`,111]];
for(const [w,expected,training] of [[320,1,1],[390,2,1],[1280,3,2]]){
 const grid=style(w,gridBase),practice=style(w,second);assert.equal(cols(grid['grid-template-columns']),expected,`filter columns at ${w}`);assert.equal(cols(practice['grid-template-columns']),training,`training columns at ${w}`);
 assert.equal(style(w,track)['grid-column'],w<=520?'1/-1':undefined,`long fields span at ${w}`);
 if(w<=760)assert.equal(style(w,filterInput)['font-size'],'16px');
 assert.equal(style(w,box)['min-height'],'20px');assert.equal(style(w,label)['min-height'],'44px');
 const cta=style(w,[[`${cat} .catControls>.bxBtn`,130]]);assert.equal(cta['min-height'],'44px');assert.equal(cta['white-space'],'normal');
 // Actual source width constraints: .wrap=94%; .bx max960; card padding clamp(14px,2vw,24px), 1px border; grid gap10px.
 const available=Math.min(w*.94,960)-2*Math.min(24,Math.max(14,.02*w))-2;
 const fraction=(available-10*(expected-1))/expected,trackWidth=w<=520?available:fraction;
 assert(trackWidth>=250&&fraction>=150);const ctaWidth=training===1?available:(available-10)*2/3;assert(ctaWidth>250);
 console.log(`${w}px source layout: filter ${fraction.toFixed(1)}px; direction/topic ${trackWidth.toFixed(1)}px; training button ${ctaWidth.toFixed(1)}px; 44px checkbox label, 20px square glyph`);
}
assert.match(html,/<section class="bxCard cat28"><label>Поиск по названию, теме и условию<input id="catQuery"/);assert.match(html,/<p id="catCount" role="status"><\/p><div class="catControls">/);
const focus=style(390,[['#catRows .bxBtn:focus-visible',120]]);assert.equal(focus.outline,'2px solid #e6fcff');assert.equal(focus['outline-offset'],'3px');
const styleBlock=html.match(/<style id="catalogVisual35">([\s\S]*?)<\/style>/)?.[1];assert(styleBlock);assert(!styleBlock.replaceAll(cat,'').includes('.cat28'),'all changes scoped to actual catalogue, not sprint/exam/trophy form');
console.log('PASS CSS-only catalog cascade at 320/390/1280, readable long fields, touch label and keyboard focus.');
