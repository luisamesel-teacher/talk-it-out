-- Talk It Out · daily limits for the AI (06/12/2026)
-- Paste once in Supabase → SQL Editor → Run.
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null default (now() at time zone 'America/Sao_Paulo')::date,
  kind text not null,
  n int not null default 0,
  primary key (user_id, day, kind)
);
alter table public.ai_usage enable row level security;
-- students can read their own counters (to show "2 of 3 left today"); only the server writes
drop policy if exists "read own ai usage" on public.ai_usage;
create policy "read own ai usage" on public.ai_usage for select using (auth.uid() = user_id);

-- the server function calls this: +1 if still under the limit, returns the new count (or -1 when the limit is reached)
create or replace function public.ai_use(target uuid, what text, lim int)
returns int language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'America/Sao_Paulo')::date; cur int;
begin
  insert into public.ai_usage(user_id, day, kind, n) values (target, d, what, 0)
    on conflict (user_id, day, kind) do nothing;
  select n into cur from public.ai_usage where user_id = target and day = d and kind = what for update;
  if cur >= lim then return -1; end if;
  update public.ai_usage set n = n + 1 where user_id = target and day = d and kind = what;
  return cur + 1;
end $$;
revoke all on function public.ai_use(uuid, text, int) from public, anon, authenticated;
-- 06/12: the server (service_role) must be able to call it, or every student gets a 500 from speak-feedback
grant execute on function public.ai_use(uuid, text, int) to service_role;
