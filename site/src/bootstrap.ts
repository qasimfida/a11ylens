import type { init } from '@widgets/a11ylens';

declare const A11yLens: { init: typeof init };

// A classic head script applies persisted preferences before the body is parsed.
const widget = A11yLens.init();
document.addEventListener('accessiblit:open-demo', () => widget.open());
