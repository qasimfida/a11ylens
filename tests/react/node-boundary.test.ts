import { act, createElement } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import { NodeBoundary } from '../../src/react/node-boundary';
import { mountNode } from '../../src/react/portal-dom';

it('keeps invalid JavaScript node values inside their own fallback boundary', async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const element = document.createElement('h2');
  element.textContent = 'Default title';
  document.body.append(element);
  const invalid = { not: 'a React node' } as unknown as ReactNode;
  const mount = mountNode({
    key: 'title',
    element,
    node: invalid,
    decorative: false,
  });
  const root = createRoot(mount.container);
  try {
    await act(() =>
      root.render(createElement(NodeBoundary, { mount, children: invalid })),
    );
    expect(mount.fallback.hidden).toBe(false);
    expect(mount.fallback.textContent).toBe('Default title');
    expect(warn).toHaveBeenCalledTimes(1);
    expect(mount.container.isConnected).toBe(true);
  } finally {
    await act(() => root.unmount());
    mount.restore();
    element.remove();
    vi.restoreAllMocks();
  }
});
