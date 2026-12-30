const {readFileSync,existsSync}=require('fs');
const {join,resolve}=require('path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=resolve(process.argv[2]||join(__dirname,'..'));
const base=readFileSync(join(root,'source/base.html'),'utf8');
assert(base.includes('studyFocus237'),'apply.py not applied to selected checkout');
const plant=readFileSync(join(root,'source/histo/h358.jpg'));
const bird=readFileSync(join(root,'source/zoo-assets/skulls/kuz-04a.webp'));
const exe=process.env.CHROMIUM || (existsSync('/tmp/chromium')?'/tmp/chromium':undefined);
(async()=>{
 const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-sandbox']});
 try{
 for(const [w,h,hosted] of [[1366,768,true],[390,844,true],[320,740,true],[390,844,false]]){
  const page=await browser.newPage({viewport:{width:w,height:h}});
  const errors=[],requests=[];
  page.on('pageerror',err=>errors.push(err.message));
  const shim=hosted?'<script>window.BRKey="test";window.brRecord=()=>{};</script>':'<script id="br-photo-h358" type="application/octet-stream">'+plant.toString('base64')+'</script>';
  const html=base.replace("<script>\n'use strict';",shim+"<script>\n'use strict';");
  await page.route('**/*',async r=>{
    const url=new URL(r.request().url());requests.push(url.pathname);
    if(url.pathname==='/game')return r.fulfill({contentType:'text/html; charset=utf-8',body:html});
    if(url.pathname==='/histo/h358.jpg')return r.fulfill({contentType:'image/jpeg',body:plant});
    if(url.pathname==='/zoo-assets/skulls/kuz-04a.webp')return r.fulfill({contentType:'image/webp',body:bird});
    // Other navigation may request existing practice assets: intentionally no live network.
    return r.fulfill({status:404,body:''});
  });
  await page.goto('https://bioraid.invalid/game#camp');
  const focus=page.locator('.studyFocus237');
  await focus.waitFor();
  await page.waitForFunction(()=>[...document.querySelectorAll('.studyFocus237 img')].every(e=>e.naturalWidth>0));
  const layout=await focus.evaluate(el=>{
    const buttons=[...el.querySelectorAll('.hubShortcut28')];
    return {viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,
      buttons:buttons.map(b=>{const r=b.getBoundingClientRect();return {w:r.width,h:r.height,y:r.top,bottom:r.bottom,scroll:b.scrollWidth,client:b.clientWidth}}),
      imgs:[...el.querySelectorAll('img')].map(e=>[e.naturalWidth,e.getBoundingClientRect().width,e.getBoundingClientRect().height,getComputedStyle(e).objectFit]),
      routes:[...document.querySelectorAll('.hub23 [data-bx^="to:"]')].map(e=>e.dataset.bx),
      photoLink:el.querySelector('summary').textContent};
  });
  assert(layout.scrollWidth<=w+1,JSON.stringify(layout));
  assert.equal(layout.buttons.length,hosted?3:2);
  assert(layout.buttons.every(b=>b.w>=44&&b.h>=44&&b.bottom<=h+1&&b.scroll<=b.client+1),JSON.stringify(layout));
  assert.equal(layout.imgs.length,hosted?2:1);
  assert(layout.imgs.every(e=>e[0]>0 && e[1]>0&&e[2]>0));
  for (const id of ['official-archive','plantlab','battle','wardrobe','lessons','raids','lab','shop','trophies','sprint','exam','catalog','mechanisms','journal','recall','pins'])assert(layout.routes.includes('to:'+id),id);
  assert.equal(await focus.locator('a[href="/zoology"]').count(),hosted?1:0);
  assert.equal(layout.photoLink,'Источники фото');
  await focus.locator('summary').click();
  assert(await focus.locator('a[href="https://commons.wikimedia.org/wiki/File:Cucurbita_maxima_Zapallo_Plomo_semiller%C3%ADa_Costanzi_-_flowers_detail_(feminine)_-_female_flower_bud_and_longitudinal_section.jpg"]').isVisible());
  if(hosted)assert(await focus.locator('a[href*="RMNH.MAM.45240"]').isVisible());
  await focus.locator('summary').click();
  if(!hosted)assert(!requests.includes('/histo/h358.jpg')&&!requests.includes('/zoo-assets/skulls/kuz-04a.webp'),'offline network fetching images');
  await page.locator('.studyFocus237 [data-bx="to:official-archive"]').click();
  await page.waitForURL(/#official-archive$/);assert.equal(await focus.count(),0,'no decorative home photos in archive');
  await page.goto('https://bioraid.invalid/game#camp');
  await focus.waitFor();
  await focus.locator('[data-bx="to:plantlab"]').click();
  await page.waitForURL(/#plantlab$/);assert.equal(await focus.count(),0,'no decorative home photos in plant exam');
  assert.deepEqual(errors,[],errors.join(';'));
  console.log('PASS',w,h,hosted?'hosted':'offline',JSON.stringify(layout.buttons),JSON.stringify(layout.imgs));
  await page.close();
 }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
