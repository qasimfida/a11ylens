import { expect, test } from '@playwright/test';
import { loadSite } from './helpers';

test('five hero layers converge behind the centre and spread on reverse scroll', async ({
  page,
}) => {
  const errors = await loadSite(page, '');
  const stage = page.locator('[data-scroll-gallery]');
  const layers = stage.locator(
    '.stage-satellite,.store-browser,.floating-setting',
  );
  await expect(layers).toHaveCount(4);
  for (const layer of await layers.all()) await expect(layer).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    const stage = document.querySelector('[data-scroll-gallery]')!;
    window.scrollTo({
      top: stage.getBoundingClientRect().top + scrollY - innerHeight * 0.1,
      behavior: 'instant',
    });
  });
  const progress = () =>
    page
      .locator('html')
      .evaluate((e) => e.style.getPropertyValue('--site-gallery-progress'));
  await expect.poll(progress).toBe('1.0000');
  const geometry = await stage.evaluate((stage) => {
    const main = stage
      .querySelector('.toolkit-preview')!
      .getBoundingClientRect();
    return [
      ...stage.querySelectorAll(
        '.stage-satellite,.store-browser,.floating-setting',
      ),
    ].map((e) => ({
      main: main.toJSON(),
      box: e.getBoundingClientRect().toJSON(),
      z: Number(getComputedStyle(e).zIndex),
      mainZ: Number(
        getComputedStyle(stage.querySelector('.toolkit-preview')!).zIndex,
      ),
    }));
  });
  for (const { main, box, z, mainZ } of geometry) {
    expect(box.left).toBeGreaterThanOrEqual(main.left - 1);
    expect(box.right).toBeLessThanOrEqual(main.right + 1);
    expect(box.top).toBeGreaterThanOrEqual(main.top - 1);
    expect(box.bottom).toBeLessThanOrEqual(main.bottom + 1);
    expect(z).toBeLessThan(mainZ);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(progress).toBe('0.0000');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(progress).toBe('');
  for (const layer of await layers.all())
    await expect(layer).toHaveCSS('translate', 'none');
  expect(errors).toEqual([]);
});
