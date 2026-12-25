# HireSync

A responsive recruitment application. Candidate mode supports job discovery, filtering, saved jobs, application submission and status tracking. Recruiter mode supports publishing and managing listings, reviewing applicants, and changing hiring stages. Profile and PDF resume storage is shared between roles.

## Architecture
- React and Vinext / TypeScript frontend
- Cloudflare Worker API routes
- D1 (SQLite) persistent profiles, job postings, saved jobs and applications
- R2 private PDF resume storage, with server-side access checks
- ChatGPT Site authentication, with per-user ownership checks
- Original design with light and dark themes

## Run locally
Install locked dependencies, generate/apply database migrations as documented in README.md, then run the development server. Production authentication is provided by Sites; managed preview does not simulate a signed-in user. Build and deploy using the Sites workflow.

## Demo data
Example opportunities are fictional and explicitly labeled. You can submit practice applications while signed in. Posting a job and submitting a test application on your own listing is supported for reviewing the complete workflow. Real listings and applications are durable database records; there is no external job-board integration or email notification service.

## Verification
TypeScript typecheck, production build, local schema migration and browser navigation/filter/modal QA performed. Hosted signed-in mutation and file upload testing should be completed after deployment.
