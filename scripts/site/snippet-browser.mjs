import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from '@playwright/test';

/** Keep the pinned CDN/SRI real while the other examples exercise the installed local tarball. */
export async function checkSnippetBrowsers(url) {
  const rows = [];
  for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    const browser = await engine.launch();
    try {
      for (const id of [
        'cdn',
        'self-hosted',
        'esm',
        'lifecycle',
        'customization',
        'react',
        'next',
        'react-customization',
        'react-simple',
        'react-nodes',
        'simple-customization',
      ]) {
        const isReact = [
          'react',
          'next',
          'react-customization',
          'react-simple',
          'react-nodes',
        ].includes(id);
        const customized =
          id === 'customization' ||
          id === 'react-customization' ||
          id === 'react-nodes';
        const context = await browser.newContext();
        try {
          const page = await context.newPage(),
            errors = [];
          page.on('pageerror', (error) => errors.push(error.message));
          page.on('console', (message) => {
            if (message.type() === 'error') errors.push(message.text());
          });
          if (isReact)
            await page.addInitScript(() => {
              const lifecycle = { created: 0, removed: 0 };
              Reflect.set(globalThis, '__siteStrictLifecycle', lifecycle);
              new globalThis.MutationObserver((records) => {
                for (const record of records) {
                  for (const node of record.addedNodes)
                    if (
                      node.nodeType === 1 &&
                      node.hasAttribute('data-accessiblit-host')
                    )
                      lifecycle.created++;
                  for (const node of record.removedNodes)
                    if (
                      node.nodeType === 1 &&
                      node.hasAttribute('data-accessiblit-host')
                    )
                      lifecycle.removed++;
                }
              }).observe(globalThis.document, {
                childList: true,
                subtree: true,
              });
            });
          await page.goto(`${url}/${id}.html`);
          if (id === 'lifecycle') {
            assert.equal(
              await page.locator('[data-accessiblit-host]').count(),
              0,
            );
            const state = await page.evaluate(() =>
              Reflect.get(globalThis, '__snippetState'),
            );
            assert.equal(state.fontSize, 120);
            assert.equal(Object.keys(state).length, 18);
          } else {
            const launcher = page.getByRole('button', {
              name: 'Open accessibility options',
              exact: true,
            });
            await launcher.waitFor();
            assert.equal(
              await page.locator('[data-accessiblit-host]').count(),
              1,
            );
            if (isReact)
              await page.waitForFunction(
                () =>
                  Reflect.get(globalThis, '__siteStrictLifecycle').created >= 2,
              );
            if (id === 'esm') {
              const box = await launcher.boundingBox();
              assert.ok(
                box.x < 100,
                'documented bottom-left option must be honored',
              );
            }
            await launcher.click();
            if (id === 'react-simple' || id === 'simple-customization')
              assert.equal(
                await page
                  .getByRole('dialog')
                  .locator('.accessiblit-group')
                  .first()
                  .getAttribute('data-columns'),
                '3',
              );
            await page
              .getByRole('dialog', {
                name: customized ? 'Reading tools' : 'Accessibility options',
                exact: true,
              })
              .waitFor();
            if (id === 'react-nodes') {
              await page.locator('[data-node=title]').waitFor();
              assert.equal(
                await page.locator('[data-node=title]').textContent(),
                'Reading tools',
              );
              assert.equal(await page.locator('[data-node=logo]').count(), 2);
              assert.equal(
                await page.locator('.accessiblit-emblem > svg').count(),
                0,
              );
              assert.equal(
                await page
                  .locator(
                    '.accessiblit-emblem .accessiblit-react-fallback[hidden] svg',
                  )
                  .count(),
                1,
              );
              assert.equal(await page.locator('[data-node=moon]').count(), 2);
              assert.equal(await page.locator('[data-node=close]').count(), 1);
            }
            if (customized) {
              assert.equal(await page.locator('.accessiblit-brand').count(), 0);
              const card = page.getByRole('button', {
                name: 'Night view',
                exact: true,
              });
              await card.click();
              assert.equal(await card.getAttribute('aria-pressed'), 'true');
              await page
                .getByRole('button', { name: 'Reset preferences', exact: true })
                .click();
              assert.equal(await card.getAttribute('aria-pressed'), 'false');
            }
            await page
              .getByRole('button', { name: 'Close', exact: true })
              .click();
            await page.evaluate((id) => {
              if (id === 'cdn' || id === 'self-hosted')
                Reflect.get(
                  globalThis,
                  id === 'cdn' ? 'Accessiblit' : 'A11yLens',
                ).destroy();
              else Reflect.get(globalThis, '__snippetUnmount')();
            }, id);
            await page.waitForFunction(
              () =>
                !globalThis.document.querySelector('[data-accessiblit-host]'),
            );
          }
          assert.deepEqual(errors, []);
          const strictMode = isReact
            ? await page.evaluate(() =>
                Reflect.get(globalThis, '__siteStrictLifecycle'),
              )
            : null;
          if (strictMode) assert.equal(strictMode.created, strictMode.removed);
          let nodeAxe = null;
          if (id === 'react-nodes') {
            nodeAxe = [];
            for (const colorScheme of ['light', 'dark'])
              for (const forcedColors of ['none', 'active']) {
                const auditPage = await context.newPage();
                try {
                  await auditPage.emulateMedia({ colorScheme, forcedColors });
                  await auditPage.goto(`${url}/${id}.html`);
                  await auditPage.locator('.accessiblit-launcher').waitFor();
                  const closed = (
                    await new AxeBuilder({ page: auditPage }).analyze()
                  ).violations;
                  await auditPage.locator('.accessiblit-launcher').click();
                  await auditPage.locator('[data-node=title]').waitFor();
                  const fill = await auditPage
                    .locator('.accessiblit-emblem [data-node=logo] path')
                    .evaluate((path) => ({
                      fill: globalThis.getComputedStyle(path).fill,
                      ink: globalThis.getComputedStyle(
                        path.closest('.accessiblit-emblem'),
                      ).color,
                    }));
                  assert.equal(
                    fill.fill,
                    fill.ink,
                    'custom SVG must inherit its contrasting icon colour',
                  );
                  const open = (
                    await new AxeBuilder({ page: auditPage }).analyze()
                  ).violations;
                  assert.deepEqual(closed, []);
                  assert.deepEqual(open, []);
                  nodeAxe.push({
                    colorScheme,
                    forcedColors,
                    closed: closed.length,
                    open: open.length,
                    fill,
                  });
                } finally {
                  await auditPage.close();
                }
              }
          }
          rows.push({
            browser: name,
            snippet: id,
            errors,
            cleanup: true,
            strictMode,
            nodeAxe,
          });
        } finally {
          await context.close();
        }
      }
    } finally {
      await browser.close();
    }
  }
  return rows;
}
