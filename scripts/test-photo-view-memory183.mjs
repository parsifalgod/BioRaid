import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const source={},other={},sc={scrollLeft:400,scrollTop:700,clientWidth:300,clientHeight:200},stage={offsetWidth:1100,offsetHeight:1600};const dialog={querySelector:s=>s==='.zoomScroll31'?sc:stage};
const ctx={source,other,dialog,sc,stage,nativeZoom167:()=>4,widthZoom170:()=>2};vm.createContext(ctx);
vm.runInContext('let scale31=3,zoomMode172="custom";function updateZoom31(n,mode){scale31=n;zoomMode172=mode;globalThis.lastScale=n;globalThis.lastMode=mode;}'+clip('const photoView183=','function fitZoom31')+'\nzoomPhotoSource183=source;rememberPhotoView183(dialog)',ctx);
// Reopen on different display size: preserve image-space anchor, not raw scroll offsets.
sc.clientWidth=400;sc.clientHeight=300;sc.scrollLeft=sc.scrollTop=0;stage.offsetWidth=1500;stage.offsetHeight=2000;vm.runInContext('restorePhotoView183(dialog,source)',ctx);assert.equal(ctx.lastScale,3);assert.equal(sc.scrollLeft,550);assert.equal(sc.scrollTop,850);
vm.runInContext('restorePhotoView183(dialog,other)',ctx);assert.equal(ctx.lastScale,1);assert.equal(ctx.lastMode,'fit');
// Actual wiring captures before closing, independent of form-answer state.
assert.match(h,/cancel',\(\)=>rememberPhotoView183\(d\)/);assert.match(h,/\[data-zoom-close\]'\)\)\{rememberPhotoView183\(d\);d.close\(\)/);assert.match(h,/zoomPhotoSource183=source.matches\('\.photo28'\)\?source:null/);assert.match(h,/if\(zoomPhotoSource183\)restorePhotoView183\(d,zoomPhotoSource183\);else updateZoom31\(1,"fit"\)/);
console.log('PASS photo-only view memory, restored relative image position, fresh photo starts fit, Esc/button save before close.');
