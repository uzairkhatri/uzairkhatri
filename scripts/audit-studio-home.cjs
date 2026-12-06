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
   const visual=page.locator('[data-studio-renderer="agentic-system"]');
   const proofCard=visual.getByRole('figure');
   const portrait=visual.locator('img');
   assert.match((await page.locator('h1').textContent()).replace(/\s+/g,' '),/You bring the business challenge\.\s*I design the intelligent system\./);
   assert.match(await page.locator('header section[aria-label="Introduction"]').innerText(),/AI architecture, automation, and software systems/);
   assert.ok(await proofCard.isVisible());
   assert.match(await proofCard.innerText(),/Agentic AI System/);
   assert.match(await proofCard.innerText(),/Automation & Orchestration/);
   assert.match(await proofCard.innerText(),/Business Impact/);
   assert.ok((await portrait.getAttribute('src')).endsWith('/img/profile/hero-portrait.webp'),'Original existing portrait only');
   assert.equal(await page.locator('[aria-label="Experience and areas of expertise"] > div').count(),4);
   assert.match(await page.locator('header section[aria-label="Introduction"]').innerText(),/Based in Karachi · working remotely/);
   assert.equal(await page.locator('#about article').count(),3);
   assert.match(await page.locator('#about h2').innerText(),/Architecture you can’t build is just a diagram/);
   assert.equal(await page.locator('#about img').count(),0,'Approved text-only About');
   assert.equal(await page.locator('#about figure').count(),0);
   assert.equal(await page.getByRole('navigation',{name:'Footer navigation'}).getByRole('link',{name:'Insights',exact:true}).count(),0,'Homepage footer omits the redundant Insights link; crawlability is verified separately');
   const heroCall=page.locator('header section[aria-label="Introduction"]').getByRole('link',{name:/Discuss Your Challenge/});
   assert.ok(await heroCall.isVisible());
   const contactCall=page.locator('#contact').getByRole('link',{name:/Book a free 30-minute call/});
   assert.equal(await heroCall.getAttribute('href'),bookingUrl);
   assert.equal(await contactCall.getAttribute('href'),bookingUrl);
   assert.equal(await page.locator('#about article a').count(),0);
   assert.equal(await page.locator('#about').getByRole('link',{name:/Explore selected work/}).count(),1);
   assert.equal(await page.title(),'Uzair Khatri | AI Solutions Architect');
   const audit=page.locator('header section[aria-label="Introduction"]').getByRole('link',{name:'Explore Selected Work',exact:true});
   assert.ok((await audit.getAttribute('href')).endsWith('/case-studies/'));
   const cardBox=await proofCard.boundingBox(), callBox=await heroCall.boundingBox(), auditBox=await audit.boundingBox();
   assert.ok(await portrait.isVisible());
   assert.ok(await portrait.evaluate(img=>img.complete&&img.naturalWidth>0));
   assert.ok(cardBox.width>0 && cardBox.height>0,'Diagram has visible geometry');
   assert.ok(callBox.y+callBox.height<=height,'Booking CTA above fold');
   if(width<=1000) assert.ok(auditBox.y+auditBox.height<=cardBox.y+1,'Both CTAs above diagram');
   if(width<=640){
     const labels=proofCard.locator('div').filter({hasText:/^(AI Architecture|Automation & Orchestration|Business Systems & Integration)$/});
     assert.equal(await labels.count(),3);
     for(const label of await labels.all()){
       assert.ok(await label.isVisible(),'Mobile architecture label visible');
       assert.ok(await label.evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=13 && el.getBoundingClientRect().width>100),'Mobile architecture label readable');
     }
   }
   assert.equal(await page.locator('#contact').evaluate(el=>getComputedStyle(el).contentVisibility),'visible','Do not reserve blank space for the homepage contact section');
   const contactBox=await page.locator('#contact').boundingBox();
   const footerBox=await page.getByRole('navigation',{name:'Footer navigation'}).boundingBox();
   assert.ok(footerBox.y-contactBox.y-contactBox.height<100,'No unexplained gap after contact');
   if(width>=1120){
     for(const box of [callBox,auditBox]){
       const overlapX=Math.min(box.x+box.width,cardBox.x+cardBox.width)-Math.max(box.x,cardBox.x);
       const overlapY=Math.min(box.y+box.height,cardBox.y+cardBox.height)-Math.max(box.y,cardBox.y);
       assert.ok(overlapX<=1||overlapY<=1,'Hero CTA must not overlap architecture graphic');
     }
     const artwork=await proofCard.evaluate(el=>getComputedStyle(el).backgroundImage);
     assert.notEqual(artwork,'none','Desktop dimensional artwork must be rendered');
   }
   assert.deepEqual(await page.locator('#work [data-source="selected-work"] strong').allTextContents(),["Savyour","Enterprise workflows","AI search platform","ClassFlow","Production RAG","Production AI Readiness"]);
   assert.ok(await page.locator('#contact h2').evaluate(el=>getComputedStyle(el).fontFamily.includes('Bodoni Moda')));
   const geometry=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
   assert.ok(geometry.scroll<=geometry.width+2,'No horizontal overflow');
   const strip=await page.getByLabel('Experience and areas of expertise').boundingBox();
   const about=await page.locator('#about').boundingBox();
   assert.ok(strip.y>=cardBox.y+cardBox.height-2,'Credibility strip follows proof');
   assert.ok(about.y>=strip.y+strip.height-2,'About follows credibility strip');
   if(width===1440||width===390){
     const nav=page.getByRole('navigation',{name:'Primary navigation'});
     const menu=nav.locator('details');
     if(width===390) await menu.locator('summary').click();
     const navCall=nav.getByRole('link',{name:/Discuss Your Challenge/}).filter({visible:true});
     assert.equal(await navCall.count(),1);
     assert.equal(await navCall.getAttribute('href'),bookingUrl);
     const ladderCall=page.locator('#services a[data-source="home_ladder"]').filter({hasText:'30-minute call'});
     assert.equal(await ladderCall.getAttribute('href'),bookingUrl);
     await assertBookingActivation(page,[navCall,heroCall,contactCall,ladderCall]);
     console.log('Direct booking activation: '+label+' PASS (navigation, hero, contact and ladder; modal control preserved)');
     await page.evaluate(()=>window.scrollTo(0,0));
   }
   await page.screenshot({path:'studio-preview/'+label+'-hero.png',animations:'disabled'});
   await page.locator('#about').screenshot({path:'studio-preview/'+label+'-about.png',animations:'disabled'});
   await page.evaluate(()=>window.scrollTo(0,0));
   await page.screenshot({path:'studio-preview/'+label+'-full.png',fullPage:true,animations:'disabled'});
   console.log('Agentic hero and About: '+label+' PASS '+JSON.stringify(geometry));
   await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
