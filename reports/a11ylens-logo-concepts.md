# a11ylens — Typeface logo concepts

Status: PASS (concept exploration; production branding unchanged)
Date: 2026-12-02
Base: `0890e89`

## Summary

Seven requested typeface variants of **a11ylens**, with lens/focus corners framing
the lowercase **l** and a matching uppercase **L** mark. “Pioret one” is treated as
**Poiret One**. The wordmark preserves the exact lowercase name and the two digits
in **a11y**. Existing website branding, package name, API and storage stay unchanged
until a typeface is chosen.

[Compare all seven](assets/a11ylens-concepts/comparison.png)

| Option | Typeface     | Editable wordmark                               | Matching L mark                                      |
| ------ | ------------ | ----------------------------------------------- | ---------------------------------------------------- |
| 1      | Lobster Two  | [SVG](assets/a11ylens-concepts/lobstertwo.svg)  | [SVG](assets/a11ylens-concepts/lobstertwo-mark.svg)  |
| 2      | Pacifico     | [SVG](assets/a11ylens-concepts/pacifico.svg)    | [SVG](assets/a11ylens-concepts/pacifico-mark.svg)    |
| 3      | Gravitas One | [SVG](assets/a11ylens-concepts/gravitasone.svg) | [SVG](assets/a11ylens-concepts/gravitasone-mark.svg) |
| 4      | Paytone One  | [SVG](assets/a11ylens-concepts/paytoneone.svg)  | [SVG](assets/a11ylens-concepts/paytoneone-mark.svg)  |
| 5      | Gruppo       | [SVG](assets/a11ylens-concepts/gruppo.svg)      | [SVG](assets/a11ylens-concepts/gruppo-mark.svg)      |
| 6      | Rammetto One | [SVG](assets/a11ylens-concepts/rammettoone.svg) | [SVG](assets/a11ylens-concepts/rammettoone-mark.svg) |
| 7      | Poiret One   | [SVG](assets/a11ylens-concepts/poiretone.svg)   | [SVG](assets/a11ylens-concepts/poiretone-mark.svg)   |

## What changed (files and why)

Only this report and the concept assets were added. Each mark is supplied as
self-contained SVG outlines and a transparent PNG. The comparison sheet is also
available as SVG. Typeface source links are recorded in
[manifest.json](assets/a11ylens-concepts/manifest.json); original font licenses
are retained in the adjacent licenses folder. No font binaries are shipped.

The navy/electric-blue palette matches the current product. The original corner
artwork is shared across options to make the typeface comparison fair. Outline
artwork preserves the real font shapes; HarfBuzz positions the glyphs, with
ligatures disabled to isolate the coloured l and extra breathing room around its
corners. The L icon is a companion concept, not a finished 16 px favicon.

## Verification

- Read AGENTS.md completely; clean `main`, `git pull --ff-only` already up to date.
- Used the actual regular font files from the official Google Fonts repository,
  rather than approximate generated lettering.
- Used temporary FontTools and HarfBuzz tooling outside the repository to produce
  paths, then Chromium to render previews. No project dependencies were added.
- Checked the complete comparison visually, including all seven names and marks.
- SVG/XML and offline-render validation recorded in the asset folder.
- `npm run verify` passed: lint, types, 200 unit tests in 62 files, seven
  performance-helper tests, build/SSR, size, publint and attw. The current IIFE
  measures 24,181 bytes gzip, within the unchanged 35,000-byte limit.
- This task does not modify application/runtime code or test behaviour.
- [Download the complete concept pack](assets/a11ylens-concepts.zip).

## Review findings and fixes

| Severity | Finding                                             | Resolution                                                                                            |
| -------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Low      | The final requested family name is misspelled.      | Use the official Poiret One family and label it correctly.                                            |
| Low      | The brand's l can be confused with either digit 1.  | Colour and focus corners distinguish l; the separate L mark supports icon exploration.                |
| Low      | Thin families may not reproduce well at tiny sizes. | Keep exact outlines for comparison; do not claim final favicon suitability before optical refinement. |

## Audits

- Accessibility: SVGs have accessible image names; the comparison names every
  font. Logo choice and small-size refinement remain a visual design decision,
  not a claim of UI conformance.
- Security/privacy: `npm audit --omit=dev` reports zero vulnerabilities. No
  scripts, external font requests, cookies or storage in the
  assets. No runtime network behaviour was changed.
- Performance/size: assets live only under reports and do not enter the website
  or npm package. No runtime bundle delta or new timing result is claimed.

## Known limitations

These are concepts. Production artwork will need small-size refinement and
light/dark monochrome checks after selection, particularly Gruppo and Poiret One.
SVGs contain editable paths rather than live text and require no installed font
to display. Original fonts and their licensing remain attributed separately.

## Deviations and handoff

A native vector workflow is used because exact typography and reusable outline
assets fit this request better than raster font approximations. No production
rebrand or API/package rename is applied before the human chooses one of the
seven directions. This is unnumbered design exploration, so no numbered phase tag
is created. Select an option number before applying the new identity throughout
the website and toolkit.
