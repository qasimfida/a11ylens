import { createBrand } from './brand';
import { createIcon } from './icon';
import type { WidgetUIOptions } from '../core/ui-options';

/** Both launcher and panel use the same validated, local vector identity. */
export function createIdentity(doc: Document, ui: WidgetUIOptions = {}) {
  return ui.branding?.logo
    ? createIcon(doc, ui.branding.logo)
    : createBrand(doc);
}
