# a11ylens branding and typography

The identity uses **Paytone One** outlines for the lowercase **a11ylens** wordmark
and the matching lowercase **l** monogram. Original lens corners frame the l.
The wordmark l uses the primary teal rather than the darker link colour. The logo itself is editable vector artwork; only the website loads the local
Paytone display font. Standalone widgets never request fonts.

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
is retained with the concept provenance. Artwork contains outlines; the separately licensed display font is website-only.

## Pairing and hierarchy

| Use                    | Family               | Weight                |
| ---------------------- | -------------------- | --------------------- |
| Logo and monogram      | Paytone One outlines | Original regular face |
| Website hero headings  | Paytone One          | 400                   |
| Section headings       | Paytone One          | 400                   |
| Navigation and actions | Plus Jakarta Sans    | 600                   |
| Reading text           | Plus Jakarta Sans    | 400                   |
| Code                   | Native UI monospace  | Inherited code weight |

The site uses a local variable Plus Jakarta Sans WOFF2 and its OFL notice.
The hosted popup uses the same already-loaded font through the CSS custom property
below. Standalone widgets use native system fonts by default and fetch no fonts.
A site owner can opt into a font that they have already loaded:

```css
[data-accessiblit-host] {
  --accessiblit-font-family: 'Plus Jakarta Sans', Arial, sans-serif;
}
```

This does not add a JavaScript option or bundle a font. Visitor preferences,
forced colours, reduced motion and page-level readability controls keep priority.
The wordmark l and lens corners use the website primary teal, including the
footer and popup wordmark. Other letters use currentColor. Page colour features,
forced colours and print retain their stronger palette overrides. Functional
launcher/emblem marks retain white ink against teal in light mode; the standalone
monogram and favicon use teal against quiet ivory.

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
local Plus Jakarta Sans font for self-contained rendering; the public page uses its PNG.
The capture helper refreshes the real 400 × 680 lossless WebP popup image rather
than a separate illustrative mockup. It removes its temporary PNG after encoding.
Normal builds and CI need no encoder because they consume the committed image.

Keep SVGs decorative when adjacent accessible brand text supplies the name.
Raw downloadable SVGs have their own image names. The small favicon frame is
optically heavier than the larger mark. Keep header controls, focus targets and
shortcuts intact when changing branding.

## Compatibility

The public product name is a11ylens. New integrations use `@widgets/a11ylens`,
`A11yLens`, `A11yLensWidget` and `useA11yLens`. Legacy exported type and React
helper names remain aliases. Private selectors, events and the single
`accessiblit:v1` storage key remain stable, preserving visitor preferences.
Repository/site URLs now use qasimfida/a11ylens and /a11ylens/. The owner-preloaded dyslexia face is named
`A11yLensDyslexia`; already-loaded legacy `AccessiblitDyslexia` faces remain
a fallback without triggering a request. Historical reports retain the identity actually tested.

## Reading-font provenance

Website display headings use Paytone-derived A11yLens Display (400); reading text, navigation and
controls use Plus Jakarta Sans (400–800). Both are self-hosted Latin subsets
with font-display: swap and font preloads. Standalone widgets never fetch fonts.
The former Plus Jakarta Sans binary is removed. Code keeps its native monospace stack.

Official sources: [Plus Jakarta Sans](https://github.com/google/fonts/tree/main/ofl/plusjakartasans)
and [Paytone One](https://github.com/google/fonts/tree/main/ofl/paytoneone).
SIL OFL licenses are retained in site/public/fonts/OFL.txt and
site/public/fonts/Paytone-One-OFL.txt. FontTools/Brotli subsetting ran in a
temporary environment and added no project dependencies. Latin, punctuation,
combining marks and currency symbols are included; other scripts use fallbacks.

| Font                          | Source SHA-256                                                     | Subset bytes | Subset SHA-256                                                     |
| ----------------------------- | ------------------------------------------------------------------ | ------------ | ------------------------------------------------------------------ |
| plus-jakarta-sans-latin.woff2 | `89b3fb38aa0d275d7a731d0d817a4f1622b316b4d7fbdedcf02ee9099ff68bc8` | 27224        | `dcc23e5ac2295ea4a9da24553f9b0a3c02e5e9b686ba27af023b24ab70855da3` |
| a11ylens-display-latin.woff2  | `1c07073b0b578199b54c7866d55e2b631d285e8aa4bb4fbc08809d980cd49b14` | 24436        | `ab4584b39a1cbbe667126323b1e820e5ded45d128700b69aa64aebb3893130e6` |

## Package rename

The package/import name is `@widgets/a11ylens`; its IIFE is `a11ylens.min.js` and
exposes `A11yLens`. React consumers use `A11yLensWidget` and `useA11yLens`.
`A11yLensOptions` and `A11yLensInstance` are the canonical public types. Legacy
exported type/React names remain aliases. The private `accessiblit:v1` key stays
unchanged to preserve visitor preferences, and private CSS/event identifiers
remain stable. Repository and Pages URLs follow the renamed a11ylens repository. The old published CDN release retains its original global and hash;
it is not the newly named package. Publication is reserved for the maintainer.

## Reserved font name handling

Paytone One declares Reserved Font Names. The website Latin subset is therefore
named **A11yLens Display** internally and in CSS, with the original letterforms
unchanged. This is the selected Paytone-derived display style, not a replacement
design. Source credit and the original OFL/RFN notice remain in
Paytone-One-OFL.txt; FONTLOG.txt identifies the subset and metadata change.
Glyph, metric and character-map hashes before/after renaming are identical;
see reports/assets/a11ylens-identity/font-metadata.json. Original artwork
outlines remain unchanged. See the [OFL modification guidance](https://openfontlicense.org/how-to-modify-ofl-fonts/).
