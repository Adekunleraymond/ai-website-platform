# AI Website Platform

An AI-assisted website marketplace and builder. Current product codename: SiteVault (brand clearance pending).

## Stack
- Next.js App Router, React, TypeScript, Tailwind CSS
- Supabase Auth + PostgreSQL + Row Level Security
- Shared JSON site document intended to power AI and visual editing
- Vercel for the control-plane application; isolated customer hosting is a separate phase

## Local setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the dedicated Supabase project.
5. Run `npm run dev`.

## Current working features
- Public landing page
- Email/password signup and login through Supabase Auth
- Email confirmation callback
- Authenticated customer dashboard
- Create and list customer-owned website projects
- Database schema and RLS policies

## Not yet implemented
AI generation/editing, drag-and-drop canvas, template checkout, verified payment webhooks, production website builds, isolated hosting, custom domain provisioning, subscriptions and admin moderation. Do not represent these as available until implemented and tested.

## Security
Never expose Supabase service-role keys, AI keys, payment secrets or webhook secrets in browser code or Git. Customer website code must execute in an isolated hosting runtime, not inside the marketplace server.
