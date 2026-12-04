import type { Feature } from '../core/types';
import type { WidgetUIOptions } from '../core/ui-options';

/** Presentation overrides never change feature identity, values or its apply/cleanup implementation. */
export function presentFeature(feature: Feature, ui: WidgetUIOptions): Feature {
  const labels = ui.optionLabels?.[feature.id];
  return {
    ...feature,
    icon: ui.icons?.[feature.id] ?? feature.icon,
    control:
      feature.control.type === 'select' &&
      labels?.length === feature.control.values.length
        ? { ...feature.control, labels }
        : feature.control,
  };
}
