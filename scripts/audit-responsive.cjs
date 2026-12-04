// Run against the built static site or an explicitly selected public origin.
const { chromium } = require('playwright');
const fs = require('node:fs');
const origin = process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3000';
(async () => {
  const sitemap = await fetch(origin + '/sitemap.xml');
  if (!sitemap.ok) throw Error('Sitemap HTTP ' + sitemap.status);
  const paths = [...new Set([...((await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g))].map(m => new URL(m[1]).pathname))];
  if (!paths.length) throw Error('Empty sitemap');
  const browser = await chromium.launch();
  const results = [];
  fs.mkdirSync('responsive-results', { recursive: true });
  try {
    for (const width of [320,360,390,412,430,768,1024,1440]) {
      const page = await browser.newPage({ viewport: {width,height:900}, reducedMotion:'reduce' });
      for (const path of paths) {
        const response = await page.goto(origin + path, {waitUntil:'load',timeout:30000});
        await page.evaluate(async () => { await document.fonts.ready; for(const el of document.querySelectorAll('main > section')) el.style.contentVisibility='visible'; });
        const issues = await page.evaluate(() => {
          const w = document.documentElement.clientWidth;
          const out = [];
          if(document.documentElement.scrollWidth > w+2) out.push('Document overflow');
          for(const el of document.querySelectorAll('h1,h2,h3,p,a,button,input,textarea,select,table')) {
            const r=el.getBoundingClientRect(), s=getComputedStyle(el);
            if(!r.width || !r.height || s.visibility==='hidden' || el.closest('[aria-hidden="true"],[inert]')) continue;
            // Only exempt content inside a genuinely bounded, user-scrollable region.
            let contained = false;
            for(let p=el.parentElement;p && p!==document.body;p=p.parentElement) {
              const ps=getComputedStyle(p), pr=p.getBoundingClientRect();
              if(['auto','scroll'].includes(ps.overflowX) && p.scrollWidth>p.clientWidth+2 && pr.left>=-2 && pr.right<=w+2) { contained=true; break; }
            }
            if(!contained && (r.left < -2 || r.right > w+2)) out.push('Outside viewport: '+el.tagName+' '+(el.textContent||'').trim().slice(0,80));
            if(el.scrollWidth > el.clientWidth+3 && ['H1','H2','H3','P','BUTTON'].includes(el.tagName) && s.display!=='inline') out.push('Internal overflow: '+el.tagName+' '+(el.textContent||'').trim().slice(0,80));
          }
          return [...new Set(out)];
        });
        if(!response?.ok()) issues.push('HTTP '+response?.status());
        if (path === '/') {
          try {
            const art = page.locator('[data-studio-renderer]');
            if (await art.getAttribute('data-studio-renderer') !== 'static') issues.push('Static architecture illustration missing');
            const height = await page.evaluate(()=>document.documentElement.scrollHeight);
            if (height > (width<=640?5400:4200)) issues.push('Homepage height exceeds approved credibility layout budget: '+height);
            if(await page.locator('#about article').count()!==3) issues.push('Professional journey missing');
            for (const anchor of ['services','work','about','experience','capabilities','contact','contact-card']) {
              if (await page.locator('#'+anchor).count() !== 1) issues.push('Missing or duplicate anchor: '+anchor);
            }
            if (width <= 1060) {
              const menu = page.locator('header nav details');
              await menu.locator('summary').click();
              if (!(await menu.getByRole('link',{name:'Problem Library',exact:true}).isVisible())) issues.push('Mobile menu failed');
              await menu.locator('summary').click();
            }
            await page.evaluate(()=>window.scrollTo(0,0));
          } catch (error) { issues.push('Studio interaction: '+error.message); }
        }
        if (path === '/audit/' && (width===390 || width===1440)) {
          try {
            const heading = page.getByRole('heading',{level:1,name:/What will break\s*when this goes live\?/});
            const headingBox = await heading.boundingBox();
            if (!headingBox || headingBox.y >= 900) issues.push('Audit buyer headline must be on the first screen');
            const hero = page.locator('main > section').first();
            if (!/\$250 Pre-Mortem examines one agreed technical problem/.test(await hero.innerText())) issues.push('Audit hero missing fixed price or one-problem scope');
            const pricing = page.locator('#pricing-tiers');
            const paid = pricing.locator('article').filter({has:page.getByRole('heading',{name:'Production Architecture Pre-Mortem',exact:true})});
            if ((await paid.locator('[class*="tierPriceSub"]').textContent()).trim()!=='flat fee') issues.push('Paid audit badge should not promise unconditional turnaround');
            if (!/Delivered within 48 hours after scope acceptance, receipt of complete materials & confirmed availability/.test(await paid.innerText())) issues.push('Conditional turnaround disclosure missing');
            const ordered = await page.evaluate(() => {
              const pricing = document.querySelector('#pricing-tiers');
              const recruiter = document.querySelector('[data-source="audit_recruiter_banner"]');
              return Boolean(pricing && recruiter && pricing.compareDocumentPosition(recruiter) & Node.DOCUMENT_POSITION_FOLLOWING);
            });
            if (!ordered || await page.locator('[data-source="audit_recruiter_banner"]').count()!==3) issues.push('Recruiter access should follow buyer pricing');
            await hero.getByRole('link',{name:'See the $250 Pre-Mortem scope',exact:true}).click();
            await page.waitForURL(url=>url.hash==='#pricing-tiers',{timeout:5000});
            await paid.getByRole('link',{name:/Request Architecture Pre-Mortem/}).click();
            await page.waitForURL(url=>url.hash==='#request-audit',{timeout:5000});
            if (!(await page.locator('#request-audit form').isVisible())) issues.push('Paid audit request form must remain accessible');
            await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
            if (!issues.length) console.log('Audit buyer offer and CTA journey: '+width+'px PASS');
          } catch(error) { issues.push('Audit buyer journey: '+error.message); }
        }
        if (['/services/ai-systems/','/case-studies/','/library/','/work/production-rag/'].includes(path)) {
          try {
            const nav = page.getByRole('navigation',{name:'Section navigation',exact:true});
            if (width <= 1060) {
              const menu = nav.locator('details');
              await menu.locator('summary').click();
              for (const name of ['Services','Case studies','Problem Library','Book a call']) {
                if (!(await menu.getByRole('link',{name}).first().isVisible())) issues.push('Internal mobile navigation missing: '+name);
              }
              await menu.locator('summary').click();
            } else {
              if (!(await nav.getByRole('link',{name:'Problem Library',exact:true}).first().isVisible())) issues.push('Internal desktop navigation missing library');
            }
            await page.evaluate(()=>window.scrollTo(0,0));
          } catch (error) { issues.push('Editorial navigation: '+error.message); }
        }
        results.push({path,width,issues});
        await page.screenshot({path:'responsive-results/'+width+'-'+(path.replace(/[^a-z0-9]+/gi,'-')||'home')+'.png',fullPage:true,animations:'disabled'});
      }
      await page.close();
    }
  } finally { await browser.close(); fs.writeFileSync('responsive-results/report.json',JSON.stringify(results,null,2)); }
  for(const result of results.filter(r=>r.issues.length)) console.log(JSON.stringify(result));
  console.log(JSON.stringify({pages:paths.length,checks:results.length,flagged:results.filter(r=>r.issues.length).length}));
  if(results.some(r=>r.issues.length)) process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
