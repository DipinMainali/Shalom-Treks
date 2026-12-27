# Cloudflare Workers Auto-Deploy Flow (`vinext` + GitHub Actions)

Configured via `/nextjs-on-cloudflare` using **`vinext`**, **`@cloudflare/vite-plugin`**, and **Workers Response Store** (`--cdn-cache=response-store --data-cache=none --image-optimization=none --no-prerender`).

## Key Files
- [vite.config.ts](file:///c:/Users/Asus/Desktop/Shalom_Treks/vite.config.ts): `vinext` + `cloudflare` Vite plugin, plus Workers runtime guard aliases (`src/lib/cf-stubs/native-node-stub.ts`) for legacy Node native addons (`@node-rs/argon2`, `@prisma/adapter-better-sqlite3`, `better-sqlite3`).
- [cloudflare.config.ts](file:///c:/Users/Asus/Desktop/Shalom_Treks/cloudflare.config.ts): Declares both `shalom-treks` (application Worker) and `shalom-treks-response-store` (Workers Response Store service binding + R2 cache bucket).
- [.github/workflows/cloudflare-deploy.yml](file:///c:/Users/Asus/Desktop/Shalom_Treks/.github/workflows/cloudflare-deploy.yml):
  - Runs CSS build + TypeScript check + unit tests on pushes/PRs to `main`, `develop`, `frontend`.
  - On `main` push: builds `vinext` bundle (`DATABASE_URL=""`), deploys `shalom-treks-response-store`, then deploys `shalom-treks`.

## Required One-Time Cloudflare & GitHub Secrets
Open **GitHub → Shalom-Treks → Settings → Secrets and variables → Actions**:
- **Secrets:** `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
- **Variables:** `BACKEND_API_URL` (your live Rust `shalom-api` URL once deployed), `NEXT_PUBLIC_SITE_URL` (`https://shalomtreks.com`)

> Do **not** set `DATABASE_URL` in Cloudflare or Vercel frontend deployments.

## Manual Local Commands
```bash
npm run build:vinext            # Build both Workers locally
npm run start:vinext            # Preview built Worker locally
npm run deploy:response-store   # Deploy Response Store Worker first
npm run deploy:vinext           # Deploy Application Worker
```
