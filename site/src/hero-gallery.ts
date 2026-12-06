/** Scrub four illustrative cards behind the real toolkit without moving its centre. */
export function startHeroGallery(doc: Document): () => void {
  const view = doc.defaultView;
  const stage = doc.querySelector<HTMLElement>('[data-scroll-gallery]');
  const centre = stage?.querySelector<HTMLElement>('.toolkit-preview');
  if (!view || !stage || !centre) return () => {};
  const layers = [
    ['.stage-reading', 'reading'],
    ['.stage-studio', 'studio'],
    ['.store-browser', 'store'],
    ['.floating-setting', 'setting'],
  ].flatMap(([selector, name]) => {
    const element = stage.querySelector<HTMLElement>(selector!);
    return element ? [{ element, name: name! }] : [];
  });
  const root = doc.documentElement;
  const progressKey = '--site-gallery-progress';
  const keys = [
    progressKey,
    ...layers.flatMap(({ name }) =>
      ['x', 'y', 'scale'].map((axis) => `--site-gallery-${name}-${axis}`),
    ),
  ];
  const previous = keys.map((property) => ({
    property,
    value: root.style.getPropertyValue(property),
    priority: root.style.getPropertyPriority(property),
  }));
  const hadStyle = root.hasAttribute('style');
  const controller = new view.AbortController(),
    options = { signal: controller.signal };
  const media = [
    view.matchMedia('(prefers-reduced-motion: reduce)'),
    view.matchMedia('(forced-colors: active)'),
    view.matchMedia('print'),
  ];
  let frame = 0,
    dirty = true,
    visible = false,
    keyboard = false,
    disposed = false,
    centreY = 0,
    travel = 1;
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
    dirty = true;
  };
  const schedule = () => {
    if (disposed || frame || !visible || disabled()) return;
    frame = view.requestAnimationFrame(() => {
      frame = 0;
      if (disposed || !visible || disabled()) return;
      if (dirty) {
        root.style.setProperty(progressKey, '0');
        // Read untransformed geometry once; root zoom must not double the CSS shifts.
        const bounds = stage.getBoundingClientRect(),
          main = centre.getBoundingClientRect();
        const zoom = bounds.width / Math.max(1, stage.offsetWidth);
        const geometry = layers.map((layer) => ({
          ...layer,
          box: layer.element.getBoundingClientRect(),
        }));
        centreY = main.top + view.scrollY + main.height / 2;
        travel = Math.max(
          32,
          Math.min(
            view.innerHeight * 0.2,
            main.height * 0.3,
            (view.innerHeight - main.height) * 0.35,
          ),
        );
        const captionTop =
          stage.querySelector('figcaption')?.getBoundingClientRect().top ??
          bounds.bottom;
        const clamp = (n: number, low: number, high: number) =>
          Math.max(low, Math.min(high, n));
        for (const { name, box } of geometry) {
          const scale = Math.max(
            0.1,
            Math.min(
              1,
              (main.width * 0.82) / Math.max(1, box.width),
              (main.height *
                (['reading', 'store'].includes(name) ? 0.44 : 0.82)) /
                Math.max(1, box.height),
            ),
          );
          const width = box.width * scale,
            height = box.height * scale;
          // Separate strips avoid mutual occlusion and keep every peek below sticky navigation.
          const peek = 0.08;
          let x = main.left + main.width / 2,
            y = main.top + main.height / 2;
          if (name === 'reading') {
            x = main.left + width * (0.5 - peek);
            y += main.height * 0.25;
          }
          if (name === 'studio') x = main.right - width * (0.5 - peek);
          if (name === 'store') {
            x = main.left + width * (0.5 - peek);
            y -= main.height * 0.25;
          }
          if (name === 'setting') y = main.bottom - height * (0.5 - peek);
          x = clamp(
            x,
            bounds.left + width / 2 + 4 * zoom,
            bounds.right - width / 2 - 4 * zoom,
          );
          y = clamp(
            y,
            bounds.top + height / 2 + 4 * zoom,
            captionTop - 12 * zoom - height / 2,
          );
          root.style.setProperty(
            `--site-gallery-${name}-x`,
            `${(x - box.left - box.width / 2) / zoom}px`,
          );
          root.style.setProperty(
            `--site-gallery-${name}-y`,
            `${(y - box.top - box.height / 2) / zoom}px`,
          );
          root.style.setProperty(`--site-gallery-${name}-scale`, String(scale));
        }
        dirty = false;
      }
      // Begin only once the main card reaches the viewport centre, never on first exposure.
      const start = Math.max(0, centreY - view.innerHeight / 2);
      const p = Math.max(0, Math.min(1, (view.scrollY - start) / travel));
      const next = (p * p * (3 - 2 * p)).toFixed(4);
      if (root.style.getPropertyValue(progressKey) !== next)
        root.style.setProperty(progressKey, next);
    });
  };
  const update = () => {
    dirty = true;
    if (disabled()) restore();
    else schedule();
  };
  const intersection = new view.IntersectionObserver(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) schedule();
      else restore();
    },
    { rootMargin: '120px 0px' },
  );
  intersection.observe(stage);
  const resize = new view.ResizeObserver(update);
  resize.observe(stage);
  resize.observe(doc.body);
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
