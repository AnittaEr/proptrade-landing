import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  buildStorefrontView,
  StorefrontLanding,
  type StorefrontHost,
  type StorefrontView,
} from "../src";
import "../src/styles.css";
import { DEMO_MODE, FIRM, LINKS, PRODUCTS, STOREFRONT } from "./config";

/** Page names its template on <html data-template="…">. */
const templateId = document.documentElement.dataset.template ?? "onyx-light";

/** The legal links point at your own pages (LINKS.legal). */
function withLegalLinks(view: StorefrontView): StorefrontView {
  const legal = view.firm.legal.map((l) => ({ ...l, href: LINKS.legal[l.slug] ?? l.href }));
  return { ...view, firm: { ...view.firm, legal } };
}

const liveHost: StorefrontHost = {
  registerHref: LINKS.register,
  loginHref: () => LINKS.login,
  sameTab: true,
};

const view = buildStorefrontView({ firm: FIRM, products: PRODUCTS, config: STOREFRONT });

function Live() {
  return (
    <StorefrontLanding
      templateId={templateId}
      view={withLegalLinks(view)}
      host={liveHost}
      style={{ height: "100dvh" }}
    />
  );
}

/** Name the tab after the firm, not the template. */
function titlePageAfterFirm() {
  document.title = `${FIRM.name}: ${view.content.hero.eyebrow}`;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", view.content.hero.description);
}

if (DEMO_MODE) {
  console.warn("DEMO_MODE is on — set DEMO_MODE = false in site/config.ts for the live storefront.");
}

const app = document.getElementById("app");
titlePageAfterFirm();
if (app) {
  createRoot(app).render(
    <StrictMode>
      <Live />
    </StrictMode>,
  );
}
