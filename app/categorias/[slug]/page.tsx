import {notFound} from 'next/navigation';
import Link from 'next/link';
import {categorias,destinos} from '../../../lib/catalogo';
import Tarjetas from '../../Tarjetas';
export default async function Tema({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const categoria=(await categorias()).find(c=>c.slug===slug);if(!categoria)notFound();
 return <section><Link href="/#guias">← Todas las guías</Link><h1 className="titulo">{categoria.nombre}</h1><p className="intro">{categoria.descripcion}</p><Tarjetas lugares={await destinos(slug)}/></section>;
}
