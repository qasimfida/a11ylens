# a11ylens — Paytone One identity and typography

Status: PASS WITH NOTES
Date: 2026-12-02. Baseline: `e562d05`; source changes through `daeae31`.

## Summary

The visible product is now **a11ylens**. Its lowercase wordmark and matching
lowercase **l** monogram use actual Paytone One outlines, with original lens
corners around the l. Manrope complements the identity across the website and
the hosted toolkit. The existing orange/cocoa palette is preserved.

This is an unnumbered maintenance task, so no numbered phase tag is invented.
Work stayed on main after an up-to-date `git pull --ff-only`. Tracked files were
initially clean; the pre-existing untracked `reports/assets/a11ylens-concepts 2/`
directory was left untouched and is excluded from these commits.

## What changed (files and why)

- `src/ui/brand.ts`: one editable source for the name, outlined wordmark and
  lens-framed l. The launcher, popup emblem and popup wordmark share it.
- `scripts/sync-brand.mjs`: derive every header/footer logo, favicon, standalone
  logo/monogram and social SVG/PNG from that source. Lettering requires no font
  download. Paths are checked before generating static markup.
- All eight site documents, the shared footer, README, package description and
  HTML example titles: replace current visible product branding and metadata.
  Historical reports retain their original names.
- `site/src/identity.css` and `type-pairing.css`: outlined Paytone logo; local
  Manrope hero headings at 500, section headings at 600, reading text at 400,
  navigation/actions at 600, native monospace for code. The existing local
  variable font supplies these weights.
- `src/ui/launcher-styles.ts`: allow the hosted popup to reuse already-loaded
  Manrope through `--accessiblit-font-family`. Standalone widgets retain a native
  font fallback and make no font request.
- Real popup preview and social artwork: regenerate the selected identity;
  wait for text fonts before capturing. Remove the unused stale popup mockup.
- `docs/design-system.md`, `docs/branding.md`: record the selection, hierarchy,
  canonical sources, font provenance and regeneration procedure. The existing
  Paytone One OFL notice stays with the original concept assets.
- Regression tests: all routes use the same named wordmark, favicon matches the
  monogram, Manrope is actually loaded, palette changes retain logo contrast,
  and installation documentation uses real public API identifiers.

## Verification (commands run, real results)

- Fast lint/typecheck and relevant unit/browser checks ran before each source
  commit. `npm run verify` passed: 201 unit tests in 63 files, seven performance
  helper tests, all delivery formats/types, plain-Node SSR checks, size-limit,
  publint and Are The Types Wrong. Core coverage: **98.63% lines, 97.96% branches**.
- Runtime UI browser subset: **149 passed, two existing skips, 1.4 minutes**.
  Chromium, Firefox and WebKit covered UI states, keyboard, focus, CSP, forced
  colours, reflow and contrast. The skips are CDP-only pinch zoom on Firefox and
  WebKit; shared 320px reflow checks still ran.
- `npm run test:site-snippets`: **18 browser/consumer cases passed** across
  Chromium, Firefox and WebKit, including actual pinned CDN bytes, locally packed
  ESM/self-hosted/lifecycle snippets and React/Next development StrictMode cleanup.
  TypeScript Node16/Bundler and shell syntax checks also passed.
- Full site matrix, using its unchanged configured single worker and zero
  retries: **597 passed, three existing skips, 26.7 minutes**. All five projects
  ran: Chromium, Firefox, WebKit, emulated iPhone and Pixel. The skips are
  CDP-only Display P3 emulation on Firefox/WebKit/iPhone; Chromium and Pixel
  exercised it. [Raw state measurements](assets/a11ylens-rebrand/site-matrix.json)
  retain 280 axe profiles, all with zero closed/open violations, minimum site
  text contrast **5.38:1**, minimum widget text contrast **6.05:1**, site targets
  at least **36px** and widget targets at least **24px**. Link checks found no
  broken destinations and request checks found no third-party hosts.

The first full site attempt used two workers while another browser suite was
running: 587 passed, three skipped and ten failed. Five failures were the stale
heading-weight assertion fixed in R-4; five were scattered timeouts. All 30 cases
selected from the affected files then passed with the configured single worker
in 38 seconds. Concurrency/idle suspension is a suspected contributor to those
timeouts, not a proven application defect. No retries, timeout increases or
assertion removal were introduced.

## Review findings and fixes

| Severity | Finding                                                                                               | Fix                                                                                                           | Status                   |
| -------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Medium   | R-1: live documentation named nonexistent React helpers and a nonexistent dyslexia font face          | `fef7a22`: restore `AccessiblitWidget`, `useAccessiblit` and `AccessiblitDyslexia`; guard with a browser test | Fixed                    |
| Medium   | R-2: the accent l retained copper under dark/high-contrast page palettes                              | `957ddfc`: inherit palette link colour, including print; measure contrast in both header and footer           | Fixed                    |
| Low      | R-3: an unused popup illustration retained obsolete branding; preview capture could race font loading | `5d70aab`: remove the unused SVG and await fonts before capturing the real popup                              | Fixed                    |
| Low      | R-4: the light-theme test expected the former 400 hero weight                                         | `daeae31`: assert the explicitly selected 500 weight, retaining its theme and colour checks                   | Fixed                    |
| Low      | Nu 26.11.28 rejects the pre-existing `color(display-p3 …)` declaration inside `@supports`             | Raw diagnostic retained; no validator filter or quality gate change                                           | Known checker limitation |

## Audits

### Accessibility

The actual keyboard walk used Chromium's keyboard driver: Alt+A opened the popup,
Tab reached Increase Font size, Enter changed it, Tab reached Reset all, Space
reset it, and Escape returned focus to the launcher. Evidence and computed font
families are in [browser-walk.json](assets/a11ylens-rebrand/browser-walk.json).
Decorative logo SVGs are hidden from assistive technology; adjacent accessible
brand text supplies the name. Functional launcher/dialog names stay unchanged.

Across 48 runtime UI audit profiles, measured minima were **24px targets,
6.05:1 text/icon contrast, 3.67:1 control boundaries and 6.98:1 focus contrast**.
The focus indicator remained 3px. Raw measurements are retained in
[runtime-ui-audit.json](assets/a11ylens-rebrand/runtime-ui-audit.json).
Site axe runs retain their `color-contrast` incomplete entries for manual review;
independent computed text/target measurements accompany them. An incomplete axe
check is not represented as a fully automated conformance pass.

Screenshots: [desktop home](assets/a11ylens-rebrand/home-desktop.png),
[mobile home](assets/a11ylens-rebrand/home-mobile.png),
[About](assets/a11ylens-rebrand/about-desktop.png),
[documentation](assets/a11ylens-rebrand/documentation-desktop.png),
[desktop popup](assets/a11ylens-rebrand/popup-desktop.png) and
[mobile popup](assets/a11ylens-rebrand/popup-mobile.png).

Nu 26.11.28 checked 13 built HTML/CSS/SVG files: **one CSS diagnostic, zero
warnings**, plus informational void-element slash messages. The diagnostic is
the existing supported wide-gamut `color(display-p3 …)` condition in
`site/src/layout.css`. This syntax is defined in
[CSS Color 4](https://www.w3.org/TR/css-color-4/#predefined); the guarded rule has
an sRGB fallback. The raw [standards result](assets/a11ylens-rebrand/standards.json)
is retained without suppressing the error. This is not a clean-validator claim
or a blanket W3C/WCAG certification.

### Security and privacy

Both `npm audit --omit=dev --json` and the full `npm audit --json` reported **zero
vulnerabilities**. No dependencies or lockfile versions changed. No runtime
networking, storage keys, cookies, analytics, dynamic HTML or unsafe DOM APIs
were added. Font outlines are local vector data; Manrope is the existing local
site font. The social SVG embeds that local font only for standalone rendering.
See [dependency-audit.json](assets/a11ylens-rebrand/dependency-audit.json).

### Performance and size

The minified IIFE is **26,145 bytes gzip**, up **1,964 bytes** from the 24,181-byte
baseline, below the unchanged 30,000-byte warning and 35,000-byte limit. The new
wordmark adds local outline data rather than a Paytone runtime font. The updated
lossless popup preview is 20,600 bytes; the social PNG is 41,531 bytes.

`npm run perf -- --other-apps-open --output
reports/assets/a11ylens-rebrand/perf-macos.json` passed the unchanged 50ms
median gate. Reference Mac15,6, Apple M3 Pro, 18GiB RAM, macOS 27.2.1, AC power:
**Chromium median 0.60ms / p95 1.50ms; WebKit median 1.00ms / p95 4.00ms**.
Each engine discarded five warmups and measured 30 init-only samples with tracing
off. Other apps remained open under the maintainer's explicit exception; the
condition is recorded rather than described as an apps-closed run. All raw
samples are in [perf-macos.json](assets/a11ylens-rebrand/perf-macos.json).

Fresh isolated Lighthouse **13.6.0** local homepage audits used the unchanged
desktop preset and default simulated-mobile configuration, with extensions
disabled. Each was run once and every result is retained:

| Audit   | Performance | Accessibility | Best practices | SEO | FCP     | LCP     | TBT | CLS |
| ------- | ----------- | ------------- | -------------- | --- | ------- | ------- | --- | --- |
| Desktop | 100         | 100           | 100            | 100 | 308ms   | 308ms   | 0ms | 0   |
| Mobile  | 100         | 100           | 100            | 100 | 1,133ms | 1,737ms | 0ms | 0   |

Both transferred 166,718 bytes in the audit. These are measured local results,
not a guarantee for every network, device or deployed Pages response. Raw
[desktop](assets/a11ylens-rebrand/lighthouse-desktop/home-1.json) and
[mobile](assets/a11ylens-rebrand/lighthouse-mobile/home-1.json) configurations and
audits are committed. Commands: `node scripts/audit-site.mjs --desktop --page
home --runs 1 --output reports/assets/a11ylens-rebrand/lighthouse-desktop` and the
same command without `--desktop` for the mobile output directory.

## Known limitations (honest)

- Screen readers and physical mobile devices were not exercised. Emulations,
  keyboard automation and axe do not replace those checks.
- The public package remains `@widgets/accessibility`; globals, types, React
  exports, selectors, site/repository URLs and `accessiblit:v1` remain compatible.
  Renaming these integration contracts would be a separate migration.
- The read-only registry check returned E404 for `@widgets/accessibility` in this
  session. Existing pinned release snippets are tested separately against their
  actual release bytes. No publication, login or token operation was performed.
- Standalone widgets use system text fonts unless the host opts into an
  already-loaded family. They never fetch Manrope or Paytone themselves.
- Historical evidence and licenses intentionally retain historical wording.

## Deviations from the prompt (and why)

Paytone One supplies the wordmark and monogram; Manrope supplies reading text
because the user requested a matching family for other text. Runtime font
downloads and public API renaming are avoided under AGENTS.md. The palette and
existing interactive behaviour are preserved.

## Handoff notes for the next phase

Edit `src/ui/brand.ts` and follow `docs/branding.md` to regenerate identity assets.
Changing only the name string cannot redraw outlined letters. Future npm release
publication belongs to the human under AGENTS.md; this source update does not
alter an already-published tarball. Review the deployed Pages favicon and social
preview after caches refresh, and perform the documented manual screen-reader
checks.

## Commit list

```text
cdb32cb docs(design): define the a11ylens identity and type pairing
fef7a22 fix(docs): preserve real helper and custom-font identifiers
6958175 feat(brand): adopt Paytone a11ylens lettering and lowercase l mark
9c052a4 style(site): synchronise a11ylens wordmarks and identity assets
ec298d7 docs(brand): rename visible product copy and metadata to a11ylens
6221a49 style(type): pair the Paytone identity with local Manrope text
957ddfc fix(brand): retain wordmark contrast under page colour palettes
3dc51bf chore(brand): identify a11ylens in package and example metadata
6fa70e2 docs(branding): document the chosen identity and font hierarchy
5d70aab style(preview): capture the live a11ylens typography and mark
daeae31 test(type): expect the selected Manrope heading weight
```

## Deployment follow-up — 2026-12-03

The delayed power-confirmation reply arrived after the reference benchmark had
already completed on AC with other apps open. No further benchmark or app
closure was needed for this workflow-only follow-up.

GitHub results for `0b6ab98` showed the Pages build cancelled before deployment.
The live homepage still had its former Accessibility title and no a11ylens
wordmark. This supersedes the earlier pending-deployment handoff: the source
push succeeded, but that run did not deploy it.

Review finding **R-5 (Medium)**: outer job allowances included unexpectedly slow
OS/browser provisioning and did not leave enough time for complete browser
audits. Pages job `143606857347` started at 16:05:38 UTC, spent 16:06:30–16:24:25
installing browser dependencies, and was cancelled at 16:40:50 during the site
suite. CI site job `143606857729` was cancelled at its 20-minute allowance.
Several runtime browser jobs also cancelled. Verification and both init-trend
jobs succeeded; cancelled suites are not reported as passing. The WebKit Node
22 job log was unavailable (GitHub returned BlobNotFound).

Fix **`e0648f1`** increases CI runtime browser job allowance from 20 to 35 minutes,
CI site allowance from 20 to 60 minutes, and Pages build allowance from 35 to 60
minutes. These are orchestration budgets covering provisioning and all tests.
No individual test timeout, retry count, assertion, coverage threshold, size
limit, init threshold or CI regression guard changed. All five site projects
and consumer snippets remain mandatory before deployment. Permissions remain
least-privilege; no dependency, application code, storage or runtime network
behaviour changed.

The installed `actionlint` accepted both workflows, and lint/typecheck passed
before the fix commit. Fresh `npm run verify` passed: 201 unit tests, seven
performance helper tests, SSR checks, all builds, the unchanged size budget,
publint and type-consumer package checks. Runtime-only npm audit reported zero
vulnerabilities. No frontend source changed, so the prior dated browser evidence
is retained rather than presented as a new browser run. The new hosted run must
finish before the live rebrand can be called deployed.
