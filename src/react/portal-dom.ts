import type { ReactNode } from 'react';
import type { FeatureId } from '@widgets/a11ylens';
import type { A11yLensNodes } from './node-types';

/** Stable presentation targets retain native controls, labels and owned listeners. */
export interface NodeTarget {
  key: string;
  element: Element;
  node: ReactNode;
  decorative: boolean;
}
/** React owns only this container; restoring fallback never removes React's children. */
export interface NodeMount extends NodeTarget {
  container: HTMLElement;
  fallback: HTMLElement;
  restore(): void;
}
const supplied = (node: ReactNode) =>
  node !== undefined && node !== null && node !== false && node !== '';

/** Resolve registry-provided identifiers without interpolating caller strings into selectors. */
export function nodeTargets(
  root: ShadowRoot,
  nodes: A11yLensNodes,
): NodeTarget[] {
  const targets: NodeTarget[] = [];
  const add = (
    key: string,
    element: Element | null,
    node: ReactNode,
    decorative = true,
  ) => {
    if (element && supplied(node))
      targets.push({ key, element, node, decorative });
  };
  add(
    'title',
    root.querySelector('.accessiblit-heading h2'),
    nodes.title,
    false,
  );
  add(
    'description',
    root.querySelector('.accessiblit-intro'),
    nodes.description,
    false,
  );
  add('launcher', root.querySelector('.accessiblit-launcher'), nodes.icon);
  // The header identity is lazy: wait for its default before capturing the fallback.
  const emblem = root.querySelector('.accessiblit-emblem');
  add('header', emblem?.querySelector('svg') ? emblem : null, nodes.icon);
  add('close', root.querySelector('.accessiblit-close'), nodes.closeIcon);
  for (const element of root.querySelectorAll<HTMLElement>(
    '[data-accessiblit-icon]',
  )) {
    const key = element.dataset.accessiblitIcon!;
    const id = key.slice(key.indexOf(':') + 1) as FeatureId;
    add(key, element, nodes.icons?.[id]);
  }
  return targets;
}

/** Retain original nodes so removing customization restores the exact default artwork/text. */
export function mountNode(target: NodeTarget): NodeMount {
  const doc = target.element.ownerDocument;
  const fallback = doc.createElement('span');
  fallback.className = 'accessiblit-react-fallback';
  fallback.hidden = false;
  fallback.append(...Array.from(target.element.childNodes));
  const container = doc.createElement('span');
  container.className = target.decorative
    ? 'accessiblit-react-icon'
    : 'accessiblit-react-text';
  if (target.decorative) container.setAttribute('aria-hidden', 'true');
  target.element.append(fallback, container);
  return {
    ...target,
    container,
    fallback,
    restore() {
      for (const child of Array.from(fallback.childNodes))
        target.element.insertBefore(child, fallback);
      fallback.remove();
      container.remove();
    },
  };
}
