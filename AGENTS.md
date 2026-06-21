# AGENTS.md

## Project

Single-page marketing/shop site for GreenSpace Vertical Farming. React 19 + TypeScript + Vite 7, shadcn/ui (new-york style), Tailwind CSS 3.4, GSAP animations. No router — section navigation via smooth-scroll.

## Commands

```bash
npm run dev          # Start dev server (HMR, port defaults to 5173)
npm run build        # tsc -b && vite build  (typecheck comes first, then bundle)
npm run lint         # eslint .
npm run preview      # Preview production build
```

- `tsc -b` uses TypeScript project references — both `tsconfig.app.json` and `tsconfig.node.json` are checked.
- No tests are configured. No CI.

## Conventions

### Strict TypeScript

`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly` are all enabled. Side-effectful type imports must use `import type { … }` — untyped imports that are only used as types will fail the build.

### Path alias

`@/` → `src/` (configured in Vite + both tsconfigs).

### shadcn/ui components

Installed at `src/components/ui/` (53 components, new-york style). Import pattern:

```ts
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"   // clsx + tailwind-merge
```

### Styles

- **`src/index.css`** — Tailwind directives, CSS variables, custom classes (`btn-primary`, `label-mono`, `card-shadow`, `.grain-overlay`, `.text-gradient`). All real app styles live here.
- **`public/`** — Static images referenced as `/hero_corner_garden.jpg`, `/basic_tier.jpg`, etc. Build outputs are copied to `dist/`.
- **`src/App.css`** — Stale Vite boilerplate. Not imported or used. Can be deleted safely.

### Context

`CartProvider` from `src/context/CartContext.tsx` wraps the app tree. Cart state is in-memory only (cleared on refresh). Access via `useCart()` hook.

### Animation

GSAP + ScrollTrigger registered at module level in `App.tsx`. `useLayoutEffect` + `gsap.context()` pattern is used for section entrance animations. Floating leaf elements use inline CSS `@keyframes float` injected via `useEffect` in `AppContent`.

## Architecture

```
index.html → src/main.tsx → src/App.tsx (entire app, ~1000 lines)
```

Despite `info.md` mentioning `src/sections/` and `src/types/`, those directories do not exist. All section components (`HeroSection`, `TiersSection`, etc.) are defined in `App.tsx`. If you're adding features, the convention is to keep section components in `App.tsx` or extract them to files you create — `src/sections/` was planned but never populated.

Navigation uses `document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })` — no React Router or hash-based routing.

## Gotchas

- **`base: './'` in Vite config** — production builds use relative asset paths. If you change the deploy setup, this may need updating.
- **`kimi-plugin-inspect-react`** is registered as a Vite plugin but has no visible usage in source. It adds `data-*` inspection attributes in dev builds.
- **`info.md`** contains stale scaffold info (references `/mnt/okcomputer/output/app` and directories that don't exist). Trust the actual file tree over it.
