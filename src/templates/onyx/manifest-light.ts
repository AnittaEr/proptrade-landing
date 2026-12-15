import type { TemplateManifest } from "../../core/types";

/** Onyx Light mapped to PropTradeNYC brand-v2 (navy + amber desk). */
export const onyxLightManifest: TemplateManifest = {
  id: "onyx-light",
  name: "Onyx Light",
  description:
    "Morgan Stanley structure on white paper with deep navy CTAs; Bloomberg amber only in data/terminal accents.",
  tags: ["light", "minimal", "data-led"],
  tone: "light",
  swatch: ["#e9ebee", "#002952", "#ffb000"],
  formAccent: "#002952",
  sections: ["stats", "howItWorks", "rules", "faq", "testimonials"],
};
