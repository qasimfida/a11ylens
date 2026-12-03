/** Keep all six original checkpoints and the original four-degree-of-freedom confidence bound. */
export const HEAP_CHECKPOINTS = [0, 40, 80, 120, 160, 200] as const;

/** The leak gate must still reject the supplied failing samples, not round away small slopes. */
export function heapTrend(rows: readonly { cycles: number; bytes: number }[]) {
  if (
    rows.length !== HEAP_CHECKPOINTS.length ||
    rows.some((row, index) => row.cycles !== HEAP_CHECKPOINTS[index])
  )
    throw new Error('Heap trend requires all six 0–200 lifecycle checkpoints.');
  const mean = rows.reduce((sum, row) => sum + row.bytes, 0) / rows.length;
  const xx = rows.reduce((sum, row) => sum + (row.cycles - 100) ** 2, 0);
  const slope =
    rows.reduce(
      (sum, row) => sum + (row.cycles - 100) * (row.bytes - mean),
      0,
    ) / xx;
  const residual = rows.reduce(
    (sum, row) => sum + (row.bytes - mean - slope * (row.cycles - 100)) ** 2,
    0,
  );
  const standardError = Math.sqrt(residual / (rows.length - 2) / xx);
  return {
    slopeBytesPerCycle: slope,
    standardError,
    lower95: slope - 2.776445 * standardError,
  };
}
