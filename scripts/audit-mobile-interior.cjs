// Run against a served static export: AUDIT_ORIGIN=http://127.0.0.1:3000 node scripts/audit-mobile-interior.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

const origin = process.env.AUDIT_ORIGIN || 'http://127.0.0.1:3000';
const captures = process.env.MOBILE_INTERIOR_CAPTURES;
const featured = [
  ['/case-studies/', 'Jump to selected work', '/work/production-rag/', 'View the Production RAG case study'],
  ['/services/ai-systems/', 'Jump to engagement options', '/services/ai-audit/', 'Book a free 30-minute call'],
  ['/services/ai-agents/', 'Jump to agent deliverables'],
  ['/services/saas-architecture/', 'Jump to infrastructure capabilities'],
  ['/services/ai-audit/', 'Jump to diagnostic scope'],
];
const widths = [320, 375, 390, 430, 1440];
const layout = (width) => ({ viewport: { width, height: width === 1440 ? 900 : 844 }, deviceScaleFactor: width === 1440 ? 1 : 2, reducedMotion: 'reduce' });
const pathname = (url) => new URL(url).pathname;
const position = (element) => element.evaluate((el) => Math.round(el.getBoundingClientRect().top + window.scrollY));
async function noOverflow(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Document must not overflow on the horizontal axis');
}
async function capture(page, width, path, state) {
  if (!captures || ![390, 1440].includes(width)) return;
  fs.mkdirSync(captures, { recursive: true });
  await page.screenshot({ path: `${captures}/${width}${path.replaceAll('/', '-')}${state}.png` });
}
async function listed(page, width, [path, jumpName, cardUrl, primary]) {
  await page.goto(origin + path + '?analytics=off', { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await noOverflow(page);
  const header = page.locator('main > header');
  const jump = header.getByRole('link', { name: jumpName });
  const heading = page.locator('#featured-list');
  const first = page.locator('section').filter({ has: heading }).getByRole('heading', { level: 3 }).first();
  assert.ok(await first.isVisible(), 'First option remains available');
  if (width < 641) {
    const firstY = await position(first);
    const budget = { '/case-studies/': 960, '/services/ai-systems/': 1120 }[path];
    if (budget) assert.ok(firstY < budget, `${path} first option starts too late at y=${firstY}`);
    assert.ok((await jump.boundingBox()).height >= 44, 'Shortcut is a practical touch target');
    await capture(page, width, path, 'top');
    await jump.click();
    assert.equal(new URL(page.url()).hash, '#featured-list');
    await page.waitForFunction(() => {
      const target = document.getElementById('featured-list');
      const box = target.getBoundingClientRect();
      return box.top >= 0 && box.bottom < innerHeight / 2;
    });
    if (cardUrl) {
      const cardLink = page.locator('section').filter({ has: heading }).getByRole('link').filter({ visible: true }).first();
      assert.ok((await cardLink.boundingBox()).height >= 44, 'First offer link remains tappable');
      await capture(page, width, path, 'list');
      await cardLink.click();
      assert.equal(pathname(page.url()), cardUrl);
    }
    console.log(path, width, 'first listed option y=', firstY);
  } else {
    assert.equal(await jump.isVisible(), false, 'No mobile shortcut on desktop');
    await capture(page, width, path, 'top');
    if (primary) {
      const front = header.getByRole('link', { name: primary });
      assert.equal(await front.count(), 1);
      if (path === '/case-studies/') {
        await front.click();
        assert.equal(pathname(page.url()), '/work/production-rag/');
      } else {
        assert.equal(await front.getAttribute('href'), 'https://calendly.com/uz-khatri/30min');
      }
    }
  }
}
async function rag(page, width) {
  const path = '/work/production-rag/';
  const desktopArt = (url) => url.endsWith('/img/rag/reference-architecture.svg');
  const requests = [];
  page.on('request', (req) => { if (desktopArt(req.url())) requests.push(req.url()); });
  await page.goto(origin + path + '?analytics=off', { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await noOverflow(page);
  const figure = page.locator('figure').filter({ hasText: 'How the reference handles a question' });
  const summary = page.getByRole('region', { name: '30-second summary' });
  const diagram = page.getByRole('img', { name: 'Production RAG reference architecture', includeHidden: true });
  if (width < 641) {
    assert.ok(await figure.isVisible());
    assert.ok((await position(summary)) < (await position(figure)), 'Executive summary precedes the phone diagram');
    assert.deepEqual(await figure.locator('li strong').allTextContents(), ['Retrieve', 'Rerank', 'Answer or abstain']);
    assert.ok(await figure.locator('li span').evaluateAll(els => els.every(el => parseFloat(getComputedStyle(el).fontSize) >= 14)));
    assert.equal(await diagram.isVisible(), false);
    assert.deepEqual(requests, [], 'Phone must not request the desktop SVG');
    await capture(page, width, path, 'top');
    await figure.scrollIntoViewIfNeeded();
    await capture(page, width, path, 'flow');
    await summary.getByRole('link', { name: 'For engineers: jump to the architecture detail' }).click();
    assert.equal(new URL(page.url()).hash, '#engineering');
    await page.waitForFunction(() => {
      const box = document.getElementById('engineering').getBoundingClientRect();
      return box.top >= 0 && box.top < innerHeight / 2;
    });
  } else {
    assert.equal(await figure.isVisible(), false);
    assert.ok(await diagram.isVisible(), 'Desktop retains its artwork');
    assert.ok(requests.length > 0, 'Desktop still requests original graphic');
    assert.ok(await diagram.evaluate((img) => img.complete && img.naturalWidth > 0), 'Desktop graphic must decode');
    await capture(page, width, path, 'top');
  }
}

(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROME_EXECUTABLE ? { executablePath: process.env.CHROME_EXECUTABLE } : {}),
  });
  try {
    for (const width of widths) {
      const page = await browser.newPage(layout(width));
      try {
        for (const route of featured) await listed(page, width, route);
        await rag(page, width);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
  console.log('Mobile interior layouts, navigation, and asset selection passed.');
})().catch((error) => { console.error(error); process.exitCode = 1; });
