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
    const parents = [
      ...new Set(elements.map((element) => element.parentElement!)),
    ];
    const visible = new Set<Element>();
    let frame = 0;
    let geometry: { element: HTMLElement; top: number; height: number }[] = [];
    const measure = () => {
      cancel();
      geometry = elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { element, top: rect.top + view.scrollY, height: rect.height };
      });
      schedule();
    };
    const render = () => {
      frame = 0;
      for (const { element, top, height } of geometry) {
        const y = top - view.scrollY;
        const progress = Math.max(
          0,
          Math.min(
            1,
            (view.innerHeight * 0.92 - y) / (view.innerHeight * 0.37),
          ),
        );
        if (
          !visible.has(element.parentElement!) ||
          y + height < 0 ||
          y > view.innerHeight ||
          progress === 1 ||
          element.contains(doc.activeElement)
        ) {
          active.get(element)?.cancel();
          active.delete(element);
          continue;
        }
        let animation = active.get(element);
        if (!animation) {
          animation = element.animate(
            { transform: ['translateY(20px)', 'translateY(0px)'] },
            { duration: 1000, fill: 'both', easing: 'linear' },
          );
          animation.id = 'site-entry';
          animation.pause();
          active.set(element, animation);
        }
        // Scroll owns the clock: upward movement reverses the same reveal.
        animation.currentTime = progress * 1000;
      }
    };
    const schedule = () => {
      if (!frame) frame = view.requestAnimationFrame(render);
    };
    const stopContent = inView(parents, (parent) => {
      visible.add(parent);
      schedule();
      return () => {
        visible.delete(parent);
        schedule();
      };
    });
    const resize = new view.ResizeObserver(measure);
    resize.observe(doc.body);
    view.addEventListener('scroll', schedule, { passive: true });
    view.addEventListener('resize', measure);
    measure();
    stopObserving = () => {
      stopContent();
      resize.disconnect();
      view.removeEventListener('scroll', schedule);
      view.removeEventListener('resize', measure);
      view.cancelAnimationFrame(frame);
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
