import { expect, test } from '@playwright/test';

test('privacy shield uses the application teal and sage palette', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.privacy-disc-inner')).toHaveCSS(
    'fill',
    'rgb(35, 109, 96)',
  );
  await expect(page.locator('.privacy-shield')).toHaveCSS(
    'fill',
    'rgb(220, 235, 226)',
  );
  await expect(page.locator('.privacy-check')).toHaveCSS(
    'stroke',
    'rgb(35, 109, 96)',
  );
  await expect(page.locator('.privacy-visual')).toHaveAttribute(
    'aria-hidden',
    'true',
  );
});
