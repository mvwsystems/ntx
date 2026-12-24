const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const { chromium } = require('playwright');

async function check(browser, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: width < 500,
    hasTouch: width < 500,
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const first = selector => page.locator(selector).first();
  const click = selector => first(selector).click();
  const visible = selector => first(selector).waitFor({ state: 'visible' });
  const hidden = selector => first(selector).waitFor({ state: 'hidden' });

  await page.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
  await visible('#ntx[data-model]');
  await click('#jump');
  await visible('#ntx[data-inspect=true]');
  assert.equal(await page.locator('.pin').count(), 8);
  for (let i = 1; i <= 8; i++) {
    await click(`.pin:nth-child(${i})`);
    await visible('#ntx[data-lock=true] #card');
    const title = await first('#card h2').textContent();
    assert.ok(title.trim());
    const label = await first('.shotlabel').textContent();
    await click('.gallery [data-direction="1"]');
    assert.notEqual(await first('.shotlabel').textContent(), label);
    // Avoid triggering a new hover preview when the card disappears.
    await page.mouse.move(1, 1);
    await page.keyboard.press('Escape');
    await visible('#ntx[data-lock=false]');
    await hidden('#card');
    console.log(width, title);
  }

  await click('[data-mode=flow]');
  for (let i = 0; i < 4; i++) {
    await click(`[data-step="${i}"]`);
    await visible(`[data-step="${i}"][aria-pressed=true]`);
  }
  await click('[data-mode=hardware]');
  await click('[data-at="1"]');
  await visible('[data-at="1"][aria-current]');
  await hidden('.pin');
  await click('[data-at="0"]');
  await visible('[data-at="0"][aria-current]');
  assert.deepEqual(errors, []);
  console.log('Passed', width, height);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });
  try {
    await check(browser, 1366, 800);
    await check(browser, 390, 844);
  } finally {
    await browser.close();
  }
})();
