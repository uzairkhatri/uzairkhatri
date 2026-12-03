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
   assert.match((await page.locator('h1').textContent()).replace(/\s+/g,' '),/You see a problem\./);
   assert.match((await page.locator('h1').textContent()).replace(/\s+/g,' '),/I see a system waiting to be designed\./);
   assert.equal(await art.locator('canvas').count(),0);
   const artwork=art.locator('img');
   await artwork.waitFor({state:'visible'});
   assert.equal(await artwork.evaluate(img=>img.complete&&img.naturalWidth>0),true);
   const src=await artwork.evaluate(img=>img.currentSrc);
   assert.ok(src.endsWith(width<=1000?'/first-composition-mobile.webp':'/first-composition-desktop.webp'), 'Approved image variant selected');
   assert.match(await artwork.getAttribute('alt'),/multi-agent orchestration/i);
   assert.equal(await page.locator('[aria-label="Experience and areas of expertise"] > div').count(),4);
   console.log('Exact approved artwork loaded: '+src);
   assert.equal(await page.getByRole('link',{name:/Discuss Your Challenge/i}).first().isVisible(),true);
   assert.equal(await page.locator('#about img').evaluate(img=>img.complete&&img.naturalWidth>0),true);
   const geometry=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,hero:document.querySelector('header[role="banner"]').getBoundingClientRect().height}));
   assert.ok(geometry.scroll<=geometry.width+2,'No horizontal overflow');
   if(width===1440){
     const artBox=await art.boundingBox();
     const titleBox=await page.locator('h1').boundingBox();
     assert.ok(geometry.hero>=height*.82,'Hero should fill most of first viewport');
     assert.ok(artBox.width>=width*.96,'Panoramic composition must span the hero');
     assert.ok(titleBox.x+titleBox.width<=width*.5+40,'Headline must stay on the left of the artwork');
   }
   await page.screenshot({path:'studio-preview/'+label+'-hero.png',animations:'disabled'});
   await page.screenshot({path:'studio-preview/'+label+'-full.png',fullPage:true,animations:'disabled'});
   const about=page.locator('#about');
   assert.equal(await about.locator('article').count(),3);
   assert.match(await about.locator('h2').innerText(),/The business decision comes first/);
   assert.equal(await about.getByRole('link',{name:/Fintech case study/}).count(),1);
   assert.equal(await about.getByRole('link',{name:/Public RAG reference/}).count(),1);
   const portrait=await about.locator('img').boundingBox();
   assert.ok(portrait.width>=180,'Portrait remains prominent');
   assert.ok(await about.getByRole('link',{name:/View professional experience/}).isVisible());
   assert.ok(await about.getByRole('link',{name:/Explore selected work/}).isVisible());
   await about.screenshot({path:'studio-preview/'+label+'-about.png',animations:'disabled'});
   console.log('Professional journey and portrait: '+label+' PASS');
   console.log('Approved static hero: '+label+' PASS '+JSON.stringify(geometry));
   await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
