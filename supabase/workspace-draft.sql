-- DESIGN DRAFT ONLY. Do not apply to a hosted project without review and approval.
-- Assumes a new database with schema.sql applied; not an upgrade migration.
alter table public.projects add column labels text[] not null default '{}';
alter table public.tasks
  add column labels text[] not null default '{}',
  add column start_date date,
  add column is_milestone boolean not null default false,
  add column depends_on uuid,
  add column recurrence text not null default 'none' check (recurrence in ('none','daily','weekly','monthly')),
  add column recurrence_spawned boolean not null default false,
  add column remind_at timestamptz,
  add column subtasks jsonb not null default '[]'::jsonb check (jsonb_typeof(subtasks) = 'array'),
  add column source_note_id uuid,
  add column source_note_title text,
  add column source_checklist_item_id uuid,
  add column deleted_at timestamptz,
  add constraint tasks_owner_identity unique (id, user_id),
  add constraint tasks_owner_project_identity unique (id, user_id, project_id),
  add constraint tasks_same_project_dependency foreign key (depends_on, user_id, project_id)
    references public.tasks(id, user_id, project_id),
  add constraint tasks_dates_valid check (start_date is null or due_date is null or start_date <= due_date);

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  project_id uuid,
  title text not null default '', body text not null default '',
  color text not null default 'white' check (color in ('white','yellow','green','blue','pink')),
  pinned boolean not null default false, archived boolean not null default false,
  checklist jsonb not null default '[]'::jsonb check (jsonb_typeof(checklist) = 'array'),
  labels text[] not null default '{}', deleted_at timestamptz,
  created_at timestamptz not null default now(),
  unique (id, user_id),
  foreign key (project_id, user_id) references public.projects(id, user_id) on delete cascade
);

create table public.research (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  project_id uuid not null,
  type text not null check (type in ('question','note','link','reference','journal')),
  title text not null check (length(trim(title)) between 1 and 240),
  body text not null default '', url text not null default '', entry_date date, task_id uuid,
  labels text[] not null default '{}', deleted_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (project_id, user_id) references public.projects(id, user_id) on delete cascade,
  foreign key (task_id, user_id, project_id) references public.tasks(id, user_id, project_id)
);

create table public.papers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  project_id uuid not null,
  title text not null check (length(trim(title)) between 1 and 240),
  authors text not null default '', journal text not null default '', year text not null default '',
  doi text not null default '', body text not null default '',
  reading_status text not null default 'to_read' check (reading_status in ('to_read','reading','finished')),
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  note_id uuid, labels text[] not null default '{}', deleted_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (project_id, user_id) references public.projects(id, user_id) on delete cascade,
  foreign key (note_id, user_id) references public.notes(id, user_id)
);

alter table public.notes enable row level security;
alter table public.research enable row level security;
alter table public.papers enable row level security;
create policy "Owners manage their notes" on public.notes for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Owners manage their research" on public.research for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Owners manage their papers" on public.papers for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Before use: design migrations and deletion behavior, validate JSON and URLs,
-- enforce same-project dependencies including unassigned tasks and prevent cycles,
-- address concurrent recurrence creation, and test every policy with two accounts.
