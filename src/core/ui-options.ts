import { isIconPaths as paths } from './icon-paths';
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
      else if (
        key === 'shortcuts' &&
        (value === false ||
          (Array.isArray(value) &&
            value.length <= 18 &&
            value.every(isFeatureId)))
      )
        out.shortcuts =
          value === false ? false : ([...new Set(value)] as FeatureId[]);
      else if (key === 'closeIcon' && paths(value)) out.closeIcon = [...value];
      else if (key === 'branding' && isRecord(value)) {
        out.branding = {};
        for (const k of Object.keys(value)) {
          if (k === 'name' && text(value[k])) out.branding.name = value[k];
          else if (k === 'logo' && paths(value[k]))
            out.branding.logo = [...value[k]];
          else invalid(`branding.${k}`);
        }
      } else if (
        (key === 'icons' || key === 'optionLabels') &&
        isRecord(value)
      ) {
        const map: Record<string, string[]> = {};
        for (const id of Object.keys(value)) {
          const entry = value[id];
          if (
            isFeatureId(id) &&
            (key === 'icons'
              ? paths(entry)
              : Array.isArray(entry) &&
                entry.length > 0 &&
                entry.length <= 32 &&
                entry.every(text))
          )
            map[id] = [...(entry as string[])];
          else invalid(`${key}.${id}`);
        }
        out[key] = map;
      } else if (
        key === 'sections' &&
        Array.isArray(value) &&
        value.length <= 3
      ) {
        const sections: SectionOptions[] = [];
        for (const section of value) {
          if (
            !isRecord(section) ||
            !['content', 'colour', 'navigation'].includes(
              section.id as string,
            ) ||
            sections.some((s) => s.id === section.id)
          ) {
            invalid('sections');
            continue;
          }
          const next: SectionOptions = { id: section.id as FeatureGroup };
          for (const k of Object.keys(section)) {
            if (k === 'id') continue;
            if (k === 'label' && text(section[k])) next.label = section[k];
            else if (k === 'columns' && columns(section[k]))
              next.columns = section[k];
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
