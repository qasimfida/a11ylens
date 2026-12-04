import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import './helpers/qa';

for (const width of [320, 440])
  test(`custom props preserve card semantics and reflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const requests: string[] = [];
    await page.goto('/qa/plain.html');
    page.on('request', (r) => requests.push(r.url()));
    await page.evaluate(() => {
      window.qaInstance = window.qaInit({
        persist: false,
        exclude: ['highContrast'],
        messages: {
          launcher: 'Open reading tools',
          panelTitle: 'Reading tools',
          panelDescription: 'Your comfortable view.',
          close: 'Dismiss',
          reset: 'Start again',
          quickControls: 'Favourites',
          featureLabels: { darkMode: 'Night view' },
        },
        ui: {
          branding: { name: 'Reader', logo: ['M4 4h16v16H4z'] },
          columns: 3,
          sections: [
            { id: 'colour', label: 'Appearance', columns: 3 },
            { id: 'content', label: 'Reading', columns: 2 },
          ],
          shortcuts: ['highContrast', 'darkMode', 'readingGuide'],
          icons: { darkMode: ['M5 12h14'] },
          optionLabels: { textAlign: ['Default', 'Start', 'Middle', 'End'] },
        },
      });
    });
    await page.keyboard.press('Alt+KeyA');
    const panel = page.getByRole('dialog', {
      name: 'Reading tools',
      exact: true,
    });
    await expect(panel).toBeVisible();
    await expect(panel.getByRole('heading', { level: 3 }).first()).toHaveText(
      'Appearance',
    );
    const quick = panel.getByRole('button', {
      name: 'Favourites: Night view',
      exact: true,
    });
    const card = panel.getByRole('button', { name: 'Night view', exact: true });
    await expect(panel.locator('.accessiblit-quick-action')).toHaveCount(2);
    await expect(card.locator('button,input')).toHaveCount(0);
    await card.focus();
    await page.keyboard.press('Space');
    await expect(card).toHaveAttribute('aria-pressed', 'true');
    await expect(quick).toHaveAttribute('aria-pressed', 'true');
    await expect(card.locator('.accessiblit-card-check')).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.keyboard.press('Enter');
    await expect(quick).toHaveAttribute('aria-pressed', 'false');
    await quick.click();
    await expect(card).toHaveAttribute('aria-pressed', 'true');
    await panel.getByRole('radio', { name: 'Start', exact: true }).check();
    await expect(page.getByRole('status')).toHaveText('Text alignment Start');
    await panel
      .getByRole('button', { name: 'Start again', exact: true })
      .click();
    await expect(card).toHaveAttribute('aria-pressed', 'false');
    for (const colorScheme of ['dark', 'light'] as const) {
      await page.emulateMedia({ colorScheme });
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    }
    await page.emulateMedia({
      forcedColors: 'active',
      reducedMotion: 'reduce',
    });
    await card.click();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    const geometry = await panel.evaluate((e) => ({
      overflow: e.scrollWidth - e.clientWidth,
      targets: [...e.querySelectorAll<HTMLElement>('button,label')]
        .filter((n) => n.getBoundingClientRect().width > 0)
        .map((n) => ({
          w: n.getBoundingClientRect().width,
          h: n.getBoundingClientRect().height,
        })),
    }));
    expect(geometry.overflow).toBeLessThanOrEqual(1);
    expect(geometry.targets.every((t) => t.w >= 24 && t.h >= 24)).toBe(true);
    console.log(
      'CUSTOM_POPUP',
      JSON.stringify({
        project: test.info().project.name,
        width,
        minTarget: Math.min(...geometry.targets.flatMap((t) => [t.w, t.h])),
        overflow: geometry.overflow,
      }),
    );
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(
      page.getByRole('button', { name: 'Open reading tools', exact: true }),
    ).toBeFocused();
    expect(requests).toEqual([]);
    await page.evaluate(() => window.qaInstance.destroy());
    await expect(page.locator('[data-accessiblit-host]')).toHaveCount(0);
  });

test('long custom identity and labels keep header and body controls reachable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/qa/plain.html');
  await page.evaluate(() => {
    const long = 'Comfortable reading preferences for every visitor. '.repeat(
      5,
    );
    window.qaInstance = window.qaInit({
      persist: false,
      messages: { panelTitle: long, panelDescription: long },
      ui: { branding: { name: long }, columns: 3 },
    });
    window.qaInstance.open();
  });
  const panel = page.getByRole('dialog');
  const header = panel.locator('.accessiblit-header');
  expect((await header.boundingBox())!.height).toBeLessThanOrEqual(260);
  const card = panel.getByRole('button', { name: 'Dark mode', exact: true });
  await card.focus();
  await page.keyboard.press('Space');
  await expect(card).toHaveAttribute('aria-pressed', 'true');
  const rect = await card.boundingBox();
  const body = await panel.locator('.accessiblit-body').boundingBox();
  expect(rect!.y).toBeGreaterThanOrEqual(body!.y);
  expect(rect!.y + rect!.height).toBeLessThanOrEqual(
    body!.y + body!.height + 1,
  );
  expect(
    await panel.evaluate((e) => e.scrollWidth - e.clientWidth),
  ).toBeLessThanOrEqual(1);
  await panel.getByRole('button', { name: 'Reset all', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
});
