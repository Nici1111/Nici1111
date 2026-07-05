-- Customer Voice AI — Supabase Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles (extends Supabase auth.users)
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'business')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Projects
create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  website text,
  app_store_url text,
  app_store_id text,
  subreddits text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Feedback items
create table if not exists feedback_items (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade not null,
  source text not null check (source in ('app_store', 'reddit')),
  source_id text not null,
  source_url text,
  author text,
  title text,
  content text not null,
  rating integer,
  sentiment text not null check (sentiment in ('positive', 'neutral', 'negative')),
  category text not null,
  summary text not null,
  extracted_themes text[] not null default '{}',
  published_at timestamptz not null,
  analyzed_at timestamptz not null default now(),
  unique(project_id, source, source_id)
);

-- Feedback clusters
create table if not exists feedback_clusters (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade not null,
  theme text not null,
  category text not null,
  count integer not null default 1,
  sentiment text not null,
  examples text[] not null default '{}',
  priority text not null default 'medium' check (priority in ('high', 'medium', 'low')),
  updated_at timestamptz not null default now(),
  unique(project_id, theme, category)
);

-- Insights
create table if not exists insights (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade not null,
  type text not null check (type in ('feature', 'problem', 'trend', 'recommendation', 'weekly')),
  title text not null,
  content text not null,
  priority text not null default 'medium',
  metadata jsonb,
  created_at timestamptz not null default now()
);

-- Sync jobs
create table if not exists sync_jobs (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade not null,
  source text not null check (source in ('app_store', 'reddit', 'all')),
  status text not null default 'pending',
  items_found integer not null default 0,
  items_new integer not null default 0,
  error text,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_feedback_project on feedback_items(project_id);
create index if not exists idx_feedback_published on feedback_items(published_at);
create index if not exists idx_feedback_category on feedback_items(category);
create index if not exists idx_clusters_project on feedback_clusters(project_id);
create index if not exists idx_insights_project on insights(project_id);
create index if not exists idx_projects_user on projects(user_id);

-- RLS Policies
alter table profiles enable row level security;
alter table projects enable row level security;
alter table feedback_items enable row level security;
alter table feedback_clusters enable row level security;
alter table insights enable row level security;
alter table sync_jobs enable row level security;

create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

create policy "Users can CRUD own projects" on projects for all using (auth.uid() = user_id);

create policy "Users can view feedback for own projects" on feedback_items for select
  using (project_id in (select id from projects where user_id = auth.uid()));

create policy "Users can view clusters for own projects" on feedback_clusters for select
  using (project_id in (select id from projects where user_id = auth.uid()));

create policy "Users can view insights for own projects" on insights for select
  using (project_id in (select id from projects where user_id = auth.uid()));

create policy "Users can view sync jobs for own projects" on sync_jobs for select
  using (project_id in (select id from projects where user_id = auth.uid()));

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
