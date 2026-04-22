import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Fetching de Datos — Next.js" };

export default function FetchingPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">🔄 Fetching de Datos</h1>

      <section className="space-y-6">

        {/* SECTION 10.4 */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">10.4 Conectar componentes con el fetching de datos</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Introducción</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            En este momento, la base de datos está llena de datos y las funciones de query existen en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/lib/data.ts</code> (como <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fetchLatestInvoices()</code>, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fetchCardData()</code>, etc).
          </p>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Sin embargo, los componentes del dashboard aún NO usan estas funciones.</strong> Siguen mostrando datos hardcodeados en lugar de datos reales de la BD.
          </p>

          <InfoBox type="info" title="🎯 Lo que haremos ahora:">
            <p className="mb-2">Actualizar los componentes del dashboard para que sean <strong>Server Components</strong> y usen las funciones de query en lugar de datos hardcodeados:</p>
            <ul className="list-disc list-inside space-y-1">
              <li><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard/page.tsx</code> — Usar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fetchCardData()</code>, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fetchLatestInvoices()</code>, etc.</li>
              <li><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard/invoices/page.tsx</code> — Usar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fetchFilteredInvoices()</code></li>
              <li><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard/customers/page.tsx</code> — Usar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fetchFilteredCustomers()</code></li>
              <li>Otros componentes que necesiten datos de la BD</li>
            </ul>
          </InfoBox>

          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Cuando hagas esto, los datos reales de Neon se mostrarán automáticamente en lugar de los datos ficticios.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🤔 ¿Qué es un Server Component?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Un <strong>Server Component</strong> es un componente React que se ejecuta <strong>en el servidor</strong> (en Vercel, tu máquina, etc), no en el navegador del usuario.
          </p>
          <CodeBlock language="jsx">{`// Server Component (por defecto en Next.js 13+)
// Se ejecuta EN EL SERVIDOR

export default async function Dashboard() {
  const data = await fetchData();  // ← Se ejecuta en el servidor
  return <div>{data}</div>;
}`}</CodeBlock>

          <p className="text-sm text-text-muted leading-relaxed mb-2 mt-3"><strong>Vs. Client Component (antiguo):</strong></p>
          <CodeBlock language="jsx">{`'use client';  // ← Marca que es Client Component

// Se ejecuta EN EL NAVEGADOR
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Fetch está en el cliente
    fetch('/api/dashboard')
      .then(r => r.json())
      .then(d => setData(d));  // ← El cliente espera
  }, []);

  return <div>{data}</div>;
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">🚀 ¿Por qué Server Components para Fetching?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2"><strong>El problema de Client-side Fetching (antiguo):</strong></p>
          <CodeBlock>{`Cliente (navegador del usuario en el metro con mala conexión)
    ↓ (request lento)
Tu servidor
    ↓ (query a BD)
Neon BD
    ↓ (respuesta)
Tu servidor
    ↓ (respuesta lenta al cliente)
Cliente (espera... espera... espera...)`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3"><strong>Latencia total: 1000ms+</strong> (muy lento)</p>

          <p className="text-sm text-text-muted leading-relaxed mb-2"><strong>La solución: Server-side Fetching (Next.js 13+):</strong></p>
          <CodeBlock>{`Servidor (Vercel, latencia baja con Neon)
    ↓ (request rápido a BD)
Neon BD
    ↓ (respuesta rápida)
Servidor (renderiza HTML con datos)
    ↓ (HTML ya completo)
Cliente (recibe HTML renderizado)
    ↓
Usuario ve contenido INMEDIATAMENTE`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3"><strong>Latencia total: 100-200ms</strong> (mucho más rápido)</p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📊 Comparación: Client vs Server Fetching</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Aspecto</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Client Component (antiguo)</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Server Component (moderno)</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">¿Dónde se ejecuta?</td><td className="p-3">🌐 En el navegador del usuario</td><td className="p-3">🖥️ En el servidor (Vercel, etc)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Latencia</td><td className="p-3">❌ Alta (usuario con mala conexión sufre)</td><td className="p-3">✅ Baja (servidor a BD es rápido)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Waterfall de requests</td><td className="p-3">❌ HTML → JS → Fetch → Datos (3 pasos)</td><td className="p-3">✅ HTML con datos (1 paso)</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Renderizado inicial</td><td className="p-3">❌ Usuario ve contenido vacío/skeleton</td><td className="p-3">✅ Usuario ve contenido completo</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Seguridad</td><td className="p-3">⚠️ Datos y lógica visibles en el cliente</td><td className="p-3">✅ Lógica protegida en servidor</td></tr>
                <tr><td className="p-3 font-medium">Archivos JS enviados</td><td className="p-3">❌ Más JS (fetch, estado, efectos)</td><td className="p-3">✅ Menos JS (todo es HTML)</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">🎯 Flujo Actual en Este Proyecto</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2"><strong>Lo que haremos:</strong></p>
          <CodeBlock language="jsx">{`// app/dashboard/page.tsx - SERVER COMPONENT
import { fetchCardData, fetchLatestInvoices } from '@/app/lib/data';

export default async function DashboardPage() {
  // El servidor hace las queries directamente
  const cardData = await fetchCardData();
  const latestInvoices = await fetchLatestInvoices();

  // El HTML se renderiza CON los datos
  return (
    <main>
      <Cards data={cardData} />
      <LatestInvoices invoices={latestInvoices} />
    </main>
  );
}

// El navegador recibe:
<main>
  <div>Total Customers: 348</div>
  <div>[lista de facturas...]</div>
</main>`}</CodeBlock>

          <p className="text-sm text-text-muted leading-relaxed mb-2 mt-3"><strong>Ventajas en este proyecto:</strong></p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>✅ <strong>Se llama automáticamente</strong> — Las funciones <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fetchCardData()</code> están en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/lib/data.ts</code></li>
            <li>✅ <strong>No necesita useState/useEffect</strong> — Es async/await directo</li>
            <li>✅ <strong>Usuario ve datos inmediatamente</strong> — Sin loading states</li>
            <li>✅ <strong>Mejor SEO</strong> — El HTML tiene datos para motores de búsqueda</li>
            <li>✅ <strong>Menos JavaScript</strong> — El bundle es más pequeño</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">⚙️ Cómo funciona en este proyecto</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2"><strong>Las funciones ya existen en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/lib/data.ts</code>:</strong></p>
          <CodeBlock language="ts">{`// app/lib/data.ts

export async function fetchCardData() {
  // Conecta a Neon
  // Hace queries SQL
  // Retorna datos
}

export async function fetchLatestInvoices() {
  // Conecta a Neon
  // Hace queries SQL JOIN entre tablas
  // Retorna datos formateados
}`}</CodeBlock>

          <p className="text-sm text-text-muted leading-relaxed mb-2 mt-3"><strong>Lo que necesitamos hacer:</strong></p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Convertir componentes a <strong>async</strong></li>
            <li>Importar las funciones de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/lib/data.ts</code></li>
            <li>Hacer <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">await fetchCardData()</code> etc</li>
            <li>Pasar los datos a subcomponentes que sí son Client Components (si es necesario)</li>
          </ol>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📝 Resumen de la Arquitectura</h3>
          <CodeBlock>{`// Pages son Server Components (por defecto)
app/dashboard/page.tsx
    ├─ Hace queries a Neon (async/await)
    ├─ Renderiza HTML con datos
    └─ Envía al cliente
    
    └─ Subcomponentes pueden ser:
       ├─ Server Components (otras queries)
       └── Client Components (interactividad, ej: formularios)
           └─ Reciben datos como props`}</CodeBlock>

          <InfoBox type="tip">
            <strong>En resumen:</strong> El servidor fetcha los datos. El cliente recibe HTML completo. El usuario ve contenido inmediatamente. Todo es más rápido, seguro y eficiente.
          </InfoBox>
        </div>

        {/* SECTION 10.5 - LOADING STATES */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">⏳ 10.5 Loading States con loading.tsx</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Por qué necesitamos loading states?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Como mencionamos en el apartado sobre Server Components, las queries a la BD pueden tardar unos pocos segundos (el curso de Vercel proporciona código para forzar 3 segundos de tardanza en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/lib/data.ts</code> para propósitos de demostración).
          </p>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Cuando el usuario accede a una página mientras los datos se están cargando, ¿qué ve? Nada. Una pantalla en blanco.
          </p>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Solución: <strong>Archivos <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">loading.tsx</code></strong>
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Qué es loading.tsx?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            En Next.js 13+, si creas un archivo llamado <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">loading.tsx</code> en una carpeta de ruta, <strong>automáticamente</strong> se convierte en un boundary para mostrar mientras se cargan los Server Components de esa página.
          </p>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Es una característica de Next.js llamada <strong>Streaming</strong> — básicamente:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Usuario accede a página <strong>/dashboard</strong></li>
            <li>Next.js renderiza y muestra <strong>loading.tsx</strong> inmediatamente</li>
            <li>Mientras tanto, ejecuta los Server Components async (las queries a BD)</li>
            <li>Cuando los datos llegan, reemplaza el loading por el contenido real</li>
            <li>Usuario ve un esqueleto/loader temporal, no una pantalla blanca</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Cómo crear loading.tsx?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Simplemente crea un archivo en la carpeta de la ruta:
          </p>
          <CodeBlock>{`📁 app/
  ├── dashboard/
  │   ├── page.tsx           ← Página principal (async con data)
  │   ├── loading.tsx        ← Skeleton/loader que aparece mientras carga
  │   ├── invoices/
  │   │   ├── page.tsx
  │   │   └── loading.tsx
  │   └── customers/
  │       ├── page.tsx
  │       └── loading.tsx`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">Ejemplo: app/dashboard/loading.tsx</h3>
          <CodeBlock language="jsx">{`export default function DashboardLoading() {
  return (
    <main className="p-6">
      <div className="animate-pulse">
        <h1 className="h-10 bg-gray-200 rounded mb-6 w-1/3"></h1>
        
        {/* Skeleton para las 4 cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-24"></div>
          ))}
        </div>
        
        {/* Skeleton para gráfico */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-gray-200 rounded-lg h-64"></div>
          <div className="bg-gray-200 rounded-lg h-64"></div>
        </div>
      </div>
    </main>
  );
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">¿Es una {'"regla"'} de Next.js?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Sí, es una característica automática de Next.js 13+. Cuando existe un archivo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">loading.tsx</code>:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>✅ Se aplica automáticamente a la ruta y sus subrutas</li>
            <li>⚠️ <strong>IMPORTANTE:</strong> Mostrará el skeleton para <strong>TODA la página</strong> si cualquier Server Component tarda en cargar</li>
            <li>✅ Se reemplaza automáticamente cuando ALL los datos llegan</li>
            <li>✅ No necesita configuración adicional</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">El problema: loading.tsx bloquea toda la página</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Supongamos que en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard/page.tsx</code> hacemos tres fetches:
          </p>
          <CodeBlock language="ts">{`export default async function DashboardPage() {
  const cardData = await fetchCardData();             // 1 segundo
  const latestInvoices = await fetchLatestInvoices();  // 0.5 segundos
  const revenue = await fetchRevenue();               // 3 segundos ← La más lenta
  
  // El usuario espera 3 segundos viendo el skeleton completo
}`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            El usuario ve <strong>TODO en blanco/skeleton durante 3 segundos</strong>. Aunque los datos de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">cardData</code> y <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">latestInvoices</code> ya estén listos en 1-2 segundos, no aparecen porque esperamos a <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">revenue</code>.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Solución: Streaming (a través del componente Suspense)</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            La solución es usar <strong>Streaming</strong> — mostrar contenido parcial mientras el servidor prepara otras partes. Para esto, React proporciona el componente <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Suspense>"}</code>.
          </p>
          <p className="text-sm text-text-muted leading-relaxed">
            En la próxima sección (10.6) veremos en detalle cómo implementar Streaming y usar Suspense para una mejor experiencia de usuario.
          </p>
        </div>

        {/* SECTION 10.6 - STREAMING */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">⚡ 10.6 Streaming: Renderizado Progresivo con Suspense</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">⚡ Streaming: La Clave de Next.js 13+</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Lo que necesitamos es <strong>Streaming</strong> — y es lo que marca la diferencia entre Next.js moderno y el resto:
          </p>
          <InfoBox type="info">
            <strong>Streaming:</strong> Enviar HTML al navegador de forma progresiva, no todo de una vez. El usuario ve contenido mientras el servidor sigue preparando otras partes.
          </InfoBox>

          <p className="text-sm text-text-muted leading-relaxed mb-2"><strong>Sin Streaming (antigua forma):</strong></p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Servidor: espera a que terminen TODOS los fetches (el más lento determina el tiempo total)</li>
            <li>Servidor: renderiza HTML completo solo después</li>
            <li>Navegador: recibe HTML cuando TODO está listo</li>
            <li>Usuario: espera viendo pantalla en blanco ❌</li>
          </ul>

          <p className="text-sm text-text-muted leading-relaxed mb-2"><strong>Con Streaming (Next.js 13+):</strong></p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Servidor: renderiza partes que están listas inmediatamente</li>
            <li>Servidor: envía ese HTML al navegador INMEDIATAMENTE</li>
            <li>Usuario: ve contenido parcial de una vez ✅</li>
            <li>Servidor: sigue preparando <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Suspense>"}</code> fallbacks</li>
            <li>Cuando cada fetch está listo, reemplaza el skeleton con contenido real</li>
            <li>Usuario nunca espera viendo nada — siempre hay contenido visible</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Solución: El componente {"<Suspense>"} de React</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Para implementar Streaming, usa <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Suspense>"}</code> para envolver componentes específicos que tardan:
          </p>
          <CodeBlock language="jsx">{`import { Suspense } from 'react';
import { fetchCardData, fetchLatestInvoices, fetchRevenue } from '@/app/lib/data';
import CardWrapper from '@/app/ui/dashboard/cards';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';

export default async function DashboardPage() {
  return (
    <main className="p-6">
      <h1>Dashboard</h1>
      
      {/* Componentes rápidos - se cargan sin Suspense necesario */}
      <CardWrapper cardData={await fetchCardData()} />
      <LatestInvoices latestInvoices={await fetchLatestInvoices()} />
      
      {/* Componente lento - lo wrapeamos con Suspense */}
      <Suspense fallback={<p>Cargando gráfico...</p>}>
        <RevenueChart revenue={await fetchRevenue()} />
      </Suspense>
    </main>
  );
}`}</CodeBlock>

          <p className="text-sm text-text-muted leading-relaxed mb-2 mt-3"><strong>Resultado:</strong></p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Usuario ve el título, cards, e invoices recientes rápidamente (componentes rápidos)</li>
            <li>Solo el gráfico muestra {'"Cargando gráfico..."'} mientras se carga (componente lento)</li>
            <li>Mejor UX porque el usuario ve contenido parcial inmediatamente, no una pantalla en blanco</li>
          </ul>

          <InfoBox type="tip">
            <strong>Regla:</strong> Si una componente tarda, usa <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Suspense>"}</code> solo alrededor de ella, NO un <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">loading.tsx</code> global.
          </InfoBox>

          <InfoBox type="warning">
            <strong>Importante:</strong> <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Suspense>"}</code> es un componente de <strong>React</strong>, no de Next.js. Lo usamos en Next.js porque Next.js 13+ tiene soporte completo para Streaming con Server Components.
          </InfoBox>

          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Por eso Next.js es tan rápido:</strong> No porque espere todo, sino porque envía contenido parcial mientras trabaja. Es streaming integrado en la arquitectura.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Por qué Streaming no funciona en React tradicional?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Suspense>"}</code> <strong>existe en React</strong>, pero Streaming (enviar HTML parcial) solo funciona con <strong>Server Components de Next.js</strong>. Aquí está la diferencia:
          </p>

          <InfoBox type="warning">
            <strong>⚠️ React Tradicional (Renderizado en Cliente)</strong>
            <p className="mt-2"><strong>Flujo:</strong> HTML inicial vacío → Navegador descarga JS → React ejecuta → Suspense pausa</p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>HTML inicial: solo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{'<div id="root"></div>'}</code> (vacío)</li>
              <li>Navegador descarga y ejecuta TODO el JavaScript</li>
              <li>SÍ podrías usar Suspense para mostrar {'"Cargando..."'} en diferentes componentes</li>
              <li>Pero ANTES de eso, el usuario ve <strong>pantalla blanca mientras carga el JS</strong></li>
              <li>Solo cuando React renderiza en el navegador, ve los skeletons/fallbacks</li>
              <li><strong>Tiempo total: espera de JS + luego carga de datos = malo</strong></li>
            </ul>
          </InfoBox>

          <InfoBox type="tip">
            <strong>✅ Next.js 13+ (Server Components)</strong>
            <p className="mt-2"><strong>Flujo:</strong> Servidor renderiza componentes → Envía HTML con skeletons → Navegador muestra al instante</p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>HTML inicial: contiene componentes renderizados + fallbacks de Suspense</li>
              <li>Navegador recibe HTML SUSTANCIAL y lo muestra INMEDIATAMENTE</li>
              <li>Usuario ve {'"Cargando gráfico..."'} en revenue, pero YA VE cards e invoices</li>
              <li>Cada componente carga independientemente (CardWrapper → listo, RevenueChart → skeleton, LatestInvoices → listo)</li>
              <li>Servidor actualiza el HTML cuando cada Suspense completa</li>
              <li><strong>Tiempo total: sin espera inicial + carga progresiva = excelente</strong></li>
            </ul>
          </InfoBox>

          <InfoBox type="info">
            <strong>🔑 ¿Podrías hacer lo de Revenue en React?</strong>
            <p className="mt-2"><strong>Respuesta: SÍ, pero con una gran limitación</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li><strong>En React:</strong> Sí podrías poner Suspense en CardWrapper, RevenueChart, LatestInvoices</li>
              <li><strong>PERO:</strong> El usuario vería <strong>pantalla blanca los primeros segundos</strong> (esperando JavaScript)</li>
              <li><strong>LUEGO:</strong> Vería los skeletons de RevenueChart mientras se carga, y contenido en CardWrapper/LatestInvoices</li>
              <li><strong>Diferencia clave:</strong> En Next.js ves todo al instante. En React esperas JS primero, luego ves lo parcial.</li>
            </ul>
            <p className="mt-2"><strong>Conclusión:</strong> Next.js da una ventaja tremenda: puedes ver contenido ANTES de descargar JavaScript, no después.</p>
          </InfoBox>
        </div>

        {/* SECTION 10.7 - FETCHING A NIVEL DE COMPONENTE */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🎯 10.7 Fetching de Datos a Nivel de Componente</h2>

          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Hasta ahora hemos visto cómo pasar datos entre componentes usando <strong>props</strong>. Pero en <strong>Next.js 13+ con Server Components</strong>, tenemos algo más poderoso:
          </p>

          <InfoBox type="info">
            <strong>Cada componente puede hacer su propio fetching de datos.</strong> No hace falta que el componente padre obtenga los datos y se los pase por props. <em>(Solo es posible con Server Components de Next.js, no en React vanilla)</em>
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">Ejemplo: Antes (pasando props)</h3>
          <CodeBlock language="jsx">{`// 📄 PÁGINA PRINCIPAL: app/dashboard/page.tsx
export default async function DashboardPage() {
  const revenue = await fetchRevenue();  // ← El padre fetcha
  
  return (
    <Suspense fallback={<RevenueChartSkeleton />}>
      <RevenueChart revenue={revenue} />  {/* ← y lo pasa por props */}
    </Suspense>
  );
}

// 📦 COMPONENTE: app/ui/dashboard/revenue-chart.tsx
export default async function RevenueChart({ revenue }: { revenue: Revenue[] }) {
  // ← Solo recibe los datos, no los fetcha
  return (
    <div>
      {/* Renderiza con el prop revenue */}
    </div>
  );
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">Ejemplo: Después (componente autónomo) ✅</h3>
          <CodeBlock language="jsx">{`// 📄 PÁGINA PRINCIPAL: app/dashboard/page.tsx
export default async function DashboardPage() {
  // ← El padre NO fetcha revenue, lo delega al componente
  
  return (
    <Suspense fallback={<RevenueChartSkeleton />}>
      <RevenueChart />  {/* ← Sin props, llama directo */}
    </Suspense>
  );
}

// 📦 COMPONENTE: app/ui/dashboard/revenue-chart.tsx
import { fetchRevenue } from '@/app/lib/data';

export default async function RevenueChart() {
  const revenue = await fetchRevenue();  // ← El componente fetcha sus propios datos
  
  return (
    <div>
      {/* Renderiza con SUS PROPIOS datos */}
    </div>
  );
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">¿Por qué es mejor?</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Aspecto</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Con Props (Antes)</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Fetching Local (Después)</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">Responsabilidad</td><td className="p-3">Padre obtiene datos, hijo solo renderiza</td><td className="p-3">Cada componente maneja sus datos</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Reutilización</td><td className="p-3">Difícil reutilizar (necesita props siempre)</td><td className="p-3">Fácil — importar y listo, ya sabe donde obtener datos</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Acoplamiento</td><td className="p-3">Alto — padre y hijo están ligados</td><td className="p-3">Bajo — componente es independiente</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Performance</td><td className="p-3">El padre espera a todos los datos</td><td className="p-3">Cada componente parallelize su fetch</td></tr>
                <tr><td className="p-3 font-medium">Mantenibilidad</td><td className="p-3">Si cambias la data source, actualiza padre e hijo</td><td className="p-3">Solo actualiza el componente</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">¿Cómo funciona con Suspense?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Cuando cada componente fetcha sus propios datos:
          </p>
          <CodeBlock language="jsx">{`// 📄 PÁGINA PRINCIPAL: app/dashboard/page.tsx
export default async function DashboardPage() {
  return (
    <main>
      {/* 📦 COMPONENTE 1: CardWrapper (fetcha su propio cardData) */}
      <Suspense fallback={<CardSkeleton />}>
        <CardWrapper />
      </Suspense>
      
      {/* 📦 COMPONENTE 2: RevenueChart (fetcha su propio revenue) */}
      <Suspense fallback={<RevenueChartSkeleton />}>
        <RevenueChart />
      </Suspense>
      
      {/* 📦 COMPONENTE 3: LatestInvoices (fetcha sus propias invoices) */}
      <Suspense fallback={<InvoicesSkeleton />}>
        <LatestInvoices />
      </Suspense>
    </main>
  );
}`}</CodeBlock>

          <p className="text-sm text-text-muted leading-relaxed mb-2 mt-3"><strong>Resultado:</strong> Los 3 componentes hacen peticiones a la BD <strong>en paralelo</strong> (simultáneamente), no secuencialmente. El usuario ve:</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>CardWrapper muestra su contenido tan pronto como está listo (componente rápido)</li>
            <li>RevenueChart muestra su skeleton mientras se carga (componente lento)</li>
            <li>LatestInvoices muestra su contenido cuando está listo (componente rápido)</li>
            <li>Ningún componente espera por los otros — cada uno carga independientemente ✅</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">✨ Comparación: Antes vs. Después</h3>

          <InfoBox type="warning">
            <strong>ANTES (Forzaban los datos por props):</strong>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Dashboard fetcha cardData, latestInvoices, Y revenue en el page.tsx</li>
              <li>Page espera a que terminen TODOS los fetches (bloqueado por el más lento)</li>
              <li>Pasa todos los datos por props a componentes</li>
              <li>Componentes solo renderizaban (dumb components)</li>
            </ul>
          </InfoBox>

          <InfoBox type="tip">
            <strong>AHORA (Mejor práctica):</strong>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Dashboard page.tsx solo maneja su layout y Suspense boundaries</li>
              <li>CardWrapper fetcha su propio cardData</li>
              <li>RevenueChart fetcha su propio revenue</li>
              <li>LatestInvoices fetcha sus propias invoices</li>
              <li>Todo en paralelo, máxima eficiencia ⚡</li>
            </ul>
          </InfoBox>
        </div>

        {/* REGLA GENERAL */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">📝 Regla General</h2>

          <p className="text-sm text-text-muted leading-relaxed mb-2">Si un componente necesita datos:</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>✅ <strong>Mejor:</strong> Que el componente importe y llame a <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fetchData()</code> directamente</li>
            <li>⚠️ <strong>Aceptable:</strong> Que el padre lo fetche y lo pase por props (si es reutilizable en múltiples contextos)</li>
            <li>❌ <strong>Evitar:</strong> Pasar datos por props si el componente siempre necesita los mismos datos</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Excepciones a la regla</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">Hay casos donde SÍ debes pasar datos por props:</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted">
            <li><strong>Componentes reutilizables:</strong> Si un componente se usa en múltiples páginas con diferentes datos, pasa por props</li>
            <li><strong>Parámetros dinámicos:</strong> Si necesitas pasar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">customerId</code> o datos específicos al componente, usa props</li>
            <li><strong>Datos transformados:</strong> Si el padre prepara/transforma datos antes de pasarlos, es mejor hacerlo en el padre</li>
          </ul>
        </div>

      </section>
    </div>
  );
}
