// Real shader rendering (software GPU in CI) and reduced-motion fallback.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3000';
(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 fs.mkdirSync('studio-preview',{recursive:true});
 try{
   const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
   await page.goto(origin+'/?analytics=off',{waitUntil:'load'});
   const art=page.locator('[data-studio-renderer]');
   await page.locator('[data-studio-renderer="webgl"]').waitFor({state:'visible',timeout:15000});
   assert.equal(await art.locator('canvas').evaluate(el=>el.width>0&&el.height>0),true);
   const box=await art.boundingBox();
   await page.waitForTimeout(800);
   const before = await art.screenshot({animations:'disabled'});
   await page.mouse.move(box.x+box.width*.75,box.y+box.height*.35);
   await page.waitForTimeout(650);
   const after = await art.screenshot({animations:'disabled'});
   assert.notDeepEqual(before, after, 'Pointer movement must alter the rendered artwork');
   console.log('Pointer motion changes rendered pixels');
   await page.screenshot({path:'studio-preview/desktop-hero.png',animations:'disabled'});
   await page.screenshot({path:'studio-preview/desktop-full.png',fullPage:true,animations:'disabled'});
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.locator('[data-studio-renderer="fallback"]').waitFor({state:'visible'});
   assert.equal(await art.locator('canvas').isVisible(),false);
   console.log('Native WebGL shader rendered; reduced motion fallback passed');
   const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
   await phone.goto(origin+'/?analytics=off',{waitUntil:'load'});
   assert.equal(await phone.locator('[data-studio-renderer]').getAttribute('data-studio-renderer'),'fallback');
   await phone.screenshot({path:'studio-preview/mobile-full.png',fullPage:true,animations:'disabled'});
   console.log('Mobile fallback passed');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
