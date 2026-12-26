# HireSync

HireSync is an interactive React + TypeScript recruitment portfolio demonstration. The original black, white and soft-gray editorial design, custom briefcase mark, candidate and recruiter workspaces, responsive navigation, dark mode and legal pages are retained.

**This is a fictional demonstration, not a live recruitment service.** No backend, account provider, API key, environment variable, paid storage or database is required. Changes persist in the browser using localStorage; nothing is sent to real employers. Only a supplied fictional sample resume PDF can be attached.

## Run locally

Use Node.js 22.13+ (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Demo walkthrough

1. Browse searchable fictional jobs as a guest.
2. Select **Try candidate demo**. Save a job, then open **Frontend Developer** at Clearpath Studio and apply using the fictional profile.
3. Choose **Recruiter** in the sidebar. Open **Hiring pipeline**, find the Aarav Demo application for Frontend Developer and move it to Interview.
4. Switch back to **Candidate**, then **My applications**. The changed status appears immediately.
5. In recruiter mode, create, edit, close and reopen a fictional posting. Candidates can discover open postings from the same browser.
6. Explore profile settings, theme switching, resume attachment and the Privacy and Terms pages.
7. Use **Reset demo data** to restore the original dataset. **Exit demo** returns to guest browsing while preserving edits.

## Build and test

```sh
npm test
npm run build
npm run preview
```

The test suite covers guest access, role separation, saved jobs, application creation and withdrawal, shared recruiter status changes, job posting management, profile/resume edits and persistence. The production output is in `dist/`.

## Publish to the existing GitHub repository

To keep the original `main` and `redesign` branches unchanged, publish this standalone folder to a new branch. In a command prompt opened in the extracted folder (where package.json is located):

```sh
git init
git remote add origin https://github.com/adarshpj09/hiresync.git
git fetch origin redesign
git reset --mixed origin/redesign
git switch -c portfolio-demo
git add -A
git commit -m "Build standalone HireSync portfolio demo"
git push -u origin portfolio-demo
```

This starts the new branch from the redesign commit, replaces the old exported files in the new branch only and preserves the history. If a branch named portfolio-demo already exists on the remote, choose a new available branch name instead of force-pushing.

## Deploy to Vercel Hobby

The fastest path to avoid building the wrong Git branch is to deploy directly from this folder with the Vercel CLI.

```sh
npx vercel@latest --prod
```

Sign in to a personal Hobby account, create a new Vercel project called hiresync (or an available variation), use the current directory, and accept the detected Vite settings. Vercel prints a public HTTPS production URL. The project contains a vercel.json that sets the output directory and rewrites for the legal pages.

Connect the existing GitHub repository in Vercel Project → Settings → Git if it is not already connected. Then open Settings → Environments → Production → Branch Tracking, select the portfolio-demo branch and save. This ensures future pushes from the demo branch update the production site. If creating a project directly through the Vercel dashboard instead, it may initially select main; change the production branch and trigger a deployment from portfolio-demo.

Build settings:
- Framework: Vite
- Root directory: repository root
- Build command: npm run build
- Output directory: dist
- Install command: npm ci
- Environment variables: none
- Node: 22 or 24

No Cloudflare Workers, R2 buckets, D1 databases or custom domain purchase needed. The free Hobby tier is for personal/noncommercial use and subject to Vercel's limits.

## Architecture

- `app/page.tsx`: responsive candidate/recruiter application interface
- `app/globals.css`: editorial theme and responsive styles
- `lib/jobs.ts`: types and fictional starter listings
- `lib/demo.ts`: seeded local workspace, role-specific state, validated state updates and local storage
- `app/privacy/page.tsx`, `app/terms/page.tsx`: legal information
- `public/sample-resume.pdf`: fictional example resume
- `tests/workspace.test.ts`: Node test suite

Contact: adxrsh09@gmail.com
