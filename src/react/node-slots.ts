import { createElement, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { A11yLensNodes } from './node-types';
import { mountNode, nodeTargets } from './portal-dom';
import type { NodeMount } from './portal-dom';
import { NodeBoundary } from './node-boundary';

/** Portals keep application context and event handling inside the existing open shadow root. */
export function NodeSlots(nodes: A11yLensNodes) {
  const latest = useRef(nodes);
  latest.current = nodes;
  const synchronize = useRef<() => void>(() => {});
  const [mounts, setMounts] = useState<NodeMount[]>([]);
  useEffect(() => {
    let disposed = false;
    const entries = new Map<string, NodeMount>();
    let mounted: NodeMount[] = [];
    let shadow: ShadowRoot | null = null;
    let body: HTMLElement | null = null;
    let originalLabel: string | null = null;
    const sync = () => {
      if (disposed) return;
      const nextRoot =
        document.body?.querySelector('[data-accessiblit-host]')?.shadowRoot ??
        null;
      if (shadow && !nextRoot) {
        // A direct destroy must release bridge observers even while React stays mounted.
        bodyObserver.disconnect();
        documentObserver.disconnect();
      }
      if (nextRoot !== shadow) {
        shadowObserver.disconnect();
        for (const entry of entries.values()) entry.restore();
        entries.clear();
        shadow = nextRoot;
        originalLabel =
          shadow?.querySelector('[role=dialog]')?.getAttribute('aria-label') ??
          null;
        if (shadow) {
          if (document.body)
            bodyObserver.observe(document.body, { childList: true });
          documentObserver.observe(document.documentElement, {
            childList: true,
          });
          shadowObserver.observe(shadow, {
            childList: true,
            subtree: true,
            characterData: true,
          });
        }
      }
      const targets = shadow ? nodeTargets(shadow, latest.current) : [];
      for (const [key, entry] of entries) {
        if (
          !targets.some(
            (target) => target.key === key && target.element === entry.element,
          )
        ) {
          entry.restore();
          entries.delete(key);
        }
      }
      for (const target of targets)
        if (!entries.has(target.key))
          entries.set(target.key, mountNode(target));
      const label =
        entries.get('title')?.container.textContent?.trim() || originalLabel;
      if (label)
        shadow
          ?.querySelector('[role=dialog]')
          ?.setAttribute('aria-label', label);
      const next = [...entries.values()];
      if (
        mounted.length !== next.length ||
        mounted.some((entry, i) => entry !== next[i])
      ) {
        mounted = next;
        setMounts(next);
      }
    };
    const shadowObserver = new MutationObserver(sync);
    const bodyObserver = new MutationObserver(sync);
    const connect = () => {
      if (body !== document.body) {
        bodyObserver.disconnect();
        body = document.body;
        if (body) bodyObserver.observe(body, { childList: true });
      }
      sync();
    };
    const documentObserver = new MutationObserver(connect);
    documentObserver.observe(document.documentElement, { childList: true });
    synchronize.current = sync;
    connect();
    return () => {
      disposed = true;
      synchronize.current = () => {};
      for (const observer of [documentObserver, bodyObserver, shadowObserver])
        observer.disconnect();
      if (originalLabel)
        shadow
          ?.querySelector('[role=dialog]')
          ?.setAttribute('aria-label', originalLabel);
      for (const entry of entries.values()) entry.restore();
    };
  }, []);
  useEffect(() => synchronize.current(), [nodes]);
  return mounts.map((mount) => {
    const value =
      mount.key === 'title'
        ? nodes.title
        : mount.key === 'description'
          ? nodes.description
          : mount.key === 'close'
            ? nodes.closeIcon
            : ['header', 'launcher'].includes(mount.key)
              ? nodes.icon
              : nodes.icons?.[
                  mount.key.slice(
                    mount.key.indexOf(':') + 1,
                  ) as keyof NonNullable<A11yLensNodes['icons']>
                ];
    return createPortal(
      createElement(NodeBoundary, { mount, children: value }),
      mount.container,
      mount.key,
    );
  });
}
