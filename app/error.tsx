'use client';
export default function Fallo({reset}:{reset:()=>void}){return <section role="alert"><h1>No pudimos cargar las guías</h1><p>Hubo un problema al consultar el catálogo.</p><button onClick={reset}>Volver a intentar</button></section>;}
