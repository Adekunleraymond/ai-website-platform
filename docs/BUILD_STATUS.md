# Build status

## Added to the repository
- Next.js + TypeScript + Tailwind foundation and branded landing page.
- Supabase browser/server client helpers using cookie-based SSR.
- Initial PostgreSQL schema for profiles, templates, projects, versions, orders, AI usage, domains and deployments.
- Row Level Security policies for user-owned data and public published templates.

## Still gated by external setup
- A dedicated Supabase project must be created and connected; the existing CampusOS project is not reused.
- Supabase URL and publishable key must be added to deployment environment variables.
- AI provider key, payment provider credentials, hosting runtime, custom-domain provider and email provider must be configured.
- Marketplace payments must be verified by server-side webhooks before an order is marked paid.
- AI-generated site output must be validated and isolated before deployment.

## Not yet production-ready
This repository foundation is not a launched SaaS. No authentication flow, template checkout, AI generation, drag-and-drop canvas, production hosting, payment processing or custom-domain provisioning is claimed as live until implemented and tested.
