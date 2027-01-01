import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1)),parse=(s,label)=>{const i=s.indexOf(label)+label.length;return JSON.parse(s.slice(i,s.indexOf(';\n',i)))};
const data=parse(h,'const data22='),bank=parse(h,'const olympBank73='),byId=new Map(data.tasks.map(q=>[q.id,q])),old=byId.get('histnew21'),q=byId.get('histnew21-real252');
assert(old.legacyAmbiguous132&&old.correctedVersion135===q.id&&q.revisionOf===old.id);
assert(!q.legacyAmbiguous132&&!bank.some(c=>[q.id,old.id].includes(c.id)));
if(process.argv[2]){
 const before=fs.readFileSync(process.argv[2],'utf8'),prior=parse(before,'const data22='),prev=new Map(prior.tasks.map(q=>[q.id,q]));
 const {legacyAmbiguous132,correctedVersion135,qualityReviewReason,...oldExact}=old;assert.deepEqual(oldExact,prev.get(old.id));
 assert(prior.tasks.filter(q=>!q.legacyAmbiguous132).length===data.tasks.filter(q=>!q.legacyAmbiguous132).length);
 for(const o of prior.tasks)if(o.id!==old.id)assert.deepEqual(byId.get(o.id),o);
 assert.deepEqual(prior.molecules,data.molecules);assert.deepEqual(prior.bosses,data.bosses);
 const hide=s=>s.replace(/const data22=.*?;\n/s,'DATA\n');assert.equal(hide(h),hide(before),'only data22 changes');
}
const {mark26,pointInRegion31,matrixScore69}=vm.runInNewContext(clip('function type26(','function norm26(')+clip('function realText22(','const tracks22=')+clip('function pointInRegion31(','function picture26(')+'\n({mark26,pointInRegion31,matrixScore69})');
const points=q.fields.slice(0,2).map(f=>f.regions[0].reduce(([x,y],[a,b])=>[x+a/f.regions[0].length,y+b/f.regions[0].length],[0,0]));
assert(points[0][0]>74&&points[0][1]<10&&points[1][0]>81&&points[1][1]>41);
for(let i=0;i<2;i++){assert(mark26(q.fields[i],points[i]));assert(!mark26(q.fields[i],points[1-i]));assert(!mark26(q.fields[i],[0,0]));assert(!mark26(q.fields[i],[100,100]));assert(!mark26(q.fields[i],null));}
// Bright wall outside the conservative lumen polygons, in each actual panel.
assert(!mark26(q.fields[0],[73.15,8.35]));assert(!mark26(q.fields[1],[80.15,42.5]));
const match=q.fields[2];assert.deepEqual(match.answer,[5,2,4,7,1,0]);assert(mark26(match,match.answer));assert(!mark26(match,[5,2,4,7,1,1]));
let cases=0;for(let n=0;n<9**6;n++){let z=n;const ans=Array.from({length:6},()=>{const v=z%9;z=Math.floor(z/9);return v===8?null:v});const correct=ans.filter((v,j)=>v===match.answer[j]).length;assert.equal(matrixScore69(match,ans).points,correct*.5);assert.equal(mark26(match,ans),correct===6);cases++}
const number=q.fields[3];assert(Math.abs(Math.hypot(62,151)*50/126-number.value)<.2);for(const n of ['64,7','65','58','71','64.700'])assert(mark26(number,n,'мкм'),n);
for(const n of ['56','73','-64.7','0',''])assert(!mark26(number,n,'мкм'),n);assert(!mark26(number,'64.7','мм'));
const tf=q.fields[4];assert.deepEqual(tf.answer,[1,0,1,1,0]);assert(mark26(tf,tf.answer));assert(!mark26(tf,[1,1,1,1,0]));
const manifest=JSON.parse(fs.readFileSync(new URL('../REAL-VISUAL-SOURCES-29DEC.json',import.meta.url),'utf8')).find(x=>(x.photo?.id||x.id)==='h4294');assert.equal(manifest.photo.license,'CC BY 4.0');
const image=fs.readFileSync(new URL('../source/histo/h4294.jpg',import.meta.url));assert.equal(crypto.createHash('sha256').update(image).digest('hex'),manifest.sha256);assert(image.length<900*1024);
assert(q.photo.panels.length===9&&q.photo.panels.every(p=>p.x>=0&&p.y>=0&&p.x+p.w<=1+1e-8&&p.y+p.h<=1+1e-8));
console.log('PASS precise 2 point regions / bright-wall and wrong-panel negatives,',cases,'match outcomes, scale tolerance, TF, actual licensed image hash; exact old record and other source unchanged; active count unchanged.');
