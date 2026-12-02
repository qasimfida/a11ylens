import { expect, test } from '@playwright/test';
import { BRAND_PATH_DATA, BRAND_WORDMARK_VIEWBOX } from '../../src/ui/brand';
import { SITE_PAGES } from './helpers';

test('all routes use the chosen outline wordmark and matching favicon', async ({
  page,
  request,
}) => {
  for (const route of SITE_PAGES) {
    await page.goto(route || './');
    for (const region of ['header', 'footer']) {
      const brand = page
        .locator(region)
        .getByRole('link', { name: 'a11ylens', exact: true });
      await expect(brand).toHaveCount(1);
      await expect(brand.locator('svg')).toHaveAttribute(
        'viewBox',
        BRAND_WORDMARK_VIEWBOX,
      );
      await expect(brand.locator('path')).toHaveCount(9);
    }
  }
  const icon = await (await request.get('favicon.svg')).text();
  expect(icon).toContain(BRAND_PATH_DATA.split('|')[0]);
  expect(icon).toContain('<title>a11ylens</title>');
});
