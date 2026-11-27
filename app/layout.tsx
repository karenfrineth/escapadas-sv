import Link from 'next/link';
import './estilos.css';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'De Cerca · El Salvador', description: 'Guías breves para descubrir El Salvador por paisaje, pueblo e historia.' };
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="es"><body><header><nav><Link className="marca" href="/">De Cerca<span> / El Salvador</span></Link><Link href="/#guias">Guías de viaje</Link></nav></header><main>{children}</main><footer>De Cerca · Guía de El Salvador</footer></body></html>;
}
