import { expect, test } from '@playwright/test';

test('documentation exposes popup props with a complete React example', async ({
  page,
}) => {
  await page.goto('install/');
  const nav = page.getByRole('navigation', { name: 'Installation methods' });
  await nav
    .getByRole('link', { name: 'Popup customization', exact: true })
    .click();
  await expect(page).toHaveURL(/#popup-customization$/);
  const section = page.locator('section[aria-labelledby=popup-customization]');
  await expect(
    section.getByRole('heading', { name: 'Customize the popup', exact: true }),
  ).toBeVisible();
  for (const key of [
    'ui.branding.name',
    'ui.branding.logo',
    'ui.shortcuts',
    'ui.icons',
    'ui.closeIcon',
    'ui.columns',
    'ui.sections',
    'ui.optionLabels',
  ])
    await expect(
      section.getByRole('rowheader', { name: key, exact: true }),
    ).toHaveCount(1);
  await expect(
    section.locator('[data-snippet=react-customization]'),
  ).toContainText('<A11yLensWidget {...options} />');
  await expect(section.locator('code[data-prop-recipe]')).toHaveCount(17);
  await expect(section.locator('[data-snippet=react-simple]')).toContainText(
    '...options',
  );
  await expect(page.locator('[data-integration=vue]')).toContainText(
    'init(options)',
  );
  await expect(page.locator('[data-integration=angular]')).toContainText(
    'init(options)',
  );
  await section
    .getByRole('link', { name: 'complete init customization example' })
    .click();
  await expect(page).toHaveURL(/options\/#customization$/);
});
