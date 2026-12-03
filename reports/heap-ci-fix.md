# Lifecycle heap probe and deployment gate fix

Status: PASS WITH NOTES
Date: 2026-12-03. Baseline: `0cca6cb`; fixes `f6a8e2e`, `d692af2` and `8b3dba4` on main.

## Summary

Fix the intermittent Pixel heap-test failure without changing its zero-growth
confidence threshold. Make Pages require successful CI for its exact commit,
so a separately green site build cannot deploy while runtime CI fails.
No production library or UI source changes.

The baseline demonstrates the missing dependency: [CI for `0cca6cb`](https://github.com/qasimfida/accessibility/actions/runs/47109158209)
failed while [Pages for the same commit](https://github.com/qasimfida/accessibility/actions/runs/47109157891)
succeeded. A successful site build alone is no longer sufficient to deploy.

This is an unnumbered maintenance fix. Main was up to date after
`git pull --ff-only`. Tracked files were initially clean; the user's untracked
`reports/assets/a11ylens-concepts 2/` copy is preserved and excluded.

## What changed (files and why)

- `f6a8e2e` — `e2e/qa-heap.spec.ts`: isolate the memory probe's Chromium process
  with `--js-flags=--stress-descriptor-array-trimming`. V8 trims unused descriptor
  capacity at each stackless GC instead of choosing heuristically. Normal JIT
  remains enabled. This option applies only to this memory-test file; ordinary
  application, functional, accessibility and performance browsers are unchanged.
- The same fix retains **1,000 warmup lifecycles, 200 measured lifecycles,
  all six original checkpoints, raw `usedSize` samples, both GC calls,
  zero retained widget/host objects, exact DOM/listener counts and
  `lower95 <= 0`**. No tolerance, rounding, dropped sample, retries or exclusions.
- Add a real JS-retention positive control: another 200 cycles deliberately
  retain 200 ordinary objects. It must have `lower95 > 0` while widget weak
  references, DOM nodes and listeners remain unchanged. Release those objects
  afterward. Keep selector-engine injection outside both measured intervals.
- `e2e/helpers/heap-trend.ts` and `tests/heap-trend.test.ts`: share the original
  formula and enforce all six checkpoints. The exact original CI values still
  produce `lower95 = 0.01884965529512879` and are still rejected by the gate.
- `d692af2` — `.github/workflows/pages.yml`: a least-privilege `actions: read`
  job finds the **push CI run for the identical SHA on main** and uses
  `gh run watch --exit-status`. Deployment needs both the audited build and
  successful CI. Failed, cancelled, skipped, mismatched, missing or unreadable CI
  cannot authorize deployment. Existing build/test/size/timing gates remain intact.
- `tests/pages-gate.test.ts`: execute the real shell block with mocked API
  responses and actual jq filtering, validate its syntax and verify both
  deployment dependencies. Thirteen cases cover completed/queued success,
  wrong SHA/event/branch and fail-closed outcomes without credentials/network.
- `8b3dba4`: the first hosted gate exposed a GitHub API discovery issue. The
  server-side SHA query omitted queued CI even while the unfiltered recent-run
  list contained it. Fetch recent CI workflow runs without those filters, then
  match exact SHA, push event and main locally. Keep fail-closed watching.
  Explicit Bash enables pipefail, and the JSON-backed regression includes the
  queued response plus a newer, unrelated run.

## Diagnosis and evidence

The original Node 20 Pixel job's raw log was fetched in this session. All six
retained-object counts were zero, DOM nodes stayed **38**, listeners stayed **13**,
and used heap changed once from **1,870,764 to 1,870,776 bytes**. Its lower bound
was **+0.0188496553 bytes/cycle**, so the unchanged gate correctly rejected those
raw numbers. [Original CI evidence](assets/heap-ci-fix/original-ci-failure.json).

An unchanged local Chromium/Pixel run passed, demonstrating the failure was
intermittent. Under 4× CPU throttling, profiling reproduced the same ±12-byte
fluctuation. Snapshots showed V8's **shared Array `length` DescriptorArray** at
either **40 or 28 bytes**, with the same single logical property, retained through
`NativeContext -> js_array_packed_elements_map -> descriptors`. No additional
widget object was retained. An extra GC pass did not settle this spare capacity.

V8's flag explicitly stresses descriptor trimming on every stackless GC;
its collector otherwise trims spare descriptors depending on memory-reduction
conditions. See the inspected official
[flag definitions](https://github.com/v8/v8/blob/main/src/flags/flag-definitions.h)
and [collector implementation](https://github.com/v8/v8/blob/main/src/heap/mark-compact.cc).
With that mode, both throttled real-widget profiling runs had identical heap
values at every checkpoint and 28-byte descriptor records. No memory values
were adjusted or subtracted. The CI snapshot itself was unavailable; attribution
comes from the matching local reproduction and retainer analysis.

Raw [profiling rows](assets/heap-ci-fix/profiling.json) and
[descriptor summaries and capture hashes](assets/heap-ci-fix/descriptor-evidence.json)
are retained. Diagnostic snapshots stay in the temporary workspace rather than
adding large heap graphs to the repository.

## Verification (commands run, real results)

- Before each fix commit: `npm run lint`, `npm run typecheck` and relevant unit
  checks passed. `actionlint` accepted the updated workflow.
- Trend and deployment-gate unit tests: **16 passed in two files**. The original
  failing samples remain a negative test, not an accepted noise tolerance.
- `npx playwright test e2e/qa-heap.spec.ts --repeat-each=3 --workers=1`:
  **six passed, nine existing repeated capability skips, 55.5s**. Chromium and
  Pixel passed every repetition; no retry setting changed. Firefox/WebKit/iPhone
  retain their pre-existing precise-CDP capability skips, while their ordinary
  lifecycle/listener tests remain mandatory.
- In all six repeated probes, **slope = 0, standard error = 0, lower95 = 0**,
  retained counts were zero, nodes **38**, listeners **13**. The deliberately
  leaking controls had **lower95 = +19.652282811 bytes/cycle**, proving the
  raw-heap guard still detects JS-only retention independently of DOM/instances.
- Full Pixel suite, reproducing the user's execution context:
  **111 passed, no skips/failures, 2.6 minutes**. The heap case at the end of the
  suite had **1,870,220 bytes at every checkpoint**, zero slope/lower bound,
  zero retained objects, 38 nodes and 13 listeners. Its leaking control failed
  the detector as required. The separate 200-loop lifecycle check matched
  **9,800 listener additions/removals**, recorded zero residue in every loop,
  and restored the original DOM and adopted stylesheets.
- `npm run verify` passed: **217 unit tests in 65 files**, seven performance-helper
  tests, lint/format, strict types, SSR imports, all builds, size-limit, publint
  and Are The Types Wrong. Core coverage: **98.63% lines / 97.96% branches**.
- Full and runtime-only npm audit: **zero vulnerabilities**. No dependencies,
  lockfile versions or runtime assets changed.

Evidence: [repeated probes](assets/heap-ci-fix/local-heap.json),
[full Pixel run](assets/heap-ci-fix/pixel-suite.json),
[dependency audit](assets/heap-ci-fix/dependency-audit.json).

The first hosted fix run (`264c83d`) confirmed **both Node 20 and Node 22 Pixel
jobs pass**, with zero primary slope/lower95 and the positive controls still at
**+19.652282811 lower95**. The fetched
[CI heap logs](assets/heap-ci-fix/ci-heap-passed.json) retain the real samples.
That run's new Pages gate correctly blocked deployment because discovery failed;
it is not described as a successful complete deployment.

For H-4, the SHA-filtered workflow endpoint returned **zero runs**, while the
unfiltered endpoint contained queued run **47117097263** for the same SHA. The
corrected local filter found that exact run. See
[discovery evidence](assets/heap-ci-fix/queued-discovery.json). This was a lookup
problem, not a reason to accept unverified or different-SHA CI. The final handoff
checks the next full CI and Pages runs after pushing this correction.

## Review findings and fixes

| Severity | Finding                                                                                              | Fix                                                                                                                                       | Status                                               |
| -------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| High     | H-1: heuristic V8 descriptor slack can trip the strict raw-heap trend gate by 12 bytes               | `f6a8e2e`: deterministic stackless-GC descriptor trimming, unchanged numerical gate, exact-failure unit case and actual-retention control | Fixed locally; full hosted verification follows push |
| High     | H-2: Pages could deploy despite failing runtime CI                                                   | `d692af2`: same-SHA successful-CI prerequisite and fail-closed regression cases                                                           | Fixed; actionlint and thirteen gate cases pass       |
| Medium   | Measurement instrumentation must not inject its selector engine halfway through the positive control | `f6a8e2e`: install helpers before warmup and perform selector assertions after both intervals; protocol exceptions fail explicitly        | Fixed before commit                                  |
| High     | H-4: server-side SHA filtering omitted queued CI and blocked the new deployment gate                 | `8b3dba4`: discover recent runs and filter locally by SHA/event/main; queued JSON regression with real jq                                 | Fixed locally; next hosted run must confirm          |

## Audits

- **Accessibility:** no production UI change. The complete Pixel suite still
  exercises normal-JIT axe, keyboard, CSP, host-page and combination gates.
  Precise-heap capability limitations remain honest; no required axe rule is
  skipped. No new screen-reader or physical-device claim is made.
- **Security/privacy:** no runtime networking, storage, cookies, unsafe DOM or
  secrets added. The new CI-status job can only read Actions; build/deploy
  permissions stay separate. It checks main and exact SHA, and exits nonzero
  on missing/mismatched/failed CI. Mock tests inherit only their explicit safe
  environment, not authentication variables.
- **Performance/size:** production code is unchanged; IIFE remains **26,271
  bytes gzip**, below the unchanged 30,000 warning and 35,000 limit. No new
  absolute init benchmark is claimed for this test/workflow-only fix. The heap
  timeout remains 120 seconds; warmup/sample counts and confidence bound remain
  unchanged. The positive control adds test work rather than removing coverage.

## Known limitations (honest)

Precise forced-GC heap assertions use Chromium CDP, and the GC flag is V8-specific.
Keep this setting local to the leak probe when updating Playwright/browser
versions. Other browsers continue to prove lifecycle/DOM/listener cleanup without
pretending they expose identical memory measurements. Stable post-GC samples do
not prove the absence of every possible application leak.

## Deviations from the prompt (and why)

The current user explicitly requested `Fix:` / `Feat:` style messages. New fix
commits use that casing instead of AGENTS.md's earlier lowercase scoped examples;
pushed history was not rewritten. The extra CI prerequisite implements the
request to require a completely successful build before deployment. This is
maintenance, so no numbered phase-complete tag is invented.

## Handoff notes for the next phase

Inspect both CI and Pages for the pushed commit. Pages may build concurrently,
but deployment now waits for CI success. A red, cancelled or missing CI run
requires a real fix or successful validated run for the same SHA before Pages
can deploy; no release token or manual bypass was added.

## Commit list

```text
f6a8e2e Fix: Stabilize lifecycle heap measurements
d692af2 Fix: Require successful CI before Pages deployment
264c83d Docs: Record heap diagnosis and deployment safeguards
8b3dba4 Fix: Discover queued CI runs before deployment
```
