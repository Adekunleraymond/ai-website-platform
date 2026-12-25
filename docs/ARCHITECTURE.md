# Product architecture

## Product surfaces

1. Public marketplace: discovery, categories, template details, demos and checkout.
2. AI studio: requirement intake, structured site specification, AI edits and version history.
3. Visual editor: page tree, component selection, drag-and-drop, style inspector, responsive preview and undo/redo.
4. Customer dashboard: projects, deployments, domains, hosting, analytics, billing, assets and support.
5. Admin console: customers, products, orders, AI spend, deployments, abuse controls and support.
6. Creator portal (later): submissions, review, sales, commissions and payouts.

## Control plane

Next.js application on Vercel. Supabase provides Postgres and Auth. All privileged operations (payments, AI calls, deployment and domain provisioning) run server-side. Never expose service-role keys or provider secrets to the browser.

## Website runtime plane

Keep customer websites isolated from the marketplace. Use a deployment service that builds a constrained, versioned website schema into a deployable artifact. Evaluate Cloudflare Workers for Platforms for customer workloads, R2 for assets and Cloudflare for SaaS for custom hostnames and TLS. Confirm quotas, pricing and account eligibility before production commitment.

## Website document model

A project version should contain:
- project metadata and supported site type
- pages and route definitions
- component tree using an approved component registry
- design tokens (colours, typography, spacing, breakpoints)
- feature configuration and integration references
- asset references
- schema version and migration metadata

AI and visual editor both read/write this shared model. Every accepted change creates a version snapshot or auditable patch.

## Security boundaries

- Tenant ownership checks on every project, file, domain and deployment operation.
- RLS on all exposed Supabase tables.
- Admin permissions stored in trusted server-controlled claims/tables, not user-editable profile metadata.
- Secrets remain server-side.
- Validate payment status server-side through provider webhooks before activating purchases or subscriptions.
- Private storage for unpublished assets; signed, short-lived access where appropriate.
- Rate limits, abuse detection, deployment quotas, build isolation and audit logs.
- Never run arbitrary generated scripts in the control-plane process.