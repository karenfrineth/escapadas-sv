import Link from 'next/link';
import Image from 'next/image';
import {categorias,destinos} from '../lib/catalogo';
import Tarjetas from './Tarjetas';
export default async function Inicio(){
  const [temas,lugares]=await Promise.all([categorias(),destinos()]);
  const [portada]=lugares;
  return <>{portada&&<section className="hero"><div><p className="zona">Guía de El Salvador</p><h1>Escapadas de cerca</h1><p>De los miradores de Coatepeque a las calles de Suchitoto. Encuentra una ruta para tu próxima salida.</p><Link className="boton" href={'/destinos/'+portada.slug}>Descubrir {portada.titulo} →</Link></div>
    <Image priority src={'/img/'+portada.imagen} alt={portada.titulo} width={900} height={650} sizes="(max-width:720px) 90vw, 52vw"/></section>}
  <section id="guias"><h2>Guías por destino</h2><div className="temas">{temas.map(t=><Link key={t.slug} href={'/categorias/'+t.slug}>{t.nombre} ↗</Link>)}</div><Tarjetas lugares={lugares}/></section></>;
}
