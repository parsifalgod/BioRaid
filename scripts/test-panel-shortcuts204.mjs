import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8'),clip=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)+1));
const f=vm.runInNewContext(clip('function photoPanelLinks204(','function zoomButton31(')+'\nphotoPanelLinks204',{safe:s=>String(s).replaceAll('<','&lt;').replaceAll('>','&gt;')});
assert.equal(f({}), '');assert.equal(f({panels:[]}), '');
const x=f({panels:[{label:'I'},{label:'<II>'}]});assert(x.includes('data-photo-panel204="0"')&&x.includes('data-photo-panel204="1"'));assert(x.includes('&lt;II&gt;'));
assert(h.includes("photoPanelLinks204(p)+'<img'"));assert(h.includes("if(p&&d?.open)jumpPhotoPanel178(d,p)"));assert(h.includes('.photo28.hiddenPhoto160 .photoPanels204{display:none}'));
console.log('PASS direct named panel shortcuts, only with explicit panels, hidden review remains compact.');
