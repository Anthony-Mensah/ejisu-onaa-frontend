# Ejisu Onaa Development Initiative

Public-facing informational and investment-promotion website for the **Ejisu Onaa Development Initiative** — a community development outreach presence for Ejisu Onaa in the Ashanti Region of Ghana.

**Tagline:** Heritage. Opportunity. Progress.

This repository currently contains the **project foundation** (tooling, design tokens, routing shell, and documentation). Website pages will be implemented in later increments.

For product scope and accuracy rules, see [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md).  
For visual identity and UI principles, see [`docs/DESIGN_DIRECTION.md`](docs/DESIGN_DIRECTION.md).

---

## Technology stack

- React 19
- Vite
- TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- shadcn/ui (Radix Nova preset, CSS variables)
- Motion for React (`motion`)
- React Router
- Lucide React
- npm

---

## Prerequisites

- Node.js 20.19+ or 22.12+ (Vite 8 requirement)
- npm 10+

---

## Installation

```bash
npm install
```

If npm fails with certificate errors on some networks, retry with:

```bash
# PowerShell
$env:NODE_OPTIONS="--use-system-ca"
npm install
```

---

## Development commands

```bash
# Start the Vite development server
npm run dev

# Type-check and production build
npm run build

# Preview the production build
npm run preview

# Lint
npm run lint
```

---

## Project structure

```text
ejisu-onaa/
├── docs/
│   ├── DESIGN_DIRECTION.md     # Visual identity and UI principles
│   └── PROJECT_BRIEF.md        # Product brief and scope
├── public/                     # Static assets served as-is
├── src/
│   ├── assets/                 # Bundled images and media
│   ├── components/
│   │   ├── layout/             # App shell / shared layout
│   │   └── ui/                 # shadcn/ui components (added via CLI)
│   ├── data/                   # Site content and constants
│   ├── hooks/                  # Shared React hooks
│   ├── lib/                    # Utilities (e.g. cn)
│   ├── pages/                  # Route-level page components
│   ├── routes/                 # React Router configuration
│   ├── App.tsx                 # App entry (router provider)
│   ├── index.css               # Tailwind + design tokens
│   └── main.tsx                # DOM bootstrap
├── components.json             # shadcn/ui configuration
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

Path alias: `@/*` → `src/*` (configured in `tsconfig` `paths` and Vite `resolve.alias`; TypeScript 7 no longer uses `baseUrl`)

---

## Design tokens

Brand colours and fonts are defined as CSS variables in `src/index.css` and exposed to Tailwind via `@theme`. Prefer those tokens over hard-coded HEX values in components.

| Token | HEX |
| --- | --- |
| Forest green | `#173D32` |
| Heritage gold | `#D1AD69` |
| Warm ivory | `#F7F5EF` |
| Charcoal | `#252C29` |
| Soft sage | `#E8EEE8` |

Typography: **Playfair Display** (headings), **Inter** (body / UI).

---

## Adding shadcn/ui components

```bash
npx shadcn@latest add button
```

Components are written into `src/components/ui` and should be restyled to match the design direction as needed.

---

## Planned pages

1. Home (`/`)
2. About Ejisu Onaa (`/about`)
3. Investment Opportunities (`/opportunities`)
4. Development & Sustainability (`/development`)
5. News & Events (`/news`)
6. Gallery (`/gallery`)
7. Contact (`/contact`)

Global header and footer are in place. Page bodies are lightweight placeholders until content stages begin.

Temporary design system preview: `/design-preview` (outside the main site chrome).
