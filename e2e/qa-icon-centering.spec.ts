import { expect, test } from '@playwright/test';

test('button icons are centred independently of font metrics', async ({
  page,
}) => {
  await page.goto('/qa/plain.html');
  await page.keyboard.press('Alt+KeyA');
  const controls = page
    .getByRole('dialog')
    .locator('.accessiblit-step,.accessiblit-close,.accessiblit-quick-action');
  for (const control of await controls.all()) {
    const offset = await control.evaluate((element) => {
      const button = element.getBoundingClientRect();
      const icon = element.querySelector('svg')!.getBoundingClientRect();
      return {
        x: Math.abs(icon.x + icon.width / 2 - button.x - button.width / 2),
        y: Math.abs(icon.y + icon.height / 2 - button.y - button.height / 2),
      };
    });
    expect(offset.x).toBeLessThanOrEqual(1);
    expect(offset.y).toBeLessThanOrEqual(1);
  }
});
