# a11ylens branding and typography

The identity uses **Paytone One** outlines for the lowercase **a11ylens** wordmark
and the matching lowercase **l** monogram. Original lens corners frame the l.
The current orange/cocoa palette remains unchanged. Paytone One is not loaded as
a runtime font: the logo is editable vector artwork.

## Single editable source

`src/ui/brand.ts` holds the authoritative values:

- `BRAND_NAME`: the visible and accessible product name.
- `BRAND_PATH_DATA`: a filled l and a stroked lens frame in a 24 × 24 viewBox.
- `BRAND_WORDMARK_PATH_DATA`: eight outlined letters followed by the lens frame.
- `BRAND_WORDMARK_VIEWBOX`: optical wordmark bounds.

Paths are separated by `|`; the last path is the unfilled frame. The wordmark's
fifth glyph is the accent l. `createBrand` and `createWordmark` keep those semantics
consistent. Changing only BRAND_NAME does not redraw letters: update the outlines
when changing the spelling. Paths accept SVG commands, numbers, spaces and commas;
URLs and markup are rejected by the asset synchronisation helper.

The source font is [Paytone One from Google Fonts](https://github.com/google/fonts/tree/main/ofl/paytoneone).
Its original [OFL license](../reports/assets/a11ylens-concepts/licenses/paytoneone-OFL.txt)
is retained with the concept provenance. Artwork contains outlines, not a shipped
Paytone font file.

## Pairing and hierarchy

| Use                    | Family               | Weight                |
| ---------------------- | -------------------- | --------------------- |
| Logo and monogram      | Paytone One outlines | Original regular face |
| Website hero headings  | Manrope              | 500                   |
| Section headings       | Manrope              | 600                   |
| Navigation and actions | Manrope              | 600                   |
| Reading text           | Manrope              | 400                   |
| Code                   | Native UI monospace  | Inherited code weight |

The site reuses its existing local variable Manrope WOFF2 and its OFL notice.
The hosted popup uses the same already-loaded font through the CSS custom property
below. Standalone widgets use native system fonts by default and fetch no fonts.
A site owner can opt into a font that they have already loaded:

```css
[data-accessiblit-host] {
  --accessiblit-font-family: Manrope, Arial, sans-serif;
}
```

This does not add a JavaScript option or bundle a font. Visitor preferences,
forced colours, reduced motion and page-level readability controls keep priority.
The logo uses currentColor; its accent follows active page palettes and becomes
single-colour for print.

## Regenerate assets

Use development dependencies, Playwright Chromium and the optional `cwebp`
encoder (`brew install webp` on macOS, only needed for recapturing previews):

```sh
node scripts/sync-brand.mjs
npm run format
npm run build:site
node scripts/capture-toolkit.mjs
npm run build:site
npm run verify
```

The sync helper updates every header/footer wordmark, `logo.svg`, `monogram.svg`,
the SVG favicon and SVG/PNG social artwork. The social SVG embeds the existing
local Manrope font for self-contained rendering; the public page uses its PNG.
The capture helper refreshes the real 400 × 680 lossless WebP popup image rather
than a separate illustrative mockup. It removes its temporary PNG after encoding.
Normal builds and CI need no encoder because they consume the committed image.

Keep SVGs decorative when adjacent accessible brand text supplies the name.
Raw downloadable SVGs have their own image names. The small favicon frame is
optically heavier than the larger mark. Keep header controls, focus targets and
shortcuts intact when changing branding.

## Compatibility

The public product name is a11ylens. Existing `Accessiblit` globals, types,
`AccessiblitWidget`, `useAccessiblit`, package paths, repository/site URLs,
selectors and `accessiblit:v1` remain stable. The owner-preloaded dyslexia face
remains named `AccessiblitDyslexia`. Historical reports retain their original
branding as evidence of the build that was tested.
