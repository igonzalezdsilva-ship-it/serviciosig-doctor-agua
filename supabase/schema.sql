-- ============================================================================
-- Doctor Agua (SERVICIOS IG SAS) — Esquema de Certificados Sanitarios
-- Base de datos PostgreSQL / Supabase + RLS + Storage Bucket para PDFs
-- ============================================================================

create extension if not exists "pgcrypto";

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  consecutive text not null,
  client_name text not null,
  nit text not null,
  address text not null,
  city text not null default 'Bogotá D.C.',
  service_type text not null default 'Lavado y desinfección de tanques de agua potable',
  tank_type text not null,
  tank_capacity_m3 numeric(10, 2) not null check (tank_capacity_m3 > 0),
  residual_chlorine_mgl numeric(5, 2) not null check (residual_chlorine_mgl >= 0),
  execution_date date not null,
  next_wash_date date not null,
  supervisor_name text not null default 'Ing. Ivan David Gonzalez Silva',
  health_act_number text not null default 'SQ07C-006270',
  observations text,
  pdf_url text,
  hash_verification text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.certificates is
  'Certificados sanitarios de lavado y desinfección de tanques emitidos por Doctor Agua (SERVICIOS IG SAS).';

create index if not exists idx_certificates_next_wash_date on public.certificates (next_wash_date);
create index if not exists idx_certificates_nit on public.certificates (nit);

-- Actualización automática de updated_at con search_path fijo
create or replace function public.set_certificates_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_certificates_updated_at on public.certificates;
create trigger trg_certificates_updated_at
  before update on public.certificates
  for each row
  execute function public.set_certificates_updated_at();

-- ============================================================================
-- Row Level Security (RLS)
-- Lectura pública para verificación por código; escritura exclusiva desde el
-- servidor (service_role / panel administrativo autenticado).
-- ============================================================================

alter table public.certificates enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.certificates to anon, authenticated;

drop policy if exists "Lectura pública de certificados por código" on public.certificates;
create policy "Lectura pública de certificados por código"
  on public.certificates
  for select
  to anon, authenticated
  using (code is not null);

-- ============================================================================
-- Storage Bucket para certificados PDF oficiales
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'certificates-pdf',
  'certificates-pdf',
  true,
  10485760,
  array['application/pdf']
)
on conflict (id) do nothing;

drop policy if exists "Lectura pública de PDFs de certificados" on storage.objects;
create policy "Lectura pública de PDFs de certificados"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'certificates-pdf');

-- ============================================================================
-- Registro real de prueba inicial (Hotel la Ópera)
-- ============================================================================

insert into public.certificates (
  code,
  consecutive,
  client_name,
  nit,
  address,
  city,
  service_type,
  tank_type,
  tank_capacity_m3,
  residual_chlorine_mgl,
  execution_date,
  next_wash_date,
  supervisor_name,
  health_act_number,
  observations,
  hash_verification
)
values (
  'DA-2026-LM0053-7K9P',
  'LM0053',
  'INVERSIONES LA OPERA SA - Hotel la Ópera',
  '830.050.476-7',
  'CL 10 # 5-72 Bogotá D.C.',
  'Bogotá D.C.',
  'Lavado y desinfección de tanques de agua potable',
  'Tanque Subterráneo Membrana PVC',
  45.6,
  2.0,
  '2026-09-05',
  '2027-03-05',
  'Ing. Ivan David Gonzalez Silva',
  'SQ07C-006270',
  'Lavado mecánico integral de membrana PVC, desinfección controlada con hipoclorito de sodio y verificación de cloro residual dentro de parámetros del Decreto 1575 de 2007 y Resolución 2190 de 1991.',
  '7K9P'
)
on conflict (code) do nothing;
