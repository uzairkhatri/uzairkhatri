// Verify the approved gold composition, artwork identity, links, portrait and responsive geometry.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3000';
const bookingUrl = 'https://calendly.com/uz-khatri/30min';

async function assertBookingActivation(page, calls) {
  // Match a real browser activation, while never contacting Calendly in CI.
  const context = page.context();
  const calendly = 'https://calendly.com/**';
  await context.route(calendly, route => route.fulfill({
    contentType: 'text/html',
    body: '<title>Stub booking destination</title>',
  }));
  const modal = page.getByRole('dialog', { name: /Discovery Call Booking Modal/ });
  try {
    // Confirm the homepage's interceptor is hydrated and still works for an
    // ordinary Calendly link, so a pre-hydration popup can't make this test pass.
    await page.evaluate(href => {
      const a = document.createElement('a');
      a.id = 'booking-modal-regression-control';
      a.href = href;
      a.textContent = 'Booking modal regression control';
      Object.assign(a.style, {position:'fixed',left:'8px',bottom:'8px',zIndex:'9999',background:'white',color:'black'});
      document.body.appendChild(a);
    }, bookingUrl);
    const control = page.locator('#booking-modal-regression-control');
    await control.click();
    await modal.waitFor({ state:'visible', timeout:5000 });
    await modal.getByRole('button', { name:'Close booking modal' }).click();
    await modal.waitFor({ state:'hidden', timeout:5000 });
    await control.evaluate(a => a.remove());

    for (const call of calls) {
      const [popup] = await Promise.all([
        page.waitForEvent('popup', { timeout:8000 }),
        call.click({ timeout:8000 }),
      ]);
      try {
        await popup.waitForURL(bookingUrl, { timeout:8000 });
        assert.equal(popup.url(), bookingUrl, 'Call opens the intended Calendly URL');
        assert.equal(await modal.isVisible(), false, 'Direct call must not open the homepage dialog');
      } finally {
        await popup.close();
      }
    }
  } finally {
    await context.unroute(calendly);
  }
}
(async()=>{
 const browser=await chromium.launch();
 fs.mkdirSync('studio-preview',{recursive:true});
 try{
 for(const [width,height,label] of [[1536,1024,'reference'],[1440,900,'desktop'],[390,844,'mobile'],[320,740,'small-mobile']]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
   await page.goto(origin+'/?analytics=off',{waitUntil:'load'});
   await page.evaluate(()=>document.fonts.ready);
   const art=page.locator('[data-studio-renderer="static"]');
   await art.waitFor({state:'visible'});
   assert.match((await page.locator('h1').textContent()).replace(/\s+/g,' '),/Know what will break\. Build what will last\./);
   const artwork=art.locator('img');
   const selected=await artwork.evaluate(img=>({loaded:img.complete&&img.naturalWidth>0,src:new URL(img.currentSrc).pathname}));
   assert.ok(selected.loaded,'Approved artwork variant must load');
   assert.ok(width>1000?selected.src.endsWith('/approved-gold-architecture.webp'):/\/approved-gold-architecture(?:-480)?\.webp$/.test(selected.src),'Only approved artwork variants');
   assert.equal(await artwork.getAttribute('width'),'818');
   assert.equal(await artwork.getAttribute('height'),'448');
   assert.ok((await art.getByRole('link',{name:/View architecture illustration/}).getAttribute('href')).endsWith('/approved-gold-architecture.webp'),'Full-quality illustration remains available');
   assert.match(await artwork.getAttribute('alt'),/agentic systems/i);
   assert.equal(await page.locator('[aria-label="Experience and areas of expertise"] > div').count(),4);
   assert.equal(await page.locator('#about article').count(),3);
   assert.match(await page.locator('#about h2').innerText(),/Architecture you can’t build is just a diagram/);
   assert.ok(await page.locator('#about img').evaluate(img=>img.complete&&img.naturalWidth>0));
   assert.ok((await page.locator('#about img').getAttribute('src')).includes('hero-portrait-960.webp'));
   const heroCall=page.locator('header').getByRole('link',{name:/Book a free 30-minute call/});
   assert.ok(await heroCall.isVisible());
   const contactCall=page.locator('#contact').getByRole('link',{name:/Book a free 30-minute call/});
   assert.equal(await heroCall.getAttribute('href'),bookingUrl);
   assert.equal(await contactCall.getAttribute('href'),bookingUrl);
   assert.equal(await page.locator('#about article a').count(),0);
   assert.equal(await page.locator('#about').getByRole('link',{name:/Explore selected work/}).count(),1);
   assert.equal(await page.title(),'Uzair Khatri | AI Solutions Architect');
   if(width===390){
     const subtitle=await page.locator('header nav small').evaluate(el=>({height:el.getBoundingClientRect().height,line:parseFloat(getComputedStyle(el).lineHeight)}));
     assert.ok(subtitle.height<=subtitle.line+1,'Header subtitle must not wrap');
     assert.ok((await artwork.boundingBox()).height<=181,'Mobile artwork height cap');
     assert.ok(await art.getByRole('link',{name:/View architecture illustration/}).isVisible());
     const proof=await page.getByLabel('Experience and areas of expertise').boundingBox();
     assert.ok(proof.y<=height*2,'Stats must begin within two mobile screens');
   }
   assert.ok((await page.getByRole('link',{name:/Explore the \$250 Pre-Mortem/}).first().getAttribute('href')).endsWith('/audit/'));
   assert.deepEqual(await page.locator('#work [data-source="selected-work"] strong').allTextContents(),["Savyour","Enterprise workflows","AI search platform","ClassFlow","Production RAG","Production AI Readiness"]);
   assert.ok(await page.locator('#contact h2').evaluate(el=>getComputedStyle(el).fontFamily.includes('Bodoni Moda')));
   const t=await page.locator('h1').boundingBox(), a=await artwork.boundingBox();
   const geometry=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
   assert.ok(geometry.scroll<=geometry.width+2,'No horizontal overflow');
   if(width===1536){
     const about=await page.locator('#about').boundingBox();
     const proof=await page.getByLabel('Experience and areas of expertise').boundingBox();
     const nav=await page.getByRole('navigation',{name:'Primary navigation'}).boundingBox();
     const near=(actual,expected,tolerance,label)=>assert.ok(Math.abs(actual-expected)<=tolerance,label+': expected '+expected+' ± '+tolerance+', got '+actual);
     near(nav.height,73,4,'Reference navigation height');
     near(a.x,718,12,'Reference artwork x');
     near(a.width,818,12,'Reference artwork width');
     assert.ok(proof.y>=a.y+a.height-2,'Credibility strip follows illustration');
     assert.ok(about.y>=proof.y+proof.height-2,'About follows credibility strip');
     console.log('Reference geometry: '+JSON.stringify({artwork:a,proof,about,nav}));
   }
   if(width>1000){
     assert.ok(t.x+t.width<=a.x+3,'Desktop title must remain beside artwork');
     assert.ok(a.width>=width*.45,'Desktop artwork remains prominent');
   }else assert.ok(a.y>=t.y+t.height,'Mobile artwork follows text');
   if(width===1440||width===390){
     await assertBookingActivation(page,[heroCall,contactCall]);
     console.log('Direct booking activation: '+label+' PASS (hero and contact; modal control preserved)');
     await page.evaluate(()=>window.scrollTo(0,0));
   }
   await page.screenshot({path:'studio-preview/'+label+'-hero.png',animations:'disabled'});
   await page.locator('#about').screenshot({path:'studio-preview/'+label+'-about.png',animations:'disabled'});
   await page.evaluate(()=>window.scrollTo(0,0));
   await page.screenshot({path:'studio-preview/'+label+'-full.png',fullPage:true,animations:'disabled'});
   console.log('Approved gold hero and About: '+label+' PASS '+JSON.stringify(geometry));
   await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
