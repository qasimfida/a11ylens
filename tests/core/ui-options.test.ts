import { afterEach, expect, it, vi } from 'vitest';
import { resolveOptions } from '../../src/core/options';
afterEach(() => vi.restoreAllMocks());

it('snapshots only supported presentation fields without mutating caller data', () => {
  const ui = {
    branding: { name: 'My tools', logo: ['M4 4h16v16H4z'] },
    icons: { darkMode: ['M4 12h16'] },
    closeIcon: ['M6 6l12 12'],
    columns: 3,
    sections: [{ id: 'navigation', label: 'Find your place', columns: 1 }],
    shortcuts: ['darkMode', 'darkMode', 'stopAnimations'],
    optionLabels: { textAlign: ['Default', 'Start', 'Middle', 'End'] },
  };
  const result = resolveOptions({ ui }).ui;
  expect(result.shortcuts).toEqual(['darkMode', 'stopAnimations']);
  expect(result.columns).toBe(3);
  ui.branding.logo[0] = 'bad';
  ui.icons.darkMode.push('bad');
  ui.sections[0]!.label = 'Changed';
  ui.optionLabels.textAlign[0] = 'Changed';
  expect(result.branding?.logo).toEqual(['M4 4h16v16H4z']);
  expect(result.icons?.darkMode).toHaveLength(1);
  expect(result.sections?.[0]?.label).toBe('Find your place');
  expect(result.optionLabels?.textAlign?.[0]).toBe('Default');
  expect(resolveOptions({ ui: { shortcuts: false } }).ui.shortcuts).toBe(false);
});

it('rejects unsafe markup, invalid layouts and prototype pollution with warnings', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const result = resolveOptions({
    ui: JSON.parse(
      '{"__proto__":{"polluted":true},"columns":9,"branding":{"name":"","logo":["<svg onload=x>"]},"icons":{"constructor":["M1 1"],"darkMode":["url(https://example.com)"]},"sections":[{"id":"unknown"}],"shortcuts":["unknown"],"closeIcon":[],"optionLabels":{"textAlign":[""]}}',
    ),
  });
  expect(result.ui).toEqual({
    branding: {},
    icons: {},
    sections: [],
    optionLabels: {},
  });
  expect(Object.prototype).not.toHaveProperty('polluted');
  expect(warn).toHaveBeenCalled();
});

it('contains throwing getters and rejects inherited/custom prototype objects', () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  expect(resolveOptions({ ui: Object.create({ columns: 3 }) }).ui).toEqual({});
  expect(
    resolveOptions({
      ui: {
        get branding() {
          throw new Error('blocked');
        },
      },
    }).ui,
  ).toEqual({});
  expect(
    resolveOptions({
      ui: {
        columns: undefined,
        branding: { unknown: true },
        sections: [{ id: 'content', columns: 7, label: '' }, { id: 'content' }],
      },
    }).ui.sections,
  ).toEqual([{ id: 'content' }]);
});

it.each([
  'M',
  'MZ',
  'M1',
  'M1 2h',
  'M1 2 A2 2 0 3 1 4 4',
  'M1 2 javascript:bad',
  'M1e999 2',
  'M10001 2',
  'M1 2' + 'h1'.repeat(513),
])('rejects malformed or oversized SVG path %s', (path) => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  expect(
    resolveOptions({ ui: { closeIcon: [path] } }).ui.closeIcon,
  ).toBeUndefined();
});
it('accepts bounded numeric, relative, exponent and arc commands', () => {
  expect(
    resolveOptions({
      ui: {
        closeIcon: [
          'M1e1 .5 h2 V4 C1 2 3 4 5 6 S1 2 3 4 Q1 2 3 4 T5 6 a2 2 0 0 1 4 4z',
        ],
      },
    }).ui.closeIcon,
  ).toHaveLength(1);
});

it('validates snapshots rather than rereading adversarial getters or sparse arrays', () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  let reads = 0;
  const logo = ['M1 2h3'];
  Object.defineProperty(logo, 0, {
    get() {
      reads++;
      return reads === 1 ? 'M1 2h3' : '<svg onload=bad>';
    },
  });
  let nameReads = 0;
  const options = resolveOptions({
    ui: {
      branding: {
        get name() {
          nameReads++;
          return nameReads === 1
            ? 'Reader'
            : {
                toString() {
                  throw new Error('unexpected');
                },
              };
        },
        logo,
      },
      sections: [
        {
          get id() {
            return 'content';
          },
          get label() {
            return 'Reading';
          },
        },
      ],
    },
  });
  expect(nameReads).toBe(1);
  expect(reads).toBe(1);
  expect(options.ui.branding).toEqual({ name: 'Reader', logo: ['M1 2h3'] });
  expect(options.ui.sections?.[0]).toEqual({ id: 'content', label: 'Reading' });
  expect(
    resolveOptions({
      ui: {
        closeIcon: new Array(1),
        shortcuts: new Array(1),
        optionLabels: { textAlign: new Array(4) },
      },
    }).ui,
  ).toEqual({ optionLabels: {} });
});

it('retains valid icon paths longer than the text-label limit', () => {
  const path = 'M1 2' + 'h1'.repeat(200);
  expect(
    resolveOptions({ ui: { icons: { darkMode: [path] } } }).ui.icons?.darkMode,
  ).toEqual([path]);
});
