// Run against the built static site or an explicitly selected public origin.
const { chromium } = require('playwright');
const fs = require('node:fs');
const { verifyAuditRequestAnchor } = require('./audit-request-anchor.cjs');
const { verifyAuditReviewForm } = require('./audit-review-form.cjs');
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
    await verifyAuditRequestAnchor(browser, origin);
    if (['127.0.0.1', 'localhost', '[::1]'].includes(new URL(origin).hostname)) await verifyAuditReviewForm(browser, origin);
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
            if (await art.getAttribute('data-studio-renderer') !== 'agentic-system') issues.push('Agentic system missing');
            const portrait=art.locator('img');
            if (!(await portrait.isVisible()) || !(await portrait.evaluate(img=>img.complete && img.naturalWidth>0))) issues.push('Hero portrait missing or unloaded');
            const diagram=art.getByRole('figure');
            const diagramCopy=await diagram.innerText();
            // The editorial phone styling renders the impact label uppercase.
            if (!(await diagram.isVisible()) || !/Choose what to build/.test(diagramCopy) || !/Business Impact/i.test(diagramCopy)) issues.push('Architecture diagram missing');
            if (!(await page.getByRole('link',{name:'See how I’ve solved similar problems',exact:true}).isVisible())) issues.push('Selected work CTA missing');
            const height = await page.evaluate(()=>document.documentElement.scrollHeight);
            if (height > (width<=640?5400:4200)) issues.push('Homepage height exceeds approved credibility layout budget: '+height);
            if(await page.locator('#about article').count()!==3) issues.push('Professional journey missing');
            for (const anchor of ['services','work','about','experience','capabilities','contact','contact-card']) {
              if (await page.locator('#'+anchor).count() !== 1) issues.push('Missing or duplicate anchor: '+anchor);
            }
            const nav=page.getByRole('navigation',{name:'Primary navigation',exact:true});
            const menu=nav.locator('details');
            if(await menu.isVisible()) await menu.locator('summary').click();
            const expected=['Home','About','Work','Services','Insights',...(await menu.isVisible()?['CV']:[]),'Discuss Your Challenge'];
            const actual=await nav.locator('a:visible').evaluateAll(els=>els.slice(1).map(el=>el.textContent.trim().replace(/\s*[↗→]\s*$/,'')));
            if(JSON.stringify(actual)!==JSON.stringify(expected)) issues.push('Homepage menu order: '+JSON.stringify(actual));
            if(await menu.isVisible()) await menu.locator('summary').click();
            await page.evaluate(()=>window.scrollTo(0,0));
          } catch (error) { issues.push('Studio interaction: '+error.message); }
        }
        if (path === '/audit/' && (width===390 || width===1440)) {
          try {
            const heading = page.getByRole('heading',{level:1,name:/Know what will break\s*before you build it\./});
            const headingBox = await heading.boundingBox();
            if (!headingBox || headingBox.y >= 900) issues.push('Audit buyer headline must be on the first screen');
            const hero = page.locator('main > section').first();
            if (!/one AI or architecture problem/.test(await hero.innerText()) || !/Fixed \$250/.test(await hero.innerText())) issues.push('Audit hero missing fixed price or one-problem scope');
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
            const sectionOrder = await page.evaluate(()=>['obituary','failure-examples','readiness-tool','sample-report','pricing-tiers','request-audit'].map(id=>document.getElementById(id)?.getBoundingClientRect().top));
            if(sectionOrder.some((v,i)=>v==null||(i>0&&v<=sectionOrder[i-1]))) issues.push('Audit section order incorrect');
            if(await page.locator('#sample-console, a[href="#sample-console"]').count()!==0) issues.push('Removed audit sample console or stale link remains');
            const obituary=page.locator('#obituary');
            await obituary.locator('select').nth(0).selectOption('ai');
            await obituary.locator('select').nth(1).selectOption('unknown');
            await obituary.locator('select').nth(2).selectOption('critical');
            await obituary.getByRole('button',{name:/Write my project obituary/}).click();
            if(!/Possible cause of failure/.test(await obituary.innerText()) || !/human review/.test(await obituary.innerText())) issues.push('Obituary missing deterministic result or risk boundary');
            if(!(await obituary.getByRole('link',{name:'Read the relevant framework'}).getAttribute('href')).endsWith('/evaluating-ai-prototype-production-readiness/')) issues.push('Obituary framework link incorrect');
            if(await page.locator('#failure-examples article').count()!==5) issues.push('Missing failure examples');
            if((await page.locator('#readiness-tool pre').innerText()).trim() !== 'git clone https://github.com/uzairkhatri/production-ai-readiness\ncd production-ai-readiness\npython -m pip install -e .\nproduction-ai-readiness audit examples/sample-ai-app') issues.push('CLI quick start mismatch');
            await pricing.locator('a[href="#request-audit"]').last().click();
            if(await page.locator('#request-audit select[name="engagementType"]').inputValue()!=='Implementation & Advisory (Custom Quote)') issues.push('Custom pricing CTA did not preselect implementation');
            await obituary.getByRole('link',{name:'Request a $250 Pre-Mortem',exact:true}).click();
            await page.waitForURL(url=>url.hash==='#request-audit',{timeout:5000});
            if(await page.locator('#request-audit select[name="engagementType"]').inputValue()!=='Production Architecture Pre-Mortem ($250 Flat)') issues.push('Obituary CTA did not preselect paid review');
            await pricing.locator('a[href="#request-audit"]').last().click();
            if(await page.locator('#request-audit select[name="engagementType"]').inputValue()!=='Implementation & Advisory (Custom Quote)') issues.push('Custom pricing CTA did not preselect implementation');
            await hero.getByRole('link',{name:/Request a \$250 Pre-Mortem/}).click();
            await page.waitForURL(url=>url.hash==='#request-audit',{timeout:5000});
            if (!(await page.locator('#request-audit form').isVisible())) issues.push('Paid audit request form must remain accessible');
            if(await page.locator('#request-audit select[name="engagementType"]').inputValue()!=='Production Architecture Pre-Mortem ($250 Flat)') issues.push('Hero CTA did not preselect paid review');
            await page.screenshot({path:'responsive-results/'+width+'-audit-obituary-result.png',fullPage:true,animations:'disabled'});
            await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
            if (!issues.length) console.log('Audit buyer offer and CTA journey: '+width+'px PASS');
          } catch(error) { issues.push('Audit buyer journey: '+error.message); }
        }
        if (width <= 430 && ['/work/savyour/','/work/classflow/','/work/wellows/','/work/efu-life/'].includes(path)) {
          const diagramIssues = await page.evaluate(() => {
            const figure = Array.from(document.querySelectorAll('figure')).find(el => el.querySelector('figcaption')?.textContent.trim() === 'System Architecture Blueprint');
            if (!figure) return ['Architecture blueprint missing'];
            const caption=figure.querySelector('figcaption'), header=figure.querySelector('header'), brand=header?.querySelector('strong');
            if (!header || !brand) return ['Architecture header missing'];
            const c=caption.getBoundingClientRect(), h=header.getBoundingClientRect();
            const errors=[];
            if(c.bottom > h.top + 1) errors.push('Architecture caption overlaps header');
            for(const el of [brand, header.querySelector('small'), figure.querySelector('[class*="toolbar"] > strong')].filter(Boolean)){
              if(el.scrollWidth>el.clientWidth+2 || getComputedStyle(el).whiteSpace==='nowrap') errors.push('Truncated mobile blueprint text: '+el.textContent);
            }
            return errors;
          });
          issues.push(...diagramIssues);
        }
        if (path === '/work/production-rag/' && (width===390 || width===1440)) {
          if(await page.locator('section[aria-labelledby="rag-risks"] article').count()!==5) issues.push('RAG risk cards missing');
          if(!/not independently held-out benchmarks/.test(await page.locator('body').innerText())) issues.push('RAG evidence limits missing');
        }
        if (['/services/ai-systems/','/case-studies/','/library/','/work/production-rag/'].includes(path)) {
          try {
            const nav = page.getByRole('navigation',{name:'Section navigation',exact:true});
            const menu=nav.locator('details');
            if(width<=1180) await menu.locator('summary').click();
            const expected=['Services','Case Studies','Problem Library','$250 Pre-Mortem','About'];
            const actual=await nav.locator('a:visible').evaluateAll(els=>els.slice(1).map(el=>el.textContent.trim().replace(/\s*[↗→]\s*$/,'')));
            if(JSON.stringify(actual.slice(0,5))!==JSON.stringify(expected)||JSON.stringify(actual.slice(-2))!==JSON.stringify(['CV','Book a call'])) issues.push('Internal navigation order: '+JSON.stringify(actual));
            if(width<=1180) await menu.locator('summary').click();
            await page.evaluate(()=>window.scrollTo(0,0));
          } catch (error) { issues.push('Editorial navigation: '+error.message); }
        }
        if (['/services/ai-systems/','/case-studies/','/library/','/insights/'].includes(path)) {
          const headingFont = await page.locator('h1').first().evaluate(el=>getComputedStyle(el).fontFamily);
          if(!headingFont.includes('Bodoni Moda')) issues.push('Editorial brand heading font mismatch');
          const nav = page.getByRole('navigation',{name:'Section navigation',exact:true});
          if(await nav.evaluate(el=>getComputedStyle(el).backgroundColor)!=='rgb(17, 19, 21)') issues.push('Editorial brand navigation palette mismatch');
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
