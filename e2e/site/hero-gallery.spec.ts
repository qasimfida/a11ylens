import { expect, test, type Locator } from '@playwright/test';
import { loadSite } from './helpers';

async function paintedExposure(stage: Locator) {
  return stage.evaluate((stage) =>
    [
      ...stage.querySelectorAll(
        '.stage-satellite,.store-browser,.floating-setting',
      ),
    ].map((card) => {
      const box = card.getBoundingClientRect();
      let visible = 0;
      for (let row = 0; row < 50; row++)
        for (let column = 0; column < 50; column++) {
          const hit = document.elementFromPoint(
            box.left + (box.width * (column + 0.5)) / 50,
            box.top + (box.height * (row + 0.5)) / 50,
          );
          if (hit && card.contains(hit)) visible++;
        }
      return { card: card.className, fraction: visible / 2500 };
    }),
  );
}

test('five hero layers retain visible edges when converged and spread on reverse scroll', async ({
  page,
  isMobile,
}) => {
  await page.setViewportSize({ width: isMobile ? 375 : 1280, height: 1400 });
  const errors = await loadSite(page, '');
  const stage = page.locator('[data-scroll-gallery]');
  const layers = stage.locator(
    '.stage-satellite,.store-browser,.floating-setting',
  );
  await expect(layers).toHaveCount(4);
  for (const layer of await layers.all()) await expect(layer).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const position = async (fraction: number) =>
    page.locator('.toolkit-preview').evaluate((main, fraction) => {
      const box = main.getBoundingClientRect();
      window.scrollTo({
        top: box.top + scrollY + box.height / 2 - innerHeight * fraction,
        behavior: 'instant',
      });
    }, fraction);
  const progress = () =>
    page
      .locator('html')
      .evaluate((e) => e.style.getPropertyValue('--site-gallery-progress'));
  await position(0.65);
  await expect.poll(progress).toBe('0.0000');
  await position(0.5);
  await expect.poll(() => progress().then(Number)).toBeLessThanOrEqual(0.001);
  await position(0.3);
  await expect.poll(progress).toBe('1.0000');
  const exposure = await paintedExposure(stage);
  for (const card of exposure) {
    expect(card.fraction, card.card).toBeGreaterThanOrEqual(0.05);
    expect(card.fraction, card.card).toBeLessThanOrEqual(0.1);
  }
  console.log('HERO_EXPOSURE', JSON.stringify(exposure));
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

test('all peeks remain painted below sticky navigation at 720px height', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await loadSite(page, '');
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.toolkit-preview').evaluate((main) => {
    const r = main.getBoundingClientRect();
    scrollTo({
      top: r.top + scrollY + r.height / 2 - innerHeight / 2,
      behavior: 'instant',
    });
  });
  await page.evaluate(async () => {
    for (let i = 0; i < 200; i++) {
      if (
        document.documentElement.style.getPropertyValue(
          '--site-gallery-progress',
        ) === '1.0000'
      )
        return;
      scrollBy({ top: 2, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
    }
  });
  await expect
    .poll(() =>
      page
        .locator('html')
        .evaluate((e) => e.style.getPropertyValue('--site-gallery-progress')),
    )
    .toBe('1.0000');
  const exposure = await paintedExposure(page.locator('[data-scroll-gallery]'));
  for (const card of exposure) {
    expect(card.fraction, card.card).toBeGreaterThanOrEqual(0.05);
    expect(card.fraction, card.card).toBeLessThanOrEqual(0.1);
  }
  console.log('HERO_SHORT_EXPOSURE', JSON.stringify(exposure));
});
