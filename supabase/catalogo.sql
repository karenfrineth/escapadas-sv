begin;

create table if not exists public.categorias (
  slug text primary key,
  nombre text not null,
  descripcion text not null
);

create table if not exists public.destinos (
  slug text primary key,
  titulo text not null,
  departamento text not null,
  categoria_slug text not null references public.categorias(slug),
  resumen text not null,
  recorrido text not null,
  imagen text not null,
  orden integer not null,
  publicado boolean not null default false
);

alter table public.categorias enable row level security;
alter table public.destinos enable row level security;
revoke all on public.categorias, public.destinos from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.categorias, public.destinos to anon, authenticated;
drop policy if exists categorias_visibles on public.categorias;
create policy categorias_visibles on public.categorias for select to anon, authenticated using (true);
drop policy if exists destinos_publicados on public.destinos;
create policy destinos_publicados on public.destinos for select to anon, authenticated using (publicado);

insert into public.categorias values
('naturaleza','Naturaleza','Paisajes para observar desde el camino.'),
('pueblos','Pueblos','Plazas y calles para recorrer a pie.'),
('arqueologia','Arqueología','Dos formas de acercarse a la vida de las sociedades antiguas.')
on conflict (slug) do nothing;

insert into public.destinos (slug,titulo,departamento,categoria_slug,resumen,recorrido,imagen,orden,publicado) values
('coatepeque','Lago de Coatepeque','Santa Ana','naturaleza','Una caldera volcánica que hoy guarda un lago.','Comienza en un mirador de la carretera. Desde arriba se distingue la forma de la caldera; junto a la orilla cambia la perspectiva de las laderas.','coatepeque.jpg',1,true),
('suchitoto','Suchitoto','Cuscatlán','pueblos','Calles empedradas alrededor de la plaza de Santa Lucía.','Empieza en la plaza central, frente a la iglesia de Santa Lucía, y sigue a pie por las calles del casco histórico. Deja tiempo para visitar algún taller local.','suchitoto.jpg',2,true),
('tazumal','Tazumal','Santa Ana','arqueologia','Arquitectura ceremonial en el corazón de Chalchuapa.','Recorre el perímetro del basamento escalonado. Observa cómo cambia el perfil de las gradas según el ángulo desde el que las miras.','tazumal.jpg',3,true),
('apaneca','Apaneca','Ahuachapán','pueblos','Un pueblo de altura en la Ruta de las Flores.','Comienza alrededor de la plaza y recorre las calles del centro. El paisaje de cafetales de la zona permite continuar la visita por los alrededores.','apaneca.webp',4,true),
('joya-de-ceren','Joya de Cerén','La Libertad','arqueologia','Una aldea agrícola preservada bajo ceniza volcánica.','Dedica la visita a las huellas de la vida cotidiana: los espacios de habitación, el trabajo agrícola y las formas de almacenar alimentos.','joya.webp',5,true)
on conflict (slug) do nothing;
commit;
