// Runs only against the local static export. No actual API or external service is called.
const assert = require('node:assert/strict');
const paid = 'Production Architecture Pre-Mortem ($250 Flat)';
const custom = 'Implementation & Advisory (Custom Quote)';
const validDescription = 'The same customer approval gets routed to two teams.';

async function verifyAuditReviewForm(browser, origin) {
  const base = new URL(origin);
  assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname), 'Mock submission QA requires a local origin');
  for (const [width, height] of [[320, 740], [390, 844], [1440, 900]]) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: width < 641, hasTouch: width < 641 });
    const page = await context.newPage();
    const posts = [];
    let releaseLast;
    let submitLast = new Promise(resolve => { releaseLast = resolve; });
    try {
      await context.route('**/*', async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin !== base.origin) return route.abort();
        if (url.pathname === '/api/audit' && request.method() === 'POST') {
          posts.push(request.postDataJSON());
          if (posts.length === 1) return route.fulfill({ status: 400, json: { error: 'Mock validation: please review the request.' } });
          await submitLast;
          return route.fulfill({ status: 200, json: { success: true, dispatched: true, referenceId: 'AUD-MOCK-ONLY' } });
        }
        return /^(GET|HEAD)$/.test(request.method()) ? route.continue() : route.abort();
      });
      await page.goto(origin + '/audit/?analytics=off#request-audit', { waitUntil: 'load' });
      const form = page.locator('#request-audit form');
      assert.deepEqual(await form.locator('[required]').evaluateAll(els => els.map(e => e.name)), ['name', 'email', 'description']);
      const disclosure = form.locator('details');
      const summary = disclosure.locator('summary');
      assert.ok(!(await disclosure.evaluate(el => el.open)), 'Optional context starts collapsed');
      assert.ok(await form.getByText('Sending this form is a request only. No payment is taken.').isVisible());
      const name = form.getByRole('textbox', { name: 'Your name', exact: true });
      const email = form.getByRole('textbox', { name: 'Email', exact: true });
      const problem = form.getByRole('textbox', { name: 'What keeps going wrong in your business?', exact: true });
      const send = form.getByRole('button', { name: /Send review request/ });
      const tier = form.locator('select[name="engagementType"]');
      assert.equal(await tier.inputValue(), paid);
      assert.ok(await form.getByText('$250 Pre-Mortem', { exact: true }).isVisible());
      if (width < 641) {
        for (const control of [name, email, problem, summary, send]) assert.ok((await control.boundingBox()).height >= 44, 'Core control is at least 44px tall');
        for (const field of [name, email, problem]) assert.ok(await field.evaluate(e => parseFloat(getComputedStyle(e).fontSize) >= 16));
      }

      await send.click();
      assert.equal(posts.length, 0, 'Empty browser validation never sends');
      await name.fill('Website QA');
      await email.fill('invalid-address');
      await problem.fill(validDescription);
      await send.click();
      assert.equal(posts.length, 0, 'Email validation never sends an invalid address');
      await email.fill('audit-qa@example.test');
      await problem.fill('   ');
      await send.click();
      await form.getByRole('alert').filter({ hasText: 'tell me what keeps going wrong' }).waitFor();
      assert.equal(posts.length, 0, 'Whitespace is not a real description');
      await problem.fill(validDescription);
      await send.click();
      await form.getByRole('alert').filter({ hasText: 'Mock validation: please review the request.' }).waitFor();
      assert.equal(posts.length, 1);
      assert.equal(posts[0].bottleneck, paid, 'No offer choice is needed to submit a paid review request');
      assert.equal(posts[0].company, '');
      assert.equal(posts[0].stage, 'Not provided');
      assert.equal(posts[0].stack, '');
      assert.ok(posts[0].message.endsWith(validDescription) && Object.hasOwn(posts[0], 'attribution'));

      if (width === 390) {
        await page.locator('#pricing-tiers a[href="#request-audit"]').last().click();
        assert.equal(await tier.inputValue(), custom);
        assert.equal(await form.locator('p[aria-live="polite"] strong').textContent(), custom);
        await summary.focus();
        await summary.press('Enter');
        assert.ok(await disclosure.evaluate(el => el.open), 'Native keyboard activation opens details');
        await form.getByLabel('Company or product website').fill('sample.example.test');
        await form.getByLabel('Current stage').selectOption('Prototype / MVP');
        await form.getByRole('button', { name: /Python/ }).click();
        await summary.click();
        assert.ok(!(await disclosure.evaluate(el => el.open)));
      }

      await send.click();
      await form.getByRole('button', { name: 'Submitting…' }).waitFor();
      assert.ok(await form.getByRole('button', { name: 'Submitting…' }).isDisabled());
      await form.dispatchEvent('submit', { bubbles: true, cancelable: true });
      releaseLast();
      await page.getByText('Reference: AUD-MOCK-ONLY.', { exact: false }).waitFor();
      assert.equal(posts.length, 2, 'A simultaneous retry cannot dispatch a second duplicate');
      if (width === 390) {
        assert.equal(posts[1].bottleneck, custom);
        assert.equal(posts[1].company, 'sample.example.test');
        assert.equal(posts[1].stage, 'Prototype / MVP');
        assert.match(posts[1].stack, /Python/);
      }
      console.log('Audit review form (mock only): ' + width + 'px PASS');
    } finally {
      releaseLast();
      await context.close();
    }
  }
}

module.exports = { verifyAuditReviewForm };
