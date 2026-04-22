import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Code Splitting — Next.js" };

export default function CodeSplittingPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">📦 9. Code Splitting</h1>

      <section className="space-y-6">

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">¿Qué es Code Splitting?</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Code Splitting es una técnica en la que el código de tu aplicación se divide en múltiples archivos más pequeños (chunks), en lugar de enviar todo el código en un único archivo grande. Cada chunk se carga solo cuando es necesario.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🎯 ¿Por qué es importante?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Si toda tu aplicación estuviera en un único archivo JavaScript gigante:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Descarga lenta:</strong> El navegador tendría que descargar TODO el código, incluso las partes que no necesita</li>
            <li><strong>Peor rendimiento:</strong> Cuanto más código, más tiempo para procesar y renderizar</li>
            <li><strong>Mayor consumo de datos:</strong> Los usuarios descargan código innecesario</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">✅ Beneficios del Code Splitting:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted">
            <li><strong>Descarga inicial más pequeña:</strong> Solo se descarga el código necesario para la página actual</li>
            <li><strong>Carga más rápida:</strong> Menos código = carga más rápida</li>
            <li><strong>Mejor rendimiento:</strong> El navegador puede procesar el código más rápido</li>
            <li><strong>Menor uso de datos:</strong> Los usuarios solo descargan lo que necesitan</li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🔧 Cómo Next.js lo hace automáticamente</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Next.js ya hace Code Splitting automáticamente:
          </p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Por ruta:</strong> Cada página (ej: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard</code>, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard/invoices</code>) es un chunk separado</li>
            <li><strong>Por componente:</strong> Los componentes se pueden dividir en chunks más pequeños</li>
            <li><strong>Lazy Loading:</strong> Los componentes se cargan solo cuando se necesitan</li>
          </ol>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Ejemplo práctico:</h3>
          <CodeBlock>{`// Sin Code Splitting (todo en un archivo):
// bundle.js (500KB)
  - Código de /dashboard
  - Código de /dashboard/invoices
  - Código de /dashboard/customers
  - Componentes del dashboard
  - Utilidades
  - Librerías externas
  
// Con Code Splitting (varios archivos):
// main.js (50KB) - código común de todas las páginas
// dashboard.js (80KB) - código específico de /dashboard
// invoices.js (90KB) - código específico de /dashboard/invoices
// customers.js (85KB) - código específico de /dashboard/customers`}</CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">📊 Cómo funciona la carga</h2>
          <CodeBlock>{`Usuario accede a /dashboard
        ↓
Se descarga main.js + dashboard.js
        ↓
Usuario navega a /dashboard/invoices
        ↓
Se descarga invoices.js (el resto ya estaba cargado)
        ↓
Usuario navega a /dashboard/customers
        ↓
Se descarga customers.js`}</CodeBlock>

          <InfoBox type="tip" title="Ventaja de Next.js:">
            La navegación entre rutas usa Client-side Navigation (que vimos antes), por lo que los chunks se cargan de forma inteligente sin recargar la página completa.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">💡 En nuestro proyecto:</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Cuando usamos <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Link>"}</code> para navegar entre <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard</code>, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard/invoices</code> y <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/dashboard/customers</code>, Next.js automáticamente:
          </p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-text-muted">
            <li>Descarga solo el código necesario para esa página</li>
            <li>Precarga el código de las páginas relacionadas (al hacer hover en un link)</li>
            <li>Renderiza la página sin recargar completamente</li>
          </ol>
        </div>

      </section>
    </div>
  );
}
