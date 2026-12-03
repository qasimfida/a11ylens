'use client';
import { memo, useEffect, useRef } from 'react';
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

/** One component per document owns the singleton; it renders no server or hydration markup. */
export const A11yLensWidget = memo(function A11yLensWidget(
  options: A11yLensOptions,
): null {
  useA11yLens(options);
  return null;
});

/** Compatibility alias; new integrations should use A11yLensWidget. */
export const AccessiblitWidget = A11yLensWidget;
/** Compatibility alias; new integrations should use useA11yLens. */
export const useAccessiblit = useA11yLens;
