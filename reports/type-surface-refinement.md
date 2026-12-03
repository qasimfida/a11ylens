# a11ylens — Primary-orange identity and DM Sans

Status: PASS WITH NOTES
Date: 2026-12-03. Baseline: `4cb8260` on main.

## Summary

The logo l and lens corners match the site's primary orange. Orange-filled
actions no longer have dark frames. **DM Sans** replaces Manrope for headings,
reading text, navigation and controls across every website page and the hosted
toolkit. Paytone One remains the outlined logo; code retains native monospace.

This is unnumbered maintenance, not a new numbered phase. `git pull --ff-only`
reported main up to date. Tracked files were initially clean; the existing
untracked `reports/assets/a11ylens-concepts 2/` copy is preserved and excluded.

## What changed (files and why)

- `9a8128c`: site wordmark l/lens accent now uses `--brand-orange`, rather than
  the darker link token. Popup lettering uses its corresponding accent. The
  sync helper regenerates logo, monogram, orange-on-cocoa favicon and social
  artwork. Colour-feature, print and forced-colour overrides remain intact.
- `c33d001`: transparent borders on orange site actions and popup steppers,
  selected options, selected shortcuts, active switches, reset, launcher and
  emblem. Existing border widths retain geometry. Hover no longer adds an inset
  dark frame. Neutral controls and forced-colour system boundaries stay visible;
  keyboard focus retains its independent indicator.
- `e2d35de`: one **26,408-byte**, local DM Sans variable WOFF2, weights 400–800,
  optical size pinned at 14. Update all eight page preloads, shared typography,
  hosted-widget font hook and social artwork. Remove the unused Manrope binary.
  Preserve the source SIL OFL and exact font provenance. No new package dependency.
- `8c5651b`: record the selected font, primary-orange branding, contrast rules,
  font provenance and regeneration procedure in the design and branding guides.

The source font was fetched from the pinned Google Fonts commit, and its SHA-256
matched the originally downloaded source. See
[font-provenance.json](assets/type-surface-refinement/font-provenance.json).
FontTools/Brotli were temporary maintainer tools, not repository dependencies.

## Verification (commands run, real results)

Fast lint, typecheck and relevant tests ran before each source commit. UI unit
checks passed **49 tests in 18 files**. The new branding checks initially passed
all five projects, and the DM Sans/assets/guidelines/table-keyboard checks then
passed **67 tests, with three existing CDP-only Display P3 skips**, in 40.2s.
Chromium and Pixel still exercised both sRGB and Display P3.

The complete authored-page accessibility and keyboard sweep passed **285 tests
in 5.1 minutes**, with zero retries. All eight pages, seven states and five
browser/device projects produced **280 axe profiles, zero closed/open
violations**. Raw output retains axe `color-contrast` incomplete entries and
independent computed text/target measurements; incomplete results are not
described as completely automated conformance checks.

Separate links and network checks passed **10 tests in 48.1s**: no broken
internal destinations, fragments or local assets, and no third-party requests.
The unmatched `links-network.spec.ts` filter in the earlier command selected no
file; actual `links.spec.ts` and `network.spec.ts` were run explicitly afterward.

The final toolkit regression passed **159 tests, two existing skips, in 2.6
minutes**. It covered panel semantics, designs/layouts, compact controls, icon
hints, new unframed controls, focus and strict CSP in the supported projects.
The skips are CDP-only Firefox/WebKit pinch zoom; all engines retain the narrow
reflow checks. No retries were introduced.

Saved-preference/parser/streamed-text checks passed **20 tests in 19.6s** across
all five projects. The first sampled content frame retained 120% text sizing;
the reading-font change did not reintroduce the previous flash regression.
See [persistence.json](assets/type-surface-refinement/persistence.json).

`npm run verify` passed: **201 unit tests in 63 files**, seven performance-helper
tests, strict typechecking, lint/format, SSR imports, all delivery builds,
size-limit, publint and Are The Types Wrong. Core coverage: **98.63% lines,
97.96% branches**.

## Review findings and fixes

| Severity | Finding                                                                                       | Fix                                                                                                                                                               | Status |
| -------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Medium   | Wordmark accent used copper/peach instead of the primary website orange                       | `9a8128c`: use primary tokens; compare actual l fill and corner stroke against the primary action in all five projects                                            | Fixed  |
| Medium   | Filled actions acquired a dark border/inset frame, including on hover                         | `c33d001`: remove painted frames while preserving geometry and focus; real full-catalogue tests exercise normal/hover controls in light/dark across five projects | Fixed  |
| Medium   | The contrast helper treated zero-width/transparent borders as if painted                      | `c33d001`: measure the actual label/icon for an unpainted border; retain 3:1 control and independent 4.5:1 text thresholds                                        | Fixed  |
| Low      | Font preloads, explicit component fonts and artwork needed to agree on the chosen replacement | `e2d35de`: replace every active reference; verify the actual font face is loaded and all page families agree                                                      | Fixed  |

## Audits

### Accessibility

Computed minima across authored-site profiles: **5.38:1 site text contrast,
6.05:1 hosted-widget text contrast, 36px site targets and 24px widget targets**.
The runtime audit retains **6.05:1 text contrast, 3.67:1 control identifier
contrast, 6.98:1 focus contrast and 3px focus indicators**.

The revised test oracle measures a border only if it actually paints. For
borderless actions, their visible high-contrast label/icon identifies the
control; the same 3:1 acceptance threshold remains. Text independently stays
at least 4.5:1. This corrects a measurement of invisible paint rather than
lowering thresholds or excluding controls. The close action's established
icon focus treatment and the OS's forced-colour boundaries remain intact.

The wordmark is logo artwork, not body text. Functional launcher/emblem marks
keep contrasting foreground ink on orange. Page colour features, forced
colours and print take priority over ordinary brand colours.

The keyboard walk in actual Chromium used Alt+A, Tab to Increase Font size,
Enter (100% → 110%), Tab to Reset all, Space (back to 100%) and Escape, which
returned focus to the launcher. Assertions checked both value changes and
focus; no pointer was used for that journey. See
[keyboard-walk.json](assets/type-surface-refinement/keyboard-walk.json).

Reviewed screenshots:
[desktop home](assets/type-surface-refinement/home-desktop.png),
[mobile home](assets/type-surface-refinement/home-mobile.png),
[documentation](assets/type-surface-refinement/documentation-desktop.png),
[About](assets/type-surface-refinement/about-desktop.png),
[desktop popup](assets/type-surface-refinement/popup-desktop.png) and
[mobile popup](assets/type-surface-refinement/popup-mobile.png).
The committed real popup preview was recaptured after font readiness; its size
fell from 20,600 to **19,902 bytes**. Geometry remains 400 × 680px.

Raw measurements:
[site audit](assets/type-surface-refinement/site-audit.json),
[runtime audit](assets/type-surface-refinement/runtime-audit.json) and
[links/network](assets/type-surface-refinement/network-links.json).

### Security and privacy

Both full and runtime-only npm audits reported **zero vulnerabilities**. No
runtime dependency, package lock version, storage key, cookie, analytics,
unsafe DOM API or widget network call was added. The site serves one reading
font from its own origin, with its OFL notice. Standalone widgets retain native
fallback fonts unless an owner supplies an already-loaded family through the
existing CSS hook; they fetch no fonts. See
[dependency-audit.json](assets/type-surface-refinement/dependency-audit.json).

### Performance and size

The reading-font transfer grows by **1,876 bytes**, from 24,532 to 26,408 bytes;
it replaces rather than supplements the previous face. Paytone lettering remains
vector outlines. No font enters the library bundle or npm tarball.

No new reference init benchmark is claimed: the Mac was on battery during this
visual maintenance task. No lifecycle, registration, persistence or init logic
changed. The IIFE is **26,271 bytes gzip**, up **126 bytes** from 26,145 bytes,
below the unchanged 30,000-byte warning and 35,000-byte limit. The social PNG
is 38,393 bytes.

Fresh isolated Lighthouse **13.6.0** local-homepage runs, one desktop preset and
one default simulated-mobile run, produced:

| Audit   | Performance | Accessibility | Best practices | SEO | FCP     | LCP     | TBT | CLS |
| ------- | ----------- | ------------- | -------------- | --- | ------- | ------- | --- | --- |
| Desktop | 100         | 100           | 100            | 100 | 301ms   | 301ms   | 0ms | 0   |
| Mobile  | 100         | 100           | 100            | 100 | 1,057ms | 1,584ms | 0ms | 0   |

Both transferred **168,024 bytes**. Extensions were disabled and the audit
configuration was not altered. Commands used `node scripts/audit-site.mjs
--desktop --page home --runs 1 --output
reports/assets/type-surface-refinement/lighthouse-desktop` and the same command
without `--desktop` for the mobile output. These are real local samples, not a
guarantee for every device, network or deployed response. Raw
[desktop](assets/type-surface-refinement/lighthouse-desktop/home-1.json) and
[mobile](assets/type-surface-refinement/lighthouse-mobile/home-1.json) audits
and configurations are retained.

## Known limitations (honest)

- Human screen-reader checks and physical-device checks were not performed.
  Automated browsers, keyboard journeys and axe do not certify full conformance.
- The Latin font subset uses native fallback for other scripts. The widget's
  existing system-font fallback remains available if fonts fail to load.
- The pre-existing Nu checker diagnostic for guarded Display P3 CSS is not
  changed or hidden by this task. No new clean-validator claim is made.
- Published package bytes are independent of this source change. No publishing,
  login or token command was run, and integration identifiers remain unchanged.

## Deviations from the prompt (and why)

Forced colours and visitor colour adjustments keep their accessibility priority.
Interactive monograms keep contrasting ink against orange rather than becoming
invisible orange-on-orange. The wordmark l, lens corners and standalone logo
assets use the primary orange as requested.

## Handoff notes for the next phase

Use `docs/branding.md` for regeneration and the owner-preloaded font hook.
Review the updated website and popup after the Pages deployment completes.
Favicons and social previews may retain cached artwork until refreshed.

## Commit list

```text
9a8128c style(brand): match the lens lettering to primary orange
c33d001 style(controls): remove dark borders from filled actions
e2d35de style(type): pair Paytone lettering with local DM Sans
8c5651b docs(design): define DM Sans and unframed orange actions
85468e6 style(preview): refresh the DM Sans toolkit artwork
```
