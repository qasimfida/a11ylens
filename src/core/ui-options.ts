import { isIconPaths } from './icon-paths';
import { isFeatureId, isRecord } from './schema';
import type { FeatureId } from './types';

/** Paths use a fixed 24×24 viewBox; markup, URLs and event handlers are never accepted. */
export type IconPaths = readonly string[];
/** Stable groups keep customised sections connected to registry metadata. */
export type FeatureGroup = 'content' | 'colour' | 'navigation';
/** Sections may be reordered and renamed; omitted groups remain available at the end. */
export interface SectionOptions {
  id: FeatureGroup;
  label?: string;
  columns?: 1 | 2 | 3;
}
/** Presentation-only configuration shared by vanilla init options and React props. */
export interface WidgetUIOptions {
  /** name is accepted for compatibility; the compact header uses messages.panelTitle. */
  branding?: { name?: string; logo?: IconPaths };
  icons?: Partial<Record<FeatureId, IconPaths>>;
  closeIcon?: IconPaths;
  /** Only available binary features are shown; false hides the shortcut row. */
  shortcuts?: readonly FeatureId[] | false;
  columns?: 1 | 2 | 3;
  sections?: readonly SectionOptions[];
  /** Labels replace presentation text only, never the corresponding stored values. */
  optionLabels?: Partial<Record<FeatureId, readonly string[]>>;
}

const text = (v: unknown): v is string =>
  typeof v === 'string' && v.trim().length > 0 && v.length <= 256;
const columns = (v: unknown): v is 1 | 2 | 3 => v === 1 || v === 2 || v === 3;
// Copy before validation: array accessors must not swap a checked value on a second read.
const snapshot = (value: unknown, limit: number): unknown[] | undefined =>
  Array.isArray(value) && value.length <= limit ? Array.from(value) : undefined;
const icon = (value: unknown): string[] | undefined => {
  const copy = snapshot(value, 16);
  return isIconPaths(copy) ? (copy as string[]) : undefined;
};
/** Snapshot allowlisted fields so later caller mutation cannot inject markup or change layouts. */
export function resolveUI(
  input: unknown,
  warn: (key: string, message: string) => void,
): WidgetUIOptions {
  const out: WidgetUIOptions = {};
  const invalid = (key: string) =>
    warn(`ui.${key}`, `Invalid UI option "${key}" ignored.`);
  try {
    if (!isRecord(input)) {
      invalid('root');
      return out;
    }
    for (const key of Object.keys(input)) {
      const value = input[key];
      if (value === undefined) continue;
      if (key === 'columns' && columns(value)) out.columns = value;
      else if (key === 'shortcuts') {
        const copy = value === false ? false : snapshot(value, 18);
        if (copy === false) out.shortcuts = false;
        else if (copy && copy.every(isFeatureId))
          out.shortcuts = [...new Set(copy)] as FeatureId[];
        else invalid(key);
      } else if (key === 'closeIcon') {
        const copy = icon(value);
        if (copy) out.closeIcon = copy;
        else invalid(key);
      } else if (key === 'branding' && isRecord(value)) {
        out.branding = {};
        for (const k of Object.keys(value)) {
          const item = value[k];
          if (k === 'name' && text(item)) out.branding.name = item;
          else if (k === 'logo') {
            const copy = icon(item);
            if (copy) out.branding.logo = copy;
            else invalid('branding.logo');
          } else invalid(`branding.${k}`);
        }
      } else if (
        (key === 'icons' || key === 'optionLabels') &&
        isRecord(value)
      ) {
        const map: Record<string, string[]> = {};
        for (const id of Object.keys(value)) {
          const entry = value[id];
          const copy = key === 'icons' ? icon(entry) : snapshot(entry, 32);
          if (
            isFeatureId(id) &&
            copy &&
            copy.length > 0 &&
            (key === 'icons' || copy.every(text))
          )
            map[id] = copy as string[];
          else invalid(`${key}.${id}`);
        }
        out[key] = map;
      } else if (
        key === 'sections' &&
        Array.isArray(value) &&
        value.length <= 3
      ) {
        const sections: SectionOptions[] = [];
        for (const section of Array.from(value)) {
          const id = isRecord(section) ? section.id : undefined;
          if (
            !isRecord(section) ||
            !['content', 'colour', 'navigation'].includes(id as string) ||
            sections.some((s) => s.id === id)
          ) {
            invalid('sections');
            continue;
          }
          const next: SectionOptions = { id: id as FeatureGroup };
          for (const k of Object.keys(section)) {
            if (k === 'id') continue;
            const item = section[k];
            if (k === 'label' && text(item)) next.label = item;
            else if (k === 'columns' && columns(item)) next.columns = item;
            else invalid(`sections.${k}`);
          }
          sections.push(next);
        }
        out.sections = sections;
      } else invalid(key);
    }
    return out;
  } catch {
    invalid('root');
    return {};
  }
}
