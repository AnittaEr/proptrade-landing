# PropTradeNYC landing

Standalone Vite + React storefront for **PropTradeNYC**, using the **Onyx Light** template only. There is no multi-template gallery.

Edit brand, challenges, FAQ, and links in [`site/config.ts`](site/config.ts).

## Local development

```bash
git clone https://github.com/AnittaEr/proptradenyc-landing.git
cd proptradenyc-landing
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

- `DEMO_MODE` in `site/config.ts` is `false` (live navigation).
- Template id is fixed to `onyx-light` via `STOREFRONT.templateId` and `<html data-template="onyx-light">`.
- Based on the open-source [PropSim prop firm landing page templates](https://github.com/PropSim-Enterprise/prop-firm-landing-page-templates) (MIT).
