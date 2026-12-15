# PropTradeNYC landing

Standalone Vite + React storefront for **PropTradeNYC**, using the **Onyx Light** template only. There is no multi-template gallery.

Edit brand, challenges, FAQ, and links in [`site/config.ts`](site/config.ts).

## Local development

```bash
git clone https://github.com/AnittaEr/proptrade-landing.git
cd proptrade-landing
npm install
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/).

- Home: `/`
- Sign up: `/signup/`
- Sign in: `/signin/`

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local Vite server |
| `npm run build` | Typecheck + production build to `dist/` |
| `npm run preview` | Serve the production build |

## Notes

- `DEMO_MODE` in `site/config.ts` is `false` (live navigation; no demo chrome).
- Template id is fixed to `onyx-light` via `STOREFRONT.templateId` and `<html data-template="onyx-light">`.
- Brand, pricing, FAQ, and CTAs live in [`site/config.ts`](site/config.ts). Meta/canonical URLs use `https://proptradenyc.com/`.
- Derived from the open-source MIT prop-firm landing page templates; storefront credit removed from the footer.
