// Verify the published case-to-form path against a served static export.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');
const origin = (process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3000').replace(/\/$/, '');
const previews = process.env.CASE_INQUIRY_CAPTURES;
const routes = [
  ['/work/savyour/', 'Could one retry pay a customer twice?'],
  ['/work/production-rag/', 'Does your AI cite the right source but give the wrong answer?'],
];
const widths = [[320,740], [390,844], [1440,900]];
const paid = 'Production Architecture Pre-Mortem ($250 Flat)';

async function verify(browser, [width, height], [path, cue]) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce', hasTouch: width < 640 });
  const unexpectedWrites = [];
  try {
    // Keep the journey strictly read-only, even against the public URL.
    await page.addInitScript(() => { localStorage.setItem('portfolio-analytics-disabled', 'true'); });
    await page.route('**/*', (route) => {
      if (/^(GET|HEAD)$/i.test(route.request().method())) return route.continue();
      unexpectedWrites.push(route.request().method());
      return route.abort();
    });
    const response = await page.goto(origin + path, { waitUntil: 'load' });
    assert.equal(response.status(), 200);
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const summary = page.getByRole('region', { name: '30-second summary' });
    const inquiry = summary.getByRole('link', { name: /Request a \$250 Pre-Mortem/ });
    assert.equal(await inquiry.count(), 1);
    assert.equal(await inquiry.getAttribute('href'), '/audit/#request-audit');
    assert.ok((await inquiry.boundingBox()).height >= 44, 'The contextual CTA is a practical touch target');
    assert.equal((await inquiry.innerText()).replace(/\s+/g, ' ').trim(), cue + ' Request a $250 Pre-Mortem →');
    assert.equal(await inquiry.evaluate((link) => link.previousElementSibling?.querySelectorAll('p').length), 3, 'Inquiry is immediately after the summary grid');
    const engineer = summary.getByRole('link', { name: /For engineers: jump to the architecture detail/ });
    await engineer.click();
    assert.equal(new URL(page.url()).hash, '#engineering');
    await page.waitForFunction(() => {
      const rect = document.getElementById('engineering')?.getBoundingClientRect();
      return rect && rect.top >= 0 && rect.top < innerHeight / 2;
    });
    assert.ok(await page.getByRole('region', { name: 'Architecture Review & Pre-Mortem' }).getByRole('link', { name: /Explore \$250/ }).isVisible(), 'Original bottom offer still exists');
    if (previews && width === 390) {
      fs.mkdirSync(previews, { recursive: true });
      await inquiry.scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${previews}/${path.split('/')[2]}-summary-inquiry.png` });
    }
    // This is the first audit-page visit in this context; one activation is enough.
    await (width < 640 ? inquiry.tap() : inquiry.click());
    await page.waitForURL(origin + '/audit/#request-audit');
    await page.waitForLoadState('load');
    await page.evaluate(() => document.fonts.ready);
    const form = page.locator('#request-audit');
    const heading = form.getByRole('heading', { name: 'Request Your Architecture Review', exact: true });
    const firstInput = form.locator('input[name="name"]');
    const tier = form.locator('select[name="engagementType"]');
    assert.ok(await heading.isVisible() && await firstInput.isVisible() && await firstInput.isEnabled());
    const title = await heading.boundingBox();
    const input = await firstInput.boundingBox();
    assert.ok(title.y >= 0 && title.y + title.height <= height, 'Form heading is on-screen after the first activation');
    assert.ok(input.y >= 0 && input.y + input.height <= height, 'Whole first real input is on-screen without more scrolling');
    assert.equal(await tier.inputValue(), paid);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(unexpectedWrites, [], 'No submission or booking writes');
    if (previews && width === 390) await page.screenshot({ path: `${previews}/${path.split('/')[2]}-form-arrival.png` });
    console.log(path, width, 'first input bottom:', Math.round(input.y + input.height), 'tier:', await tier.inputValue());
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch(process.env.CHROME_EXECUTABLE ? { executablePath: process.env.CHROME_EXECUTABLE } : {});
  try {
    for (const width of widths) for (const path of routes) await verify(browser, width, path);
  } finally {
    await browser.close();
  }
  console.log('All six direct case-to-form journeys passed.');
})().catch((error) => { console.error(error); process.exitCode = 1; });
