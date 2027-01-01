import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);assert(i>=0&&j>i);return h.slice(i,j)};
const sc={clientWidth:350,clientHeight:410,scrollLeft:0,scrollTop:0},stage={style:{width:'346px'},get offsetWidth(){return parseInt(this.style.width)},get offsetHeight(){return this.offsetWidth*1732/2448}};
const controls={'[data-zoom-value]':{},'[data-zoom-step="-1"]':{},'[data-zoom-step="1"]':{},'[data-zoom-native]':{},'[data-zoom-width]':{},'.zoomScroll31':sc,'.zoomStage31':stage};
const d={querySelector:s=>controls[s]};
const ctx={$:id=>d,getComputedStyle:()=>({maxHeight:'410px'}),photoDims31:{old:[800,600]}};
const api=vm.runInNewContext(clip('let zoomFocus31=','function openZoom31(')+clip('function photoSize31(','function photoSrc31(')+`\n({updateZoom31,fitZoom31,nativeZoom167,maxZoom167,widthZoom170,photoSize31,resizeZoom172,set(n,a){zoomNative31=n;zoomAspect31=a},get(){return {scale31,zoomBase31}}})`,ctx);
api.set(2448,2448/1732);api.fitZoom31(d);assert.equal(api.get().zoomBase31,346);api.updateZoom31(1);assert.equal(controls['[data-zoom-value]'].textContent,'100%');assert(!controls['[data-zoom-native]'].hidden);assert(api.nativeZoom167()>4);
api.updateZoom31(api.nativeZoom167());assert.equal(stage.offsetWidth,2448);assert(controls['[data-zoom-native]'].disabled);assert(controls['[data-zoom-step="1"]'].disabled);
api.updateZoom31(1);assert.equal(stage.offsetWidth,346);assert.equal(sc.scrollLeft,0);assert.equal(sc.scrollTop,0);
sc.clientWidth=1000;api.fitZoom31(d);api.updateZoom31(api.nativeZoom167());assert.equal(stage.offsetWidth,2448);
sc.clientWidth=350;api.set(2110,2110/6116);api.fitZoom31(d);api.updateZoom31(1);assert(api.get().zoomBase31<140);assert(!controls['[data-zoom-width]'].hidden);api.updateZoom31(api.widthZoom170(d));assert.equal(stage.offsetWidth,346);assert(controls['[data-zoom-width]'].disabled);api.updateZoom31(api.nativeZoom167());assert.equal(stage.offsetWidth,2110);assert(!controls['[data-zoom-width]'].disabled);
api.set(Infinity,1);api.fitZoom31(d);api.updateZoom31(50);assert.equal(api.get().scale31,4);assert(controls['[data-zoom-native]'].hidden);assert(controls['[data-zoom-width]'].hidden);
assert.equal(api.photoSize31({id:'h3731',width:2448,height:1732}),' width="2448" height="1732"');
assert.equal(api.photoSize31({id:'old',width:1,height:2}),' width="800" height="600"');assert.equal(api.photoSize31({id:'bad',width:'bad',height:12}),'');
assert.match(h,/data-zoom-native[^>]*hidden[^>]*>1:1</);assert(h.includes("if(e.target.closest('[data-zoom-native]')&&Number.isFinite(zoomNative31))updateZoom31(nativeZoom167(),\"native\")"));

api.set(2110,2110/6116);sc.clientWidth=350;api.fitZoom31(d);api.updateZoom31(api.widthZoom170(d),"width");assert.equal(stage.offsetWidth,346);
sc.clientWidth=850;api.resizeZoom172(d);assert.equal(stage.offsetWidth,846);assert(controls['[data-zoom-width]'].disabled);
sc.clientWidth=280;api.resizeZoom172(d);assert.equal(stage.offsetWidth,276);assert(controls['[data-zoom-width]'].disabled);
api.updateZoom31(api.nativeZoom167(),"native");sc.clientWidth=500;api.resizeZoom172(d);assert.equal(stage.offsetWidth,2110);
api.updateZoom31(1,"fit");sc.clientWidth=800;api.resizeZoom172(d);assert.equal(stage.offsetWidth,Math.round(api.get().zoomBase31));
assert(h.includes('if(d?.open)resizeZoom172(d)'));

console.log('PASS fit-width tall-panel and real-pixel zoom for 2448px photo on narrow/wide viewport, native sizing and dynamic max, graphs retain old 4× cap, fit reset and aspect reservation.');
