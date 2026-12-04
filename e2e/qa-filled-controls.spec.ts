import { expect, test } from '@playwright/test';
import { uiEvidence } from './helpers/ui-evidence';

for (const scheme of ['light', 'dark'] as const)
  test(`filled actions omit dark borders in ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, forcedColors: 'none' });
    await page.goto('/qa/plain.html');
    await page.keyboard.press('Alt+KeyA');
    await page.evaluate(() => {
      Reflect.get(window, 'qaInstance').setFeature('textAlign', 'left');
      Reflect.get(window, 'qaInstance').setFeature('readingGuide', true);
    });
    const actions = page
      .getByRole('dialog')
      .locator(
        '.accessiblit-step:not([aria-disabled=true]),.accessiblit-reset,' +
          '.accessiblit-choice:has(input:checked):not(.accessiblit-choice--retain-icon),' +
          '.accessiblit-quick-action[aria-pressed=true]',
      );
    expect(await actions.count()).toBeGreaterThan(8);
    for (const action of await actions.all()) {
      await expect(action).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)');
      await action.hover();
      await expect(action).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)');
    }
    const evidence = await uiEvidence(page);
    expect(
      evidence.boundaries.some((entry) => entry.source === 'content'),
    ).toBe(true);
    for (const indicator of evidence.boundaries)
      expect(indicator.ratio, indicator.name).toBeGreaterThanOrEqual(3);
    for (const text of evidence.text)
      expect(text.ratio, text.text).toBeGreaterThanOrEqual(4.5);
    await page.getByRole('button', { name: 'Reset all', exact: true }).focus();
    await expect(
      page.getByRole('button', { name: 'Reset all', exact: true }),
    ).toHaveCSS('outline-style', 'none');
    const focused = await uiEvidence(page);
    expect(focused.focus!.width).toBeGreaterThanOrEqual(3);
    expect(focused.focus!.ratio).toBeGreaterThanOrEqual(3);
  });
