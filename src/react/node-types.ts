import type { ReactNode } from 'react';
import type { A11yLensOptions, FeatureId } from '@widgets/a11ylens';

/** Trusted application presentation; accessible control names remain plain messages. */
export interface A11yLensNodes {
  title?: ReactNode;
  description?: ReactNode;
  /** Shared by the launcher and popup header. Prefer local, decorative SVG. */
  icon?: ReactNode;
  closeIcon?: ReactNode;
  /** Shared by each feature card and its shortcut, when present. */
  icons?: Partial<Record<FeatureId, ReactNode>>;
}
/** React-only node props never enter the serializable core options or storage. */
export interface A11yLensWidgetProps extends A11yLensOptions, A11yLensNodes {}
