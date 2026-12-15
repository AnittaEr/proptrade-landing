# Shared brand theme (brand-v2)

Direction: **Morgan Stanley structure + Bloomberg energy (contained)**.

| Surface area | Color | Hex |
| --- | --- | --- |
| ~70% | White / paper | `#FFFFFF` / `#E9EBEE` |
| ~20% | Deep navy | `#002952` |
| ~7% | Terminal black | `#050505` |
| ~3% | Bloomberg amber | `#FFB000` |

Amber is accent-only. If amber ever outweighs terminal black, it stops reading as a desk.

## Files

| File | Role |
| --- | --- |
| `tokens.css` | CSS variables (`--brand-*`) for landing + dashboard |
| `brand-v2.reference.html` | Visual mock this theme was taken from |

## Use on the landing (done)

Onyx Light maps its `--o-*` tokens onto these brand values in `src/templates/onyx/onyx.css`.

## Use on a future dashboard

**Option A — same monorepo later**

```
apps/landing
apps/dashboard
packages/theme   ← move this folder here as @prop-firm/theme
```

**Option B — keep separate repos**

1. Copy `src/theme/` into a small package (or publish privately).
2. In dashboard: `import "@prop-firm/theme/tokens.css"` (or relative path).
3. Use `var(--brand-navy)` / `var(--brand-amber)` in dashboard CSS.

Do **not** duplicate hex values in components — always read from `--brand-*`.

## Rules of use

- Human UI: grotesque sans (`--brand-font-sans`), navy CTAs, white air.
- Data / terminal jokes: monospace + amber, only inside a black terminal panel (or merch/social).
- Pricing, rules, payouts: plain Morgan Stanley — no amber chrome, no casino graphics.
