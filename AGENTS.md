# AGENTS.md

## Commands
- `pnpm` 12.23.0 is pinned in `package.json`; use Node >= 20.9 (Next 16 engine, CI uses 22). README's "Node 18+" recommendation is stale.
- Scripts: `pnpm dev`, `pnpm lint`, `pnpm build`. There is no test or typecheck script; `pnpm build` is the CI-equivalent gate (Next typechecks during build). CI only builds/deploys, so run `pnpm lint` too.
- `pnpm registry:build` regenerates tracked `public/r/*.json` from `registry.json` and `registry/new-york/dark-mode-switch/index.tsx`. Rerun and commit the JSON after editing either source.

## Routing and content
- `app/layout.tsx` intentionally has no `<html>`/`<body>`: each locale layout (`app/en/layout.tsx` LTR, `app/ar/layout.tsx` RTL) renders its own document root, fonts, theme provider, metadata and GA scripts. Do not "fix" the root layout by adding document tags.
- `/` is `app/(landing)/page.tsx`, a client-side `router.replace('/en')`. Keep it client-side: the site is a static export, so server redirects/middleware won't work.
- `app/en/page.tsx` and `app/ar/page.tsx` duplicate the same section composition. Add or reorder sections in both.
- Content lives in `data/*.ts` as bilingual `{ en, ar }` fields; blocks take a `lang` prop and index those fields. `Lang` is exported from `data/heroContent.ts`. Update both locales together.
- Icons use `@hugeicons/core-free-icons` with `<HugeiconsIcon>`, not the installed `lucide-react`; `components.json` pins `iconLibrary: hugeicons`, `rtl: true`, style `radix-nova`.

## Static export / GitHub Pages
- `next.config.ts` sets `output: 'export'` only when `NODE_ENV=production` (i.e. `pnpm build`), emitting `out/`; dev is not exported. `BASE_PATH` in `lib/site.ts` defaults to `/mahmoud-abdelaziz` in production and `""` in dev, overridable via `NEXT_PUBLIC_BASE_PATH`; it drives `basePath` and `assetPrefix`. `trailingSlash: true` and `images.unoptimized: true` are deliberate.
- Raw image `src` values in components must pass through `withBasePath()` (see `components/blocks/hero.tsx`, `certifications.tsx`); bare `/images/...` breaks under the Pages base path.
- Avoid server-only features (route handlers, middleware, ISR, server redirects). CI deploys `out/` from `main` via `.github/workflows/nextjs.yml` with `pnpm install --frozen-lockfile`.

## Instruction sources
- There are no repo-level instruction files besides this one; `.agents/skills/` and `skills-lock.json` are gitignored local skill installs, not project docs.
- `registry.json` describes published shadcn registry items (style `new-york`) and is separate from `components.json` (app style `radix-nova`); do not copy its style/baseColor into the app config.
