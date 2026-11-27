import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { cache } from 'react';

export type Categoria = { slug: string; nombre: string; descripcion: string };
export type Destino = {
  slug: string; titulo: string; departamento: string; categoria_slug: string;
  resumen: string; recorrido: string; imagen: string; orden: number;
};
const campos = 'slug,titulo,departamento,categoria_slug,resumen,recorrido,imagen,orden';

function db() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Configura la conexión pública de Supabase.');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export const categorias = cache(async (): Promise<Categoria[]> => {
  const { data, error } = await db().from('categorias').select('slug,nombre,descripcion').order('nombre');
  if (error) throw new Error('No se pudieron cargar las categorías.');
  return data;
});

export async function destinos(categoria?: string): Promise<Destino[]> {
  let query = db().from('destinos').select(campos).eq('publicado', true);
  if (categoria) query = query.eq('categoria_slug', categoria);
  const { data, error } = await query.order('orden').order('slug');
  if (error) throw new Error('No se pudieron cargar los destinos.');
  return data;
}

export async function destino(slug: string): Promise<Destino | null> {
  const { data, error } = await db().from('destinos').select(campos).eq('publicado', true).eq('slug', slug).maybeSingle();
  if (error) throw new Error('No se pudo cargar la guía.');
  return data;
}
