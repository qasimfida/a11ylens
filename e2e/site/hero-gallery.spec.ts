import { expect, test } from '@playwright/test';
import { loadSite } from './helpers';

test('five hero layers retain visible edges when converged and spread on reverse scroll', async ({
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
      stage: stage.getBoundingClientRect().toJSON(),
      box: e.getBoundingClientRect().toJSON(),
      z: Number(getComputedStyle(e).zIndex),
      mainZ: Number(
        getComputedStyle(stage.querySelector('.toolkit-preview')!).zIndex,
      ),
    }));
  });
  for (const { main, box, stage: bounds, z, mainZ } of geometry) {
    expect(
      Math.max(
        main.left - box.left,
        box.right - main.right,
        main.top - box.top,
        box.bottom - main.bottom,
      ),
    ).toBeGreaterThanOrEqual(8);
    expect(box.left).toBeGreaterThanOrEqual(bounds.left - 1);
    expect(box.right).toBeLessThanOrEqual(bounds.right + 1);
    expect(box.top).toBeGreaterThanOrEqual(bounds.top - 1);
    expect(box.bottom).toBeLessThanOrEqual(bounds.bottom + 1);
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

test('mobile spread exposes both outer cards and centres the toolkit', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 1300 });
  await loadSite(page, '');
  await page.evaluate(() => document.fonts.ready);
  const result = await page
    .locator('[data-scroll-gallery]')
    .evaluate((stage) => {
      const box = stage.getBoundingClientRect(),
        main = stage.querySelector('.toolkit-preview')!.getBoundingClientRect();
      const exposed = ['stage-reading', 'stage-studio'].map((name, index) => {
        const card = stage.querySelector('.' + name)!,
          r = card.getBoundingClientRect();
        const hit = document.elementFromPoint(
          index === 0 ? r.left + 12 : r.right - 12,
          r.top + 12,
        );
        return !!hit && card.contains(hit);
      });
      return {
        exposed,
        offset: Math.abs(main.left + main.width / 2 - box.left - box.width / 2),
        overflow:
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      };
    });
  expect(result.exposed).toEqual([true, true]);
  expect(result.offset).toBeLessThanOrEqual(1);
  expect(result.overflow).toBeLessThanOrEqual(1);
});
