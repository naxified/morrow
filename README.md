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
| `pnpm test`      | Run the Vitest unit tests       |
| `pnpm format`    | Format everything with Prettier |

## Pages

| Route           | What it shows                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------- |
| `/`             | Home: video hero, Why Morrow bento, Meet Daybreak, shelf, roastery, finder, subscription, reviews, newsletter |
| `/shop`         | All products with collections (`/shop?c=pods`), filters, sort and load more                                   |
| `/product/[id]` | Gallery with zoom, sizes, grind, subscribe and save, brew guide, reviews                                      |
| `/story`        | Our story, farm to cup steps, values, FAQ and contact form                                                    |

The cart and wishlist live in the browser (`localStorage`, prefix `morrow2:`), so they survive a reload. Checkout and accounts are switched off in this concept.

Scroll motion is plain CSS (`animation-timeline: view()`) in `src/styles/morrow.css`, so it runs on the compositor and stays still for people who ask for reduced motion.

## Deploy on Vercel

Import this repository in Vercel. The default Next.js settings work as they are. Optionally set `NEXT_PUBLIC_SITE_URL` to your custom domain so share images use it.

## Project layout

- `src/app/` holds pages and layouts only.
- `src/components/modules/<Domain>/<Feature>/` holds feature code.
- `src/components/shared/` holds pieces used across pages, like the logo.
- `src/components/ui/` holds generated shadcn components.
- Design tokens live in `src/app/globals.css` under `@theme`. Components use tokens, never raw colours.

Design concept by Naxified. Morrow is a fictional brand; products, prices and reviews are sample content.
