const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../source/base.html'),'utf8');
const src=html.split('// BEGIN OFFICIAL SHEET 236\n')[1].split('\n// END OFFICIAL SHEET 236')[0];
let saves=0;const localStorage={data:{},getItem(k){return this.data[k]??null},setItem(){saves++;throw Error('Archive must not write storage')}};
const x=new Function('localStorage','safe','bxLink',src+'; return {data:officialSheets236,key:officialSheet236StorageKey,info:officialSheet242Info,entry:officialSheet236Entry,badge:officialSheet242Badge,fields:officialSheet236Fields};')(localStorage,String,(r,t)=>r+' '+t);
let checks=0;function eq(a,b){assert.deepEqual(a,b);checks++;}
for(const p of x.data){
 const id=p.stage+':'+p.season,key=x.key(p);
 eq(x.info(p,'practical'),null);
 eq(x.info(p,'').status,'new');eq(x.info(p,'').filled,0);eq(x.info(p,'').score,null);
 localStorage.data[key+'wronghash']=JSON.stringify({checked:true,answers:{}});
 eq(x.info(p,'').status,'new');
 localStorage.data['bioraid-official-papers-v1']=JSON.stringify({[id]:{checked:true,ms:1000,from:Date.now()}});
 eq(x.info(p,'').status,'new');
 localStorage.data[key]=JSON.stringify({answers:{},elapsed:0,started:0,part:1,checked:false});eq(x.info(p,'').status,'new');
 localStorage.data[key]=JSON.stringify({answers:{},elapsed:123,started:0,part:1,checked:false});eq(x.info(p,'').status,'draft');
 localStorage.data[key]=JSON.stringify({answers:{},elapsed:0,started:0,part:2,checked:false});eq(x.info(p,'').status,'draft');
 const sec=p.sections[0],q=sec.perQuestion.find(q=>!q.excluded),f=x.fields(sec,q),k=sec.part+':'+q.n;
 localStorage.data[key]=JSON.stringify({answers:{[k]:[f.answer[0]]},checked:false,part:1});
 let info=x.info(p,'theory');eq(info.status,'draft');eq(info.filled,1);eq(info.score,null);
 const draft=x.entry(p,'theory',info);assert(!draft.includes('Подтверждённая сумма')&&!draft.includes('Учебная сверка по ключу')&&draft.includes('Продолжить бланк'));checks++;
 localStorage.data[key]=JSON.stringify({answers:{[k]:[f.answer[0]]},checked:true,part:1});
 info=x.info(p,'theory');eq(info.status,'checked');eq(info.score.confirmedPoints,1);eq(info.filled,1);
 const rendered=x.entry(p,'theory',info);assert(rendered.includes('Открыть разбор')&&rendered.includes('балл'));checks++;
 if(info.score.denominatorUnconfirmed){assert(rendered.includes('Напечатано 165')&&!rendered.includes('100%')&&rendered.includes('знаменатель не установлен'));checks++;}
 else if(info.score.points===null){assert(rendered.includes('ручная сверка')&&rendered.includes('итог не рассчитан'));checks++;}
 else{assert(rendered.includes('Учебная сверка по ключу')&&!rendered.includes('ручная сверка'));checks++;}
 localStorage.data[key]=JSON.stringify({answers:{},checked:true});eq(x.info(p,'').status,'checked');eq(x.info(p,'').score.confirmedPoints,0);
 localStorage.data[key]='{broken json';eq(x.info(p,'').status,'unknown');eq(x.info(p,'').score,null);
 localStorage.data[key]=JSON.stringify({checked:true,answers:[]});eq(x.info(p,'').status,'unknown');eq(x.info(p,'').score,null);
 delete localStorage.data[key];
}
eq(x.info({stage:'final',season:'2019/20'},''),null);eq(saves,0);
console.log(checks,'archive status checks,',x.data.length,'papers, no writes');
