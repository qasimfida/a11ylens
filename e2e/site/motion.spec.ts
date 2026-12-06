import { expect, test } from '@playwright/test';
import { loadSite, SITE_PAGES } from './helpers';

test.beforeEach(async ({ page }) => {
  // Observe real WAAPI calls without replacing or delaying the animation engine.
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    Object.defineProperty(window, '__siteMotionCalls', { value: [] });
    Element.prototype.animate = function (...args) {
      if (this.closest('main, footer')) {
        const calls = Reflect.get(window, '__siteMotionCalls') as unknown[];
        calls.push({
          element: this.className,
          text: this.textContent,
          frames: args[0],
        });
      }
      return animate.apply(this, args);
    };
  });
});

test('scroll reveals reverse with upward scrolling and release at rest', async ({
  page,
}) => {
  const errors = await loadSite(page, '');
  const card = page.locator('.journey-card').first();
  const position = async (fraction: number) => {
    await card.evaluate((element, fraction) => {
      const offset = new DOMMatrix(getComputedStyle(element).transform).m42;
      window.scrollTo({
        top:
          element.getBoundingClientRect().top -
          offset +
          scrollY -
          innerHeight * fraction,
        behavior: 'instant',
      });
    }, fraction);
  };
  const clock = () =>
    card.evaluate((element) =>
      Number(
        element.getAnimations().find((item) => item.id === 'site-entry')
          ?.currentTime ?? -1,
      ),
    );
  await position(0.7);
  await expect.poll(clock).toBeGreaterThan(300);
  const forward = await clock();
  await position(0.85);
  await expect.poll(clock).toBeLessThan(forward);
  expect(await clock()).toBeGreaterThan(0);
  await position(0.4);
  await expect
    .poll(() => card.evaluate((element) => element.getAnimations().length))
    .toBe(0);
  await expect(card).not.toHaveAttribute('style');
  expect(errors).toEqual([]);
});

for (const profile of ['reduced', 'forced'] as const) {
  test(`${profile} preference keeps all content static and visible`, async ({
    page,
  }) => {
    const errors = await loadSite(page, '', profile);
    await page.locator('.journey-card').first().scrollIntoViewIfNeeded();
    await expect(page.locator('.journey-card').first()).toBeInViewport();
    expect(
      await page.evaluate(() => Reflect.get(window, '__siteMotionCalls')),
    ).toEqual([]);
    await expect(page.locator('h1')).toHaveCSS('opacity', '1');
    expect(errors).toEqual([]);
  });
}

test('Stop animations cancels site motion and prevents later entries', async ({
  page,
}) => {
  await loadSite(page, '');
  await page.evaluate(() => {
    const api = Reflect.get(window, 'A11yLens');
    api.init().setFeature('stopAnimations', true);
  });
  await expect(page.locator('html')).toHaveClass(/accessiblit-stop-animations/);
  await expect
    .poll(() => page.evaluate(() => document.getAnimations().length))
    .toBe(0);
  const count = await page.evaluate(
    () => Reflect.get(window, '__siteMotionCalls').length,
  );
  await page.locator('.donation-card').scrollIntoViewIfNeeded();
  await expect(page.locator('.donation-card')).toBeInViewport();
  expect(
    await page.evaluate(() => Reflect.get(window, '__siteMotionCalls').length),
  ).toBe(count);
});

test('changing reduced-motion preference cancels current and pending motion', async ({
  page,
}) => {
  await loadSite(page, '');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect
    .poll(() => page.evaluate(() => document.getAnimations().length))
    .toBe(0);
  const count = await page.evaluate(
    () => Reflect.get(window, '__siteMotionCalls').length,
  );
  await page.locator('.donation-card').scrollIntoViewIfNeeded();
  await expect(page.locator('.donation-card')).toBeInViewport();
  expect(
    await page.evaluate(() => Reflect.get(window, '__siteMotionCalls').length),
  ).toBe(count);
});

test('keyboard entry keeps the focused card stationary', async ({
  page,
  browserName,
}) => {
  await loadSite(page, '');
  const tab =
    browserName === 'webkit' && process.platform === 'darwin'
      ? 'Alt+Tab'
      : 'Tab';
  const card = page.locator('.journey-card').first();
  const link = card.getByRole('link');
  for (let count = 0; count < 30; count++) {
    if (await link.evaluate((element) => document.activeElement === element))
      break;
    await page.keyboard.press(tab);
  }
  await expect(link).toBeFocused();
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      }),
  );
  await expect(card).toHaveCSS('transform', 'none');
  expect(await card.evaluate((element) => element.getAnimations().length)).toBe(
    0,
  );
});

test('product gallery scrubs while documentation receives progressive entry motion', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await loadSite(page, '');
  await page.locator('.toolkit-preview').evaluate((main) => {
    const box = main.getBoundingClientRect();
    window.scrollTo({
      top: box.top + scrollY + box.height / 2 - innerHeight * 0.3,
      behavior: 'instant',
    });
  });
  await expect
    .poll(() =>
      page
        .locator('html')
        .evaluate(
          (e) =>
            parseFloat(e.style.getPropertyValue('--site-gallery-progress')) ||
            0,
        ),
    )
    .toBeGreaterThan(0);
  await loadSite(page, 'install/');
  await expect
    .poll(() =>
      page.locator('h1').evaluate((element) => element.getAnimations().length),
    )
    .toBe(0);
  await expect(page.locator('h1')).not.toHaveAttribute('style');
  // Documentation motion remains optional; its heading is never hidden.
  await expect(page.locator('h1')).toBeVisible();
});

test('hero gallery waits for product exposure while scrolling', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await loadSite(page, '');
  const progress = () =>
    page
      .locator('html')
      .evaluate(
        (e) =>
          parseFloat(e.style.getPropertyValue('--site-gallery-progress')) || 0,
      );
  expect(await progress()).toBe(0);
  await page.locator('.toolkit-preview').evaluate((main) => {
    const box = main.getBoundingClientRect();
    window.scrollTo({
      top: box.top + scrollY + box.height / 2 - innerHeight * 0.3,
      behavior: 'instant',
    });
  });
  await expect.poll(progress).toBeGreaterThan(0);
});

for (const route of SITE_PAGES) {
  test(`scroll entries reach the shared footer on ${route || 'home'}`, async ({
    page,
  }) => {
    const errors = await loadSite(page, route);
    const footer = page.locator('.footer-grid > div').first();
    await footer.evaluate((element) => {
      const offset = new DOMMatrix(getComputedStyle(element).transform).m42;
      window.scrollTo({
        top:
          element.getBoundingClientRect().top -
          offset +
          scrollY -
          innerHeight * 0.4,
        behavior: 'instant',
      });
    });
    await expect
      .poll(() => footer.evaluate((element) => element.getAnimations().length))
      .toBe(0);
    await expect(footer).not.toHaveAttribute('style');
    expect(errors).toEqual([]);
  });
}
