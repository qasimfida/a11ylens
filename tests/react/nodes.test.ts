import {
  act,
  createContext,
  createElement,
  StrictMode,
  useContext,
} from 'react';
import { createRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { A11yLensWidget } from '../../src/react';
import { destroy } from '../../src/index';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
let app: ReturnType<typeof createRoot> | undefined;
let container: HTMLElement;
afterEach(async () => {
  if (app) await act(() => app!.unmount());
  app = undefined;
  destroy();
  container?.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
const svg = (name: string) =>
  createElement(
    'svg',
    { 'data-node': name, viewBox: '0 0 24 24' },
    createElement('path', { d: 'M6 12h12' }),
  );
async function render(
  node: Parameters<ReturnType<typeof createRoot>['render']>[0],
) {
  if (!app) {
    container = document.createElement('div');
    document.body.append(container);
    app = createRoot(container);
  }
  await act(() => app!.render(node));
}
async function ready(assertion: () => void) {
  await act(async () => {
    await vi.waitFor(assertion);
  });
}
const shadow = () =>
  document.querySelector('[data-accessiblit-host]')!.shadowRoot!;
async function open() {
  await act(() =>
    shadow().querySelector<HTMLButtonElement>('.accessiblit-launcher')!.click(),
  );
}

it('renders real contextual React nodes in title, shared icons and close without replacing controls', async () => {
  const Context = createContext('Reader');
  function Title() {
    return createElement('strong', null, useContext(Context));
  }
  const onChange = vi.fn();
  const props = {
    persist: false,
    onChange,
    title: createElement(Title),
    description: createElement('em', null, 'Your preferences'),
    icon: svg('logo'),
    closeIcon: svg('close'),
    icons: { darkMode: svg('moon') },
  };
  await render(
    createElement(
      Context.Provider,
      { value: 'Reading tools' },
      createElement(StrictMode, null, createElement(A11yLensWidget, props)),
    ),
  );
  await open();
  await ready(() =>
    expect(shadow().querySelector('h2 strong')?.textContent).toBe(
      'Reading tools',
    ),
  );
  expect(
    shadow().querySelector('[role=dialog]')?.getAttribute('aria-label'),
  ).toBe('Reading tools');
  expect(shadow().querySelector('.accessiblit-intro em')?.textContent).toBe(
    'Your preferences',
  );
  expect(shadow().querySelectorAll('[data-node=logo]')).toHaveLength(2);
  expect(shadow().querySelector('.accessiblit-emblem > svg')).toBeNull();
  expect(
    shadow()
      .querySelector('.accessiblit-emblem .accessiblit-react-fallback')
      ?.hasAttribute('hidden'),
  ).toBe(true);
  expect(
    shadow().querySelectorAll(
      '.accessiblit-emblem .accessiblit-react-fallback svg',
    ),
  ).toHaveLength(1);
  expect(shadow().querySelectorAll('[data-node=moon]')).toHaveLength(2);
  expect(
    shadow().querySelector('.accessiblit-close')?.getAttribute('aria-label'),
  ).toBe('Close');
  const host = document.querySelector('[data-accessiblit-host]');
  const toggle = shadow().querySelector<HTMLButtonElement>(
    '.accessiblit-binary-feature[aria-label="Dark mode"]',
  )!;
  await act(() => toggle.click());
  expect(onChange).toHaveBeenCalledWith({ id: 'darkMode', value: true });
  await render(
    createElement(
      Context.Provider,
      { value: 'Updated title' },
      createElement(StrictMode, null, createElement(A11yLensWidget, props)),
    ),
  );
  await ready(() =>
    expect(
      shadow().querySelector('[role=dialog]')?.getAttribute('aria-label'),
    ).toBe('Updated title'),
  );
  expect(document.querySelector('[data-accessiblit-host]')).toBe(host);
  expect(toggle.getAttribute('aria-pressed')).toBe('true');
  await render(createElement(A11yLensWidget, { persist: false, onChange }));
  await ready(() =>
    expect(shadow().querySelector('.accessiblit-react-fallback')).toBeNull(),
  );
});

it('node-only prop changes preserve the open instance and removing nodes restores original content', async () => {
  const icon = svg('logo');
  await render(
    createElement(A11yLensWidget, { persist: false, title: 'My title', icon }),
  );
  await open();
  await ready(() =>
    expect(shadow().querySelector('h2')?.textContent).toContain('My title'),
  );
  const host = document.querySelector('[data-accessiblit-host]');
  const toggle = shadow().querySelector<HTMLButtonElement>(
    '.accessiblit-binary-feature',
  )!;
  await act(() => toggle.click());
  await render(
    createElement(A11yLensWidget, {
      persist: false,
      title: createElement('b', null, 'Changed'),
      icon,
    }),
  );
  await ready(() =>
    expect(shadow().querySelector('h2 b')?.textContent).toBe('Changed'),
  );
  expect(document.querySelector('[data-accessiblit-host]')).toBe(host);
  expect(toggle.getAttribute('aria-pressed')).toBe('true');
  await render(createElement(A11yLensWidget, { persist: false }));
  expect(document.querySelector('[data-accessiblit-host]')).toBe(host);
  expect(shadow().querySelector('h2')?.textContent).toBe(
    'Accessibility options',
  );
  expect(
    shadow().querySelector('[role=dialog]')?.getAttribute('aria-label'),
  ).toBe('Accessibility options');
  expect(shadow().querySelector('.accessiblit-react-fallback')).toBeNull();
  expect(toggle.getAttribute('aria-pressed')).toBe('true');
});

it('isolates a throwing custom icon and restores the default', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  function Broken(): never {
    throw new Error('Owner component failed');
  }
  await render(
    createElement(A11yLensWidget, {
      persist: false,
      title: createElement('b', null, 'Still works'),
      closeIcon: createElement(Broken),
    }),
  );
  await open();
  await ready(() => expect(warn).toHaveBeenCalledTimes(1));
  expect(
    shadow()
      .querySelector('.accessiblit-close .accessiblit-react-fallback')
      ?.hasAttribute('hidden'),
  ).toBe(false);
  expect(shadow().querySelector('h2 b')?.textContent).toBe('Still works');
  await act(() =>
    shadow().querySelector<HTMLButtonElement>('.accessiblit-close')!.click(),
  );
  expect(shadow().querySelector<HTMLElement>('[role=dialog]')!.hidden).toBe(
    true,
  );
});

it('cleans portals after external destruction and under StrictMode without residue', async () => {
  container = document.createElement('div');
  document.body.append(container);
  app = createRoot(container);
  const before = document.documentElement.outerHTML;
  await render(
    createElement(
      StrictMode,
      null,
      createElement(A11yLensWidget, {
        persist: false,
        title: createElement('b', null, 'Tools'),
        icon: svg('logo'),
      }),
    ),
  );
  await open();
  await ready(() => expect(shadow().querySelector('h2 b')).not.toBeNull());
  await act(() => destroy());
  await act(() => app!.unmount());
  app = undefined;
  expect(document.documentElement.outerHTML).toBe(before);
});

it('disconnects all observers after direct destroy while the React owner remains mounted', async () => {
  const Native = MutationObserver;
  const active = new Set<MutationObserver>();
  class Tracked extends Native {
    observe(target: Node, options?: MutationObserverInit) {
      active.add(this);
      super.observe(target, options);
    }
    disconnect() {
      active.delete(this);
      super.disconnect();
    }
  }
  vi.stubGlobal('MutationObserver', Tracked);
  await render(
    createElement(A11yLensWidget, {
      persist: false,
      title: createElement('b', null, 'Tools'),
    }),
  );
  await open();
  await ready(() => expect(shadow().querySelector('h2 b')).not.toBeNull());
  expect(active.size).toBeGreaterThanOrEqual(3);
  await act(() => destroy());
  await ready(() => expect(active.size).toBe(0));
  expect(document.querySelector('[data-accessiblit-host]')).toBeNull();
});

it('renders no server markup even with node props', () => {
  expect(
    renderToString(
      createElement(A11yLensWidget, {
        title: createElement('b', null, 'Tools'),
        icon: svg('logo'),
      }),
    ),
  ).toBe('');
});
