import { expect, test } from '@playwright/test';
import { uiEvidence } from './helpers/ui-evidence';

for (const scheme of ['light', 'dark'] as const) {
  test(`neutral selection, filled hover and inset focus in ${scheme}`, async ({
    page,
    isMobile,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/qa/plain.html');
    await page.keyboard.press('Alt+KeyA');
    const card = page
      .getByRole('dialog')
      .getByRole('button', { name: 'Dark mode', exact: true });
    const fill = await card.evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    );
    await page.evaluate(() =>
      Reflect.get(window, 'qaInstance').setFeature('darkMode', true),
    );
    await expect(card).toHaveAttribute('aria-pressed', 'true');
    await expect(card).toHaveCSS('background-color', fill);
    await expect(card.locator('.accessiblit-card-check')).toBeVisible();
    if (!isMobile) {
      await card.hover();
      await expect(card).not.toHaveCSS('background-color', fill);
      await page.mouse.move(0, 0);
    }
    await card.focus();
    await expect(card).toHaveCSS('outline-style', 'none');
    const focus = (await uiEvidence(page)).focus!;
    expect(focus.width).toBeGreaterThanOrEqual(3);
    expect(focus.ratio).toBeGreaterThanOrEqual(3);
  });
}

test('radio keyboard focus measures the visible label instead of the hidden input', async ({
  page,
}) => {
  await page.goto('/qa/plain.html');
  await page.keyboard.press('Alt+KeyA');
  const radio = page
    .getByRole('radiogroup', { name: 'Text alignment', exact: true })
    .getByRole('radio', { name: 'Left', exact: true });
  await radio.focus();
  await page.keyboard.press('ArrowRight');
  const selected = page.getByRole('radio', { name: 'Center', exact: true });
  await expect(selected).toBeFocused();
  await expect(selected).toBeChecked();
  const focus = (await uiEvidence(page)).focus!;
  expect(focus.width).toBeGreaterThanOrEqual(3);
  expect(focus.ratio).toBeGreaterThanOrEqual(3);
  expect(focus.style).toBe('solid');
});
