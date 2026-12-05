# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn          # Install dependencies
yarn dev      # Start development server at http://localhost:3000
yarn build    # Production build
yarn lint     # Run Next.js ESLint
yarn sanity:typegen   # Generate TypeScript types from Sanity schemas
yarn sanity:schema    # Extract Sanity schema
```

No test suite is configured.

## Architecture

This is a **Next.js 16.5 + Sanity CMS portfolio site** deployed on Netlify.

### Data Flow

All content is stored in Sanity CMS. The app uses Next.js Cache Components (`cacheComponents`, `partialPrefetching`): the readers in `src/sanity/lib/data.ts` are `'use cache'` functions with a 5 minute `cacheLife`. The single-page app fetches everything in one batched GROQ query (`homePageQuery`).

Cache invalidation is handled via a webhook at `/api/revalidate` that triggers tag-based revalidation. With Cache Components, `revalidate`/`dynamic`/`runtime` segment exports are not allowed.

### Sanity Schema Types

Defined in `src/sanity/schemaTypes/`: `siteSettings`, `experience`, `project`, `skill`, `openSourceContribution`, `achievement`, `content`. The embedded Sanity Studio is mounted at `/studio` (route: `src/app/studio/[[...tool]]/page.tsx`).

### Page Structure

Single page (`src/app/page.tsx`) with a fixed sidebar layout on desktop and mobile nav:
- **Sidebar** (desktop) / **MobileNav** (mobile): navigation from `siteSettings`
- **Hero → Projects → Experience → Skills → Contact → Footer**: sections populated from Sanity data

### API Routes

- `POST /api/send` — Contact form emails via Resend (sends notification to owner + confirmation to sender)
- `POST /api/revalidate` — Webhook for Sanity on-demand ISR revalidation

### Environment Variables

Required in `.env.local`:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
NEXT_PUBLIC_SANITY_API_VERSION=   # optional, defaults to 2026-02-07
SANITY_API_READ_TOKEN=            # for server-side fetching
RESEND_API_KEY=                   # for contact form emails
```

### Styling

Tailwind CSS v4 (theme in `src/app/styles/globals.css`) with `cn` from `src/lib/utils.ts`. Prettier with `prettier-plugin-tailwindcss` for class sorting. `TECH_THRESHOLD` in `src/lib/constants.ts` is the number of technology badges shown on a project card. Components in `src/components/ui/` are shadcn on the ui-sdk base (`components.json`, style `ui-sdk-nova`), restyled for this site.
