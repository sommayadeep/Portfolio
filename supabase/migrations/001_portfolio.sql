create table recruiter_enquiries(id uuid primary key default gen_random_uuid(), created_at timestamptz default now(), payload jsonb not null check(jsonb_typeof(payload)='object'), fingerprint text not null, status text default 'New' check(status in ('New','Reviewed','Replied','Interview scheduled','Closed')), seen boolean default false);
create index on recruiter_enquiries(fingerprint,created_at);
create table notification_logs(id uuid primary key default gen_random_uuid(), enquiry uuid references recruiter_enquiries on delete cascade not null, created_at timestamptz default now(), state text not null check(state in ('pending','accepted','failed')), provider_id text);
create index on notification_logs(enquiry);
create table project_overrides(name text primary key, data jsonb not null, updated_at timestamptz default now());
create table site_settings(id int primary key check(id=1), data jsonb not null, updated_at timestamptz default now());
create table resume_versions(id uuid primary key default gen_random_uuid(), created_at timestamptz default now(), pdf text not null check(length(pdf)<3000000));
create table github_sync_logs(id bigint generated always as identity primary key, created_at timestamptz default now(), snapshot jsonb, failure text);
create index on github_sync_logs(created_at desc);
create table contact_limits(key text primary key, started timestamptz default now(), hits int default 1);
create function admit(k text) returns boolean language plpgsql as $$
declare n integer;
begin
delete from contact_limits where started<now()-interval '15 minutes';
insert into contact_limits(key) values(k) on conflict(key) do update set hits=contact_limits.hits+1 returning hits into n;
return n<=5;
end $$;
create function receive(body jsonb, fingerprint_key text) returns uuid language plpgsql as $$
declare uid uuid;
begin
perform pg_advisory_xact_lock(hashtext(fingerprint_key));
if exists(select from recruiter_enquiries where fingerprint=fingerprint_key and created_at>now()-interval '15 minutes') then return null; end if;
insert into recruiter_enquiries(payload,fingerprint) values(body,fingerprint_key) returning id into uid;
insert into notification_logs(enquiry,state) values(uid,'pending');
return uid;
end $$;
do $$ declare t text; begin
foreach t in array array['recruiter_enquiries','notification_logs','project_overrides','site_settings','resume_versions','github_sync_logs','contact_limits'] loop
execute format('alter table %I enable row level security',t);
execute format('revoke all on %I from public, anon, authenticated',t);
execute format('grant all on %I to service_role',t);
end loop; end $$;
revoke execute on function admit(text),receive(jsonb,text) from public,anon,authenticated;
grant execute on function admit(text),receive(jsonb,text) to service_role;
grant usage on sequence github_sync_logs_id_seq to service_role;
