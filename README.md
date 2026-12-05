# IMTIAZ.CYOU

Source recreation of [imtiaz.cyou](https://imtiaz.cyou), a premium digital marketplace for MD IMTIAZ.

Original site: https://imtiaz.cyou, built with Lovable. This repository is a clean, readable source recreation of the public site (React + Vite + TypeScript + Tailwind CSS).

![Homepage](screenshot.png)

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- lucide-react icons
- shadcn-style UI primitives (Button, Input, Label, Textarea)

## How to run

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

```bash
npm run build
npm run preview
```

## Live preview

A GitHub Pages preview is published from this repo:

https://imtiazmahmud3438-ops.github.io/imtiaz-cyou/

That preview is for looking at the design and source. It is **not** connected to the live imtiaz.cyou database or payment system.


## GitHub Pages

The live preview is deployed automatically by GitHub Actions. On every push to `main`, the workflow in `.github/workflows/pages.yml` runs `npm ci` and `npm run build` with `GITHUB_PAGES=true` (so Vite uses the `/imtiaz-cyou/` base path), copies `dist/index.html` to `dist/404.html` for client-side routes, and publishes the `dist` folder with the official GitHub Pages actions.

You can also trigger it manually: **Actions → Deploy to GitHub Pages → Run workflow**.
## What this recreation includes

- Homepage, shop (category filters + search), product pages
- Cart (same `imtiaz-cart-v1` localStorage key as the original)
- How to pay, Support, 404
- Auth, account, checkout, and order screens with the original copy and layout

## Differences from the original

The live site uses a Supabase backend for catalog updates, email/Google sign-in, bKash order submission (`place_order`), payment verification, delivery details, and the admin dashboard. This repo snapshots the public catalog and settings as they appeared on the site, and keeps auth/orders in the browser only so the UI can still be explored. Google sign-in, password-reset emails, admin tools, and real payment verification are not connected here — use https://imtiaz.cyou for actual orders.
