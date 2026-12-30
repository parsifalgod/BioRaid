import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import vm from 'node:vm';import {createHash,webcrypto} from 'node:crypto';
const base=process.argv[2];assert(base);
const patch=JSON.parse(fs.readFileSync(new URL('./zoo-mask-guards217.json',import.meta.url),'utf8'));
const J=f=>JSON.parse(fs.readFileSync(path.join(base,'source',f),'utf8'));
const z=J('zoo-specimens.json'),pairs=J('zoo-contrasts.json'),ui=fs.readFileSync(path.join(base,'worker/zoo-ui.js'),'utf8');
const ctx={ZOO_SPECIMENS:z,ZOO_CONTRASTS:pairs,module:{exports:{}},crypto:webcrypto};vm.runInNewContext(ui,ctx);
const {photoMaskBoxes,imageGeometry,grade,contrastById,contrastImageMarkup,contrastGrade}=ctx.module.exports;
const by=new Map(z.map(q=>[q.id,q]));let tests=0;
for(const m of patch.masks){
 const q=by.get(m.id);assert(q&&q.group===m.group&&!q.retired);const im=q.images.find(x=>x.file===m.file);
 assert.deepEqual(im.masksBeforeAnswer,m.masksBeforeAnswer);
 const b=fs.readFileSync(path.join(base,'source/zoo-assets',m.file));assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);
 let native=photoMaskBoxes(im,false,{ox:0,oy:0,iw:m.size[0],ih:m.size[1]});
 for(let i=0;i<native.length;i++){const a=native[i],[l,t,r,d]=m.pixelRects[i];assert(Math.abs(a.left-l)<1e-8&&Math.abs(a.top-t)<1e-8&&Math.abs(a.left+a.width-r)<1e-8&&Math.abs(a.top+a.height-d)<1e-8);tests++}
 for(const [w,h] of [[320,450],[390,300],[1280,720]])for(const scale of [1,2,4]){
   const g=imageGeometry(w,h,...m.size,scale),rects=photoMaskBoxes(im,false,g);assert.equal(rects.length,m.masksBeforeAnswer.length);assert.equal(photoMaskBoxes(im,true,g).length,0);
   for(let i=0;i<rects.length;i++){const [x,y,a,b]=im.masksBeforeAnswer[i],r=rects[i];assert(Math.abs(r.left-g.ox-g.iw*x/100)<1e-8&&Math.abs(r.top-g.oy-g.ih*y/100)<1e-8);assert(Math.abs(r.width-g.iw*a/100)<1e-8&&Math.abs(r.height-g.ih*b/100)<1e-8);assert(r.left>=g.ox&&r.top>=g.oy&&r.left+r.width<=g.ox+g.iw+1e-8&&r.top+r.height<=g.oy+g.ih+1e-8);tests++}
 }
 const a=q.group==='bird'?{order:q.order,family:q.family,genus:q.genus,species:q.species,traits:q.traits.flatMap((f,i)=>f.correct?[i]:[]),features:q.features.flatMap((f,i)=>f.correct?[i]:[])}:{animal:q.name};
 const g=grade(q,a);assert.equal(g.score,g.total);tests++;
}
for(const id of ['amph-contrast-v212-02','bird-contrast-v213-04']){
 const p=contrastById.get(id);assert(p);const pre=contrastImageMarkup(p,0,0,false,true),post=contrastImageMarkup(p,0,0,true,true);
 assert.match(pre,/data-contrast-masked/);assert.doesNotMatch(post,/data-contrast-masked/);
 assert.equal(contrastGrade(p,p.questions.map(q=>q.answer)),p.questions.length);tests++;
}
assert.match(ui,/!revealPhotoLabel\(\)&&arr\(x\.masksBeforeAnswer\).length\?'<span class="masked-thumb"/);
console.log('PASS',tests,'native/zoom masks, preserved photo SHA, exact keys, both contrast routes masked before but not after answer');
