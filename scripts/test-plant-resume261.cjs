/* Exercise the cabinet menu, actual dispatch handlers and photo-strip path.
   DOM boundary only is replaced: this is not a browser/layout test. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const s=fs.readFileSync(process.argv[2]||require('node:path').join(__dirname,'../source/base.html'),'utf8');
const src=s.split('// BEGIN PLANT REGIONAL 239\n')[1].split('\n// END PLANT REGIONAL 239')[0];
let saved={},menu='',focus='',htmlBy={},listeners={},nodes={};
const node=(sel)=>nodes[sel]??={checked:false,value:'',dataset:{},classList:{toggle(){}},querySelector:node,querySelectorAll:()=>[],focus(){focus=sel},after(){},get innerHTML(){return htmlBy[sel]||''},set innerHTML(v){htmlBy[sel]=v},addEventListener(k,fn){listeners[k]=fn}};
const root=node('#pr239'), camp={querySelector:n=>n==='.bx'?node('.bx'):n==='#pr239'?root:node(n)};
const ctx=vm.createContext({localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},camp,
 bxPage:(title,desc,body)=>{menu=body},bxLink:(to,label)=>'<button data-bx="to:'+to+'">'+label+'</button>',safe:x=>x,regionalWood247:()=>'',setInterval:()=>0,document:{createElement:()=>({})},confirm:()=>true});
vm.runInContext(src,ctx);
const run=x=>vm.runInContext(x,ctx), get=()=>JSON.parse(saved['bioraid-plant-regional-cabinet-v1']);
const rooms=['2024-25','2025-26'],drawingRoutes=['case-anregion237-sorghum','plant-region-235'],caseIds=['anregion237-sorghum','anregion235-spruce'];
const page=y=>run('plantRegional239('+JSON.stringify(y)+')');
function click(dataset){const b={dataset};listeners.click({target:{closest:()=>b}})}
let checks=0;function check(x,label){assert.ok(x,label);checks++}
for(let n=0;n<rooms.length;n++){
 saved={};run('plantRegional239Memory={active:"",years:{}}');let y=rooms[n];page(y);page('');
 check(!menu.includes('Продолжить кабинет'),'just viewing does not create an outstanding draft');
 page(y);click({prGo:'drawing'});run(n===0?'plantRegional239Strip("case",{id:"'+caseIds[n]+'"})':'plantRegional239Strip("drawing")');
 check(get().years[y].resume==='drawing','same sorghum photo must not overwrite occupied drawing step as labels');
 page('');check(menu.includes('Есть локальный черновик · без таймера')&&menu.includes('Продолжить кабинет'),'untimed sketch is resumable');
 page(y);check(htmlBy['.pr239-resume'].includes('Продолжить рисунок')&&htmlBy['.pr239-resume'].includes(drawingRoutes[n]),'resume drawing destination');
 click({prGo:'labels'});run('plantRegional239Strip("case",{id:"'+caseIds[n]+'"})');page(y);
 check(get().years[y].resume==='labels'&&htmlBy['.pr239-resume'].includes('Продолжить обозначения')&&htmlBy['.pr239-resume'].includes('case-'+caseIds[n]),'resume labels destination');
 const control={dataset:{prQ:'0',prI:'0'},value:'В',matches:q=>q==='[data-pr-q]'};
 listeners.change({target:control});check(get().years[y].answers[0][0]==='В'&&get().years[y].resume==='questions','typed choice persists and becomes the working step');
 const snapshot=JSON.stringify(get());run('plantRegional239Strip("case",{id:"'+caseIds[n]+'"})');check(JSON.stringify(get())===snapshot,'opening unrelated shared photo does not rewrite current independent form');
 page('');check(menu.includes('Продолжить кабинет'),'untimed answer sheet recognized');
 page(y);check(htmlBy['.pr239-resume'].includes('resume-questions'),'resume on returning to cabinet');
 const box=node('.pr239-question-box');let first=node('first select'),next=node('next blank');first.value='В';next.value='';box.querySelectorAll=()=>[first,next];box.querySelector=()=>node('question summary');
 click({prAction:'resume-questions'});check(box.open&&focus==='next blank','open sheet and keyboard-focus first unresolved answer');
 click({prAction:'check'});check(get().years[y].reviewed===true&&htmlBy['#pr239QuestionForm'].includes('По ключу вопросов:'),'original scoring review preserved');
 box.querySelectorAll=()=>[];click({prAction:'resume-questions'});check(focus==='question summary','locked/filled form focuses summary, no edits');
 click({prAction:'finish'});page('');check(menu.includes('Тренировка завершена')&&menu.includes('Посмотреть кабинет'),'finished not confused with unstarted');
 page(y);click({prAction:'reset'});page('');check(!menu.includes('Продолжить кабинет')&&!menu.includes('Тренировка завершена'),'reset not recognized as saved work');
}
const stage=x=>vm.runInContext('plantRegional239Stage('+JSON.stringify(x)+')',ctx);
check(stage({answers:{0:['Г']}})==='questions','old answers-only draft');check(!stage({answers:{0:['',null]}}),'empty legacy answers');check(stage({reviewed:true})==='questions','old checked draft');
console.log(checks+' checks across both cabinet menus, drawing/labels routes, source strip entry, questions edit/check/resume, reset, untimed/legacy sessions');
