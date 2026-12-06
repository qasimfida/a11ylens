import { expect, test } from '@playwright/test';
import {
  BRAND_NAME,
  BRAND_PATH_DATA,
  BRAND_WORDMARK_VIEWBOX,
} from '../../src/ui/brand';
import { SITE_PAGES } from './helpers';

test('all routes use the chosen outline wordmark and matching favicon', async ({
  page,
  request,
}) => {
  for (const route of SITE_PAGES) {
    await page.goto(route || './');
    expect(
      await page
        .locator('main')
        .evaluate((e) => getComputedStyle(e).fontFamily),
    ).toContain('Plus Jakarta Sans');
    await expect(page).toHaveTitle(new RegExp(BRAND_NAME));
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
      'content',
      BRAND_NAME,
    );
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

test('reading text and the hosted widget share the local Plus Jakarta Sans pairing', async ({
  page,
}) => {
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('h1')).toHaveCSS('font-weight', '400');
  expect(
    await page.locator('h1').evaluate((e) => getComputedStyle(e).fontFamily),
  ).toContain('A11yLens Display');
  expect(
    await page.evaluate(() =>
      document.fonts.check('600 32px "Plus Jakarta Sans"'),
    ),
  ).toBe(true);
  await page
    .getByRole('button', { name: 'Open accessibility options', exact: true })
    .click();
  expect(
    await page
      .getByRole('dialog')
      .evaluate((e) => getComputedStyle(e).fontFamily),
  ).toContain('Plus Jakarta Sans');
  await expect(
    page.getByRole('dialog').locator('.accessiblit-brand'),
  ).toHaveCount(0);
});

test('the logo l and lens corners match the primary action colour', async ({
  page,
}) => {
  await page.goto('./');
  const primary = await page
    .getByRole('link', { name: 'Explore the live demo', exact: true })
    .evaluate((e) => getComputedStyle(e).backgroundColor);
  for (const region of ['header', 'footer']) {
    const logo = page.locator(`${region} .a11ylens-wordmark`);
    await expect(logo.locator('path').nth(4)).toHaveCSS('fill', primary);
    await expect(logo.locator('path').last()).toHaveCSS('stroke', primary);
  }
  await page
    .getByRole('button', { name: 'Open accessibility options', exact: true })
    .click();
  const logo = page.getByRole('dialog').locator('.accessiblit-emblem svg');
  await expect(
    page.getByRole('dialog').locator('.accessiblit-emblem'),
  ).toHaveCSS('background-color', primary);
  await expect(logo.locator('path').first()).toHaveCSS(
    'fill',
    'rgb(255, 255, 255)',
  );
});

test('wordmark contrast follows page colour features', async ({ page }) => {
  await page.goto('./');
  for (const id of ['darkMode', 'highContrast'] as const) {
    await page.evaluate(
      (id) =>
        Reflect.get(window, 'A11yLens')
          .init({ persist: false })
          .setFeature(id, true),
      id,
    );
    for (const region of ['header', 'footer']) {
      const colours = await page
        .locator(`${region} .a11ylens-wordmark`)
        .evaluate((svg) => {
          const rgb = (value: string) =>
            value
              .match(/[\d.]+/g)!
              .slice(0, 3)
              .map(Number);
          const light = (values: number[]) =>
            values
              .map((v) => v / 255)
              .map((v) =>
                v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
              )
              .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i]!, 0);
          const foreground = light(
            rgb(getComputedStyle(svg.querySelectorAll('path')[4]!).fill),
          );
          const background = light(
            rgb(getComputedStyle(svg.closest('a')!).backgroundColor),
          );
          return (
            (Math.max(foreground, background) + 0.05) /
            (Math.min(foreground, background) + 0.05)
          );
        });
      expect(colours).toBeGreaterThanOrEqual(4.5);
    }
  }
  await page.evaluate(() => Reflect.get(window, 'A11yLens').destroy());
  await page.emulateMedia({ media: 'print' });
  const logo = page.locator('footer .a11ylens-wordmark');
  await expect(logo.locator('path').nth(4)).toHaveCSS(
    'fill',
    await logo.evaluate((e) => getComputedStyle(e).color),
  );
});

test('social artwork preserves the light identity and readable accent', async ({
  page,
}) => {
  await page.goto('og.svg');
  const colours = await page.evaluate(() => {
    const background = getComputedStyle(document.querySelector('rect')!).fill;
    const accent = getComputedStyle(
      document.querySelector('g path:nth-child(5)')!,
    ).fill;
    const luminance = (rgb: string) =>
      rgb
        .match(/[\d.]+/g)!
        .slice(0, 3)
        .map(Number)
        .map((v) => v / 255)
        .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
        .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i]!, 0);
    const a = luminance(background),
      b = luminance(accent);
    return {
      background,
      accent,
      ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
    };
  });
  expect(colours.background).toBe('rgb(248, 250, 247)');
  expect(colours.accent).toBe('rgb(35, 109, 96)');
  expect(colours.ratio).toBeGreaterThanOrEqual(4.5);
});
