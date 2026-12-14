-- Espace de gestion NJ Autos — étape 2 (agenda, chauffeur, centre VHU, registre, équipe).
-- Texte complet reconstitué le 14/12/2026 à partir du code de l'admin (le fichier
-- d'origine ne contenait qu'un résumé). Appliqué sur le projet Supabase « njautos ».

-- Suivi de l'enlèvement et du centre VHU ---------------------------------------
alter table public.demandes
  add column enleve_at timestamptz,
  add column centre_remis_at timestamptz,
  add column cd_recu_at timestamptz,
  add column cd_envoye_at timestamptz,
  add column documents jsonb not null default '{}'::jsonb,
  add column signataire text;

-- Certificats de destruction : PDF acceptés dans le bucket des photos.
update storage.buckets
  set allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'application/pdf']
  where id = 'photos';

-- Comptes : confirmation automatique des adresses autorisées ---------------------
create or replace function private.auto_confirm_allowed() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.allowed_users where lower(email) = lower(new.email)) then
    new.email_confirmed_at = coalesce(new.email_confirmed_at, now());
  end if;
  return new;
end $$;
revoke all on function private.auto_confirm_allowed() from public, anon, authenticated;
create trigger auto_confirm_allowed before insert on auth.users
  for each row execute function private.auto_confirm_allowed();

-- Rattache les comptes existants à allowed_users (et met à jour rôle et nom).
create or replace function public.admin_sync_profiles() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if private.app_role() is distinct from 'admin' then
    raise exception 'accès refusé' using errcode = '42501';
  end if;
  update auth.users u set email_confirmed_at = now()
    from public.allowed_users a
    where lower(u.email) = lower(a.email) and u.email_confirmed_at is null;
  insert into public.profiles (id, email, role, full_name)
    select u.id, u.email, a.role, a.full_name
    from auth.users u join public.allowed_users a on lower(a.email) = lower(u.email)
  on conflict (id) do update set role = excluded.role, full_name = excluded.full_name, email = excluded.email;
end $$;
revoke all on function public.admin_sync_profiles() from public, anon;
grant execute on function public.admin_sync_profiles() to authenticated;

-- Retire un accès (jamais le sien).
create or replace function public.admin_remove_user(target_email text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if private.app_role() is distinct from 'admin' then
    raise exception 'accès refusé' using errcode = '42501';
  end if;
  if lower(target_email) = lower((select email from public.profiles where id = auth.uid())) then
    raise exception 'impossible de retirer son propre accès';
  end if;
  delete from public.allowed_users where lower(email) = lower(target_email);
  delete from public.profiles where lower(email) = lower(target_email);
end $$;
revoke all on function public.admin_remove_user(text) from public, anon;
grant execute on function public.admin_remove_user(text) to authenticated;

-- Chauffeur ----------------------------------------------------------------------
create or replace function private.is_assigned(demande uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.demandes d where d.id = demande and d.chauffeur_id = auth.uid())
$$;
revoke all on function private.is_assigned(uuid) from public, anon;
grant execute on function private.is_assigned(uuid) to authenticated;

-- Identifiant de la demande à partir du chemin d'un fichier (« <id>/... »).
create or replace function private.object_demande(object_name text) returns uuid
language plpgsql immutable set search_path = '' as $$
begin
  return split_part(object_name, '/', 1)::uuid;
exception when others then
  return null;
end $$;
revoke all on function private.object_demande(text) from public, anon;
grant execute on function private.object_demande(text) to authenticated;

create policy "chauffeur : dépôt sur ses missions" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and private.app_role() = 'chauffeur'
    and private.is_assigned(private.object_demande(name)));
create policy "chauffeur : lecture de ses missions" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and private.app_role() = 'chauffeur'
    and private.is_assigned(private.object_demande(name)));

create or replace function public.chauffeur_add_photo(demande uuid, object_path text, photo_kind text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not (private.app_role() = 'admin' or private.is_assigned(demande)) then
    raise exception 'accès refusé' using errcode = '42501';
  end if;
  if photo_kind not in ('enlevement', 'signature', 'document') then
    raise exception 'type de fichier inconnu';
  end if;
  if private.object_demande(object_path) is distinct from demande then
    raise exception 'chemin invalide';
  end if;
  insert into public.demande_photos (demande_id, path, kind, created_by)
    values (demande, object_path, photo_kind, auth.uid())
  on conflict (path) do nothing;
end $$;
revoke all on function public.chauffeur_add_photo(uuid, text, text) from public, anon;
grant execute on function public.chauffeur_add_photo(uuid, text, text) to authenticated;

create or replace function public.chauffeur_finish(demande uuid, docs jsonb, signer text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not (private.app_role() = 'admin' or private.is_assigned(demande)) then
    raise exception 'accès refusé' using errcode = '42501';
  end if;
  update public.demandes
    set enleve_at = now(),
        status = 'enlevee',
        documents = coalesce(docs, '{}'::jsonb),
        signataire = nullif(left(coalesce(signer, ''), 120), '')
    where id = demande;
  insert into public.demande_events (demande_id, author_id, kind, message)
    values (demande, auth.uid(), 'enlevement', 'Véhicule enlevé');
end $$;
revoke all on function public.chauffeur_finish(uuid, jsonb, text) from public, anon;
grant execute on function public.chauffeur_finish(uuid, jsonb, text) to authenticated;
