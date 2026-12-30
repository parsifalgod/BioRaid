import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
// Isolated synthetic DOM, runs the actual production submit/repeat handler and focus helper.
// A native focus without preventScroll is the existing collection pagination precedent.
const raw=readFileSync(process.argv[2]||new URL('../worker/zoo-ui.js',import.meta.url),'utf8');
const slice=(from,to)=>{const a=raw.indexOf(from),b=raw.indexOf(to,a);assert(a>=0&&b>a);return raw.slice(a,b)};
let scroll=1900,focusCalls=0,focusArguments,rendered=0,commit=0,saved=0,refresh=0,failed=false;
const h2={focus(...args){focusCalls++;focusArguments=args[0];if(!args[0]?.preventScroll)scroll=80}};
const elements=new Map();const $=id=>{if(!elements.has(id))elements.set(id,{listeners:{},hidden:true,textContent:'',disabled:false,querySelector(sel){assert.equal(sel,'h2');return h2},addEventListener(type,cb){this.listeners[type]=cb}});return elements.get(id)};
const pair={id:'isolated-pair',questions:[{},{}]};
const ctx=vm.createContext({ $,contrastPairId:pair.id,contrastResult:null,contrastScope:null,contrastById:new Map([[pair.id,pair]]),window:{addEventListener(){}},
 readContrastAnswers:()=>[0,1],commitContrastAttempt(){commit++;return failed?null:{id:'saved-1'}},contrastKey:()=>'',localStorage:{removeItem(){}},
 renderContrastPair(id,reset){assert.equal(id,pair.id);assert.equal(reset,false);rendered++},contrastStatus(){},syncContrast(){refresh++},saveContrastDraft(id,draft,afterId){assert.equal(id,pair.id);assert.deepEqual(Array.from(draft),[null,null]);assert.equal(afterId,'saved-1');saved++;return !failed},
 // Event-only handlers for controls not exercised by the focus regression.
 contrastZoomKey(){},setContrastZoom(){},contrastRefreshPhotos(){},updateContrastSubmit(){},openContrast(){},switchContrastView(){},openContrastPhoto(){},contrastOpener:null});
vm.runInContext(slice('function contrastHeadingFocus()','function renderContrastList()')+slice('function contrastSubmit()','function restoreContrastHome()')+slice('function bindContrast()','// Read-only catalogue.'),ctx);
// Failed persistence keeps user at the form and does not reveal/scroll to review.
failed=true;vm.runInContext('contrastSubmit()',ctx);assert.equal(commit,1);assert.equal(rendered,0);assert.equal(focusCalls,0);assert.equal(scroll,1900);assert.equal($('contrastSaveIssue').hidden,false);
// Successful persistence rerenders and focuses top review, not the old bottom scroll context.
failed=false;vm.runInContext('contrastSubmit()',ctx);assert.equal(commit,2);assert.equal(rendered,1);assert.equal(focusCalls,1);assert.equal(focusArguments,undefined);assert.equal(scroll,80);assert.equal(refresh,1);
// In real repeat handler, an old review can be thousands of px tall. No forced scroll upon save failure;
// successful new draft rerenders and hands focus to the new heading normally.
ctx.contrastResult={id:'saved-1'};vm.runInContext('bindContrast()',ctx);const repeat=$('contrast').listeners.click;const e={target:{closest:()=>({id:'contrastRepeat',dataset:{}})}};
scroll=2400;failed=true;repeat(e);assert.equal(saved,1);assert.equal(rendered,1);assert.equal(focusCalls,1);assert.equal(scroll,2400);
failed=false;repeat(e);assert.equal(saved,2);assert.equal(rendered,2);assert.equal(focusCalls,2);assert.equal(focusArguments,undefined);assert.equal(scroll,80);
// Existing review photos stay hidden until explicitly expanded.
assert(raw.includes('<details class="contrastPhotoDetails"><summary>Открыть фотографии A и B</summary>'));
console.log('PASS contrast submit and repeat focus native heading after durable save, failure keeps prior viewport, photos collapsed.');
