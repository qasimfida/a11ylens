import { init, destroy } from '@widgets/a11ylens';
import type {
  FeatureId,
  A11yLensOptions,
  ChangeEvent,
  WidgetUIOptions,
} from '@widgets/a11ylens';
const features: FeatureId[] = [
  'fontSize',
  'lineHeight',
  'letterSpacing',
  'wordSpacing',
  'textAlign',
  'contentScale',
  'readableFont',
  'darkMode',
  'highContrast',
  'monochrome',
  'lowSaturation',
  'readingGuide',
  'readingMask',
  'highlightLinks',
  'highlightHeadings',
  'bigCursor',
  'stopAnimations',
  'focusHighlight',
];
const ui: WidgetUIOptions = {
  branding: { name: 'Reader', logo: ['M4 4h16v16H4z'] },
  columns: 3,
  sections: [{ id: 'navigation', label: 'Navigation', columns: 2 }],
  shortcuts: ['darkMode', 'readingGuide'],
  optionLabels: { textAlign: ['Default', 'Left', 'Centre', 'Right'] },
};
const options: A11yLensOptions = {
  ui,
  position: 'bottom-left',
  features,
  shortcut: false,
  offset: { x: 8, y: 8 },
  onChange(event: ChangeEvent) {
    const id: FeatureId = event.id;
    console.log(id, event.value);
  },
};
const widget = init(options);
const state: Record<FeatureId, unknown> = widget.getState();
widget.setFeature('bigCursor', 2);
widget.open();
widget.close();
widget.toggle();
widget.reset();
widget.destroy();
destroy();
console.log(state.fontSize);
// These must fail; unused expect-error directives fail the consumer compilation.
// @ts-expect-error Unknown feature names are not accepted.
const badId: FeatureId = 'madeUpFeature';
// @ts-expect-error Position autocomplete must retain the literal union.
init({ position: 'left-bottom' });
// @ts-expect-error Personal data is not part of the change event.
const badEvent: ChangeEvent = { id: 'fontSize', value: 110, email: 'fixture' };
console.log(badId, badEvent);

// @ts-expect-error Grid columns remain a bounded literal union.
const badGrid: WidgetUIOptions = { columns: 4 };
// @ts-expect-error Arbitrary HTML is not an accepted customization input.
const badMarkup: WidgetUIOptions = { html: '<div />' };
console.log(badGrid, badMarkup);
