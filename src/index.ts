import { createFeatures } from './features/index';
import { createLifecycle } from './core/lifecycle';
import type { A11yLensOptions, A11yLensInstance } from './core/types';

export type {
  FeatureId,
  Feature,
  FeatureApi,
  FeatureControl,
  A11yLensOptions,
  A11yLensInstance,
  ChangeEvent,
  Messages,
} from './core/types';

const lifecycle = createLifecycle(createFeatures);

/** Replaces an earlier instance so repeated framework mounts cannot leak resources. */
export function init(options?: A11yLensOptions): A11yLensInstance {
  return lifecycle.init(options);
}

/** Safe before initialization and after teardown, including without a DOM. */
export function destroy(): void {
  lifecycle.destroy();
}

/** Compatibility names for integrations written before the package rename. */
export type {
  A11yLensOptions as AccessiblitOptions,
  A11yLensInstance as AccessiblitInstance,
} from './core/types';

/** Shared customization contracts for framework props and vanilla integrations. */
export type {
  WidgetUIOptions,
  SectionOptions,
  FeatureGroup,
  IconPaths,
} from './core/ui-options';
