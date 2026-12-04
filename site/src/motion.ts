import { inView } from 'motion';

/** Enhance static pages without hiding content or moving focused controls. */
export function startSiteMotion(doc: Document): () => void {
  const view = doc.defaultView;
  if (!view) return () => {};

  const reduce = view.matchMedia('(prefers-reduced-motion: reduce)');
  const forced = view.matchMedia('(forced-colors: active)');
  const print = view.matchMedia('print');
  const active = new Map<Element, Animation>();
  let stopObserving: (() => void) | undefined;
  let disposed = false;

  const cancel = () => {
    for (const animation of active.values()) animation.cancel();
    active.clear();
  };
  const disabled = () =>
    reduce.matches ||
    forced.matches ||
    print.matches ||
    doc.hidden ||
    doc.documentElement.classList.contains('accessiblit-stop-animations');

  const update = () => {
    if (disposed) return;
    if (disabled()) {
      stopObserving?.();
      stopObserving = undefined;
      cancel();
      return;
    }
    if (stopObserving) return;
    const candidates = doc.querySelectorAll<HTMLElement>(
      '.product-hero h1, .page-hero h1, .section-heading, .journey-card, ' +
        '.benefit-card, .focus-scene, .format-grid, .principle-quote, ' +
        '.privacy-visual, .donation-card, ' +
        'main.wrap > h1, main.wrap > section, .page-grid > article, .mosaic-tile, .inner-band .wrap, ' +
        '.inner-content > section, .docs-start, .docs-article > section, ' +
        '.faq-list > details, .contact-intro, .toolkit-invitation, .footer-grid > div',
    );
    const selected = new Set<Element>(candidates);
    // Animate one containing section rather than stacking transforms on its descendants.
    const elements = Array.from(candidates).filter((element) => {
      for (
        let parent = element.parentElement;
        parent;
        parent = parent.parentElement
      )
        if (selected.has(parent)) return false;
      return true;
    });
    const visit = (element: Element) => {
      const leave = () => {
        active.get(element)?.cancel();
        active.delete(element);
      };
      // Returning a leave callback keeps the observer subscribed for the next entry.
      if (disabled() || element.contains(doc.activeElement)) return () => {};
      leave();
      // Side panels converge horizontally; the real toolkit rises between them.
      const desktop = view.matchMedia('(min-width: 49rem)').matches;
      const from =
        desktop && element.matches('.stage-reading')
          ? 'translateX(-80px)'
          : desktop && element.matches('.stage-studio')
            ? 'translateX(80px)'
            : element.matches('.toolkit-preview, .toolkit-detail-preview')
              ? desktop
                ? 'translateY(80px)'
                : 'translateY(12px)'
              : 'translateY(20px)';
      const product = element.matches(
        '.stage-satellite, .toolkit-preview, .toolkit-detail-preview, .store-browser',
      );
      const animation = element.animate(
        { transform: [from, 'translate(0px, 0px)'] },
        { duration: product ? 1000 : 650, easing: 'cubic-bezier(.22,1,.36,1)' },
      );
      animation.id = 'site-entry';
      active.set(element, animation);
      animation.onfinish = () => {
        if (active.get(element) !== animation) return;
        animation.cancel();
        active.delete(element);
      };
      return leave;
    };
    const products = doc.querySelectorAll<HTMLElement>(
      '.store-browser, .toolkit-preview, .toolkit-detail-preview, .stage-satellite',
    );
    const stopContent = inView(elements, visit);
    // Wait for deliberate product exposure rather than playing at the viewport edge.
    const stopProducts = inView(
      [...products].filter(
        (element) => !element.closest('[data-scroll-gallery]'),
      ),
      visit,
      { amount: 0.5 },
    );
    stopObserving = () => {
      stopContent();
      stopProducts();
    };
  };

  const observer = new view.MutationObserver(update);
  observer.observe(doc.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  for (const media of [reduce, forced, print])
    media.addEventListener('change', update);
  doc.addEventListener('visibilitychange', update);
  doc.addEventListener('focusin', cancel);
  update();

  const dispose = () => {
    disposed = true;
    observer.disconnect();
    stopObserving?.();
    cancel();
    for (const media of [reduce, forced, print])
      media.removeEventListener('change', update);
    doc.removeEventListener('visibilitychange', update);
    doc.removeEventListener('focusin', cancel);
    view.removeEventListener('pagehide', dispose);
  };
  view.addEventListener('pagehide', dispose);
  return dispose;
}
