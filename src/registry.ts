import type { TemplateManifest, TemplateModule } from "./core/types";
import { onyxLightManifest } from "./templates/onyx/manifest-light";

/**
 * PropTradeNYC ships a single storefront: Onyx Light.
 * Manifests stay tiny; the page module loads only when something renders it.
 */
export const TEMPLATE_MANIFESTS: readonly TemplateManifest[] = [onyxLightManifest];

const LOADERS: Record<string, () => Promise<TemplateModule>> = {
  "onyx-light": () => import("./templates/onyx").then((m) => m.default),
};

export function isTemplateId(id: string | null | undefined): id is string {
  return typeof id === "string" && id in LOADERS;
}

export function templateManifest(id: string): TemplateManifest | undefined {
  return TEMPLATE_MANIFESTS.find((m) => m.id === id);
}

export function loadTemplate(id: string): Promise<TemplateModule> {
  const load = LOADERS[id];
  if (!load) return Promise.reject(new Error(`Unknown storefront template "${id}"`));
  return load();
}
