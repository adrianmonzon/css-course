import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Estilos en Next.js — desarrolloFront" };

export default function EstilosPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Estilos en Next.js</h1>

      <section className="space-y-6">

        {/* SECTION 1 */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">1. Importación de estilos globales en layout.tsx</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Ubicación:</strong> <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/layout.tsx</code>
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Comentario original:</h3>
          <CodeBlock>{`// Hay que importar siempre los estilos que vienen ya predefinidos para que se apliquen al archivo que queramos y empiece a coger forma`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Explicación:</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            En Next.js, los estilos CSS globales deben importarse en el <strong>Layout raíz</strong> (<code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/layout.tsx</code>), no en componentes individuales.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">❓ ¿Por qué funciona así?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Next.js utiliza un modelo de <strong>estilos globales centralizados</strong>:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li>Los estilos se importan en el lugar más alto de la jerarquía de componentes</li>
            <li>El <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">layout.tsx</code> actúa como el contenedor raíz de toda la aplicación</li>
            <li>Todos los componentes heredan estos estilos</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">⚠️ Consecuencia:</h3>
          <p className="text-sm text-text-muted leading-relaxed">
            Si importas CSS global en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">page.tsx</code> o en otros componentes, causará un error de build porque Next.js no permite importar CSS global desde múltiples lugares (podría haber conflictos).
          </p>
        </div>

        {/* SECTION 2 */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">2. Por qué los estilos globales solo aplican al Layout</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Ubicación:</strong> <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/ui/global.css</code>
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Comentario original:</h3>
          <CodeBlock>{`/* Aquí podemos añadir estilos que apliquen a toda la página. Explica por qué solo aplica al layout y por qué si lo importo en el page.tsx no se aplica el estilo */`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">✅ ¿Por qué aplica en el Layout?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            El <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">layout.tsx</code> es el componente <strong>raíz</strong> que envuelve todo:
          </p>
          <CodeBlock language="tsx">{`export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Aquí va el children (page.tsx, otros componentes, etc.) */}
        {children}
      </body>
    </html>
  );
}`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Los estilos importados aquí se aplican a <strong>todo el HTML</strong> que renderiza, incluyendo los <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">children</code>.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">✅ ¿Puedo importar CSS global en page.tsx?</h3>
          <InfoBox type="tip" title="Sí, es posible.">
            A diferencia de lo que se creía anteriormente, Next.js <strong>permite</strong> importar CSS global en componentes como <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">page.tsx</code>, especialmente en versiones recientes.
            Esto funciona porque <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">page.tsx</code> sigue siendo parte del árbol de componentes que se renderiza, aunque es recomendable centralizarlo en el Layout para mejor organización.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🎯 Solución: Cómo aplicar estilos específicos a page.tsx</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-2">
            Si quieres estilos específicos para <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">page.tsx</code>, tienes varias opciones:
          </p>

          <h4 className="font-semibold text-sm mb-1 text-text">1. CSS Modules (estilos locales):</h4>
          <CodeBlock language="tsx">{`import styles from "./page.module.css";

export default function Page() {
  return <h1 className={styles.title}>Home</h1>;
}`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text">2. Tailwind CSS (con clases de utilidad):</h4>
          <CodeBlock language="tsx">{`export default function Page() {
  return <h1 className="text-2xl font-bold">Home</h1>;
}`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text">3. Estilos inline:</h4>
          <CodeBlock language="tsx">{`export default function Page() {
  return <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Home</h1>;
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📊 Jerarquía de estilos en Next.js:</h3>
          <CodeBlock>{`app/layout.tsx
    └── import './ui/global.css'  ✅ CSS Global (aplica a todo)

    └── app/page.tsx
         └── import './page.module.css'  ✅ CSS Local (solo para page)
         └── className="tailwind-class"  ✅ Tailwind (solo para página)
         └── style={{...}}               ✅ Inline (solo para página)`}</CodeBlock>
        </div>

        {/* SECTION 3 */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">3. CSS Modules: Estilos Locales para Componentes</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Ubicación:</strong> <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/page.module.css</code> y <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/page.tsx</code>
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Qué son los CSS Modules?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Los CSS Modules son archivos CSS que se importan como objetos JavaScript en componentes React. Cada clase CSS se convierte en una propiedad del objeto, garantizando que los estilos sean <strong>locales al componente</strong> (no globales).
          </p>
          <InfoBox type="info" title="Ventaja principal:">
            Los nombres de clase se {'"scopean"'} automáticamente, evitando conflictos de nombres entre componentes.
          </InfoBox>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📝 Implementación práctica en la home</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">1. Crear archivo page.module.css:</h4>
          <CodeBlock language="css">{`.homeContainer {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 1.5rem;
}

.headerBox {
  display: flex;
  height: 5rem;
  align-items: flex-end;
  border-radius: 0.5rem;
  background-color: #3b82f6;
  padding: 1rem;
  margin-bottom: 1.5rem;
}

@media (min-width: 768px) {
  .headerBox {
    height: 13rem;
  }
}

.leftSection {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.5rem;
  border-radius: 0.5rem;
  background-color: #f3f4f6;
  padding: 2.5rem 1.5rem;
}

.welcomeText {
  font-size: 1.25rem;
  color: #1f2937;
}

.welcomeLink {
  color: #3b82f6;
  text-decoration: none;
  font-weight: 500;
}

.loginButton {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  border-radius: 0.5rem;
  background-color: #3b82f6;
  padding: 0.75rem 1.5rem;
  color: white;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.loginButton:hover {
  background-color: #60a5fa;
}`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text">2. Importar en page.tsx:</h4>
          <CodeBlock language="tsx">{`import styles from './page.module.css';

export default function Page() {
  return (
    <main className={styles.homeContainer}>
      <div className={styles.headerBox}>
        {/* Contenido */}
      </div>
      <div className={styles.contentWrapper}>
        <div className={styles.leftSection}>
          <p className={styles.welcomeText}>
            Bienvenido
          </p>
          <a className={styles.welcomeLink}>Link</a>
          <button className={styles.loginButton}>
            Log in
          </button>
        </div>
      </div>
    </main>
  );
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🔍 ¿Cómo funciona bajo el capó?</h3>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Cuando compilas el proyecto, Next.js transforma el CSS Module:
          </p>
          <CodeBlock>{`// Lo que defines en page.module.css:
.homeContainer { ... }
.headerBox { ... }

// Se convierte en:
// styles.homeContainer = "page_homeContainer__abc123"
// styles.headerBox = "page_headerBox__def456"

// En el HTML final:
<main className="page_homeContainer__abc123">
</main>`}</CodeBlock>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Los nombres de clase se hacen <strong>únicos globalmente</strong> con un hash automático, garantizando que no haya conflictos incluso si otro componente usa <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.homeContainer</code>.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">⚖️ CSS Modules vs Tailwind vs CSS Global</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Método</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Ámbito</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">Caso de uso</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">CSS Global</td><td className="p-3">🌍 Global (toda la app)</td><td className="p-3">Reset, variables, tipografía base</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">CSS Modules</td><td className="p-3">🏠 Local (componente)</td><td className="p-3">Estilos complejos específicos</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Tailwind CSS</td><td className="p-3">✨ Clases de utilidad</td><td className="p-3">Estilos rápidos y componentes simples</td></tr>
                <tr><td className="p-3 font-medium">Inline styles</td><td className="p-3">🎯 Específico</td><td className="p-3">Estilos dinámicos basados en datos</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold mb-2 text-primary-light mt-4">✅ Ventajas de CSS Modules</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong>Sin conflictos de nombres:</strong> No importa si otros componentes usan las mismas clases</li>
            <li><strong>Fácil de mantener:</strong> Los estilos viajan con el componente</li>
            <li><strong>Seguridad de tipos:</strong> Si borras una clase, el IDE lo detecta</li>
            <li><strong>Mejor rendimiento:</strong> Solo carga los estilos necesarios para cada página</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">❌ Consideraciones</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted">
            <li>No puedes usar pseudoelementos globales (necesitan CSS global)</li>
            <li>Requiere más código que Tailwind para estilos simples</li>
            <li>Menor reutilización de estilos entre componentes</li>
          </ul>
        </div>

        {/* SECTION 4 */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">4. Implementación de Google Fonts: Montserrat</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Archivos modificados:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/ui/fonts.ts</code> — Configuración de fuentes</li>
            <li><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/layout.tsx</code> — Importación y uso</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">Cómo se implementó:</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">1. Crear app/ui/fonts.ts:</h4>
          <CodeBlock language="ts">{`import { Montserrat } from 'next/font/google';

export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
});`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text">2. Importar en app/layout.tsx:</h4>
          <CodeBlock language="tsx">{`import { montserrat } from './ui/fonts';

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.className}>
      <body>{children}</body>
    </html>
  );
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">¿Qué hace cada parte?</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"import { Montserrat } from 'next/font/google'"}</code></strong> — Trae la fuente desde Google Fonts</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"weight: ['400', '500', '600', '700', '800']"}</code></strong> — Especifica qué pesos (grosores) descargar</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"subsets: ['latin']"}</code></strong> — Optimiza descargando solo caracteres latinos</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"className={montserrat.className}"}</code></strong> — Aplica la fuente a todo el HTML</li>
          </ul>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🔍 Autocomplete para localizar fuentes</h3>
          <InfoBox type="info" title="¿Sabías que hay autocomplete?">
            Cuando importas desde <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">next/font/google</code>, tu editor (VS Code) tiene soporte para autocomplete. Simplemente escribe parte del nombre de la fuente deseada y el IDE te mostrará una lista de opciones disponibles en Google Fonts. Esto hace muy fácil encontrar y seleccionar la fuente perfecta sin necesidad de consultar documentación externa.
          </InfoBox>

          <h4 className="font-semibold text-sm mb-1 text-text">Ejemplo de autocomplete:</h4>
          <CodeBlock>{`// Empieza a escribir:
import { /* Aquí sale autocomplete */

// Si escribes "Rob" verás:
// - Roboto
// - Roboto Condensed
// - Roboto Flex
// - Roboto Mono
// - Roboto Serif
// etc.`}</CodeBlock>

          <InfoBox type="tip">
            La fuente se descarga automáticamente desde <strong>Google Fonts</strong> y se sirve optimizada. No necesitas archivos locales ni visitar sitios externos para buscar fuentes.
          </InfoBox>
        </div>

      </section>
    </div>
  );
}
