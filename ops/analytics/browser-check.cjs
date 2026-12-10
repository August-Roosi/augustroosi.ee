// Run from a Tailscale device with Playwright available on NODE_PATH.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const origin = 'https://pisuhand.tail92e670.ts.net';
const collector = 'https://pisuhand.ee/site-metrics/api/send';
const userAgent = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36';

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const [port, website, event] of [
      [8443, '2d61f74f-12b8-4593-aa89-f095dd7d6e7a', 'open-project'],
      [10000, 'c60d90a3-7072-4c09-8a84-f55a2e31c299', 'open-card'],
    ]) {
      const context = await browser.newContext({ userAgent, viewport: { width: 1440, height: 1000 } });
      const page = await context.newPage();
      const sends = [];
      const failures = [];
      page.on('pageerror', error => failures.push(error.message));
      page.on('response', response => {
        if (response.url() === collector && response.status() !== 200) failures.push(`Collector HTTP ${response.status()}`);
      });
      page.on('request', request => {
        if (request.url() === collector) sends.push(request.postDataJSON());
      });
      await page.goto(`${origin}:${port}/?email=do-not-store@example.invalid#private-query`);
      await page.waitForFunction(() => window.umami, null, { timeout: 5000 });
      await page.waitForResponse(response => response.url() === collector && response.status() === 200, { timeout: 10000 }).catch(() => {
        assert(sends.length > 0, 'Initial pageview was not sent');
      });
      assert(sends.some(item => item.payload.website === website && !item.payload.name));
      if (port === 8443) {
        await page.getByRole('button', { name: 'Vaata projekti: Õtekse' }).click();
      } else {
        const card = page.locator('[data-card="otekse"]');
        const box = await card.boundingBox();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width / 2 + 40, box.y + box.height / 2 + 20, { steps: 5 });
        await page.mouse.up();
        await page.waitForTimeout(300);
        assert(!sends.some(item => item.payload.name === 'open-card'), 'Dragging must not count as opening a card');
        await card.click();
      }
      await page.locator('dialog[open]').waitFor();
      await page.waitForTimeout(700);
      assert(sends.some(item => item.payload.name === event), `${event} was not tracked`);
      assert(sends.every(item => !item.payload.url.includes('?') && !item.payload.url.includes('#')));
      assert.deepEqual(await context.cookies(), [], 'Analytics must not set cookies');
      assert.deepEqual(failures, []);
      console.log(`${port}: pageview, ${event}, correct prelive ID, sanitized URL and no cookies pass`);
      await context.close();
    }
    const context = await browser.newContext({ userAgent });
    await context.addInitScript(() => Object.defineProperty(navigator, 'doNotTrack', { get: () => '1' }));
    const page = await context.newPage();
    let requests = 0;
    page.on('request', request => { if (request.url() === collector) requests++; });
    await page.goto(`${origin}:8443/`);
    await page.waitForTimeout(1200);
    assert.equal(requests, 0, 'Do Not Track must stop analytics events');
    await context.close();
    console.log('Do Not Track is respected.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
