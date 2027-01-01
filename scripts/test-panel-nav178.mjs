import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const i=h.indexOf('const data22=')+'const data22='.length,data=JSON.parse(h.slice(i,h.indexOf(';\n',i)));
let scale=0;const stage={offsetWidth:2000,offsetHeight:4000},scroll={scrollLeft:0,scrollTop:0};const dialog={querySelector:s=>s==='.zoomScroll31'?scroll:stage};
const {photoPanels178,jumpPhotoPanel178}=vm.runInNewContext(clip('function photoPanels178(','function openZoom31(')+'\n({photoPanels178,jumpPhotoPanel178})',{updateZoom31:n=>{scale=n},nativeZoom167:()=>4,widthZoom170:()=>2});
const source=(p,co=true)=>({dataset:{photoPanels:JSON.stringify(p)},hasAttribute:()=>co});
for(const q of data.tasks.filter(t=>t.photo?.panels)){const p=photoPanels178(source(q.photo.panels),.5);assert.equal(p.length,q.photo.panels.length);for(const x of p){assert(x.x+x.w<=1.001);jumpPhotoPanel178(dialog,x);assert.equal(scroll.scrollLeft,Math.round(x.x*2000));assert.equal(scroll.scrollTop,Math.round(x.y*4000));assert.equal(scale,Math.min(4,2/x.w));}}
assert.equal(photoPanels178(source([]),.5).map(x=>x.label).join(','),'Верх,Середина,Низ');assert.equal(photoPanels178(source([],false),.5).length,0);assert.equal(photoPanels178(source([],true),1).length,0);
assert.equal(photoPanels178(source([{label:'bad',x:-1,y:0,w:1}],false),.5).length,0);assert(h.includes('data-photo-panels=')&&h.includes('showPhotoPanels178(d,source)'));console.log('PASS actual panel navigation, x/y anchor and zoom clamp, no controls for noncomposites.');
