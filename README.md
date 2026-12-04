# a11ylens

a11ylens is a dependency-free accessibility personalisation widget with eighteen controls for text, colour and navigation. The package/import name is **`@widgets/a11ylens`** and the browser global is `A11yLens`. Use the built tarball or self-host the browser file for this version. Personalisation does not make a website WCAG compliant. See the [accessibility report](https://github.com/qasimfida/a11ylens/blob/main/docs/ACCESSIBILITY.md) for tested scope and remaining manual checks.

## CDN

The CDN snippet below remains the last published release, `@qasimfida/accessibility-widget@0.1.1`; it does not include the new panel design. Pin the version and keep its integrity value together. Use jsDelivr or [unpkg](https://unpkg.com/@qasimfida/accessibility-widget@0.1.1/dist/accessiblit.min.js) for the 0.1.1 IIFE.

```html
<script
  src="https://cdn.jsdelivr.net/npm/@qasimfida/accessibility-widget@0.1.1/dist/accessiblit.min.js"
  integrity="sha384-92p98tW9X5RIeEH3DgJaTj4mWx29zz9C5jAH1Jd+AeCQUHivVa6CYiWAkYtQ3JC3"
  crossorigin="anonymous"
></script>
<script>
  Accessiblit.init();
</script>
```

The hash is for the exact published IIFE, not a future build. `node scripts/sri.mjs` prints the hash of your local build; compare bytes before substituting a different version. For strict CSP, authorize the script source and your init script, and pass your nonce with `Accessiblit.init({ nonce })` for that release (or `A11yLens.init({ nonce })` with the new local build) for fallback style elements.

## npm

```sh
# Build and pack the source checkout first: npm ci && npm run build && npm pack
# In your application, install the resulting file:
npm install ./widgets-a11ylens-0.1.1.tgz
```

```ts
import { init } from '@widgets/a11ylens';

const widget = init({ position: 'bottom-left' });
// When this integration is removed:
widget.destroy();
```

Imports are SSR-safe; `init()` is inert without a DOM. Use one owner per document: calling `init()` again destroys the previous instance. Cleanup removes owned DOM, styles and listeners; saved preferences remain under the configured localStorage key.

Version 0.1.1 fixes scaling for text filled into existing empty nodes and reconciles restored settings at the parser-completion boundary. Upgrade from 0.1.0 to receive these fixes.

## React and Next.js

Version 0.1.1 corrects the React helper’s package imports and declarations. The optional `@widgets/a11ylens/react` entry exports `A11yLensWidget` and `useA11yLens`. The core effect below also works without using the helper.

```tsx
import { useEffect } from 'react';
import { init } from '@widgets/a11ylens';

export default function A11yLensDemo() {
  useEffect(() => {
    const widget = init({ position: 'bottom-right' });
    return () => widget.destroy();
  }, []);
  return null;
}
```

For Next.js App Router, put `'use client';` at the top of that component file, then render it from your layout. Keep React and DOM work inside this client boundary. The effect is safe under StrictMode and destroys the instance it created.

See the [installation examples](https://qasimfida.github.io/a11ylens/install/), [options reference](https://qasimfida.github.io/a11ylens/options/) and [integration contracts](https://github.com/qasimfida/a11ylens/blob/main/docs/guides/integrations.md). The [panel redesign and organization rename report](https://github.com/qasimfida/a11ylens/blob/main/reports/panel-redesign-and-package-rename.md) records the current local build and release blockers. The source demo loads a local build; the public Pages deployment is tracked separately in the [post-publish report](https://github.com/qasimfida/a11ylens/blob/main/reports/phase-11-post-publish.md).

MIT © 2026 Qasim Fida. See [LICENSE](LICENSE).

## Branding

The widget and website share an original editable SVG mark. See
[editing the logo](https://github.com/qasimfida/a11ylens/blob/main/docs/branding.md) for the single source, asset synchronisation
and real-widget preview capture commands. No runtime logo request is introduced.

Popup labels, branding, icons, shortcuts and responsive section grids can be
configured with typed options or React props. See the
[customization guide](https://github.com/qasimfida/a11ylens/blob/main/docs/guides/customization.md).
