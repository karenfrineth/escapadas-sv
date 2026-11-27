import {notFound} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {destino,categorias} from '../../../lib/catalogo';
export default async function Guia({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const d=await destino(slug);if(!d)notFound();
 const tema=(await categorias()).find(c=>c.slug===d.categoria_slug);
 return <section><Link href="/">← Todas las guías</Link><div className="hero"><div><p className="zona">{d.departamento} · {tema?.nombre}</p><h1>{d.titulo}</h1><p>{d.resumen}</p></div><Image priority src={'/img/'+d.imagen} alt={d.titulo} width={900} height={650} sizes="(max-width:720px) 90vw, 52vw"/></div><div className="lectura"><h2>El recorrido</h2><p>{d.recorrido}</p><Link href={'/categorias/'+d.categoria_slug}>Ver más de {tema?.nombre} →</Link></div></section>;
}
