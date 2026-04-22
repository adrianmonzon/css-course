import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Hooks — Next.js" };

export default function HooksPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">🎣 8. Hooks</h1>

      <section className="space-y-6">

        {/* usePathname */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">usePathname</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">usePathname</code> es un Hook de Next.js que devuelve la ruta actual (pathname) de la página en la que te encuentras.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">❓ ¿Qué es el pathname?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            El pathname es la parte de la URL que viene después del dominio. Por ejemplo:
          </p>
          <CodeBlock>{`https://ejemplo.com/dashboard/invoices
                                 ↑
                           pathname
                          /dashboard/invoices`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">💡 Casos de uso:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Destacar el enlace activo en el navegador</li>
            <li>Mostrar/ocultar componentes según la ruta actual</li>
            <li>Aplicar estilos diferentes según dónde estés</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📦 ¿De dónde se importa?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Se importa desde <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"'next/navigation'"}</code>:
          </p>
          <CodeBlock language="tsx">{`import { usePathname } from 'next/navigation';`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📝 Ejemplo práctico:</h3>
          <CodeBlock language="tsx">{`import { usePathname } from 'next/navigation';

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav>
      <a 
        href="/dashboard" 
        className={pathname === '/dashboard' ? 'active' : ''}
      >
        Home
      </a>
      <a 
        href="/dashboard/invoices"
        className={pathname === '/dashboard/invoices' ? 'active' : ''}
      >
        Invoices
      </a>
    </nav>
  );
}`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed">
            <strong>Lo que ocurre:</strong> El link que coincida con la ruta actual recibirá la clase <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">active</code> para destacarse visualmente.
          </p>
        </div>

        {/* ERROR use client */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">⚠️ Error: {'"This React Hook only works in a Client Component"'}</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Cuando usas <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">usePathname</code> en un componente, probablemente recibirás este error:
          </p>
          <InfoBox type="warning" title="Error:">
            {"You're importing a component that needs"} <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">usePathname</code>. This React Hook only works in a Client Component. To fix, mark the file (or its parent) with the <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{'"use client"'}</code> directive.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">❓ ¿Por qué sucede?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            En Next.js 13+, por defecto todos los componentes son <strong>Server Components</strong> (se ejecutan en el servidor). Los Hooks como <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">usePathname</code> necesitan acceso al navegador del cliente para funcionar, por lo que solo pueden usarse en <strong>Client Components</strong> (se ejecutan en el navegador).
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🖥️ ¿Qué significa {'"ejecutarse en el servidor"'}?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Cuando un componente se ejecuta en el servidor, significa que:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>El código corre en el servidor:</strong> Toda la lógica del componente se ejecuta en el servidor web (en donde está alojada tu app), NO en el navegador del usuario</li>
            <li><strong>Se convierte a HTML:</strong> El componente React se procesa/renderiza y se convierte en HTML puro</li>
            <li><strong>Se envía al navegador:</strong> El HTML resultante se envía al navegador del usuario</li>
            <li><strong>No interactúa con el cliente:</strong> El componente no tiene acceso a información del navegador (como la URL actual, clicks, etc.)</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Flujo de un Server Component:</h3>
          <CodeBlock>{`Usuario hace request
        ↓
Servidor ejecuta el componente React
        ↓
Servidor genera HTML
        ↓
HTML se envía al navegador
        ↓
Usuario ve la página renderizada`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Flujo de un Client Component:</h3>
          <CodeBlock>{`Usuario hace request
        ↓
Servidor envía HTML + JavaScript
        ↓
Navegador descarga el JavaScript
        ↓
JavaScript se ejecuta EN EL NAVEGADOR
        ↓
El componente se renderiza en el navegador
        ↓
Usuario interactúa con el componente (clicks, hover, etc.)
        ↓
JavaScript responde a las interacciones`}</CodeBlock>

          <InfoBox type="warning" title="Importante:">
            Los Hooks como <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">usePathname()</code> necesitan información del navegador (la URL actual, por ejemplo). Un Server Component no tiene acceso a esa información porque se ejecuta en el servidor, no en el navegador. Por eso necesitas marcar el componente como Client Component con <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"'use client'"}</code>.
          </InfoBox>
        </div>

        {/* SOLUCIÓN */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">✅ La solución: {'"use client"'}</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Debes marcar el archivo con la directiva <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{'"use client"'}</code> al inicio del archivo. Esto le indica a Next.js que este componente debe renderizarse en el cliente:
          </p>
          <CodeBlock language="tsx">{`'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserGroupIcon, HomeIcon } from '@heroicons/react/24/outline';

export default function NavLinks() {
  const pathname = usePathname();
  // ... resto del código
}`}</CodeBlock>
        </div>

        {/* SERVER VS CLIENT */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">📌 Server Components vs Client Components</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Característica</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Server Component</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Client Component</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">Renderiza en</td><td className="p-3">Servidor</td><td className="p-3">Navegador del cliente</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Hooks (useState, useEffect, usePathname)</td><td className="p-3">❌ No permitidos</td><td className="p-3">✅ Permitidos</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Acceso a datos privados</td><td className="p-3">✅ Seguro</td><td className="p-3">❌ Expuesto al cliente</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Tamaño del bundle</td><td className="p-3">✅ Más pequeño</td><td className="p-3">❌ Más grande</td></tr>
                <tr><td className="p-3 font-medium">Directiva necesaria</td><td className="p-3">Ninguna (por defecto)</td><td className="p-3">{"'use client'"} al inicio</td></tr>
              </tbody>
            </table>
          </div>

          <InfoBox type="tip" title="Consejo:">
            Usa Server Components siempre que sea posible (son más eficientes). Solo usa Client Components cuando necesites Hooks o interactividad del lado del cliente.
          </InfoBox>
        </div>

        {/* VISUALIZACIÓN */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🎨 Visualización del usePathname en acción</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-4">
            Cuando navegas por el dashboard, el elemento del menú que corresponde a la ruta actual se destaca automáticamente:
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-lg bg-surface p-4">
              <h4 className="text-xs font-semibold uppercase text-text-muted mb-3">Menú sin usar usePathname (todos iguales):</h4>
              <div className="space-y-2">
                <div className="px-3 py-2 bg-surface-lighter rounded-md text-sm text-text-muted">🏠 Home</div>
                <div className="px-3 py-2 bg-surface-lighter rounded-md text-sm text-text-muted">📄 Invoices</div>
                <div className="px-3 py-2 bg-surface-lighter rounded-md text-sm text-text-muted">👥 Customers</div>
              </div>
            </div>

            <div className="rounded-lg bg-surface p-4">
              <h4 className="text-xs font-semibold uppercase text-accent-light mb-3">✅ Menú con usePathname (destacado activo):</h4>
              <div className="space-y-2">
                <div className="px-3 py-2 bg-primary rounded-md text-sm text-white font-medium">🏠 Home</div>
                <div className="px-3 py-2 bg-surface-lighter rounded-md text-sm text-text-muted">📄 Invoices</div>
                <div className="px-3 py-2 bg-surface-lighter rounded-md text-sm text-text-muted">👥 Customers</div>
              </div>
              <p className="mt-3 text-xs text-text-muted">← El elemento activo se destaca en azul</p>
            </div>
          </div>

          <p className="text-sm text-text-muted leading-relaxed mt-4">
            <strong>¿Cómo funciona?</strong> El Hook <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">usePathname()</code> obtiene la URL actual del navegador (ej: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard</code>), y cuando coincide con el <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">href</code> de un link, ese link recibe estilos especiales para destacarse.
          </p>
        </div>

      </section>
    </div>
  );
}
