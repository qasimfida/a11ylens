import { expect, test } from '@playwright/test';
import { loadSite } from './helpers';

test('privacy artwork scrubs in both directions and respects motion controls', async ({
  page,
}) => {
  const errors = await loadSite(page, '');
  const scene = page.locator('.privacy-visual');
  const image = scene.locator('svg');
  await scene.scrollIntoViewIfNeeded();
  const value = () =>
    page
      .locator('html')
      .evaluate((e) => e.style.getPropertyValue('--site-privacy-drift'));
  await expect.poll(value).not.toBe('');
  const first = await value();
  await page.evaluate(() => window.scrollBy({ top: 100, behavior: 'instant' }));
  await expect.poll(value).not.toBe(first);
  await page.evaluate(() =>
    window.scrollBy({ top: -100, behavior: 'instant' }),
  );
  await expect.poll(value).toBe(first);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(value).toBe('');
  await expect(image).toHaveCSS('translate', 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(value).not.toBe('');
  await page.evaluate(() =>
    Reflect.get(window, 'A11yLens').init().setFeature('stopAnimations', true),
  );
  await expect.poll(value).toBe('');
  await expect(image).toHaveCSS('translate', 'none');
  expect(errors).toEqual([]);
});
