'use client';
import { createElement, Fragment, memo, useEffect, useRef } from 'react';
import { NodeSlots } from './node-slots';
import type { A11yLensWidgetProps } from './node-types';
export type { A11yLensNodes, A11yLensWidgetProps } from './node-types';
import type { RefObject } from 'react';
import { init } from '@widgets/a11ylens';
import type { A11yLensInstance, A11yLensOptions } from '@widgets/a11ylens';

/** The ref becomes available after commit; memoize options to avoid unnecessary replacement. */
export function useA11yLens(
  options?: A11yLensOptions,
): RefObject<A11yLensInstance | null> {
  const instance = useRef<A11yLensInstance | null>(null);
  useEffect(() => {
    const owned = init(options);
    instance.current = owned;
    return () => {
      owned.destroy();
      if (instance.current === owned) instance.current = null;
    };
  }, [options]);
  return instance;
}

const Owner = memo(function Owner(options: A11yLensOptions): null {
  useA11yLens(options);
  return null;
});

/** Node props decorate presentation only; the memoized owner retains state when nodes change. */
export const A11yLensWidget = memo(function A11yLensWidget(
  props: A11yLensWidgetProps,
) {
  const { title, description, icon, closeIcon, icons, ...options } = props;
  const nodes = { title, description, icon, closeIcon, icons };
  const hasNodes = Object.values(nodes).some(
    (value) => value !== undefined && value !== null && value !== false,
  );
  return createElement(
    Fragment,
    null,
    createElement(Owner, options),
    hasNodes ? createElement(NodeSlots, nodes) : null,
  );
});

/** Compatibility alias; new integrations should use A11yLensWidget. */
export const AccessiblitWidget = A11yLensWidget;
/** Compatibility alias; new integrations should use useA11yLens. */
export const useAccessiblit = useA11yLens;
