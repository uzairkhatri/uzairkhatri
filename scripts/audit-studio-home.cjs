// Test the approved static hero at desktop and mobile sizes; no WebGL needed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3000';
(async()=>{
 const browser=await chromium.launch();
 fs.mkdirSync('studio-preview',{recursive:true});
 try{
 for(const [width,height,label] of [[1440,900,'desktop'],[390,844,'mobile'],[320,740,'small-mobile']]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
   await page.goto(origin+'/?analytics=off',{waitUntil:'load'});
   await page.evaluate(()=>document.fonts.ready);
   const art=page.locator('[data-studio-renderer="static"]');
   await art.waitFor({state:'visible'});
   assert.match(await page.locator('h1').innerText(),/You see a problem\./);
   assert.match(await page.locator('h1').innerText(),/I see a system waiting to be designed\./);
   assert.equal(await art.locator('canvas').count(),0);
   assert.equal(await art.getByText('Multi-agent orchestration',{exact:true}).isVisible(),true);
   assert.equal(await page.getByRole('link',{name:/Discuss Your Challenge/i}).first().isVisible(),true);
   assert.equal(await page.locator('#about img').evaluate(img=>img.complete&&img.naturalWidth>0),true);
   const geometry=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,hero:document.querySelector('header[role="banner"]').getBoundingClientRect().height}));
   assert.ok(geometry.scroll<=geometry.width+2,'No horizontal overflow');
   if(width===1440)assert.ok(geometry.hero>=height*.82,'Hero should fill most of first viewport');
   await page.screenshot({path:'studio-preview/'+label+'-hero.png',animations:'disabled'});
   await page.screenshot({path:'studio-preview/'+label+'-full.png',fullPage:true,animations:'disabled'});
   console.log('Approved static hero: '+label+' PASS '+JSON.stringify(geometry));
   await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
