/** Give visible card groups reversible depth while focused controls stay stationary. */
export function startContentScroll(doc: Document): () => void {
  const view = doc.defaultView;
  if (!view) return () => {};
  const scenes = [
    { selector: '.journey-grid', property: '--site-journey-drift' },
    { selector: '.benefit-grid', property: '--site-benefit-drift' },
    { selector: '.integration-section', property: '--site-format-drift' },
    { selector: '.values-grid', property: '--site-values-drift' },
    { selector: '.page-contact .page-grid', property: '--site-contact-drift' },
    { selector: '.docs-steps', property: '--site-docs-drift' },
  ].flatMap(({ selector, property }) => {
    const element = doc.querySelector<HTMLElement>(selector);
    return element ? [{ element, property, top: 0, height: 1 }] : [];
  });
  if (!scenes.length) return () => {};
  const root = doc.documentElement;
  const previous = scenes.map(({ property }) => ({
    property,
    value: root.style.getPropertyValue(property),
    priority: root.style.getPropertyPriority(property),
  }));
  const hadStyle = root.hasAttribute('style');
  const controller = new view.AbortController();
  const options = { signal: controller.signal };
  const media = [
    view.matchMedia('(prefers-reduced-motion: reduce)'),
    view.matchMedia('(forced-colors: active)'),
    view.matchMedia('print'),
    view.matchMedia('(max-width: 48rem)'),
  ];
  const visible = new Set<Element>();
  let frame = 0;
  let dirty = true;
  let keyboard = false;
  let disposed = false;
  const disabled = () =>
    keyboard ||
    doc.hidden ||
    media.some((m) => m.matches) ||
    root.classList.contains('accessiblit-stop-animations');
  const restore = () => {
    if (frame) view.cancelAnimationFrame(frame);
    frame = 0;
    for (const { property, value, priority } of previous) {
      if (value) root.style.setProperty(property, value, priority);
      else root.style.removeProperty(property);
    }
    if (!hadStyle && root.getAttribute('style') === '')
      root.removeAttribute('style');
  };
  const schedule = () => {
    if (disposed || frame || disabled() || !visible.size) return;
    frame = view.requestAnimationFrame(() => {
      frame = 0;
      if (disposed || disabled()) return;
      if (dirty) {
        // Batch geometry only after layout changes; scroll frames use cached positions.
        for (const scene of scenes) {
          const box = scene.element.getBoundingClientRect();
          scene.top = box.top + view.scrollY;
          scene.height = Math.max(1, box.height);
        }
        dirty = false;
      }
      for (const { element, property, top, height } of scenes) {
        if (!visible.has(element)) continue;
        const progress = Math.max(
          -1,
          Math.min(
            1,
            (view.scrollY + view.innerHeight / 2 - top - height / 2) /
              (view.innerHeight + height),
          ),
        );
        root.style.setProperty(property, progress.toFixed(4));
      }
    });
  };
  const update = () => {
    dirty = true;
    if (disabled()) restore();
    else schedule();
  };
  const intersection = new view.IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    if (visible.size) schedule();
    else restore();
  });
  scenes.forEach(({ element }) => intersection.observe(element));
  const resize = new view.ResizeObserver(update);
  resize.observe(doc.body);
  scenes.forEach(({ element }) => resize.observe(element));
  const classes = new view.MutationObserver(update);
  classes.observe(root, { attributes: true, attributeFilter: ['class'] });
  for (const query of media) query.addEventListener('change', update, options);
  doc.addEventListener('visibilitychange', update, options);
  doc.addEventListener(
    'focusin',
    () => {
      keyboard = true;
      restore();
    },
    options,
  );
  const resume = () => {
    keyboard = false;
    schedule();
  };
  view.addEventListener('wheel', resume, { ...options, passive: true });
  view.addEventListener('touchmove', resume, { ...options, passive: true });
  view.addEventListener('scroll', schedule, { ...options, passive: true });
  view.addEventListener('resize', update, options);
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    restore();
    intersection.disconnect();
    resize.disconnect();
    classes.disconnect();
    controller.abort();
  };
  view.addEventListener('pagehide', dispose, options);
  return dispose;
}
