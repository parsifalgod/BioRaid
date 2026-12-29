import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(process.argv[2]||new URL('../source/base.html',import.meta.url),'utf8');
const clip=(start,end)=>{
 const a=html.indexOf(start), b=html.indexOf(end,a+start.length);
 assert(a>=0&&b>a,`Missing code anchors ${start}, ${end}`);
 return html.slice(a,b);
};
const data=clip('const data22=',';\n');
const vmCode=[
 data+';',
 clip('const range=n=>',';')+';',
 clip('function numeric(s){',"document.addEventListener('submit',e=>"),
 clip('const valences=','function standard(id)'),
 clip('function matrix(g){','let edit;'),
 clip('const molCache22=','function realText22(s){'),
 '({data22,parseMol22,flowFormula,checkFlow22})'
].join('\n');
const {data22,parseMol22,flowFormula,checkFlow22}=vm.runInNewContext(vmCode);
const reversed=(g)=>({a:[...g.a].reverse().map(v=>({...v})),e:g.e.map(([i,j,n])=>[g.a.length-1-i,g.a.length-1-j,n])});
const str=x=>Array.isArray(x)?x[0]:x||'';
const pack=data22.tasks.filter(q=>/^qualitycarbon27-0[123]$/.test(q.id));
assert.equal(pack.length,3);
const expectedFormula={
 br_x5:'C5H11O8P',br_r5:'C5H11O8P',br_s7:'C7H15O10P',br_gap:'C3H7O6P',br_f6:'C6H13O9P',br_e4:'C4H9O7P',
 br_ser:'C3H7NO3',br_gox:'C2H2O3',gly:'C2H5NO2',br_hypyr:'C3H4O4',br_glycerate:'C3H6O4',br_pg:'C3H7O7P',
 br_lac:'C3H6O3',br_pyr:'C3H4O3',br_oaa:'C4H4O5',br_mal:'C4H6O5',br_pep:'C3H5O6P'
};
for(const [id,formula] of Object.entries(expectedFormula))assert.equal(flowFormula(parseMol22(data22.molecules[id].smiles[0])),formula,id);
for(const q of pack)assert(q.drawAll===true&&q.networks.length===1,q.id+' require drawing in practice');
let count=0;
for(const q of pack){
 for(const solution of q.networks||[]){
  const nodes=Object.entries(solution.nodes).map(([id,node])=>{
   const ref=typeof node==='string'?node:node.ref, mol=data22.molecules[ref];
   assert(mol?.smiles?.length,`${q.id} missing molecule ${ref}`);
   for(const sm of mol.smiles)assert(flowFormula(parseMol22(sm)).length>0);
   return {id,kind:'mol',mode:'draw',g:reversed(parseMol22(mol.smiles[0]))}
  });
  const edges=[];
  solution.steps.forEach((s,i)=>{
   const id='rx'+i;nodes.push({id,kind:'rx',left:str(s.left),right:str(s.right)});
   for(const [a,n] of Object.entries(s.in))edges.push({a,b:id,n});
   for(const [b,n] of Object.entries(s.out))edges.push({a:id,b,n});
  });
  const f={nodes:[...nodes].reverse(),edges:edges.reverse()};
  assert.equal(checkFlow22(q,f).ok,true,q.id+': correct graph');
  for(const [id,rule] of Object.entries(solution.nodes)){
   if(!(q.drawAll||typeof rule==='object'&&rule.draw))continue;
   const byName=structuredClone(f),ref=typeof rule==='string'?rule:rule.ref;
   Object.assign(byName.nodes.find(n=>n.id===id),{mode:'name',name:data22.molecules[ref].names[0],g:{a:[],e:[]}});
   assert.equal(checkFlow22(q,byName).ok,false,q.id+': required drawing not replaceable with correct name');
  }
  if(f.edges.length){
   const broken=structuredClone(f);broken.edges[0].n+=1;
   assert.equal(checkFlow22(q,broken).ok,false,q.id+': wrong coefficient');
   const wrongCof=structuredClone(f);wrongCof.nodes.find(n=>n.kind==='rx').left='IMPOSSIBLE';
   assert.equal(checkFlow22(q,wrongCof).ok,false,q.id+': wrong cofactor');
   const wrongDirection=structuredClone(f);const e=wrongDirection.edges[0];[e.a,e.b]=[e.b,e.a];assert.equal(checkFlow22(q,wrongDirection).ok,false,q.id+': wrong direction');
   const wrongStructure=structuredClone(f);const mol=wrongStructure.nodes.find(n=>n.kind==='mol');const bond=mol.g.e[0];bond[2]=bond[2]===1?2:1;assert.equal(checkFlow22(q,wrongStructure).ok,false,q.id+': wrong bond');
  }
  count++;
 }
}
assert.equal(count,3);
console.log('PASS:',count,'metabolic network solutions, reversed drawing order, incorrect coefficients/cofactors');
