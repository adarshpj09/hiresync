# HireSync

A full-stack recruitment platform for discovering opportunities, tracking applications, and managing job postings. The interface uses an intentionally minimalist black, white and gray design, responsive layouts, and a custom briefcase brand mark.

## Features

**Candidates:** search and filter job postings, view job details, save listings, apply, upload PDF resumes, and track application statuses.

**Recruiters:** create and manage listings, review submitted applications, access authorized resumes, update hiring stages, and review recruitment analytics.

**Platform:** account-specific database records, access-checked file endpoints, light and dark themes, and Privacy Policy and Terms of Use pages.

Sample opportunities are fictional and clearly marked. Real listings and applications created on the platform use database records.

## Technology

- React, TypeScript, Vinext, CSS and Lucide icons
- Server-side API routes executed by Cloudflare Workers
- D1 / SQLite database, SQL migrations via Drizzle
- R2 PDF storage
- Hosted identity supplied by ChatGPT Sites

## Local development

Prerequisites: Node.js 22.13 or later, npm and Git.

```bash
npm ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_sweet_amazoness.sql
npm run dev
```

Apply the migration once to a fresh local database. Open the local URL printed by the development server. The portable starter supplies a local-only demo sign-in at `/signin-with-chatgpt?return_to=/`; it is not used in production. Local storage and accounts are separate from the deployed database.

Typecheck: `npx tsc --noEmit`

## Deployment

The live application was initially deployed via Sites with managed D1, R2 and authenticated identity. This source export contains only application files, dependency lock, schema, migrations and runtime configuration. It does not contain hosted data, stored resumes, Git credentials, or a private Site project ID.

To connect an independent custom domain while keeping the existing deployment, attach the domain to the existing hosted project and configure the exact DNS records returned by the hosting service.

For an independent deployment to your own Cloudflare Worker account, provision D1 and R2, apply the migrations, replace the hosted-auth adapter with a real verified-session or signed-token implementation, and update the legal notices. **Do not expose the Worker directly while relying on unverified HTTP identity headers:** those headers are trusted only behind the original platform authentication gateway. GitHub Pages by itself cannot host the server-side API or database.

Runtime details: [docs/SITES_RUNTIME.md](docs/SITES_RUNTIME.md)

## Project structure

- `app/page.tsx` — React candidate and recruiter experience
- `app/api/state/route.ts` — database API and ownership checks
- `app/api/resume/route.ts` — secure PDF upload and retrieval
- `app/privacy`, `app/terms` — legal pages
- `db/schema.ts` and `drizzle/` — database schema and migrations
- `lib/jobs.ts` — shared models and clearly marked example jobs

## Verification and limitations

Recent TypeScript checks and the production build pass. Browser QA performed during initial development included navigation, category filters, job details and recruiter posting dialogs. The complete signed-in production workflow and latest visual changes still require end-to-end testing.

This is a portfolio project, not a verified live employment marketplace. Do not collect real applicant data until security and privacy practices have been reviewed.

Maintainer: Adarsh Parjane (adxrsh09@gmail.com)
