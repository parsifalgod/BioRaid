import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../source/base.html',import.meta.url),'utf8');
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
for(const [id,formula] of Object.entries({
 br8_kdg:'C6H10O6',br8_ga:'C3H6O3',br8_acp:'C2H5O5P',br8_pglycol:'C2H5O6P',br8_glycol:'C2H4O3',br8_tsa:'C3H4O4',
 br_ser:'C3H7NO3',br_phosser:'C3H8NO6P',br_phosox:'C3H5O7P',br_hypyr:'C3H4O4',br_glycerate:'C3H6O4',ala:'C3H7NO2',br_kg:'C5H6O5',br_pyr:'C3H4O3',br_glu:'C5H9NO4',br_glyc:'C3H8O3',br_glyp:'C3H9O6P',br_dhap:'C3H7O6P',br_gap:'C3H7O6P',br_fbp:'C6H14O12P2',br_g6:'C6H13O9P',br_glucose:'C6H12O6',br_arginine:'C6H14N4O2',br_ornithine:'C5H12N2O2',br_urea:'CH4N2O',br_carbphos:'CH4NO5P',br_citrulline:'C6H13N3O3',br_acetone:'C3H6O',br_glutamine:'C5H10N2O3',br_asp:'C4H7NO4'
})) assert.equal(flowFormula(parseMol22(data22.molecules[id].smiles[0])),formula,id);
for(const q of data22.tasks.filter(q=>q.id.startsWith('draw8new')))assert(q.drawAll===true,q.id+' UI must not offer name-only option');
assert.equal(data22.tasks.filter(q=>q.id.startsWith('draw8new')).length,6);
let count=0;
for(const q of data22.tasks){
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
  }
  count++;
 }
}
assert(count>=37);
console.log('PASS:',count,'metabolic network solutions, reversed drawing order, incorrect coefficients/cofactors');
