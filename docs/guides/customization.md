# Customise the popup

The same `A11yLensOptions` object works with `init(options)`,
`useA11yLens(options)` and `<A11yLensWidget {...options} />`.
All overrides are optional; existing integrations keep their defaults.

## Start with one change

```js
import { init } from '@widgets/a11ylens';

const widget = init({ ui: { columns: 3 } });
// On unmount: widget.destroy();
```

All fields are optional. Change a title with `messages: { panelTitle: 'Reading tools' }`,
a title with `messages: { panelTitle: 'Your site' }`, or shortcuts with
`ui: { shortcuts: ['darkMode', 'readingGuide'] }`. Combine fields inside one `ui`
or `messages` object. Options are a snapshot; mutating them after init has no effect.

The [live property recipes and framework guide](https://qasimfida.github.io/a11ylens/install/#popup-customization)
shows every presentation property separately, then reuses one `a11ylens-options.js`
file for JavaScript, TypeScript, React, Next.js, Vue, Angular, HTML, WordPress and Shopify.
No adapter, builder, raw HTML or extra configuration dependency is required.

## Complete reference example

```ts
import { init, type A11yLensOptions } from '@widgets/a11ylens';

const options = {
  messages: {
    launcher: 'Open reading tools',
    panelTitle: 'Reading tools',
    panelDescription: 'Make this page comfortable for you.',
    close: 'Dismiss',
    reset: 'Reset preferences',
    increase: 'Increase',
    decrease: 'Decrease',
    quickControls: 'Favourites',
    featureLabels: { darkMode: 'Night view' },
    featureDescriptions: { darkMode: 'Use a darker page palette.' },
  },
  ui: {
    branding: {
      name: 'Your site',
      logo: ['M5 4h4v12h10v4H5z', 'M3 8V3h5M16 3h5v5'],
    },
    columns: 2,
    sections: [
      { id: 'navigation', label: 'Find your place', columns: 3 },
      { id: 'content', label: 'Reading', columns: 2 },
      { id: 'colour', label: 'Appearance', columns: 2 },
    ],
    shortcuts: ['darkMode', 'readingGuide', 'stopAnimations', 'focusHighlight'],
    icons: { darkMode: ['M20 15a9 9 0 0 1-11-11A9 9 0 1 0 20 15z'] },
    closeIcon: ['M6 6l12 12M18 6 6 18'],
    optionLabels: { textAlign: ['Default', 'Left', 'Centre', 'Right'] },
  },
} satisfies A11yLensOptions;

const widget = init(options);
// Later, when removing the integration:
widget.destroy();
```

In React, import `A11yLensWidget` from `@widgets/a11ylens/react` and pass the
same options as props. Keep the options object outside the component or memoize
it; changed options replace the singleton safely, including in StrictMode.

## Behaviour and limits

- Binary feature cards are native buttons. Click, Enter or Space toggles the
  whole card. A selected check mark and `aria-pressed` supplement colour.
- The compact header has no separate brand name. `ui.branding.name` remains
  accepted for compatibility; use `messages.panelTitle` for visible header text.
- Logo paths are local, stroke-based SVG geometry in a fixed 24×24 viewBox.
  The launcher and popup use the same logo. The header uses a monogram rather than a wordmark.
- Feature icons are shared by cards and shortcuts. The optional `closeIcon`
  changes artwork only; `messages.close` always supplies its accessible name.
- Shortcuts preserve the supplied order, show at most six available binary
  features, and respect `features`/`exclude`. Set `shortcuts: false` or `[]` to
  hide them. Header actions wrap into centred rows on narrow screens.
- Columns accept only 1, 2 or 3. Section columns override the global value.
  Three-column grids apply to binary cards; larger controls remain full width.
  Narrow containers reduce columns to preserve readable labels and targets.
- Sections accept the three registry groups in any order. Missing groups are
  appended, so an omitted section never silently hides enabled controls. Use
  `features`/`exclude` to choose which controls are available. A section label
  overrides its corresponding message label.
- `optionLabels` must contain exactly one non-empty label per registry option,
  in its existing order. Invalid lengths warn and fall back. Values, callbacks,
  persistence, feature behaviour and announcements retain the same semantics.
- `messages` controls titles, descriptions, button names and feature labels.
  Do not rename a feature or option to imply behaviour it does not provide.
- Strings are plain text, never HTML. SVG markup, URLs, callbacks, arbitrary CSS,
  event handlers and foreign elements are not customization inputs. Icons allow
  at most 16 paths, 2,048 characters and 512 tokens per path, with bounded numeric
  coordinates. Invalid fields warn and fall back without breaking the host.
- Options are copied during init. Mutating the caller's object afterward does
  not change the active popup. Call init again or update memoized React props.
- Customization is not persisted and introduces no requests or storage keys.
  OS forced colours and accessible focus/target behaviour remain enforced.

## React nodes

`A11yLensWidgetProps` adds `title`, `description`, `icon`, `closeIcon` and
`icons` (a feature-id map) as `ReactNode` values. For example:

```tsx
<A11yLensWidget
  title={<strong>Reading tools</strong>}
  icon={<LocalLogo />}
  closeIcon={<LocalCloseIcon />}
  icons={{ darkMode: <LocalMoonIcon /> }}
/>
```

These props belong to the React component, not `init()` or `useA11yLens()`.
React and ReactDOM >=17 are matching optional peers required by the React entry. Portals
retain application context/events. A node-only update preserves the open
instance and settings; removing props restores the original content. Broken
nodes restore their fallback independently. The custom title's rendered text
names the dialog; `messages.panelTitle` remains its fallback. Button labels
remain `messages.close` and feature labels. Icon nodes are decorative.

Use trusted, synchronous inline text/local SVG. Use `currentColor` for SVG
fill/stroke to follow light, dark and forced-colour palettes. React nodes are application code:
they are not HTML sanitization. Do not put remote resources, fetching components,
raw untrusted HTML or interactive controls in these presentation slots. Core
JS/TS and other frameworks continue to use messages and bounded vector paths.
See the complete React example in the installation guide.
