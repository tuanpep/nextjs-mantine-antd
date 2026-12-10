# Next.js frontend template

Foundation: **Next.js 16**, **Mantine** themed from **Ant Design** tokens (`lib/theme/`, `antd.css`), **TanStack Query**, **next-intl** (Vietnamese default, English). **App / modules** layout and placement: `.cursor/skills/app-modules/SKILL.md` (Cursor skill `@app-modules`).

```bash
bun install
bun run dev
```

http://localhost:3000

`bun run build` requires Next.js 16.5.1 or later (security floor).

## i18n

- Config: `lib/i18n/` (`config.ts`, `request.ts`, `actions.ts`)
- Messages: `messages/vi.json`, `messages/en.json` (keep keys aligned)
- Cookie: `DX_LOCALE` (HTTP-only, one year)
- Vietnamese default; URLs have no locale prefix

## Data fetching

- `app/providers.tsx` wraps the app in `QueryClientProvider`
- `lib/query/get-query-client.ts` — server-safe client factory (one browser singleton)

## Errors and security

- `app/not-found.tsx`, `app/error.tsx` and `app/global-error.tsx` render localized fallback pages
- `next.config.ts` sets security headers on all responses

## Theming

Mantine renders the UI with [Ant Design token names](https://ant.design/docs/react/customize-theme/) mapped to [Mantine's theme and Styles API](https://mantine.dev/styles/styles-api/), without installing `antd`. The values are this project's own:

- **Color:** every ramp comes from a seed in `lib/theme/palette.ts` (brand `#3E57D0`), generated with `@ant-design/colors`. Neutrals are tinted with the brand hue. Filled, text and dark-mode text shades are chosen by contrast, so changing a seed keeps labels at 4.5:1 or more.
- **Schemes and density:** light and dark color sets, and compact (13px text, 32px controls) or comfortable (14px, 36px) sizes, all exposed as CSS variables (`antdColorVars`, `antdSizeVars`).
- **Shape and spacing:** system font stack, 4px radius and a 4px spacing grid.

Third-party sources are listed in `THIRD_PARTY_NOTICES.md`.

Bare `Button` uses the outlined Ant-style default; set `variant="filled"` for a primary action.

## Demo console

The app is an AI platform console for one project (“Support Copilot”):

- [Overview](http://localhost:3000/) — get-started checklist, 7-day usage, deployments by traffic, regional quota, recent activity and team
- [Model catalog](http://localhost:3000/models) — search, provider, task chips and sort (kept in the URL), side-by-side comparison of up to 3 models, model details with benchmarks
- [Playground](http://localhost:3000/playground) — chat with a running deployment; instructions, parameters, stop sequences, streaming with Stop, prompt starters and “View code” in cURL, Python and JavaScript
- [Evaluations](http://localhost:3000/evaluations) — paged run list; a 4-step wizard (target, sample or uploaded JSONL/CSV dataset, metrics, review); results with metric scores, pass rate and per-row details
- [Deployments](http://localhost:3000/deployments) — deploy, filter, bulk delete; each deployment has endpoint, key, metrics, sample code and settings (rate limit, dynamic quota, version upgrade policy)
- [Settings](http://localhost:3000/settings) — project details, members (invite, roles, remove), connections (API keys keep only their last 4 characters) and resetting the demo data

All data is fictional. Records live in the in-memory portal (`modules/portal/`) and reset on reload; playground replies and evaluation scores are simulated and no request reaches a model.

- `lib/theme/antd-tokens.ts` — palette, shared tokens, and component-specific tokens (Input, Select, Tabs, Table)
- `lib/theme/components.ts` — theme registry and shared styles for buttons and tables
- `lib/theme/overlay-components.ts` — modals, drawers, popovers and other overlays
- `lib/theme/{form,display,navigation}-components.ts` — overrides by component family
- `theme.ts` — public exports, including `theme` and `cssVariablesResolver`
- `antd.css` — control sizing and interaction states layered over Mantine CSS

See the [UI component reference](UI-COMPONENTS.md) for both component catalogs, practical equivalents, and where to customize them.

Components without a direct Ant counterpart keep their Mantine behavior and inherit the shared palette, typography, spacing, radius and focus styles where applicable. Layout and behavior-only primitives do not need visual overrides. This theme targets the installed `@mantine/core` package, not optional Mantine packages.

## Extend

| Add    | Where                                            |
| ------ | ------------------------------------------------ |
| Routes | `app/` — thin pages, screens in `modules/`       |
| UI     | `modules/<feature>/components/` or `modules/ui/` |
| Copy   | `messages/*.json` namespaces                     |

| Script             | Purpose                                        |
| ------------------ | ---------------------------------------------- |
| `bun run check`    | Format, lint, stylelint, types, unit tests     |
| `bun run test:e2e` | Playwright on port 3100 (override with `PORT`) |
