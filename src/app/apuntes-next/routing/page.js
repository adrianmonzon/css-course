import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Routing en Next.js — desarrolloFront" };

export default function RoutingPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Enrutado y Layouts en Next.js</h1>

      <section className="space-y-6">

        {/* SECTION 6 */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">6. Enrutado Basado en el Sistema de Archivos (File-based Routing)</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Qué es el file-based routing?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Next.js utiliza un sistema de enrutado automático basado en la estructura de carpetas y archivos dentro de la carpeta <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app</code>. No necesitas configurar rutas manualmente como en otros frameworks (Express, etc.). La carpeta define la ruta URL.
          </p>
          <InfoBox type="info" title="Regla de oro:">
            Cada carpeta en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app</code> se convierte en un segmento de la ruta URL, y los archivos <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">page.tsx</code> son los que renderizan la página.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📁 Estructura de carpetas = Rutas URL</h3>
          <CodeBlock>{`app/
├── page.tsx                    ➜ GET /
├── about/
│   └── page.tsx               ➜ GET /about
├── products/
│   └── page.tsx               ➜ GET /products
│   └── [id]/
│       └── page.tsx           ➜ GET /products/:id (dinámico)
└── dashboard/
    ├── layout.tsx             ➜ Layout específico para /dashboard y sus hijos
    ├── page.tsx               ➜ GET /dashboard
    ├── invoices/
    │   ├── page.tsx           ➜ GET /dashboard/invoices
    │   └── [id]/
    │       └── page.tsx       ➜ GET /dashboard/invoices/:id
    └── customers/
        └── page.tsx           ➜ GET /dashboard/customers`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🎯 Ejemplo práctico: Ruta /dashboard</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">1. Crear la estructura de carpetas:</h4>
          <CodeBlock>{`app/
└── dashboard/
    ├── layout.tsx       (opcional: layout específico del dashboard)
    └── page.tsx         (la página que se renderiza en /dashboard)`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text">2. Contenido de app/dashboard/page.tsx:</h4>
          <CodeBlock language="tsx">{`import { Card } from '@/app/ui/dashboard/cards';
import { LatestInvoices } from '@/app/ui/dashboard/latest-invoices';

export default function DashboardPage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <div className="grid grid-cols-4 gap-4">
        <Card title="Total Revenue" value="$45,231" />
        <Card title="Pending Invoices" value="12" />
        <Card title="Total Customers" value="348" />
      </div>
      <LatestInvoices />
    </main>
  );
}`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text">3. Acceder a la página:</h4>
          <CodeBlock language="tsx">{`// URL en el navegador:
http://localhost:3000/dashboard

// Desde el código (con Link de Next.js):
import Link from 'next/link';

export default function Nav() {
  return (
    <nav>
      <Link href="/dashboard">
        Dashboard
      </Link>
    </nav>
  );
}`}</CodeBlock>
        </div>

        {/* CONVENCIONES ESPECIALES */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">📂 Convenciones especiales en Next.js</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Archivo</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Propósito</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Ejemplo</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">page.tsx</td><td className="p-3">La página principal de la ruta</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard/page.tsx</code> ➜ /dashboard</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">layout.tsx</td><td className="p-3">Layout compartido para esa ruta y sus hijas</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard/layout.tsx</code> envuelve /dashboard y subcarpetas</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">[id]</td><td className="p-3">Segmento dinámico (parámetro de ruta)</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/products/[id]/page.tsx</code> ➜ /products/123</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">[...slug]</td><td className="p-3">Segmento dinámico que captura múltiples niveles</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/docs/[...slug]/page.tsx</code> ➜ /docs/guides/intro</td></tr>
                <tr><td className="p-3 font-medium">route.ts</td><td className="p-3">Endpoint de API REST</td><td className="p-3"><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/api/users/route.ts</code> ➜ POST /api/users</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ESTRUCTURA TIPICA */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🏗️ Estructura típica de un proyecto</h2>
          <CodeBlock>{`app/
├── layout.tsx                  (Layout raíz - envuelve toda la app)
├── page.tsx                    (Página home: /)
├── dashboard/
│   ├── layout.tsx             (Layout del dashboard)
│   ├── page.tsx               (/dashboard)
│   ├── invoices/
│   │   ├── page.tsx           (/dashboard/invoices)
│   │   ├── [id]/
│   │   │   └── page.tsx       (/dashboard/invoices/123)
│   │   └── create/
│   │       └── page.tsx       (/dashboard/invoices/create)
│   └── customers/
│       ├── page.tsx           (/dashboard/customers)
│       └── [id]/
│           └── page.tsx       (/dashboard/customers/456)
├── login/
│   └── page.tsx               (/login)
├── api/
│   ├── users/
│   │   └── route.ts           (GET/POST /api/users)
│   └── invoices/
│       └── [id]/
│           └── route.ts       (GET/PUT /api/invoices/123)
└── ui/
    └── (componentes compartidos, no generan rutas)`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">✨ Ventajas del file-based routing</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted">
            <li><strong>Intuitivo:</strong> La estructura de carpetas refleja directamente las rutas</li>
            <li><strong>Escalable:</strong> Fácil agregar nuevas páginas solo creando carpetas</li>
            <li><strong>Sin configuración:</strong> No necesitas archivos de configuración de rutas</li>
            <li><strong>Colocación de archivos:</strong> Puedes poner CSS modules, componentes cerca de la página</li>
            <li><strong>Layouts anidados:</strong> Cada carpeta puede tener su propio layout</li>
          </ul>
        </div>

        {/* SECTION 6.1 - SUBRUTAS */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">6.1 — Subrutas: Truco para crearlas rápidamente</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Una subruta es una ruta anidada dentro de otra. Por ejemplo, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard/customers</code> es una subruta de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard</code>. Aquí viene un truco muy útil:
          </p>

          <InfoBox type="info" title="¿Sabías este truco de VS Code?">
            En VS Code, puedes crear un archivo con una ruta que no existe aún. El editor creará automáticamente todas las carpetas intermedias. Por ejemplo, si haces clic derecho en la carpeta <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard</code> y eliges {'"New File"'}, puedes escribir: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">customers/page.tsx</code>. VS Code creará automáticamente la carpeta <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">customers</code> y dentro el archivo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">page.tsx</code>, ¡sin necesidad de crearlas manualmente!
          </InfoBox>

          <h4 className="font-semibold text-sm mb-1 text-text">Ejemplo: Crear /dashboard/customers</h4>
          <CodeBlock>{`app/
└── dashboard/
    ├── page.tsx           (/dashboard)
    └── customers/
        └── page.tsx       (/dashboard/customers)  ← NUEVA SUBRUTA`}</CodeBlock>

          <p className="text-sm text-text-muted leading-relaxed mb-2 mt-3"><strong>Cómo usar el truco:</strong></p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Haz clic derecho en la carpeta donde quieres crear el archivo (ej: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard</code>)</li>
            <li>Selecciona {'"New File"'}</li>
            <li>Escribe la ruta completa: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">customers/page.tsx</code></li>
            <li>Presiona Enter</li>
            <li>VS Code crea automáticamente la carpeta y el archivo</li>
          </ol>

          <InfoBox type="warning" title="Funciona también para rutas más profundas:">
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">customers/[id]/edit/page.tsx</code> — VS Code crea todas las carpetas intermedias automáticamente.
          </InfoBox>

          <InfoBox type="tip" title="Pro tip:">
            Usa la carpeta <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">(grupo)</code> con paréntesis para organizar rutas sin afectar la URL. Ejemplo: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/(auth)/login/page.tsx</code> sigue siendo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/login</code> pero está organizado bajo {'"auth"'}.
          </InfoBox>
        </div>

        {/* SECTION - LAYOUTS */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🎨 Layouts en Rutas Anidadas</h2>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Concepto:</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            En Next.js, cada carpeta de ruta puede tener su propio archivo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">layout.tsx</code>. Este layout se aplicará a todos los componentes dentro de esa carpeta y sus subcarpetas.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Estructura de ejemplo:</h3>
          <CodeBlock>{`app/
├── layout.tsx           (Layout raíz - se aplica a toda la app)
├── page.tsx            (Página principal)
└── dashboard/
    ├── layout.tsx      (Layout del dashboard - se aplica solo a rutas dentro de /dashboard)
    ├── page.tsx        (Página del dashboard)
    ├── invoices/
    │   ├── page.tsx    (Usa el layout de /dashboard)
    │   └── [id]/
    │       └── page.tsx (Usa el layout de /dashboard)
    └── customers/
        └── page.tsx    (Usa el layout de /dashboard)`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">✅ ¿Cómo funciona?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            El layout de una ruta se aplica a <strong>todas las subrutas</strong> dentro de esa carpeta:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>El <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">layout.tsx</code> envuelve el contenido de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">page.tsx</code></li>
            <li>Los layouts se <strong>anidan</strong> según la estructura de carpetas</li>
            <li>Cada layout puede tener su propio diseño, estilos y componentes</li>
            <li>La URL no se ve afectada por los layouts</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Ejemplo práctico — Dashboard con sidebar:</h3>
          <CodeBlock language="tsx">{`// app/dashboard/layout.tsx
import SideNav from '@/app/ui/dashboard/sidenav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <div className="w-64">
        <SideNav />
      </div>
      <div className="grow">
        {/* Aquí van todas las páginas dentro de /dashboard */}
        {children}
      </div>
    </div>
  );
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📊 Jerarquía de layouts:</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Cuando accedes a <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard/invoices</code>:
          </p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Se renderiza el <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">layout.tsx</code> raíz (de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/</code>)</li>
            <li>Dentro de él, se renderiza el <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">layout.tsx</code> del dashboard (de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/dashboard/</code>)</li>
            <li>Dentro de ese, se renderiza el <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">page.tsx</code> de invoices</li>
          </ol>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">💡 Casos de uso:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Dashboard:</strong> Sidebar + contenido principal</li>
            <li><strong>Blog:</strong> Barra lateral con categorías + artículos</li>
            <li><strong>Autenticación:</strong> Layout especial solo para rutas protegidas</li>
            <li><strong>Admin Panel:</strong> Layout diferente al sitio público</li>
          </ul>

          <InfoBox type="tip" title="Pro tip:">
            Los layouts son muy útiles para mantener UI consistente en un grupo de rutas, como un sidebar que debe aparecer en todas las páginas del dashboard, pero no en otras secciones.
          </InfoBox>
        </div>

      </section>
    </div>
  );
}
