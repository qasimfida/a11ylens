import type { IconPaths } from './ui-options';

/** Parse a bounded path subset before SVG sees it, avoiding URLs, markup and malformed commands. */
export function isIconPaths(value: unknown): value is IconPaths {
  if (!Array.isArray(value) || value.length < 1 || value.length > 16)
    return false;
  const arity: Record<string, number> = {
    m: 2,
    l: 2,
    h: 1,
    v: 1,
    c: 6,
    s: 4,
    q: 4,
    t: 2,
    a: 7,
    z: 0,
  };
  return value.every((path) => {
    if (typeof path !== 'string' || path.length > 2048 || !/^[Mm]/.test(path))
      return false;
    const tokens = path.match(
      /[MmZzLlHhVvCcSsQqTtAa]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g,
    );
    if (
      !tokens ||
      tokens.length > 512 ||
      path
        .replace(
          /[MmZzLlHhVvCcSsQqTtAa]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g,
          '',
        )
        .replace(/[\s,]/g, '') !== ''
    )
      return false;
    let i = 0;
    while (i < tokens.length) {
      const command = tokens[i++]!.toLowerCase();
      const count = arity[command];
      if (count === undefined) return false;
      const start = i;
      while (i < tokens.length && !/^[a-z]$/i.test(tokens[i]!)) {
        const number = Number(tokens[i++]);
        if (!Number.isFinite(number) || Math.abs(number) > 10000) return false;
        if (
          command === 'a' &&
          ((i - start - 1) % 7 === 3 || (i - start - 1) % 7 === 4) &&
          number !== 0 &&
          number !== 1
        )
          return false;
      }
      if (count === 0 ? i !== start : i === start || (i - start) % count !== 0)
        return false;
    }
    return true;
  });
}
