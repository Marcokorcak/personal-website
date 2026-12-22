import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

export async function checkPortfolio(page, url) {
  await mkdir('.sites-runtime/qa', { recursive: true });
  const failures = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('response', response => { if (response.status() >= 400) failures.push(response.url()); });
  for (const width of [1440, 768, 400, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal((await page.goto(url)).status(), 200);
    await page.getByRole('heading', { name: 'Hi, I’m Marco.' }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (width <= 400) {
      const links = page.getByRole('navigation').getByRole('link');
      assert.equal(await links.count(), 5);
      const rows = await links.evaluateAll(items => items.map(item => item.offsetTop));
      assert.equal(new Set(rows).size, 1);
      assert.ok(await page.getByRole('link', { name: 'View résumé' }).isVisible());
    }
    for (const link of await page.locator('a[href^="#"]').all()) {
      assert.equal(await page.locator(await link.getAttribute('href')).count(), 1);
    }
    await page.getByRole('navigation').getByText('Work', { exact: true }).click();
    const disclosure = page.locator('details').first();
    await disclosure.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert.equal(await disclosure.evaluate(element => element.open), true);
    await page.keyboard.press('Enter');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: '.sites-runtime/qa/portfolio-' + width + '.png' });
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const name of ['Contact', 'Work', 'Projects', 'Experience', 'Home']) {
    const link = page.getByRole('navigation').getByRole('link', { name, exact: true });
    await link.click();
    await page.waitForFunction(id => document.querySelector('nav a[aria-current="location"]')?.getAttribute('href') === '#' + id, name.toLowerCase());
  }
  const resume = await page.getByText('View résumé', { exact: true }).getAttribute('href');
  const pdf = await page.request.get(new URL(resume, url).href);
  assert.equal(pdf.status(), 200);
  assert.equal((await pdf.body()).subarray(0, 5).toString(), '%PDF-');
  assert.equal(await page.locator('#work article').count(), 5);
  assert.equal(await page.locator('#projects article').count(), 3);
  const player = page.getByLabel('Pac-Man Remastered gameplay recording');
  assert.equal(await player.evaluate(video => video.paused), true);
  await player.evaluate(async video => {
    await video.play();
    video.pause();
  });
  assert.ok(await player.evaluate(video => video.videoWidth > 0 && video.duration > 0));
  assert.deepEqual(failures, []);
  console.log('Verified five viewport widths, section links, keyboard disclosures, project listings, and résumé PDF.');
}