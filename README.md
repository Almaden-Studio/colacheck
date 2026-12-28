# COLACheck

TTB Label Compliance Tool — by Almaden Trade

Checks beverage alcohol labels against 27 CFR federal regulations using Claude AI vision.

## Phase 1 Coverage

- ✅ Wine (27 CFR Part 4)
- 🔜 Distilled Spirits (27 CFR Part 5) — Phase 2
- 🔜 Malt Beverage (27 CFR Part 7) — Phase 2

## Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment file and add your Anthropic API key:
   ```bash
   cp .env.example .dev.vars
   ```
   Then edit `.dev.vars` and set `ANTHROPIC_API_KEY`.

4. Run the dev server:
   ```bash
   npm run preview
   ```
5. Open [http://localhost:8787](http://localhost:8787)

## Deployment

The site runs on Cloudflare Workers. A push to `main` deploys it. The pages are built as plain files and `worker/index.ts` answers `/api/check` and `/api/lead`. Settings are in `wrangler.jsonc`.

- Build command: `npm run build:cloudflare`
- Deploy command: `npx wrangler deploy`
- Secrets (Worker → Settings → Variables and secrets): `ANTHROPIC_API_KEY`, `GOOGLE_VISION_API_KEY`, `ZOHO_EMAIL`, `ZOHO_PASSWORD`
- The monthly Google Vision count is kept in the Worker itself (`worker/vision-counter.ts`).

`vercel.json` only stops the old Vercel project from building new versions. Its last working copy is the way back. Delete the file when that project is removed.

## Stack

- **Framework**: Next.js 14 (App Router)
- **AI**: Anthropic Claude API (vision + structured output)
- **Styling**: Tailwind CSS
- **Hosting**: Cloudflare Workers
- **DNS**: Cloudflare → colacheck.com

## Regulatory Basis

- 27 CFR Part 4 — Labeling and Advertising of Wine
- 27 CFR Part 5 — Labeling and Advertising of Distilled Spirits *(Phase 2)*
- 27 CFR Part 7 — Labeling and Advertising of Malt Beverages *(Phase 2)*
- 27 CFR Part 16 — Alcoholic Beverage Health Warning Statement

## Disclaimer

COLACheck provides informational guidance based on published TTB regulations. This tool does not constitute legal advice. For complex submissions, consult a qualified attorney or contact TTB directly.

---

Almaden Investments LLC · Almaden Trade · Almaden Intelligence
