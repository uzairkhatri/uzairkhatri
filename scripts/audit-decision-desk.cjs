// Exercise the actual diagnostic UI in both mobile and desktop layouts.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3000';
(async () => {
  const browser = await chromium.launch();
  fs.mkdirSync('responsive-results', {recursive:true});
  try {
    for (const width of [320,390,1440]) {
      const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      await page.goto(origin+'/library/?analytics=off#diagnostic',{waitUntil:'load'});
      const desk = page.locator('#diagnostic');
      const next = desk.getByRole('button',{name:'Continue'});
      assert.equal(await next.isDisabled(),true);
      await desk.getByRole('radio').first().check();
      await next.click();
      await desk.getByRole('radio',{name:/Observations and complaints/}).check();
      await desk.getByRole('button',{name:'Back'}).click();
      assert.equal(await desk.getByRole('radio').first().isChecked(),true);
      await next.click();
      assert.equal(await desk.getByRole('radio',{name:/Observations and complaints/}).isChecked(),true);
      await next.click();
      await desk.getByRole('radio',{name:/Consequential failure/}).check();
      await desk.getByRole('button',{name:'Show my decision brief'}).click();
      const brief = desk.getByRole('region',{name:'Your decision brief'});
      await brief.waitFor({state:'visible'});
      assert.match(await brief.innerText(),/human review/i);
      assert.match(await brief.innerText(),/baseline/i);
      assert.equal(await brief.getByRole('link',{name:/Discuss this problem/}).getAttribute('href'),'/#contact-card');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),true);
      await page.screenshot({path:'responsive-results/decision-brief-'+width+'.png',fullPage:true,animations:'disabled'});
      await brief.getByRole('button',{name:'Start over'}).click();
      assert.equal(await next.isDisabled(),true);
      assert.equal(await desk.getByRole('radio').first().isChecked(),false);
      console.log('Decision Desk flow: '+width+'px PASS');
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
