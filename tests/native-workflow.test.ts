import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { parse } from 'yaml';

interface Step {
  id?: string;
  uses?: string;
  run?: string;
  if?: string;
  with?: Record<string, unknown>;
  'continue-on-error'?: boolean;
}
interface Job {
  'runs-on': string;
  needs?: string;
  if?: string;
  'continue-on-error'?: boolean;
  steps: Step[];
  strategy?: {
    matrix: { node: number[]; target: { project: string; runner: string }[] };
  };
}
const workflow = parse(readFileSync('.github/workflows/ci.yml', 'utf8')) as {
  jobs: Record<string, Job>;
};
const ready = (id: string) =>
  `\${{ !cancelled() && steps.${id}.outcome == 'success' }}`;

it('requests two native Macs serially and retains the original OS images', () => {
  const macs = Object.entries(workflow.jobs).filter(([, job]) =>
    job['runs-on'].startsWith('macos-'),
  );
  expect(macs.map(([id, job]) => [id, job['runs-on']])).toEqual([
    ['native', 'macos-26'],
    ['iphone', 'macos-latest'],
  ]);
  expect(workflow.jobs.iphone!.needs).toBe('native');
  expect(workflow.jobs.iphone!.if).toBe('${{ !cancelled() }}');
  expect(macs.every(([, job]) => job['continue-on-error'] !== true)).toBe(true);
});

it('keeps Chromium, Firefox and Pixel on both Node versions', () => {
  const matrix = workflow.jobs.browsers!.strategy!.matrix;
  expect(matrix.node).toEqual([20, 22]);
  expect(matrix.target).toEqual(
    ['chromium', 'firefox', 'pixel'].map((project) => ({
      project,
      runner: 'ubuntu-latest',
    })),
  );
});

for (const [jobId, project] of [
  ['native', 'webkit'],
  ['iphone', 'iphone'],
] as const)
  it(`${jobId} tests both Node versions even after an earlier check fails`, () => {
    const steps = workflow.jobs[jobId]!.steps;
    expect(
      steps
        .filter((step) => step.uses?.startsWith('actions/setup-node@'))
        .map((step) => step.with?.['node-version']),
    ).toEqual([20, 22]);
    for (const node of [20, 22]) {
      for (const [id, dependency] of [
        [`node${node}`, 'checkout'],
        [`dependencies${node}`, `node${node}`],
        [`build${node}`, `dependencies${node}`],
        [`browsers${node}`, `build${node}`],
      ]) {
        const step = steps.find((step) => step.id === id)!;
        expect(step.if).toBe(ready(dependency!));
        expect(step['continue-on-error']).not.toBe(true);
      }
      const functional = steps.find(
        (step) =>
          step.run ===
            `npx playwright test --project=${project} --grep-invert '5000-(node|element) toggle budget' --workers=1` &&
          step.if === ready(`browsers${node}`),
      );
      expect(functional).toBeDefined();
      expect(functional!['continue-on-error']).not.toBe(true);
    }
  });

it('preserves both strict regression guards and every committed baseline', () => {
  const steps = workflow.jobs.native!.steps;
  for (const node of [20, 22]) {
    const step = steps.find(
      (step) =>
        step.run ===
        `npm run perf -- --ci --baseline reports/perf-ci-node${node}-baseline.json --output reports/perf-ci-node${node}.json`,
    )!;
    expect(step).toBeDefined();
    expect(step.if).toBe(ready(`browsers${node}`));
    expect(step['continue-on-error']).not.toBe(true);
  }
  expect(
    steps
      .filter((step) => step['continue-on-error'] === true)
      .every((step) =>
        step.run?.includes("--grep '5000-(node|element) toggle budget'"),
      ),
  ).toBe(true);
});

it('cancels superseded runs without changing the deployment verification gate', () => {
  const ci = parse(readFileSync('.github/workflows/ci.yml', 'utf8')) as {
    concurrency: unknown;
  };
  const pages = parse(readFileSync('.github/workflows/pages.yml', 'utf8')) as {
    concurrency: unknown;
    jobs: { deploy: { needs: string[]; if?: string } };
  };
  expect(ci.concurrency).toEqual({
    group: 'ci-${{ github.workflow }}-${{ github.ref }}',
    'cancel-in-progress': true,
  });
  expect(pages.concurrency).toEqual({
    group: 'pages',
    'cancel-in-progress': true,
  });
  expect(pages.jobs.deploy.needs).toEqual(['build', 'ci']);
  expect(pages.jobs.deploy.if).toBeUndefined();
});

it('starts a fresh Pages validation when the CI definition is fixed', () => {
  const pages = parse(readFileSync('.github/workflows/pages.yml', 'utf8')) as {
    on: { push: { paths: string[] } };
  };
  expect(pages.on.push.paths).toContain('.github/workflows/ci.yml');
});
