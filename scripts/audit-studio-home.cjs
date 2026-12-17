// Verify the approved gold composition, artwork identity, links, portrait and responsive geometry.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3000';
// Exact homepage path (respects any base path in AUDIT_ORIGIN) for back-navigation waits.
const homePath = new URL(origin.replace(/\/?$/, '/')).pathname;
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
 for(const [width,height,label] of [[1536,1024,'reference'],[1440,900,'desktop'],[430,932,'mobile-430'],[390,844,'mobile'],[375,812,'mobile-375'],[320,740,'small-mobile']]){
   const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:width===430?3:width<=640?2:1,reducedMotion:'reduce'});
   const portraitRequests=[];
   page.on('request',req=>{
     const path=new URL(req.url()).pathname;
     if(req.resourceType()==='image' && /hero-portrait(?:-\d+)?\.webp$/.test(path)) portraitRequests.push(path);
   });
   await page.goto(origin+'/?analytics=off',{waitUntil:'load'});
   await page.evaluate(()=>document.fonts.ready);
   const visual=page.locator('[data-studio-renderer="agentic-system"]');
   const proofCard=visual.getByRole('figure');
   const portrait=visual.locator('img');
   const intro=page.locator('header section[aria-label="Introduction"]');
   const lead=intro.getByText("I’m Uzair Khatri, an AI Solutions Architect with 14+ years shipping fintech, insurance and marketplace systems. I help CTOs and founders decide what’s worth building, whether that’s AI, simpler automation or a fix to the system they already have, then build the version that survives production.",{exact:true});
   assert.equal((await page.locator('h1').textContent()).replace(/\s+/g,' ').trim(),'AI that holds up with real customers.');
   assert.ok(await lead.isVisible(),'Approved supporting copy is visible');
   assert.ok(await proofCard.isVisible());
   assert.match(await proofCard.innerText(),/Choose what to build/);
   assert.equal(await proofCard.getAttribute('aria-label'),"A business challenge leads to choosing what to build: AI architecture, automation and orchestration, or business systems and integration, toward measurable business impact.");
   assert.match(await proofCard.innerText(),/Automation & Orchestration/);
   assert.match(await proofCard.innerText(),/Business Impact/i);
   assert.ok((await portrait.getAttribute('src')).endsWith('/img/profile/hero-portrait.webp'),'Original existing portrait only');
   assert.equal(await page.locator('[aria-label="Experience and areas of expertise"] > div').count(),4);
   assert.match(await page.locator('header section[aria-label="Introduction"]').innerText(),/Based in Karachi · working remotely/);
   assert.equal(await page.locator('#about article').count(),3);
   assert.match(await page.locator('#about h2').innerText(),/Architecture you can’t build is just a diagram/);
   assert.equal(await page.locator('#about img').count(),0,'Approved text-only About');
   assert.equal(await page.locator('#about figure').count(),0);
   assert.equal(await page.getByRole('navigation',{name:'Footer navigation'}).getByRole('link',{name:'Insights',exact:true}).count(),0,'Homepage footer omits the redundant Insights link; crawlability is verified separately');
   const heroCall=intro.getByRole('link',{name:'Book a free 30-minute call',exact:true});
   assert.ok(await heroCall.isVisible());
   const contactCall=page.locator('#contact').getByRole('link',{name:/Book a free 30-minute call/});
   assert.equal(await heroCall.getAttribute('href'),bookingUrl);
   assert.equal(await contactCall.getAttribute('href'),bookingUrl);
   assert.equal(await page.locator('#about article a').count(),0);
   assert.equal(await page.locator('#about').getByRole('link',{name:/Explore selected work/}).count(),1);
   assert.equal(await page.title(),'Uzair Khatri | AI Solutions Architect');
   const audit=intro.getByRole('link',{name:'See how I’ve solved similar problems',exact:true});
   assert.ok((await audit.getAttribute('href')).endsWith('/case-studies/'));
   const cardBox=await proofCard.boundingBox(), callBox=await heroCall.boundingBox(), auditBox=await audit.boundingBox();
   assert.ok(await portrait.isVisible());
   assert.ok(await portrait.evaluate(img=>img.complete&&img.naturalWidth>0));
   const source=await portrait.evaluate(img=>({path:new URL(img.currentSrc).pathname, rendered:img.getBoundingClientRect().width, dpr:devicePixelRatio}));
   if(width<=640){
     const assetWidth=Number(source.path.match(/hero-portrait-(320|640)\.webp$/)?.[1]);
     assert.ok(assetWidth>=Math.ceil(source.rendered*source.dpr),'Use enough image pixels for the rendered portrait at device DPR');
     assert.ok(portraitRequests.includes(source.path),'Browser loaded the selected mobile portrait');
     assert.ok(portraitRequests.every(path=>path.endsWith('/hero-portrait-320.webp')||path.endsWith('/hero-portrait-640.webp')),'No full-size portrait transfer on phones');
   } else {
     assert.ok(source.path.endsWith('/hero-portrait.webp'),'Desktop still paints the same portrait asset');
   }
   assert.ok(cardBox.width>0 && cardBox.height>0,'Diagram has visible geometry');
   assert.ok(callBox.y+callBox.height<=height && auditBox.y+auditBox.height<=height,'Both hero CTAs above fold');
   const leadBox=await lead.boundingBox(), visualBox=await visual.boundingBox();
   assert.ok(leadBox&&leadBox.height>0&&leadBox.x>=-2&&leadBox.x+leadBox.width<=width+2,'Supporting copy stays within viewport');
   if(width<=640) assert.ok(visualBox.y-(auditBox.y+auditBox.height)<64,'No unexplained gap between mobile CTAs and hero art');
   if(width<=1000) assert.ok(auditBox.y+auditBox.height<=cardBox.y+1,'Both CTAs above diagram');
   if(width<=640){
     const masthead=page.getByRole('navigation',{name:'Primary navigation'});
     const menuBox=await masthead.locator('summary').boundingBox();
     const taglineRight=await masthead.locator('a small').evaluate(el=>{
       const range=document.createRange();
       range.selectNodeContents(el);
       return Math.max(...Array.from(range.getClientRects(),rect=>rect.right));
     });
     assert.ok(menuBox && taglineRight<=menuBox.x-2,'Masthead tagline cannot overlap the mobile menu');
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
     const artUrl=artwork.match(/url\("?([^"\)]+)"?\)/)?.[1];
     assert.ok(artUrl,'Desktop dimensional artwork must be rendered');
     const svg=await page.request.get(artUrl);
     assert.ok(svg.ok());
     assert.match(await svg.text(),/>Choose what to build<\/text>/,'Desktop SVG uses the same decision label');
   }
   assert.deepEqual(await page.locator('#work [data-source="selected-work"] strong').allTextContents(),["Savyour","Enterprise workflows","AI search platform","ClassFlow","Production RAG","Production AI Readiness"]);
   assert.ok(await page.locator('#contact h2').evaluate(el=>getComputedStyle(el).fontFamily.includes('Bodoni Moda')));
   const geometry=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
   assert.ok(geometry.scroll<=geometry.width+2,'No horizontal overflow');
   const strip=page.getByLabel('Experience and areas of expertise');
   const fieldNote=page.getByRole('article',{name:'One sale could pay twice.'});
   const about=await page.locator('#about').boundingBox();
   if(width<=640){
     assert.equal(await strip.isVisible(),false,'Generic capability band is replaced on phones');
     assert.ok(await fieldNote.isVisible(),'Real Savyour proof appears on phones');
     const fieldBox=await fieldNote.boundingBox();
     const fieldLink=fieldNote.getByRole('link',{name:'Read the Savyour case study'});
     const linkBox=await fieldLink.boundingBox();
     const gap=fieldBox.y-(visualBox.y+visualBox.height);
     assert.ok(gap>=-2&&gap<=40,'Field note follows the hero with no large gap');
     assert.ok(fieldBox.height<=235,'Proof remains compact on phones');
     assert.ok(about.y>=fieldBox.y+fieldBox.height-2,'Proof precedes the About section');
     assert.ok(linkBox.height>=44 && linkBox.width>=200,'Case link has a large tap target');
     await fieldLink.click();
     await page.waitForURL(url=>url.pathname.endsWith('/work/savyour/'),{timeout:8000});
     assert.match(await page.locator('h1').innerText(),/Savyour/,'The field note opens the live case-study route');
     console.log('Savyour field note: '+label+' PASS '+JSON.stringify({top:Math.round(fieldBox.y),height:Math.round(fieldBox.height),gap:Math.round(gap)}));
     await page.goBack({waitUntil:'load'});
     // goBack can resolve on a transient history entry; wait for the real homepage document before touching it.
     await page.waitForURL(url=>url.pathname===homePath,{waitUntil:'load',timeout:8000});
     await page.evaluate(()=>window.scrollTo(0,0));
   } else {
     assert.equal(await fieldNote.isVisible(),false,'Existing desktop has no added proof panel');
     const stripBox=await strip.boundingBox();
     assert.ok(stripBox.y>=cardBox.y+cardBox.height-2,'Desktop credibility strip follows proof');
     assert.ok(about.y>=stripBox.y+stripBox.height-2,'About follows desktop credibility strip');
   }
   if(width===1440||width<=640){
     const nav=page.getByRole('navigation',{name:'Primary navigation'});
     const menu=nav.locator('details');
     if(width<=640) await menu.locator('summary').click();
     const navCall=nav.getByRole('link',{name:/Book a free call/}).filter({visible:true});
     assert.equal(await navCall.count(),1);
     assert.equal(await navCall.getAttribute('href'),bookingUrl);
     const ladderCall=page.locator('#services a[data-source="home_ladder"]').filter({hasText:'30-minute call'});
     assert.equal(await ladderCall.getAttribute('href'),bookingUrl);
     await assertBookingActivation(page,[navCall,heroCall,contactCall,ladderCall]);
     console.log('Direct booking activation: '+label+' PASS (navigation, hero, contact and ladder; modal control preserved)');
     await audit.click();
     await page.waitForURL(url=>url.pathname.endsWith('/case-studies/'),{timeout:8000});
     assert.ok(await page.locator('h1').isVisible(),'Selected work opens the case-studies page');
     await page.goBack({waitUntil:'load'});
     // goBack can resolve on a transient history entry; wait for the real homepage document before touching it.
     await page.waitForURL(url=>url.pathname===homePath,{waitUntil:'load',timeout:8000});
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
