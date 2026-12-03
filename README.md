# Morrow Coffee Roasters

The Morrow store website: a clean white coffee shop where all the colour comes from the packaging. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and shadcn.

## Run it locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command          | What it does                    |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Start the dev server            |
| `pnpm build`     | Build for production            |
| `pnpm start`     | Serve the production build      |
| `pnpm lint`      | Run ESLint                      |
| `pnpm typecheck` | Type check with TypeScript      |
| `pnpm format`    | Format everything with Prettier |

## Deploy on Vercel

Import this repository in Vercel. The default Next.js settings work as they are: no environment variables are needed.

## Project layout

- `src/app/` holds pages and layouts only.
- `src/components/modules/<Domain>/<Feature>/` holds feature code.
- `src/components/shared/` holds pieces used across pages, like the logo.
- `src/components/ui/` holds generated shadcn components.
- Design tokens live in `src/app/globals.css` under `@theme`. Components use tokens, never raw colours.

Design concept by Naxified. Morrow is a fictional brand; products, prices and reviews are sample content.
