import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Navegación — Next.js" };

export default function NavegacionPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">7. Navegación por la Web</h1>

      <section className="space-y-6">

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">⚠️ El problema actual</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Hasta ahora, cada vez que navegamos a una nueva página (por ejemplo, haciendo clic en un enlace), <strong>la página completa se recarga</strong>. Esto sucede porque estamos usando etiquetas HTML tradicionales <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<a>"}</code> que causan una recarga completa del servidor.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Qué pasa cuando navegas con un {"<a>"} tradicional?</h3>
          <CodeBlock language="tsx">{`<a href="/dashboard/invoices">Ver Facturas</a>

// El navegador:
// 1. Envía una solicitud HTTP al servidor
// 2. El servidor renderiza la página completa
// 3. El navegador descarga todo (HTML, CSS, JavaScript)
// 4. La página se recarga completamente ⟷️ Parpadeo, pérdida de scroll, etc.`}</CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">💡 La solución en Next.js: Componente Link</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Next.js proporciona el componente <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Link>"}</code> que implementa <strong>navegación del lado del cliente (Client-side Navigation)</strong>:
          </p>
          <CodeBlock language="tsx">{`import Link from 'next/link';

export default function NavLinks() {
  return (
    <nav>
      <Link href="/dashboard/invoices">
        Ver Facturas
      </Link>
    </nav>
  );
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">✅ Beneficios de usar {"<Link>"}:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Sin recarga completa:</strong> Solo se actualiza el contenido que cambió</li>
            <li><strong>Más rápido:</strong> No descarga CSS/JavaScript innecesarios</li>
            <li><strong>Mejor UX:</strong> La página no parpadea, se conserva el scroll, animaciones suaves</li>
            <li><strong>Pre-fetching:</strong> Next.js precarga las páginas automáticamente</li>
            <li><strong>Preserva estado:</strong> Los componentes mantienen su estado durante la navegación</li>
          </ul>

          <InfoBox type="tip" title="Regla importante:">
            Siempre usa <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Link>"}</code> de Next.js en lugar de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<a>"}</code> para enlaces internos. Solo usa <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<a>"}</code> para enlaces externos.
          </InfoBox>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Comparativa</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Aspecto</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">{"<a>"} tradicional</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">{"<Link>"} de Next.js</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">Recarga de página</td><td className="p-3">✅ Sí, completa</td><td className="p-3">❌ No, solo contenido</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Velocidad</td><td className="p-3">❌ Lenta</td><td className="p-3">✅ Rápida</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Parpadeo</td><td className="p-3">✅ Sí</td><td className="p-3">❌ No</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Preserva estado</td><td className="p-3">❌ Se pierde</td><td className="p-3">✅ Se mantiene</td></tr>
                <tr><td className="p-3 font-medium">Pre-fetching</td><td className="p-3">❌ No</td><td className="p-3">✅ Automático</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🔧 Implementación en nuestro proyecto</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Se ha actualizado el componente <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">NavLinks</code> (<code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/ui/dashboard/nav-links.tsx</code>) para usar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Link>"}</code> de Next.js en lugar de etiquetas <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<a>"}</code> tradicionales.
          </p>

          <h4 className="font-semibold text-sm mb-1 text-text">Cambio realizado:</h4>
          <CodeBlock language="tsx">{`// ❌ Antes (etiquetas <a> - recargaban la página completa)
<a href={link.href}>
  {link.name}
</a>

// ✅ Ahora (componente Link de Next.js - navegación del lado del cliente)
import Link from 'next/link';

<Link href={link.href}>
  {link.name}
</Link>`}</CodeBlock>

          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Resultado:</strong> Cuando ahora haces clic en los enlaces del navegador (Home, Invoices, Customers), la página NO se recarga completamente. Solo el contenido relevante se actualiza, ofreciendo una experiencia más rápida y fluida.
          </p>

          <InfoBox type="warning" title="Nota:">
            El componente <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Link>"}</code> de Next.js es diferente al componente <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Link>"}</code> de React Router. Asegúrate de importarlo de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"'next/link'"}</code>.
          </InfoBox>
        </div>

      </section>
    </div>
  );
}
