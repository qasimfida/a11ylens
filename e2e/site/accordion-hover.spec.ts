import { expect, test } from '@playwright/test';
import { loadSite } from './helpers';

for (const route of ['', 'faq/']) {
  test(`accordion hover uses a quiet fill without title underlines on ${route || 'home'}`, async ({
    page,
  }) => {
    await loadSite(page, route);
    const summary = page.locator('.accordion summary').first();
    await summary.hover();
    await expect(summary).toHaveCSS('text-decoration-line', 'none');
    await expect(summary).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await summary.focus();
    const open = await summary.evaluate((element) =>
      element.parentElement!.hasAttribute('open'),
    );
    await page.keyboard.press('Enter');
    await expect
      .poll(() =>
        summary.evaluate((element) =>
          element.parentElement!.hasAttribute('open'),
        ),
      )
      .toBe(!open);
    await page.keyboard.press('Space');
    await expect
      .poll(() =>
        summary.evaluate((element) =>
          element.parentElement!.hasAttribute('open'),
        ),
      )
      .toBe(open);
  });
}
