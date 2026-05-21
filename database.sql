create table feedback (
  id bigint generated always as identity primary key,
  message text not null,
  category text not null,
  is_reviewed boolean default false,
  created_at timestamptz default now()
);

alter table feedback enable row level security;

create policy "Anyone can insert feedback"
on feedback
for insert
with check (true);

create policy "Authenticated users can read feedback"
on feedback
for select
using (auth.role() = 'authenticated');

create policy "Authenticated users can update feedback"
on feedback
for update
using (auth.role() = 'authenticated');

create policy "Authenticated users can delete feedback"
on feedback
for delete
using (auth.role() = 'authenticated');

ALTER PUBLICATION supabase_realtime ADD TABLE feedback;