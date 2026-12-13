begin;
create table public.cg_reviews (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  game_id text not null check (game_id ~ '^[a-zA-Z0-9_-]{1,120}$'),
  nickname text not null check (char_length(btrim(nickname)) between 2 and 40),
  score numeric(3,1) not null check (score between 0 and 10),
  body text not null check (char_length(btrim(body)) between 10 and 600),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, game_id)
);
create index cg_reviews_game_status on public.cg_reviews(game_id,status,updated_at desc);
alter table public.cg_reviews enable row level security;
create table public.cg_blocked_users (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.cg_blocked_users enable row level security;
revoke all on public.cg_blocked_users from public, anon, authenticated;
create function public.cg_can_review() returns boolean language sql stable security definer
set search_path = '' as $$
  select auth.uid() is not null and not exists (
    select 1 from public.cg_blocked_users where user_id = auth.uid()
  );
$$;
revoke all on function public.cg_can_review() from public, anon, authenticated;
grant execute on function public.cg_can_review() to authenticated;
revoke all on public.cg_reviews from public, anon, authenticated;
grant select on public.cg_reviews to anon, authenticated;
grant insert (game_id,nickname,score,body) on public.cg_reviews to authenticated;
grant update (nickname,score,body) on public.cg_reviews to authenticated;
grant delete on public.cg_reviews to authenticated;
create policy cg_public_read on public.cg_reviews for select to anon, authenticated using (status = 'approved');
create policy cg_own_read on public.cg_reviews for select to authenticated using ((select auth.uid()) = user_id);
create policy cg_own_insert on public.cg_reviews for insert to authenticated
with check ((select auth.uid()) = user_id and status = 'pending' and (select public.cg_can_review()));
create policy cg_own_update on public.cg_reviews for update to authenticated
using ((select auth.uid()) = user_id and (select public.cg_can_review()))
with check ((select auth.uid()) = user_id and status = 'pending' and (select public.cg_can_review()));
create policy cg_own_delete on public.cg_reviews for delete to authenticated using ((select auth.uid()) = user_id);
create function public.cg_review_changed() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  if current_user = 'authenticated' then new.status := 'pending'; end if;
  return new;
end;
$$;
create trigger cg_review_changed before update on public.cg_reviews
for each row execute function public.cg_review_changed();
create function public.cg_review_summary(p_game text)
returns table(review_count bigint, average_score numeric)
language sql stable security invoker set search_path = '' as $$
  select count(*), round(avg(score),1) from public.cg_reviews
  where game_id = p_game and status = 'approved';
$$;
revoke all on function public.cg_review_summary(text) from public, anon, authenticated;
grant execute on function public.cg_review_summary(text) to anon, authenticated;
commit;
