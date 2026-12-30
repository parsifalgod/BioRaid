import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import vm from 'node:vm';import {createHash,webcrypto} from 'node:crypto';
const base=process.argv[2];assert(base,'Usage: node test-mask-v216.mjs <checkout> [--field-context]');
const patch=JSON.parse(fs.readFileSync(new URL('./zoo-mask-guards216.json',import.meta.url),'utf8'));
const z=JSON.parse(fs.readFileSync(path.join(base,'source/zoo-specimens.json'),'utf8'));
const ui=fs.readFileSync(path.join(base,'worker/zoo-ui.js'),'utf8');
const clip=(a,b)=>ui.slice(ui.indexOf(a),ui.indexOf(b,ui.indexOf(a)+1));
const ctx={ZOO_SPECIMENS:z,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(ui,ctx);
const {photoMaskBoxes,imageGeometry,wetAmphIds,grade,norm}=ctx.module.exports;
const viewLabel=vm.runInNewContext(clip('function viewLabel(','const clamp=')+'\nviewLabel',{norm});
const by=new Map(z.map(q=>[q.id,q]));let tests=0;
for(const m of patch.masks){
 const q=by.get(m.id);assert(q&&!q.retired&&!q.studyOnly);
 const im=q.images.find(x=>x.file===m.file);
 assert.deepEqual(im.masksBeforeAnswer,m.masksBeforeAnswer);
 const b=fs.readFileSync(path.join(base,'source/zoo-assets',m.file));assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);
 // Native-coordinate coverage. Rounding is directed outwards, never leaving a sliver of paper.
 let native=photoMaskBoxes(im,false,{ox:0,oy:0,iw:m.size[0],ih:m.size[1]});
 for(let i=0;i<native.length;i++){const a=native[i],[l,t,r,d]=m.pixelRects[i];
  assert(a.left<=l&&a.top<=t&&a.left+a.width>=r-1e-8&&a.top+a.height>=d-1e-8);tests++;
 }
 for(const [w,h] of [[320,450],[390,300],[1280,720]])for(const scale of [1,2,4]){
  const g=imageGeometry(w,h,...m.size,scale),rects=photoMaskBoxes(im,false,g);
  assert.equal(rects.length,m.masksBeforeAnswer.length);assert.equal(photoMaskBoxes(im,true,g).length,0);
  for(let i=0;i<rects.length;i++){const [x,y,a,b]=im.masksBeforeAnswer[i],r=rects[i];
   assert(Math.abs(r.left-g.ox-g.iw*x/100)<1e-8&&Math.abs(r.top-g.oy-g.ih*y/100)<1e-8);
   assert(Math.abs(r.width-g.iw*a/100)<1e-8&&Math.abs(r.height-g.ih*b/100)<1e-8);
   assert(r.left>=g.ox&&r.top>=g.oy&&r.left+r.width<=g.ox+g.iw+1e-8&&r.top+r.height<=g.oy+g.ih+1e-8);tests++;
  }
 }
 const a={order:q.order,family:q.family,genus:q.genus,species:q.species,traits:q.traits.flatMap((f,i)=>f.correct?[i]:[]),features:q.features.flatMap((f,i)=>f.correct?[i]:[])};
 const g=grade(q,a);assert.equal(g.score,g.total);tests++;
}
const optional=process.argv.includes('--field-context');
for(const [id,rows] of Object.entries(patch.fieldLabels)){
 const q=by.get(id);assert(q&&q.identificationRank==='species'&&!q.retired);assert(!wetAmphIds.includes(id));
 assert(q.images.every(x=>x.specimen===false));
 assert.match(ui,/museumAmphIds=zoo\.filter\(q=>q\.group==='amphibian'&&q\.images\.some\(a=>a\.specimen===true\)\)/);
 for(let i=0;i<rows.length;i++){
  const im=q.images[i],r=rows[i];assert.equal(im.file,r.file);
  const label=viewLabel(im,i,q);assert.equal(label,im.view);if(optional){assert.equal(im.view,r.new);assert.match(label,/^Полевое определение с географией/);}
  else assert([r.old,r.new].includes(im.view));tests++;
 }
 const g=grade(q,{animal:q.latin});assert.equal(g.score,g.total);tests++;
}
assert.match(ui,/!revealPhotoLabel\(\)&&arr\(x\.masksBeforeAnswer\).length\?'<span class="masked-thumb"/);
assert.match(ui,/readOnlyResult\|\|session\?\.attempts\?\.\[activeQ\?\.id\]/);
console.log('PASS',tests,'native/zoom masks, images unchanged, unchanged species grader, field captions safe and no museum/wet routing');
