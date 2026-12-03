import { describe, expect, it } from 'vitest';
import { HEAP_CHECKPOINTS, heapTrend } from '../e2e/helpers/heap-trend';

describe('unchanged heap growth gate', () => {
  it('accepts a flat retained heap and rejects sustained allocation', () => {
    for (const bytesPerCycle of [0, 16, -16]) {
      const result = heapTrend(
        HEAP_CHECKPOINTS.map((cycles) => ({
          cycles,
          bytes: 1_000_000 + cycles * bytesPerCycle,
        })),
      );
      expect(result.slopeBytesPerCycle).toBe(bytesPerCycle);
      expect(result.lower95).toBe(bytesPerCycle);
    }
  });

  it('still rejects the exact 12-byte-step samples from the failed CI job', () => {
    const bytes = [1870764, 1870764, 1870764, 1870776, 1870776, 1870776];
    const result = heapTrend(
      HEAP_CHECKPOINTS.map((cycles, index) => ({
        cycles,
        bytes: bytes[index]!,
      })),
    );
    expect(result.slopeBytesPerCycle).toBeCloseTo(0.07714285714285714, 14);
    expect(result.lower95).toBeCloseTo(0.01884965529512879, 14);
    expect(result.lower95).toBeGreaterThan(0);
  });

  it('cannot omit or move a checkpoint while keeping the confidence bound', () => {
    const rows = HEAP_CHECKPOINTS.map((cycles) => ({ cycles, bytes: 10_000 }));
    expect(() => heapTrend(rows.slice(1))).toThrow('all six');
    expect(() =>
      heapTrend([...rows.slice(0, 5), { cycles: 240, bytes: 10_000 }]),
    ).toThrow('all six');
  });
});
