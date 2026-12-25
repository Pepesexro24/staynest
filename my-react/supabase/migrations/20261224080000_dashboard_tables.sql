create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text not null default '',
  account_type text not null default 'client'
    check (account_type in ('client', 'owner')),
  created_at timestamptz not null default now()
);

create or replace function public.create_profile_for_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id, email, full_name, account_type)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    case
      when new.raw_user_meta_data ->> 'account_type' = 'owner' then 'owner'
      else 'client'
    end
  )
  on conflict (user_id) do update
  set email = excluded.email,
      full_name = excluded.full_name,
      account_type = excluded.account_type;

  return new;
end;
$$;

drop trigger if exists create_profile_after_signup on auth.users;
create trigger create_profile_after_signup
after insert on auth.users
for each row execute function public.create_profile_for_auth_user();

insert into public.profiles (user_id, email, full_name, account_type)
select
  id,
  email,
  coalesce(raw_user_meta_data ->> 'full_name', ''),
  case
    when raw_user_meta_data ->> 'account_type' = 'owner' then 'owner'
    else 'client'
  end
from auth.users
on conflict (user_id) do update
set email = excluded.email,
    full_name = excluded.full_name,
    account_type = excluded.account_type;

alter table public.profiles enable row level security;
grant usage on schema public to anon, authenticated;
revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
on public.profiles for select to authenticated
using (user_id = (select auth.uid()));

drop policy if exists "Restrict profile reads to own account" on public.profiles;
create policy "Restrict profile reads to own account"
on public.profiles as restrictive for select to authenticated
using (user_id = (select auth.uid()));

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users (id) on delete set null,
  title text not null default '',
  city text not null default '',
  state text not null default '',
  property_type text not null default 'Apartment',
  duration text not null default 'shortlet',
  price numeric not null default 0,
  bedrooms integer not null default 1,
  bathrooms integer not null default 1,
  max_guests integer not null default 1,
  image_url text,
  description text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.properties
  add column if not exists owner_id uuid references auth.users (id) on delete set null,
  add column if not exists title text not null default '',
  add column if not exists city text not null default '',
  add column if not exists state text not null default '',
  add column if not exists property_type text not null default 'Apartment',
  add column if not exists duration text not null default 'shortlet',
  add column if not exists price numeric not null default 0,
  add column if not exists bedrooms integer not null default 1,
  add column if not exists bathrooms integer not null default 1,
  add column if not exists max_guests integer not null default 1,
  add column if not exists image_url text,
  add column if not exists description text not null default '',
  add column if not exists is_active boolean not null default true,
  add column if not exists created_at timestamptz not null default now();

do $$
declare
  property_id_type text;
begin
  select format_type(attribute.atttypid, attribute.atttypmod)
  into property_id_type
  from pg_attribute as attribute
  where attribute.attrelid = 'public.properties'::regclass
    and attribute.attname = 'id'
    and not attribute.attisdropped;

  if property_id_type is null then
    raise exception 'public.properties must have an id column';
  end if;

  execute format(
    'create table if not exists public.bookings (
      id uuid primary key default gen_random_uuid(),
      client_id uuid not null references auth.users (id) on delete cascade,
      property_id %s not null references public.properties (id) on delete cascade,
      start_date date not null,
      end_date date not null,
      guest_count integer not null default 1 check (guest_count > 0),
      status text not null default ''pending''
        check (status in (''pending'', ''confirmed'', ''declined'', ''cancelled'', ''completed'')),
      created_at timestamptz not null default now(),
      check (end_date > start_date)
    )',
    property_id_type
  );
end;
$$;

alter table public.bookings
  add column if not exists guest_count integer not null default 1
    check (guest_count > 0);

create index if not exists bookings_client_created_idx
  on public.bookings (client_id, created_at desc);
create index if not exists bookings_property_created_idx
  on public.bookings (property_id, created_at desc);
create index if not exists properties_owner_created_idx
  on public.properties (owner_id, created_at desc);

alter table public.properties enable row level security;
alter table public.bookings enable row level security;

grant select on table public.properties to anon, authenticated;
grant insert, update, delete on table public.properties to authenticated;
revoke all on table public.bookings from anon, authenticated;
grant select, insert on table public.bookings to authenticated;
grant update (status) on table public.bookings to authenticated;

drop policy if exists "Anyone can view active properties" on public.properties;
create policy "Anyone can view active properties"
on public.properties for select to anon, authenticated
using (is_active or owner_id = (select auth.uid()));

drop policy if exists "Owners can create their own properties" on public.properties;
create policy "Owners can create their own properties"
on public.properties for insert to authenticated
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
);

drop policy if exists "Owners can update their own properties" on public.properties;
create policy "Owners can update their own properties"
on public.properties for update to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
)
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
);

drop policy if exists "Owners can delete their own properties" on public.properties;
create policy "Owners can delete their own properties"
on public.properties for delete to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
);

drop policy if exists "Restrict property visibility to active or owned" on public.properties;
create policy "Restrict property visibility to active or owned"
on public.properties as restrictive for select to anon, authenticated
using (is_active or owner_id = (select auth.uid()));

drop policy if exists "Restrict property inserts to owners" on public.properties;
create policy "Restrict property inserts to owners"
on public.properties as restrictive for insert to authenticated
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
);

drop policy if exists "Restrict property updates to owners" on public.properties;
create policy "Restrict property updates to owners"
on public.properties as restrictive for update to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
)
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
);

drop policy if exists "Restrict property deletes to owners" on public.properties;
create policy "Restrict property deletes to owners"
on public.properties as restrictive for delete to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
);

drop policy if exists "Clients and owners can read related bookings" on public.bookings;
create policy "Clients and owners can read related bookings"
on public.bookings for select to authenticated
using (
  client_id = (select auth.uid())
  or exists (
    select 1 from public.properties
    where properties.id = bookings.property_id
      and properties.owner_id = (select auth.uid())
  )
);

drop policy if exists "Clients can request active properties" on public.bookings;
create policy "Clients can request active properties"
on public.bookings for insert to authenticated
with check (
  client_id = (select auth.uid())
  and status = 'pending'
  and start_date < end_date
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'client'
  )
  and exists (
    select 1 from public.properties
    where properties.id = bookings.property_id and properties.is_active
  )
);

drop policy if exists "Owners can update booking status for their properties" on public.bookings;
create policy "Owners can update booking status for their properties"
on public.bookings for update to authenticated
using (
  status = 'pending'
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
  and exists (
    select 1 from public.properties
    where properties.id = bookings.property_id
      and properties.owner_id = (select auth.uid())
  )
)
with check (
  status in ('confirmed', 'declined')
  and exists (
    select 1 from public.properties
    where properties.id = bookings.property_id
      and properties.owner_id = (select auth.uid())
  )
);

drop policy if exists "Restrict booking reads to related accounts" on public.bookings;
create policy "Restrict booking reads to related accounts"
on public.bookings as restrictive for select to authenticated
using (
  client_id = (select auth.uid())
  or exists (
    select 1 from public.properties
    where properties.id = bookings.property_id
      and properties.owner_id = (select auth.uid())
  )
);

drop policy if exists "Restrict booking inserts to clients" on public.bookings;
create policy "Restrict booking inserts to clients"
on public.bookings as restrictive for insert to authenticated
with check (
  client_id = (select auth.uid())
  and status = 'pending'
  and start_date < end_date
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'client'
  )
  and exists (
    select 1 from public.properties
    where properties.id = bookings.property_id and properties.is_active
  )
);

drop policy if exists "Restrict booking updates to property owners" on public.bookings;
create policy "Restrict booking updates to property owners"
on public.bookings as restrictive for update to authenticated
using (
  status = 'pending'
  and exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and account_type = 'owner'
  )
  and exists (
    select 1 from public.properties
    where properties.id = bookings.property_id
      and properties.owner_id = (select auth.uid())
  )
)
with check (
  status in ('confirmed', 'declined')
  and exists (
    select 1 from public.properties
    where properties.id = bookings.property_id
      and properties.owner_id = (select auth.uid())
  )
);
