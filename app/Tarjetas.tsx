import Link from 'next/link';
import Image from 'next/image';
import type {Destino} from '../lib/catalogo';
export default function Tarjetas({lugares}:{lugares:Destino[]}) {
  if (!lugares.length) return <p>Todavía no hay guías publicadas en esta selección.</p>;
  return <div className="rejilla">{lugares.map(d=><article key={d.slug}><Link href={'/destinos/'+d.slug}>
    <Image src={'/img/'+d.imagen} alt="" width={640} height={410} sizes="(max-width:720px) 90vw, 30vw"/>
    <p className="zona">{d.departamento}</p><h3>{d.titulo}</h3><p>{d.resumen}</p></Link></article>)}</div>;
}
