// Exercise the buyer's original link before the general audit forces every
// section visible. No forms are filled or submitted by these checks.
const assert = require('node:assert/strict');
const paid = 'Production Architecture Pre-Mortem ($250 Flat)';
const custom = 'Implementation & Advisory (Custom Quote)';

async function expectRequestInViewport(page, expectedTier) {
  await page.waitForURL(url => url.hash === '#request-audit', { timeout: 5000 });
  await page.waitForFunction(() => {
    const destination = document.getElementById('request-audit');
    const heading = destination?.querySelector('h2');
    const firstInput = destination?.querySelector('form input[name="name"]');
    if (!heading || !firstInput) return false;
    return [heading, firstInput].every(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight;
    });
  }, null, { timeout: 6000 });
  const request = page.locator('#request-audit');
  assert.equal(await request.locator('select[name="engagementType"]').inputValue(), expectedTier);
}

async function verifyAuditRequestAnchor(browser, origin) {
  for (const [width, height] of [[320, 740], [390, 844]]) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });
    try {
      await page.goto(origin + '/audit/?analytics=off', { waitUntil: 'domcontentloaded' });
      const topRequest = page.getByRole('link', { name: /request a \$250 pre.mortem/i }).first();
      assert.equal(await topRequest.getAttribute('href'), '#request-audit', 'Keep native fragment fallback');
      await topRequest.click();
      await expectRequestInViewport(page, paid);

      // Exercise both existing React selections after the page has loaded.
      await page.waitForLoadState('load');
      if (width === 390) {
        const tiers = page.locator('#pricing-tiers');
        await tiers.locator('a[href="#request-audit"]').last().click();
        await expectRequestInViewport(page, custom);
        await topRequest.click();
        await expectRequestInViewport(page, paid);
      }
      console.log('Audit request form in viewport: ' + width + 'px PASS');
    } finally {
      await page.close();
    }
  }
  const fallback = await browser.newPage({
    viewport: { width: 320, height: 740 },
    isMobile: true,
    hasTouch: true,
    javaScriptEnabled: false,
  });
  try {
    await fallback.goto(origin + '/audit/?analytics=off', { waitUntil: 'domcontentloaded' });
    await fallback.getByRole('link', { name: /request a \$250 pre.mortem/i }).first().click();
    await expectRequestInViewport(fallback, paid);
    console.log('Audit request native fragment with JavaScript disabled: 320px PASS');
  } finally {
    await fallback.close();
  }
}
module.exports = { verifyAuditRequestAnchor };
