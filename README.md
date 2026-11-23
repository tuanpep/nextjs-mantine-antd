# Next.js frontend template

Foundation: **Next.js 16**, **Mantine** themed from **Ant Design** tokens (`lib/theme/`, `antd.css`), **TanStack Query**, **next-intl** (Vietnamese default, English). **App / modules** layout and placement: `.cursor/skills/app-modules/SKILL.md` (Cursor skill `@app-modules`).

```bash
npm install
npm run dev
```

http://localhost:4202

## i18n

- Config: `lib/i18n/` (`config.ts`, `request.ts`, `actions.ts`)
- Messages: `messages/vi.json`, `messages/en.json` (keep keys aligned)
- Cookie: `DX_LOCALE` (HTTP-only, one year)
- Vietnamese default; URLs have no locale prefix

## Data fetching

- `app/providers.tsx` wraps the app in `QueryClientProvider`
- `lib/query/get-query-client.ts` — server-safe client factory (one browser singleton)

## Theming

Mantine renders the UI. The light theme maps [Ant Design design tokens](https://ant.design/docs/react/customize-theme/) to [Mantine's theme and Styles API](https://mantine.dev/styles/styles-api/) without installing `antd`. The snapshot uses Ant Design’s default seeds: blue `#1677ff`, green `#52c41a`, warning `#faad14`, and error `#ff4d4f`. Page background is `#f5f5f5`; cards and elevated surfaces are `#ffffff`. Standard controls are 32px with a 6px radius.

Open [`/components`](http://localhost:4202/components) to try the shared component styles. Bare `Button` uses the outlined Ant-style default; set `variant="filled"` for a primary action.

The [home page](http://localhost:4202/) is a showcase for four interactive examples: project settings, commerce analytics, a project work queue, and an AI chat workspace with scripted replies. The examples use sample data and do not persist changes. The shared shell also links to the component preview.

- `lib/theme/antd-tokens.ts` — palette, shared tokens, and component-specific tokens (Input, Select, Tabs, Table)
- `lib/theme/components.ts` — theme registry and shared styles for buttons, tables and overlays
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

| Script             | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `npm run check`    | Format, lint, stylelint, types, unit tests |
| `npm run test:e2e` | Playwright (i18n smoke)                    |
