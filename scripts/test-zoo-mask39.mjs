import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const base=process.argv[2]||new URL('../source/zoo-specimens.json',import.meta.url),ui=fs.readFileSync(process.argv[3]||new URL('../worker/zoo-ui.js',import.meta.url),'utf8'),z=JSON.parse(fs.readFileSync(base,'utf8')),clip=(a,b)=>ui.slice(ui.indexOf(a),ui.indexOf(b,ui.indexOf(a)+1)),api=vm.runInNewContext(clip('function photoMaskBoxes(','function applyPhotoMask(')+clip('const clamp=','function imageAnchor(')+'\n({photoMaskBoxes,imageGeometry})',{arr:x=>Array.isArray(x)?x:[]});
const expected={'amph-080':{view:0,rects:5,size:[1440,961]},'amph-092':{view:2,rects:10,size:[1600,1200]},'skull-kuz-47':{view:0,rects:3,size:[1120,1045]}};let tests=0;
for(const [id,p] of Object.entries(expected)){
 const station=z.find(q=>q.id===id);assert(station&&!station.retired&&!station.studyOnly);const im=station.images[p.view];assert.equal(im.masksBeforeAnswer.length,p.rects);
 for(const [w,h] of [[320,450],[390,300],[1280,720]])for(const scale of [1,2,4]){
  const g=api.imageGeometry(w,h,...p.size,scale),rects=api.photoMaskBoxes(im,false,g);assert.equal(rects.length,p.rects,id+' every mask valid');assert.equal(api.photoMaskBoxes(im,true,g).length,0,id+' review reveals original');
  for(let i=0;i<rects.length;i++){const [x,y,a,b]=im.masksBeforeAnswer[i],q=rects[i];assert(Math.abs(q.left-g.ox-g.iw*x/100)<1e-8);assert(Math.abs(q.top-g.oy-g.ih*y/100)<1e-8);assert(Math.abs(q.width-g.iw*a/100)<1e-8);assert(Math.abs(q.height-g.ih*b/100)<1e-8);assert(q.left>=g.ox&&q.top>=g.oy&&q.left+q.width<=g.ox+g.iw+1e-8&&q.top+q.height<=g.oy+g.ih+1e-8);tests++}
 }
}
assert.match(ui,/!revealPhotoLabel\(\)&&arr\(x.masksBeforeAnswer\).length\?'<span class="masked-thumb"/);assert.match(ui,/readOnlyResult\|\|session\?\.attempts\?\.\[activeQ\?\.id\]/);
console.log(`PASS ${tests} mask rectangles at 320/390/1280 and 1/2/4×, original only in review, neutral masked thumbnails retained.`);
