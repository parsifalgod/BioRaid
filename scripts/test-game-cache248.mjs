import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const current=(await import(pathToFileURL(path.resolve(dir,'../worker/index.js')))).default;
const next=process.argv[2]?(await import(pathToFileURL(path.resolve(process.argv[2])))).default:null;
const get=(worker,p,validator,authorized=true)=>{
 const headers={};if(authorized)headers['oai-authenticated-user-id']='qa-mock-owner';if(validator)headers['If-None-Match']=validator;
 return worker.fetch(new Request('https://qa.example'+p,{headers}),{});
};
const orig=await get(current,'/game.js');assert.equal(orig.status,200);const content=await orig.text(),tag=orig.headers.get('etag');
assert.equal(tag,'W/"'+createHash('sha256').update(content).digest('hex')+'"');
assert.equal(orig.headers.get('cache-control'),'private, no-cache');assert.equal(orig.headers.get('vary'),'Accept-Encoding');
for (const value of [tag,'"old", '+tag]){const r=await get(current,'/game.js',value);assert.equal(r.status,304);assert.equal(await r.text(),'');assert.equal(r.headers.get('etag'),tag);assert.equal(r.headers.get('cache-control'),'private, no-cache')}
for (const value of ['W/"not-current"','*',tag.slice(0,-2)+'xx"']){const r=await get(current,'/game.js',value);assert.equal(r.status,200);assert.equal(await r.text(),content)}
const out=await get(current,'/game.js',tag,false);assert.equal(out.status,200);assert.equal(out.headers.get('cache-control'),'private, no-store');assert.equal(out.headers.get('etag'),null);assert.match(await out.text(),/Войти через ChatGPT/);
for (const p of ['/','/home.js','/bridge.js','/progress','/dashboard.js','/zoo-ui.js']){const r=await get(current,p,tag);assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'private, no-store');assert.equal(r.headers.get('etag'),null)}
const api=await get(current,'/api/progress',tag,false);assert.equal(api.status,401);assert.equal(api.headers.get('cache-control'),'private, no-store');
if(next){const updated=await get(next,'/game.js',tag);assert.equal(updated.status,200);assert.notEqual(updated.headers.get('etag'),tag);const updatedBody=await updated.text();assert(updatedBody.includes('// synthetic release marker for cache test only'));assert.equal(updated.headers.get('etag'),'W/"'+createHash('sha256').update(updatedBody).digest('hex')+'"');
const revalidated=await get(next,'/game.js',updated.headers.get('etag'));assert.equal(revalidated.status,304);assert.equal(await revalidated.text(),'');
}
console.log('PASS actual built Worker: exact authenticated tags, anonymous denied cache validation, mismatch 200, HTML/API and other scripts no-store; optional second build verifies stale validator.');
