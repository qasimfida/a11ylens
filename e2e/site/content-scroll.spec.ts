import { expect, test } from '@playwright/test';
import { loadSite } from './helpers';

test('visible cards react to scrolling and keyboard focus restores a stable target', async ({
  page,
  isMobile,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = await loadSite(page, '');
  const grid = page.locator('.journey-grid');
  const card = grid.locator('.journey-card').first();
  await grid.scrollIntoViewIfNeeded();
  const value = () =>
    page
      .locator('html')
      .evaluate((e) => e.style.getPropertyValue('--site-journey-drift'));
  await expect.poll(value).not.toBe('');
  const before = await value();
  await page.evaluate(() => window.scrollBy({ top: 120, behavior: 'instant' }));
  await expect.poll(value).not.toBe(before);
  await card.getByRole('link').focus();
  await expect.poll(value).toBe('');
  await expect(card).toHaveCSS('translate', 'none');
  if (isMobile)
    await page.evaluate(() => window.dispatchEvent(new Event('touchmove')));
  else await page.mouse.wheel(0, 80);
  await expect(card).toHaveCSS('translate', 'none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(value).toBe('');
  expect(errors).toEqual([]);
});
