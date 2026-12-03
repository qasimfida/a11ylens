import { expect, test as base } from '@playwright/test';
import { loadQA } from './helpers/qa';
import { HEAP_CHECKPOINTS, heapTrend } from './helpers/heap-trend';

const test = base.extend({
  launchOptions: async ({ browserName, launchOptions }, use) => {
    // V8's shared Array length descriptor has a 12-byte spare slot that GC
    // trims heuristically. Trim it on each stackless GC, keeping the real heap
    // measurement, normal JIT, workload and zero-growth assertion unchanged.
    await use({
      ...launchOptions,
      args: [
        ...(launchOptions.args ?? []),
        ...(browserName === 'chromium'
          ? ['--js-flags=--stress-descriptor-array-trimming']
          : []),
      ],
    });
  },
});

// Trace recording itself changes the measured heap, even without DOM snapshots.
// Keep every GC/reference/trend assertion, but isolate application memory from the recorder.
test.use({ trace: 'off' });
test('post-GC heap has no detectable growth trend across 200 lifecycles', async ({
  page,
  browserName,
}, info) => {
  test.skip(
    browserName !== 'chromium',
    'Precise forced-GC heap measurements require CDP; lifecycle and listener assertions run in all five projects.',
  );
  test.setTimeout(120000);
  const errors = await loadQA(page, 'plain', 'standard');
  await page.evaluate(() => {
    window.qaInstance.destroy();
    Reflect.deleteProperty(window, 'qaInstance');
  });
  const session = await page.context().newCDPSession(page);
  // Install once: repeated Playwright evaluation wrappers would themselves enter the measured heap.
  await page.evaluate(() => {
    const WeakReference = Reflect.get(globalThis, 'WeakRef') as new (
      target: object,
    ) => { deref(): object | undefined };
    let references: { deref(): object | undefined }[] = [];
    Reflect.set(globalThis, 'qaCycle', async () => {
      references = [];
      for (let i = 0; i < 40; i++) {
        const instance = window.qaInit({ persist: false });
        references.push(
          new WeakReference(instance),
          new WeakReference(document.querySelector('[data-accessiblit-host]')!),
        );
        instance.open();
        instance.destroy();
        if (i % 5 === 4)
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => resolve()),
          );
      }
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
    });
    Reflect.set(globalThis, 'qaCollectReferences', () => {
      const count = references.filter(
        (reference) => reference.deref() !== undefined,
      ).length;
      references = [];
      return count;
    });
    let leaks: object[] = [];
    Reflect.set(globalThis, 'qaLeakCycle', async () => {
      await Reflect.get(globalThis, 'qaCycle')();
      for (let i = 0; i < 40; i++) leaks.push({ retained: i });
    });
    Reflect.set(globalThis, 'qaLeakCount', () => leaks.length);
    Reflect.set(globalThis, 'qaReleaseLeaks', () => {
      leaks = [];
    });
  });
  const cycle = async () => {
    const result = await session.send('Runtime.evaluate', {
      expression: 'qaCycle()',
      awaitPromise: true,
      returnByValue: true,
    });
    expect(result.exceptionDetails).toBeUndefined();
  };
  const sample = async () => {
    await session.send('HeapProfiler.collectGarbage');
    const references = await session.send('Runtime.evaluate', {
      expression: 'qaCollectReferences()',
      returnByValue: true,
    });
    expect(references.exceptionDetails).toBeUndefined();
    await session.send('HeapProfiler.collectGarbage');
    const heap = await session.send('Runtime.getHeapUsage');
    const dom = await session.send('Memory.getDOMCounters');
    return {
      bytes: heap.usedSize,
      nodes: dom.nodes,
      listeners: dom.jsEventListeners,
      retained: references.result.value as number,
    };
  };
  // Warm the complete measurement path, including GC and weak-reference inspection.
  for (let i = 0; i < 25; i++) {
    await cycle();
    await sample();
  }
  const rows: (Awaited<ReturnType<typeof sample>> & { cycles: number })[] = [];
  for (const cycles of HEAP_CHECKPOINTS) {
    if (cycles) await cycle();
    rows.push({ cycles, ...(await sample()) });
  }
  const retained = rows.map((row) => row.retained);
  // A positive lower 95% confidence bound identifies a sustained trend, rather than GC noise.
  const trend = heapTrend(rows);
  console.log(
    'QA_HEAP',
    info.project.name,
    JSON.stringify({
      warmup: 1000,
      gcMode: 'stress-descriptor-array-trimming',
      retained,
      rows,
      ...trend,
    }),
  );
  expect(retained.every((count) => count === 0)).toBe(true);
  expect(trend.lower95).toBeLessThanOrEqual(0);
  expect(
    rows.every(
      (row) =>
        row.nodes === rows[0]!.nodes && row.listeners === rows[0]!.listeners,
    ),
  ).toBe(true);
  // Prove aggressive metadata trimming cannot conceal ordinary JS retention:
  // these objects keep neither widget instances nor DOM nodes alive.
  const control: typeof rows = [];
  try {
    for (const cycles of HEAP_CHECKPOINTS) {
      if (cycles) {
        const result = await session.send('Runtime.evaluate', {
          expression: 'qaLeakCycle()',
          awaitPromise: true,
          returnByValue: true,
        });
        expect(result.exceptionDetails).toBeUndefined();
      }
      control.push({ cycles, ...(await sample()) });
    }
    const controlTrend = heapTrend(control);
    console.log(
      'QA_HEAP_CONTROL',
      info.project.name,
      JSON.stringify({ rows: control, ...controlTrend }),
    );
    expect(controlTrend.lower95).toBeGreaterThan(0);
    expect(
      control.every(
        (row) =>
          row.retained === 0 &&
          row.nodes === rows[0]!.nodes &&
          row.listeners === rows[0]!.listeners,
      ),
    ).toBe(true);
    expect(
      (
        await session.send('Runtime.evaluate', {
          expression: 'qaLeakCount()',
          returnByValue: true,
        })
      ).result.value,
    ).toBe(200);
  } finally {
    const cleanup = await session.send('Runtime.evaluate', {
      expression: 'qaReleaseLeaks(); qaLeakCount()',
      returnByValue: true,
    });
    expect(cleanup.exceptionDetails).toBeUndefined();
    expect(cleanup.result.value).toBe(0);
  }
  // Selector-engine injection installs its own listeners, so perform DOM
  // assertions only after both measured intervals have finished.
  expect(await page.locator('[data-accessiblit-host]').count()).toBe(0);
  expect(errors).toEqual([]);
  await session.detach();
});
