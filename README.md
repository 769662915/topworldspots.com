# TopWorldSpots

TopWorldSpots is a multilingual browser game portal built with Next.js 14, TypeScript, Chakra UI, and `next-intl`.

The site is designed for static export and powers [topworldspots.com](https://topworldspots.com).

## Stack

- Next.js 14 App Router
- TypeScript
- Chakra UI
- next-intl
- Framer Motion

## Local Development

```bash
npm install
npm run dev
```

The default development server runs on port `3000`.

## Available Scripts

```bash
npm run dev
npm run build
npm start
npm run lint
```

- `npm run build` generates the static site output in `out/`
- `npm start` runs the production server on port `3336`

## Project Structure

```text
src/app/[locale]/page.tsx                Home page
src/app/[locale]/play/[id]/page.tsx      Play page
src/app/[locale]/category/[slug]/page.tsx Category page
src/app/[locale]/detail/[slug]/page.tsx  Game detail page
data/[locale]/data.json                  Game data
data/[locale]/categories.json            Category data
messages/[locale].json                   UI translations
```

## Data Model

The project uses static JSON files as its data source.

- `data/[locale]/data.json`
- `data/[locale]/categories.json`

No database is required.

## Internationalization

Supported locales:

- `en-US`
- `ja-JP`

Locale routing is configured with `next-intl`.

## Ads

Google AdSense configuration is centralized in `src/configs.ts`.

`public/ads.txt` is included for publisher verification.

## Deployment

This project uses static export via Next.js:

- `output: "export"`
- `images.unoptimized: true`

After a successful build, deploy the contents of `out/` to your static hosting platform.
