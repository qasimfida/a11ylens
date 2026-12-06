# React bundle build fix

Status: PASS WITH NOTES
Date: 2026-12-06 (Asia/Karachi)
Commit range: 7dc44ab to this report; fix: a0263cc.

## Summary

Fixed the packed-consumer build check that rejected the React node helper modules.

## What changed (files and why)

- scripts/examples/bundles.mjs validates the React entry and local adapter modules in both source maps, instead of assuming there is only one source file. Core, vendor, traversal paths, duplicate sources and mismatched ESM/CJS source sets remain rejected. The consumer tree-shaking audit externalizes react-dom alongside react, matching the optional peer contract.
- tests/examples/bundles.test.mjs adds five regression tests for the boundary rules, including the four-module case from the reported CI failure.
- scripts/test-examples.mjs runs those tests before the packed integration checks, so CI executes them on both Node versions.

## Verification (commands run, real results)

- npm run lint and npm run typecheck: passed before the fix commit.
- node --test tests/examples/bundles.test.mjs: 5 passed.
- npm run verify: passed; 252 unit tests, 7 performance helper tests, SSR checks, package checks and size checks passed. Core lines 98.82%, branches 97.84%.
- npm run test:examples: passed on local Node 24.13.0. Actual packed React/Vite and Next.js production builds, Node16/Bundler consumer types, ESM/CJS and SSR checks passed. React 17.0.2 and 18.3.1 compatibility checks restored the host under StrictMode.
- The complete packed example suite also passed on v20.20.2 and v22.23.5 (the exact reported CI Node 22 version): 15 browser combinations per version, zero axe violations. Raw results: [consumer evidence](react-bundle-build-evidence.json).
- The packed bundle retained one core module and one React adapter module in the combined consumer. Unused imports reduced to a single exported constant.

## Review findings and fixes

| Severity | Finding                                                                                         | Fix                                                                                                                   | Status                    |
| -------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| High     | The React source-map check required exactly one source after the adapter gained helper modules. | a0263cc validates the adapter boundary and both format source sets; five negative/positive regression tests.          | Fixed                     |
| Low      | GitHub file listings show past commit subjects that the maintainer wants renamed.               | No pushed history rewritten, as required by AGENTS.md sections 2.1 and 10. New subjects describe the concrete change. | Existing history retained |

## Audits

- Accessibility: packed browser checks exercised HTML, CDN, ESM, React and Next.js in Chromium, Firefox and WebKit: 15 combinations and 30 closed/open axe scans, zero violations. Native browser keyboard input opened the panel, tabbed through 30 controls, closed it with Escape and restored launcher focus. Minimum measured target 24px, focus stroke 3px, panel horizontal overflow 0px. No UI or runtime code changed.
- Security and privacy: npm audit reported zero vulnerabilities. No dependencies, runtime requests, storage or unsafe DOM APIs added.
- Performance and size: IIFE 86,670 raw bytes / 26,618 gzip bytes, unchanged from the previous commit. No init-time benchmark was needed for this build-test-only change; no timing result is claimed.

## Known limitations (honest)

The Vite consumer build emits its existing use-client directive warning: that directive is meaningful to React Server Component bundlers, while this consumer is browser-only. Next.js builds and SSR checks passed. No warning is suppressed by this patch. Hosted CI and deployment must finish after the push; local results do not certify a remote run.

## Deviations from the prompt (and why)

Past pushed commits were not renamed or hidden: AGENTS.md explicitly prohibits rewriting pushed history. GitHub shows each path's most recent touching commit, not a separate editable file or folder message. No unrelated files were touched to change those labels. This is an unnumbered maintenance fix, so no phase completion tag is invented.

## Handoff notes for the next phase

Watch CI and Pages for the new main commit. No package publication or token change is required for this check-only fix.
