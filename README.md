# SiteVault foundation (working codename)

An initial Next.js foundation for an AI website creation, visual editing, marketplace and managed-hosting platform.

> **Brand status:** SiteVault is an internal working codename only. Public use is on hold pending trademark and domain clearance.

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS v4
- Supabase Auth + Postgres (integration not yet configured)
- OpenAI API (server-side integration planned)
- Vercel for the control-plane application
- Cloudflare Workers / R2 / Cloudflare for SaaS to be evaluated for customer-site delivery

## Run locally

Requirements: a current Node.js LTS release and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The homepage is an initial UI shell. Authentication, database, AI generation, visual editing, payments and customer-site publishing are **not implemented yet**.

## Important architecture rule

The marketplace control plane and customer website runtime must remain separate. Do not execute arbitrary AI-generated code inside the main marketplace application. Generate from a constrained site specification and approved component system; validate builds and isolate customer workloads before publishing.

## Next implementation milestones

1. Brand/domain clearance and final name.
2. Create a dedicated GitHub repository and push this foundation.
3. Configure Supabase project, Auth and secure migrations/RLS.
4. Build marketplace catalogue and customer accounts.
5. Define the versioned website schema and approved component registry.
6. Build the visual editor and AI change pipeline against the same schema.
7. Add isolated preview and deployment infrastructure.
8. Add billing, hosting plans, custom domains and operational controls.

See `docs/ARCHITECTURE.md` and `docs/IMPLEMENTATION_PLAN.md`.