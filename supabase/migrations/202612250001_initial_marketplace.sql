-- Site marketplace foundation. All tenant-owned records are protected by RLS.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  category text not null,
  price_minor integer not null check (price_minor >= 500000),
  currency text not null default 'NGN',
  preview_image text,
  demo_url text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null,
  description text not null default '',
  status text not null default 'draft' check (status in ('draft','building','preview','published','suspended')),
  source_template_id uuid references public.templates(id) on delete set null,
  site_document jsonb not null default '{"version":1,"pages":[],"tokens":{}}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(owner_id, slug)
);

create table if not exists public.project_versions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete cascade,
  version_number integer not null,
  site_document jsonb not null,
  change_summary text not null default '',
  created_at timestamptz not null default now(),
  unique(project_id, version_number)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references auth.users(id) on delete cascade,
  template_id uuid not null references public.templates(id),
  amount_minor integer not null check (amount_minor > 0),
  currency text not null default 'NGN',
  payment_provider text,
  provider_reference text unique,
  status text not null default 'pending' check (status in ('pending','paid','failed','refunded')),
  created_at timestamptz not null default now()
);

create table if not exists public.ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  provider text not null,
  model text not null,
  input_tokens integer not null default 0,
  output_tokens integer not null default 0,
  estimated_cost_usd numeric(12,6) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.domains (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  hostname text not null unique,
  status text not null default 'pending' check (status in ('pending','verifying','active','failed')),
  created_at timestamptz not null default now()
);

create table if not exists public.deployments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  status text not null default 'queued' check (status in ('queued','building','ready','failed','rolled_back')),
  deployment_url text,
  build_log text,
  created_at timestamptz not null default now()
);

create index if not exists projects_owner_idx on public.projects(owner_id);
create index if not exists versions_project_idx on public.project_versions(project_id, version_number desc);
create index if not exists orders_buyer_idx on public.orders(buyer_id);
create index if not exists ai_usage_user_created_idx on public.ai_usage(user_id, created_at desc);
create index if not exists deployments_project_idx on public.deployments(project_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.templates enable row level security;
alter table public.projects enable row level security;
alter table public.project_versions enable row level security;
alter table public.orders enable row level security;
alter table public.ai_usage enable row level security;
alter table public.domains enable row level security;
alter table public.deployments enable row level security;

create policy "profiles read own" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profiles update own" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "profiles insert own" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);

create policy "published templates are public" on public.templates for select to anon, authenticated using (published = true);
create policy "owners read projects" on public.projects for select to authenticated using ((select auth.uid()) = owner_id);
create policy "owners create projects" on public.projects for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "owners update projects" on public.projects for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "owners delete projects" on public.projects for delete to authenticated using ((select auth.uid()) = owner_id);

create policy "owners read versions" on public.project_versions for select to authenticated using (exists(select 1 from public.projects p where p.id = project_id and p.owner_id = (select auth.uid())));
create policy "owners create versions" on public.project_versions for insert to authenticated with check (created_by = (select auth.uid()) and exists(select 1 from public.projects p where p.id = project_id and p.owner_id = (select auth.uid())));
create policy "buyers read own orders" on public.orders for select to authenticated using ((select auth.uid()) = buyer_id);
create policy "users read own AI usage" on public.ai_usage for select to authenticated using ((select auth.uid()) = user_id);
create policy "users read own domains" on public.domains for select to authenticated using (exists(select 1 from public.projects p where p.id = project_id and p.owner_id = (select auth.uid())));
create policy "users read own deployments" on public.deployments for select to authenticated using (exists(select 1 from public.projects p where p.id = project_id and p.owner_id = (select auth.uid())));

-- Profile rows are created automatically when a new Auth user registers.
create or replace function public.handle_new_user()
returns trigger language plpgsql security invoker set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
