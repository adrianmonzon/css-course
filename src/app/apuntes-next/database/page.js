import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Base de Datos — Next.js" };

export default function DatabasePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">🗄️ Base de Datos en Vercel</h1>

      <section className="space-y-6">

        {/* SECTION 10 */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">10. Crear Base de Datos en Vercel</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">❓ ¿Por qué necesitamos una base de datos?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Una base de datos permite almacenar, organizar y recuperar datos de manera persistente. En nuestro caso, necesitamos almacenar información sobre facturas (invoices) y clientes. A diferencia de los datos ficticios que hemos usado hasta ahora, una base de datos real permite guardar información que persiste entre sesiones.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🔗 ¿Qué es Vercel Storage?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Vercel Storage es el servicio de almacenamiento en la nube de Vercel que permite usar bases de datos directamente integradas con tu aplicación. Ofrece varias opciones:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Postgres Serverless:</strong> Base de datos SQL relacional</li>
            <li><strong>Redis:</strong> Base de datos en memoria para caching</li>
            <li><strong>Blob Storage:</strong> Almacenamiento de archivos</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📚 ¿Qué es Neon?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Neon es un proveedor de Postgres Serverless. Ofrece una base de datos PostgreSQL completamente administrada sin necesidad de mantenimiento del servidor. Es ideal para aplicaciones de Next.js porque:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Escalable:</strong> Se ajusta automáticamente según la carga</li>
            <li><strong>Seguro:</strong> Gestiona automáticamente copias de seguridad y actualizaciones</li>
            <li><strong>Rápido:</strong> Infraestructura optimizada con baja latencia</li>
            <li><strong>Gratuito hasta cierto límite:</strong> Perfecto para proyectos pequeños y aprendizaje</li>
          </ul>
        </div>

        {/* PASOS */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🚀 Pasos para crear la base de datos</h2>

          <h4 className="font-semibold text-sm mb-1 text-text">1. Acceder a Vercel Storage</h4>
          <CodeBlock>{`Ir a tu proyecto en Vercel
    ↓
Dashboard → Tu Proyecto
    ↓
Menú lateral → Pestaña "Storage"
    ↓
Botón "+ Create Database" / "Nueva Base de Datos"`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">2. Seleccionar Postgres Serverless</h4>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Vercel te mostrará varias opciones de bases de datos. Debes seleccionar <strong>{'"Postgres Serverless"'}</strong> que es el tipo de base de datos relacional.
          </p>
          <InfoBox type="info" title="¿Por qué Postgres?">
            PostgreSQL es una base de datos relacional muy poderosa y es el estándar en la industria. Es perfecto para aplicaciones que necesitan tablas relacionadas con datos normalizados.
          </InfoBox>

          <h4 className="font-semibold text-sm mb-1 text-text">3. Seleccionar el proveedor: Neon</h4>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Una vez seleccionado Postgres, Vercel te pedirá que elijas un proveedor. Las opciones típicas son:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Neon</strong> (recomendado) — Muy popular, buena relación precio/rendimiento</li>
            <li>PlanetScale — Otra alternativa</li>
            <li>Otros proveedores según disponibilidad</li>
          </ul>

          <h4 className="font-semibold text-sm mb-1 text-text">4. Elegir la región: Frankfurt</h4>
          <CodeBlock>{`Estados Unidos (us-east-1, us-west-1)
Europa (eu-west-1, eu-central-1)
Asia (ap-southeast-1, ap-northeast-1)
etc.`}</CodeBlock>
          <InfoBox type="warning" title="Importante:">
            Debes seleccionar <strong>Frankfurt (eu-central-1)</strong> porque es la región más cercana a tu ubicación. Una región cercana reduce la latencia (tiempo de respuesta) entre tu aplicación y la base de datos.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">💡 ¿Qué es la latencia?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            La latencia es el tiempo que tarda una solicitud desde tu aplicación hasta la base de datos y la respuesta de vuelta. Si el servidor está lejos geográficamente, la latencia será mayor, haciendo que las consultas sean más lentas. Frankfurt es la región más cercana a Europa, por lo que garantiza la menor latencia para usuarios europeos.
          </p>

          <h4 className="font-semibold text-sm mb-1 text-text">5. Nombrar la base de datos</h4>
          <CodeBlock>{`Nombre sugerido: create-invoices
(También podrían ser: my-invoices, invoicing-app, dashboard-db, etc.)`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">6. Confirmar y crear</h4>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Una vez completados los pasos anteriores, Vercel procedará a:
          </p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Comunicarse con Neon</li>
            <li>Crear una nueva instancia de Postgres en la región Frankfurt</li>
            <li>Configurar las credenciales de conexión automáticamente</li>
            <li>Mostrar las variables de entorno necesarias</li>
          </ol>
        </div>

        {/* LO QUE OBTENDRÁS */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">📋 Lo que obtendrás después de crear la BD</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Una vez creada, Vercel te mostrará información importante:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Connection String:</strong> La cadena de conexión (contiene todas las credenciales)</li>
            <li><strong>Host:</strong> Servidor de la BD</li>
            <li><strong>Database:</strong> Nombre de la BD</li>
            <li><strong>User:</strong> Usuario para conectarse</li>
            <li><strong>Password:</strong> Contraseña</li>
            <li><strong>Variables de entorno:</strong> .env.local automáticamente configurado</li>
          </ul>

          <InfoBox type="tip" title="Vercel hace todo automáticamente:">
            Las variables de entorno se agregan automáticamente a tu proyecto. NO tienes que copiar/pegar manualmente las credenciales, Vercel se encarga de todo.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🔐 Seguridad:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted">
            <li><strong>Connection String:</strong> Nunca la compartas públicamente</li>
            <li><strong>Variables de entorno:</strong> Se guardan en .env.local (NO se versionan en Git)</li>
            <li><strong>Password:</strong> Neon genera una contraseña fuerte automáticamente</li>
            <li><strong>Conexiones SSL:</strong> Las conexiones a la BD van cifradas</li>
          </ul>
        </div>

        {/* SECTION 10.1 - VARIABLES DE ENTORNO */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🔑 10.1 Copiar Variables de Entorno desde Vercel</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Qué son las variables de entorno?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Las variables de entorno son configuraciones sensibles (como contraseñas, URLs de servidor, claves API) que se almacenan fuera del código. No deben estar en el repositorio Git por razones de seguridad.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📁 .env vs .env.local — ¿Cuál es la diferencia?</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Archivo</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">.env</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">.env.local</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">Propósito</td><td className="p-3">Variables por defecto/ejemplo</td><td className="p-3">Variables locales (reales/secretas)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Se versionan en Git</td><td className="p-3">❌ No (está en .gitignore)</td><td className="p-3">❌ No (está en .gitignore)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Visibilidad</td><td className="p-3">👥 Pensado como template/ejemplo</td><td className="p-3">🔒 Privado (solo tú lo ves localmente)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Valores típicos</td><td className="p-3">Placeholders/ejemplos ficticios</td><td className="p-3">Credenciales reales de tu BD</td></tr>
                <tr><td className="p-3 font-medium">Uso común</td><td className="p-3">Documentación/referencia local</td><td className="p-3">Tus credenciales auténticas</td></tr>
              </tbody>
            </table>
          </div>

          <InfoBox type="info" title="Nota importante:">
            Ambos archivos (.env y .env.local) están listados en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.gitignore</code>, así que ninguno se versiona en Git por seguridad. Pega las variables de Vercel en el archivo que uses (<code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.env</code> o <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.env.local</code>), da igual.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">📖 Pasos para copiar las variables desde Vercel:</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">1. Ir a la sección Storage en Vercel</h4>
          <CodeBlock>{`Tu proyecto en Vercel
    ↓
Pestaña "Storage"
    ↓
Selecciona tu base de datos (create-invoices)
    ↓
Se abrirá la página de detalles de la BD`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">2-3. Buscar y copiar el snippet</h4>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            En la página de detalles de la BD, busca el botón <strong>{'"'}.env.local{'"'}</strong> o <strong>{'"'}Variables{'"'}</strong> y copia el snippet completo:
          </p>
          <CodeBlock>{`DATABASE_URL=postgresql://[usuario]:[contraseña]@[host]-pooler.[región].[proveedor].neon.tech/[db]?sslmode=require

DATABASE_URL_UNPOOLED=postgresql://[usuario]:[contraseña]@[host].[región].[proveedor].neon.tech/[db]?sslmode=require

PGHOST=[host]-pooler.[región].[proveedor].neon.tech
PGHOST_UNPOOLED=[host].[región].[proveedor].neon.tech
PGUSER=[usuario]
PGDATABASE=[db]
PGPASSWORD=[contraseña]

POSTGRES_URL=postgresql://...
POSTGRES_URL_NON_POOLING=postgresql://...
POSTGRES_USER=[usuario]
POSTGRES_HOST=[host]-pooler.[región].[proveedor].neon.tech
POSTGRES_PASSWORD=[contraseña]
POSTGRES_DATABASE=[db]
POSTGRES_PRISMA_URL=postgresql://...?connect_timeout=15&sslmode=require`}</CodeBlock>
          <InfoBox type="danger" title="⚠️ IMPORTANTE:">
            Los valores que ves arriba son genéricos/placeholders. El snippet real de Vercel contendrá tus credenciales auténticas (usuario, contraseña, host, etc.). <strong>Nunca compartas estos valores reales públicamente.</strong>
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">📝 ¿Qué significan estas variables?</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Variable</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Significado</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Cuándo usarla</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">DATABASE_URL</td><td className="p-3">Cadena de conexión completa con pooling</td><td className="p-3">✅ Recomendado para aplicaciones web</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">DATABASE_URL_UNPOOLED</td><td className="p-3">Cadena de conexión SIN pooling</td><td className="p-3">Para conexiones de larga duración</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">POSTGRES_URL / POSTGRES_PRISMA_URL</td><td className="p-3">Alternativas de conexión</td><td className="p-3">Si usas Prisma ORM</td></tr>
                <tr><td className="p-3 font-medium">PGHOST, PGUSER, PGPASSWORD, PGDATABASE</td><td className="p-3">Componentes individuales de la conexión</td><td className="p-3">Si necesitas construir tu propia cadena</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">💡 ¿Qué es {'"pooling"'}?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Pooling es una técnica para reutilizar conexiones a la base de datos en lugar de crear una nueva para cada solicitud. Es más eficiente y es lo que recomendamos usar (DATABASE_URL con pooler).
          </p>

          <h4 className="font-semibold text-sm mb-1 text-text">4. Pegar en tu archivo .env.local</h4>
          <CodeBlock>{`📁 Tu proyecto
  ├── .env.local              ← Pega aquí las variables
  ├── .gitignore
  ├── app/
  ├── package.json
  └── tsconfig.json`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">⚡ Alternativa: Descargar variables automáticamente con Vercel CLI</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">Paso 1: Instalar Vercel CLI</h4>
          <CodeBlock language="bash">{`npm install -g vercel`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">Paso 2: Vincular tu proyecto local con Vercel</h4>
          <CodeBlock language="bash">{`vercel link`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Este comando vincula tu proyecto local con el proyecto en Vercel. Si es la primera vez, te pedirá que inicies sesión y selecciones qué proyecto vincular.
          </p>

          <h4 className="font-semibold text-sm mb-1 text-text">Paso 3: Descargar las variables de entorno</h4>
          <CodeBlock language="bash">{`vercel env pull`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Este comando descarga TODAS las variables de entorno de Vercel (incluyendo las de la BD) y crea automáticamente un archivo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.env.local</code> en tu proyecto.
          </p>

          <InfoBox type="tip">
            ¡Listo! Vercel habrá creado el <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.env.local</code> con todas las variables. No necesitas copiar/pegar nada manualmente.
          </InfoBox>
          <InfoBox type="info">
            Si cambias las variables en Vercel Dashboard, solo tienes que volver a ejecutar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">vercel env pull</code> para sincronizar localmente.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">📦 Instalar dependencia para conectar a la BD:</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">Opción 1: @neondatabase/serverless (recomendado actualmente)</h4>
          <CodeBlock language="bash">{`npm install @neondatabase/serverless`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Esta es la opción actual recomendada por Neon.
          </p>

          <h4 className="font-semibold text-sm mb-1 text-text">Opción 2: @vercel/postgres (deprecado, pero sigue funcionando)</h4>
          <CodeBlock language="bash">{`npm install @vercel/postgres`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Esta es la opción del curso (de hace unos años). Está marcada como deprecada, pero sigue siendo funcional.
          </p>

          <InfoBox type="info" title="¿Cuál elegir?">
            Si tu curso enseña <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">@vercel/postgres</code>, úsalo. Si prefieres la opción más actual, usa <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">@neondatabase/serverless</code>. Ambas funcionan con Neon a través de Vercel.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">✅ Verificar que funciona:</h3>
          <CodeBlock language="ts">{`// app/test-env.ts
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Conectado' : '❌ No conectado');

// Si ves "✅ Conectado" en la consola, significa que Next.js cargó correctamente las variables`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🔒 Consideraciones de seguridad:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted">
            <li><strong>Nunca compartas tu .env.local:</strong> Contiene tus credenciales reales</li>
            <li><strong>Añade .env.local a .gitignore:</strong> Asegúrate de que NO se versione en Git</li>
            <li><strong>Las variables están disponibles en Node.js:</strong> En el servidor (SSR, API routes, server components)</li>
            <li><strong>Las variables NO están en el cliente:</strong> El navegador no tiene acceso a <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">process.env</code> (a menos que uses NEXT_PUBLIC_*)</li>
            <li><strong>Si cambias las credenciales:</strong> Debes actualizar .env.local localmente y también en Vercel</li>
          </ul>
        </div>

        {/* SECTION 10.2 - SEED */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🌱 10.2 Ejecutar el Script Seed para Llenar la BD</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Qué es un seed?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Un seed es un script que llena tu base de datos con datos iniciales de prueba. Es útil para tener datos listos mientras desarrollas tu aplicación sin tener que crear todo manualmente.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🏗️ Cómo funciona el seed en este proyecto</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            El seed está implementado como un <strong>endpoint HTTP</strong> (ruta de Next.js), no como un script CLI. Esto significa que se ejecuta visitando una URL en tu navegador, no mediante un comando en terminal.
          </p>
          <InfoBox type="info" title="Diferencia importante:">
            En algunos cursos antiguos, el seed era un archivo ejecutable independiente (<code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.scripts/seed.js</code>). En este proyecto (Next.js moderno), el seed es una <strong>API route</strong> ubicada en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/seed/route.ts</code> con un manejador HTTP GET().
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📂 Ubicación del seed</h3>
          <CodeBlock>{`📁 Tu proyecto
  ├── app/
  │   ├── seed/
  │   │   └── route.ts          ← Aquí está el seed
  │   ├── layout.tsx
  │   └── page.tsx
  └── ...`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🔍 Estructura del archivo route.ts (con explicación)</h3>
          <CodeBlock language="ts">{`// 1️⃣ IMPORTACIONES
import postgres from 'postgres';

// 2️⃣ CONEXIÓN A LA BD
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
// ↳ Se conecta a Neon usando la URL del .env

// 3️⃣ FUNCIONES INDIVIDUALES (una para cada tabla)
async function seedUsers() {
  // Crea tabla users e inserta datos
}

async function seedInvoices() {
  // Crea tabla invoices e inserta datos
}

async function seedCustomers() {
  // Crea tabla customers e inserta datos
}

async function seedRevenue() {
  // Crea tabla revenue e inserta datos
}

// 4️⃣ MANEJADOR HTTP GET (el que se ejecuta cuando visitas /seed)
export async function GET() {
  try {
    // Crear extensión uuid-ossp una sola vez
    await sql\`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"\`;
    
    // Ejecutar todos los seeds en orden
    const result = await sql.begin((sql) => [
      seedUsers(),
      seedCustomers(),
      seedInvoices(),
      seedRevenue(),
    ]);

    // Retornar respuesta exitosa
    return Response.json({ message: 'Database seeded successfully' });
  } catch (error) {
    // Si hay error, retorna el error en JSON
    return Response.json({ error }, { status: 500 });
  }
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📌 ¿Qué hace cada parte?</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Sección</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Propósito</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">Importaciones</td><td className="p-3">Trae el cliente de Postgres para conectar a la BD</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Conexión (sql)</td><td className="p-3">Establece la conexión a Neon usando POSTGRES_URL del .env</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Funciones seed*</td><td className="p-3">Cada una crea su tabla y llena con datos de prueba</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">GET()</td><td className="p-3">Es el punto de entrada HTTP. Se ejecuta cuando visitas /seed</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">CREATE EXTENSION</td><td className="p-3">Crea la extensión uuid-ossp (para generar UUIDs únicos)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">sql.begin()</td><td className="p-3">Ejecuta todas las funciones en una transacción (todo o nada)</td></tr>
                <tr><td className="p-3 font-medium">Response.json()</td><td className="p-3">Retorna el resultado como JSON al navegador</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">🚀 Pasos para ejecutar el seed</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">Paso 1: Inicia el servidor de desarrollo</h4>
          <CodeBlock language="bash">{`npm run dev`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">Paso 2: Abre el navegador y visita el endpoint del seed</h4>
          <CodeBlock>{`http://localhost:3000/seed`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">Paso 3: Verifica la respuesta</h4>
          <CodeBlock language="json">{`{"message":"Database seeded successfully"}`}</CodeBlock>

          <InfoBox type="tip">
            ¡Listo! Tu base de datos está ahora llena de datos de prueba.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">⚠️ Posible error: {'"uuid-ossp already exists"'}</h3>
          <CodeBlock language="json">{`{"error": { "code": "23505", "detail": "Key (extname)=(uuid-ossp) already exists" }}`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Causa:</strong> La extensión <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">uuid-ossp</code> se está intentando crear múltiples veces (una en cada función de seed).
          </p>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Solución:</strong> La extensión debe crearse <strong>solo una vez</strong> en el manejador GET(), no en cada función individual.
          </p>
        </div>

        {/* TABLAS */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">📊 ¿Qué tablas se crearon?</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Cuando ejecutaste el seed visitando <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">http://localhost:3000/seed</code>, se crearon automáticamente <strong>4 tablas</strong> en tu BD de Neon.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📦 ¿De dónde vienen los datos?</h3>
          <CodeBlock>{`app/lib/placeholder-data.ts
    ├── const users = [...]          ← 1 usuario
    ├── const customers = [...]      ← 6 clientes
    ├── const invoices = [...]       ← 8 facturas
    └── const revenue = [...]        ← 12 meses de ingresos`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">🗂️ Estructura de las 4 tablas</h3>

          <h4 className="font-semibold text-sm mb-2 text-text">1️⃣ Tabla: users</h4>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Almacena información de usuarios del sistema (credenciales de login).
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Columna</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Tipo</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Descripción</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">id</td><td className="p-3">UUID (PK)</td><td className="p-3">Identificador único del usuario</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">name</td><td className="p-3">VARCHAR(255)</td><td className="p-3">Nombre del usuario</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">email</td><td className="p-3">TEXT (UNIQUE)</td><td className="p-3">Email único del usuario</td></tr>
                <tr><td className="p-3 font-medium">password</td><td className="p-3">TEXT</td><td className="p-3">Contraseña encriptada con bcrypt</td></tr>
              </tbody>
            </table>
          </div>

          <h4 className="font-semibold text-sm mb-2 text-text">2️⃣ Tabla: customers</h4>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Almacena la información de los clientes/empresas.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Columna</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Tipo</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Descripción</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">id</td><td className="p-3">UUID (PK)</td><td className="p-3">Identificador único del cliente</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">name</td><td className="p-3">VARCHAR(255)</td><td className="p-3">Nombre del cliente/empresa</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">email</td><td className="p-3">VARCHAR(255)</td><td className="p-3">Email del cliente</td></tr>
                <tr><td className="p-3 font-medium">image_url</td><td className="p-3">VARCHAR(255)</td><td className="p-3">URL del avatar/logo del cliente</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-text-muted leading-relaxed mb-4">
            <strong>Datos:</strong> 6 clientes de ejemplo (Evil Rabbit, Delba de Oliveira, Lee Robinson, Michael Novotny, Amy Burns, Balazs Orban)
          </p>

          <h4 className="font-semibold text-sm mb-2 text-text">3️⃣ Tabla: invoices</h4>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Almacena las facturas. Cada factura está <strong>vinculada a un cliente</strong> mediante <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">customer_id</code>.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Columna</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Tipo</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Descripción</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">id</td><td className="p-3">UUID (PK)</td><td className="p-3">Identificador único de la factura</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">customer_id</td><td className="p-3">UUID (FK)</td><td className="p-3">Clave foránea: vincula la factura a un cliente</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">amount</td><td className="p-3">INT</td><td className="p-3">Cantidad en centavos (ej: 1579500 = $15.795)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">status</td><td className="p-3">VARCHAR(255)</td><td className="p-3">Estado: pending, paid, o overdue</td></tr>
                <tr><td className="p-3 font-medium">date</td><td className="p-3">DATE</td><td className="p-3">Fecha de la factura (YYYY-MM-DD)</td></tr>
              </tbody>
            </table>
          </div>

          <h4 className="font-semibold text-sm mb-2 text-text">4️⃣ Tabla: revenue</h4>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Almacena ingresos mensuales agregados (usada para gráficos de dashboard).
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Columna</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Tipo</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Descripción</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">month</td><td className="p-3">VARCHAR(4) (PK)</td><td className="p-3">Mes en formato abreviado (ej: {'"Jan"'})</td></tr>
                <tr><td className="p-3 font-medium">revenue</td><td className="p-3">INT</td><td className="p-3">Ingresos totales para ese mes en centavos</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🔗 Relaciones entre tablas</h3>
          <CodeBlock>{`customers
    ↓ (1 a muchos)
invoices    (cada factura pertenece a UN cliente)
    ↓
    customer_id (clave foránea que apunta a customers.id)

Ejemplo:
Customer "Evil Rabbit" (id = d6e15727...)
    └─→ Invoice 1 (customer_id = d6e15727...)
    └─→ Invoice 2 (customer_id = d6e15727...)
    └─→ Invoice 3 (customer_id = d6e15727...)`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">✅ Cómo verificar que el seed funcionó</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            <strong>Nota importante:</strong> Para ver los datos en tu aplicación desde <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">http://localhost:3000/dashboard</code>, necesitas implementar el fetching de datos (que se explica en la sección de Fetching). De momento, puedes verificar que el seed funcionó consultando la base de datos directamente.
          </p>
          <CodeBlock language="sql">{`-- En la consola de Neon
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM customers;
SELECT COUNT(*) FROM invoices;
SELECT COUNT(*) FROM revenue;`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">📋 ¿Por qué no hay comando {'"npm run seed"'}?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            El seed está implementado como un <strong>endpoint HTTP</strong> (ruta de Next.js), no como un script ejecutable independiente.
          </p>
          <InfoBox type="info">
            El archivo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/seed/route.ts</code> es una ruta de Next.js que necesita el servidor corriendo. Las funciones de seed importan desde <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">placeholder-data.ts</code>, que es parte del proyecto Next.js. <strong>La forma correcta es siempre:</strong> Visitar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">http://localhost:3000/seed</code> en el navegador (con el servidor corriendo).
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">🎯 Resumen del proceso</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Paso</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Acción</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Comando/URL</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">1</td><td className="p-3">Inicia servidor de desarrollo</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">npm run dev</code></td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">2</td><td className="p-3">Abre navegador en endpoint del seed</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">http://localhost:3000/seed</code></td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">3</td><td className="p-3">Verifica respuesta JSON de éxito</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{`{"message":"Database seeded successfully"}`}</code></td></tr>
                <tr><td className="p-3 font-medium">4</td><td className="p-3">(Opcional) Verifica datos en dashboard</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">http://localhost:3000/dashboard</code></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION 10.3 - SEED EN PRODUCCIÓN */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🚀 10.3 El Seed en Producción (Vercel)</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Qué ocurre cuando despliegas en Vercel?</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">Conexión a la BD — Automática</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>✅ La conexión a Neon funciona automáticamente (usa las variables de Environment Variables de Vercel)</li>
            <li>✅ Los componentes pueden consultar datos directamente sin hacer nada adicional</li>
            <li>✅ Las funciones en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/lib/data.ts</code> funcionan en el servidor de Vercel igual que en local</li>
          </ul>

          <InfoBox type="tip">
            <strong>Tl;dr:</strong> Una vez desplegado, la app se conecta a Neon automáticamente. No hay que hacer nada especial.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">📊 ¿Necesito ejecutar el seed en producción?</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Situación</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">¿Ejecutar seed?</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Notas</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">Primera vez (BD vacía)</td><td className="p-3">✅ SÍ, una sola vez</td><td className="p-3">Visita https://tu-app.vercel.app/seed</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Datos ya existen</td><td className="p-3">❌ NO</td><td className="p-3">La BD tiene datos reales</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Necesitas resetear datos</td><td className="p-3">✅ SÍ (con cuidado)</td><td className="p-3">Ejecutar seed sobrescribirá datos</td></tr>
                <tr><td className="p-3 font-medium">Quieres añadir más datos</td><td className="p-3">❌ NO</td><td className="p-3">Usa la interfaz admin o API</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">🔄 Flujo típico de Producción</h3>
          <CodeBlock>{`1. Despliegas tu app en Vercel
   └─→ Variables de entorno se sincronizan automáticamente
   
2. Visitas https://tu-app.vercel.app/seed UNA VEZ
   └─→ Se crean las 4 tablas
   └─→ Se insertan los datos iniciales
   
3. La app consulta automáticamente esos datos
   └─→ Dashboard muestra datos reales
   └─→ Los componentes usan fetchLatestInvoices(), etc.
   
4. Si necesitas nuevos datos:
   └─→ Usuarios crean facturas desde la interfaz
   └─→ Datos se guardan en Neon
   └─→ La app muestra los datos nuevos
   
⚠️ Nota: El endpoint /seed sigue existiendo en producción
          Idealmente debería estar protegido o eliminado`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">⚠️ Consideraciones de Seguridad</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            El endpoint <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/seed</code> en tu código actual es público. En producción, esto es riesgoso:
          </p>
          <InfoBox type="danger" title="🔴 Problema:">
            Cualquiera que conozca tu URL puede visitar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">https://tu-app.vercel.app/seed</code> y ejecutar el seed múltiples veces, sobrescribiendo datos.
          </InfoBox>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">Opción 1: Proteger con autenticación (recomendado)</h4>
          <CodeBlock language="ts">{`// app/seed/route.ts

export async function GET() {
  // Verificar que es un usuario autenticado y es admin
  const session = await auth();
  if (!session || session.user.role !== 'admin') {
    return Response.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
  
  // ... resto del seed ...
}`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">Opción 2: Variable de entorno en secreto</h4>
          <CodeBlock language="ts">{`// app/seed/route.ts

export async function GET(request) {
  const token = request.nextUrl.searchParams.get('token');
  
  if (token !== process.env.SEED_SECRET_TOKEN) {
    return Response.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
  
  // ... resto del seed ...
}

// Sería: https://tu-app.vercel.app/seed?token=TU_TOKEN_SECRETO`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text mt-3">Opción 3: Eliminar en Producción</h4>
          <CodeBlock language="json">{`// En package.json, script de despliegue:
{
  "scripts": {
    "build": "next build",
    "postbuild": "rm -f app/seed/route.ts"
  }
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">✅ Resumen — Seed en Producción</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Aspecto</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Desarrollo</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Producción</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">Ejecutar seed</td><td className="p-3">Múltiples veces (testing)</td><td className="p-3">Una sola vez al inicio</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Endpoint público</td><td className="p-3">✅ OK (es local)</td><td className="p-3">⚠️ Riesgoso (proteger o eliminar)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Datos actuales</td><td className="p-3">Siempre datos de prueba</td><td className="p-3">Datos reales de usuarios</td></tr>
                <tr><td className="p-3 font-medium">Conexión a Neon</td><td className="p-3">Mediante variables .env local</td><td className="p-3">Mediante variables de Vercel</td></tr>
              </tbody>
            </table>
          </div>

          <InfoBox type="info" title="Para este proyecto (ahora):">
            No necesitas preocuparte por la seguridad del seed. Es solo un aprendizaje. Cuando hagas proyectos reales, implementa una de las opciones de seguridad mencionadas arriba.
          </InfoBox>
        </div>

      </section>
    </div>
  );
}
