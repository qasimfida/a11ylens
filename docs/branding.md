# a11ylens branding and typography

The identity uses **Paytone One** outlines for the lowercase **a11ylens** wordmark
and the matching lowercase **l** monogram. Original lens corners frame the l.
The wordmark l uses the primary orange rather than the darker link colour. Paytone One is not loaded as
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
| Website hero headings  | DM Sans              | 500                   |
| Section headings       | DM Sans              | 600                   |
| Navigation and actions | DM Sans              | 600                   |
| Reading text           | DM Sans              | 400                   |
| Code                   | Native UI monospace  | Inherited code weight |

The site uses a local variable DM Sans WOFF2 and its OFL notice.
The hosted popup uses the same already-loaded font through the CSS custom property
below. Standalone widgets use native system fonts by default and fetch no fonts.
A site owner can opt into a font that they have already loaded:

```css
[data-accessiblit-host] {
  --accessiblit-font-family: 'DM Sans', Arial, sans-serif;
}
```

This does not add a JavaScript option or bundle a font. Visitor preferences,
forced colours, reduced motion and page-level readability controls keep priority.
The wordmark l and lens corners use the website primary orange, including the
footer and popup wordmark. Other letters use currentColor. Page colour features,
forced colours and print retain their stronger palette overrides. Functional
launcher/emblem marks retain contrasting ink against orange; the standalone
monogram is orange and the favicon uses orange against cocoa.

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
local DM Sans font for self-contained rendering; the public page uses its PNG.
The capture helper refreshes the real 400 × 680 lossless WebP popup image rather
than a separate illustrative mockup. It removes its temporary PNG after encoding.
Normal builds and CI need no encoder because they consume the committed image.

Keep SVGs decorative when adjacent accessible brand text supplies the name.
Raw downloadable SVGs have their own image names. The small favicon frame is
optically heavier than the larger mark. Keep header controls, focus targets and
shortcuts intact when changing branding.

## Compatibility

The public product name is a11ylens. Existing `A11yLens` globals, types,
`A11yLensWidget`, `useA11yLens`, package paths, repository/site URLs,
selectors and `accessiblit:v1` remain stable. The owner-preloaded dyslexia face
remains named `A11yLensDyslexia`. Historical reports retain their original
branding as evidence of the build that was tested.

## Reading-font provenance

DM Sans complements the heavier Paytone wordmark with open reading forms. The
normal Latin variable WOFF2 is **26,408 bytes**. It retains weights 400–800,
including the existing 650/750 labels, and pins the source optical-size axis at
14 for a consistent family across headings and reading text. The font is
preloaded once per page with `font-display: swap`; code uses native monospace.
The previous Manrope binary is removed, so no extra family is downloaded.

Source: [Google Fonts at 5b35b720](https://github.com/google/fonts/tree/5b35b7208dd4100571326fdf37f030b32a524232/ofl/dmsans),
`DMSans[opsz,wght].ttf`, SHA-256
`8cd08d97e89c24d0aa92edd2f0f4c8ee6195eee9b7c9f154865a58b02f0c1c0d`.
The original SIL OFL is retained at `site/public/fonts/OFL.txt`.

The maintainer subset was produced with FontTools instancer/subset and Brotli
in a temporary Python environment, with no repository dependencies. It retains
Latin U+0020–00FF, U+0131, U+0152–0153, U+02BB–02BC, U+02C6, U+02DA, U+02DC,
U+0300–0301, U+0304, U+0308, U+0329, U+2000–206F, U+20A0–20BF and U+2113,
plus their layout dependencies. Other scripts use the declared native fallback.
Output SHA-256:
`f76b7ed646bb0d3e7db9da9f065595163d02dcb3010f0ac36dc437c48be60443`.

## Package rename

The prepared package is `@widgets/a11ylens`; its IIFE is `a11ylens.min.js` and
exposes `A11yLens`. React consumers use `A11yLensWidget` and `useA11yLens`.
`A11yLensOptions` and `A11yLensInstance` are the canonical public types. Legacy
exported type/React names remain aliases. The private `accessiblit:v1` key stays
unchanged to preserve visitor preferences, and private CSS/event identifiers
remain stable. Repository and Pages URLs still use the actual accessibility
repository. The old published CDN release retains its original global and hash;
it is not the newly named package. Publication is reserved for the maintainer.
