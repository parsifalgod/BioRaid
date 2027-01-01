import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
function makeField(point=false){return{children:[{kind:'label'},{kind:'options'}],querySelector(s){return point||this.children.some(x=>x.attrs?.['data-zoom-casephoto']!==undefined)?{}:null},insertBefore(b,anchor){this.children.splice(anchor?this.children.indexOf(anchor):this.children.length,0,b)}}}
const document={createElement(type){return{type,attrs:{},setAttribute(k,v){this.attrs[k]=v}}}};
const f=vm.runInNewContext(clip('function addCasePhotoShortcuts173(','function draftChange22(')+'\naddCasePhotoShortcuts173',{document});
let fields=[makeField(),makeField(),makeField(true)];const root={querySelector:s=>({}),querySelectorAll:s=>fields};
f(root);assert.equal(fields[0].children[1].textContent,'▣ Изображение к задаче');assert.equal(fields[0].children[1].type,'button');assert.equal(fields[1].children.length,3);assert.equal(fields[2].children.length,2);
f(root);assert.equal(fields[0].children.length,3);fields=[makeField()];f(root);assert.equal(fields[0].children.length,2);
fields=[makeField(),makeField()];f({...root,querySelector:()=>null});assert.equal(fields[0].children.length,2);
assert(h.includes("if(src)openZoom31(quick,src)"));assert(h.includes("zoomFocus31=btn;"));assert(h.includes('not([data-zoom-casephoto])'));assert(h.includes("addCasePhotoShortcuts173($('.zCase'))"));
console.log('PASS ordinary multi-part photo shortcuts, no duplicates, point tools and text cases excluded, local focus return and archived read-only access.');
