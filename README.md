# De Cerca · Escapadas por El Salvador

Guía de viajes construida con Next.js 16, TypeScript, App Router y Supabase. La portada permite explorar cinco destinos salvadoreños y filtrar las guías por naturaleza, pueblos o arqueología. Cada destino tiene una página con departamento, fotografía y un recorrido sugerido.

![Portada del catálogo](docs/portada.png)

## Preparar Supabase

1. Crear un proyecto en Supabase. En **SQL Editor → New query**, pegar el contenido de [supabase/catalogo.sql](supabase/catalogo.sql) y pulsar **Run**. El script ejecuta una transacción, crea las tablas, configura permisos y carga tres categorías y cinco destinos. Es reutilizable.
2. En **Connect** o en la configuración de API del proyecto, obtener la URL y la clave **publishable** (también se admite la clave pública heredada `anon`). Mantener la Data API habilitada para el esquema `public`.
3. Para editar el catálogo, usar el panel de administración del proyecto. Los clientes anónimos y autenticados solo pueden leer las categorías y las guías con `publicado = true`. La clave de servicio y la contraseña de PostgreSQL no se utilizan en la aplicación.

## Ejecutar localmente

Requisitos: Node.js 22.12 o posterior y npm. Desde la carpeta de `package.json`:

~~~bash
npm ci
cp .env.example .env.local
~~~

En Windows, se puede duplicar `.env.example` con el explorador y nombrar la copia `.env.local`. Configurar:

| Variable | Contenido |
|---|---|
| SUPABASE_URL | URL HTTPS del proyecto Supabase |
| SUPABASE_PUBLISHABLE_KEY | Clave pública de ese mismo proyecto |

Ejecutar `npm run dev` y abrir http://localhost:3000. Para producción local, ejecutar `npm run build` seguido de `npm start`. Para comprobar TypeScript, ejecutar `npm run check`. El archivo `.env.local` está excluido de Git.

## Rutas y acceso a datos

| Ruta | Ejemplo | Lectura de Supabase |
|---|---|---|
| / | / | Categorías y destinos publicados en paralelo |
| /destinos/[slug] | /destinos/coatepeque | Obtiene una ficha por identificador textual |
| /categorias/[slug] | /categorias/pueblos | Recupera exclusivamente los destinos de la categoría |

Las consultas utilizan el SDK oficial de Supabase en `lib/catalogo.ts`, un módulo exclusivo del servidor. Los Server Components reciben los resultados ya filtrados. La plantilla de carga se comparte entre las rutas; los errores de conexión muestran una acción de reintento. Una categoría o un destino desconocido muestra la página de recurso ausente. El CSS adapta navegación, portada y tarjetas a pantallas pequeñas, y next/image genera variantes de tamaño para las fotografías.

## Publicación en Vercel

1. Publicar la raíz de este proyecto en un repositorio público de GitHub. En la raíz deben verse `package.json`, `app/`, `public/` y `supabase/`.
2. Desde Vercel seleccionar **Add New → Project**, importar ese repositorio y usar el preset **Next.js**.
3. En **Environment Variables**, añadir las dos variables de la tabla para **Production**. Ejecutar **Deploy**. Si se cambian después, iniciar un nuevo despliegue.
4. En una ventana privada abrir el dominio de producción. Comprobar que aparecen cinco tarjetas, que **Pueblos** muestra dos destinos y que la ficha de Suchitoto carga al abrir su URL directamente. Copiar el dominio de producción y la URL del repositorio para la entrega.

## Verificación

Se comprobó la compilación de producción. En el ensayo local se ejecutó el SQL en PostgreSQL embebido (PGlite), se repitió la carga y se comprobó con el rol anónimo que un borrador quedaba oculto y que las escrituras estaban denegadas. El navegador ejercitó el SDK mediante un adaptador HTTP local de prueba para recorrer las páginas. Esta comprobación es independiente de la verificación final contra el proyecto alojado de Supabase y el dominio de Vercel.

[Créditos de las fotografías](CREDITOS.md)
