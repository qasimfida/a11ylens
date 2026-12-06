import { presentFeature } from '../../src/ui/customization';
import { testFeatures } from '../helpers/features';
import { afterEach, expect, it, vi } from 'vitest';
import { init, destroy } from '../../src/index';
afterEach(() => {
  destroy();
  vi.restoreAllMocks();
});

it('customises identity, sections, buttons, option labels and available shortcuts through init', async () => {
  const instance = init({
    persist: false,
    exclude: ['highContrast'],
    messages: {
      panelTitle: 'Reading tools',
      panelDescription: 'Choose your view.',
      close: 'Dismiss',
      reset: 'Start again',
      featureLabels: { darkMode: 'Night view' },
    },
    ui: {
      branding: { name: 'Reader', logo: ['M4 4h16v16H4z'] },
      icons: { darkMode: ['M5 12h14'] },
      closeIcon: ['M6 6l12 12'],
      columns: 3,
      sections: [{ id: 'navigation', label: 'Find your place', columns: 1 }],
      shortcuts: ['highContrast', 'fontSize', 'darkMode'],
      optionLabels: { textAlign: ['Default', 'Start', 'Middle', 'End'] },
    },
  });
  instance.open();
  const root = document.querySelector('[data-accessiblit-host]')!.shadowRoot!;
  expect(root.querySelector('[role=dialog]')?.getAttribute('aria-label')).toBe(
    'Reading tools',
  );
  expect(root.querySelector('.accessiblit-brand')).toBeNull();
  expect(root.querySelector('.accessiblit-quick-label')?.textContent).toBe(
    'Quick controls',
  );
  expect(
    root.querySelector('.accessiblit-launcher path')?.getAttribute('d'),
  ).toBe('M4 4h16v16H4z');
  expect(
    root.querySelector('.accessiblit-emblem path')?.getAttribute('d'),
  ).toBe('M4 4h16v16H4z');
  expect([...root.querySelectorAll('h3')].map((e) => e.textContent)).toEqual([
    'Find your place',
    'Content',
    'Colour and contrast',
  ]);
  expect(
    [...root.querySelectorAll('.accessiblit-group')].map((e) =>
      e.getAttribute('data-columns'),
    ),
  ).toEqual(['1', '3', '3']);
  expect(root.querySelectorAll('.accessiblit-quick-action')).toHaveLength(1);
  const quick = root.querySelector<HTMLButtonElement>(
    '.accessiblit-quick-action',
  )!;
  expect(quick.querySelector('path')?.getAttribute('d')).toBe('M5 12h14');
  quick.click();
  const card = root.querySelector<HTMLButtonElement>(
    '.accessiblit-toggle[aria-label="Night view"]',
  )!;
  expect(card.getAttribute('aria-pressed')).toBe('true');
  card.click();
  expect(quick.getAttribute('aria-pressed')).toBe('false');
  const start = root.querySelector<HTMLInputElement>('input[value=left]')!;
  expect(start.getAttribute('aria-label')).toBe('Start');
  start.click();
  await vi.waitFor(() =>
    expect(root.querySelector('[role=status]')?.textContent).toBe(
      'Text alignment Start',
    ),
  );
  root.querySelector<HTMLButtonElement>('.accessiblit-reset')!.click();
  expect(instance.getState().textAlign).toBe('off');
});

it('hides shortcuts explicitly and renders markup-like labels as inert text', () => {
  const instance = init({
    persist: false,
    messages: { panelTitle: '<img src=x onerror=alert(1)>' },
    ui: { branding: { name: '<script>bad</script>' }, shortcuts: false },
  });
  instance.open();
  const root = document.querySelector('[data-accessiblit-host]')!.shadowRoot!;
  expect(root.querySelector('img,script')).toBeNull();
  expect(root.querySelector('h2')?.textContent).toBe(
    '<img src=x onerror=alert(1)>',
  );
  expect(
    root.querySelector<HTMLElement>('.accessiblit-quick-actions')?.hidden,
  ).toBe(true);
});

it('falls back and warns when option labels do not match registry values', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  init({
    persist: false,
    ui: { optionLabels: { textAlign: ['Wrong'], darkMode: ['Wrong'] } },
  }).open();
  const root = document.querySelector('[data-accessiblit-host]')!.shadowRoot!;
  expect(
    root.querySelector('input[value=left]')?.getAttribute('aria-label'),
  ).toBe('Left');
  expect(warn).toHaveBeenCalledTimes(2);
});

it('reuses unmodified registry metadata and clones only actual overrides', () => {
  const feature = testFeatures()[1]!;
  expect(presentFeature(feature, {})).toBe(feature);
  expect(presentFeature(feature, { icons: { fontSize: ['M1 2h3'] } })).toBe(
    feature,
  );
  const customised = presentFeature(feature, {
    icons: { darkMode: ['M1 2h3'] },
  });
  expect(customised).not.toBe(feature);
  expect(customised.apply).toBe(feature.apply);
  expect(customised.control).toBe(feature.control);
});
