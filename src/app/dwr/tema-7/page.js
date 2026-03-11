import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";
import TailwindGuidePlayground from "@/components/playgrounds/TailwindGuidePlayground";
import TailwindLandingShowcase from "@/components/playgrounds/TailwindLandingShowcase";

export const metadata = { title: "Tema 7 — Tailwind CSS" };

export default function Tema7Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 7 — Tailwind CSS</h1>
      <p className="text-text-muted mb-8 text-sm">
        Framework utility-first: clases utilitarias directamente en el HTML, sin escribir CSS personalizado.
      </p>

      {/* ═══ GUÍA COMPLETA ═══ */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 text-primary-light">
          🧪 Guía completa de Tailwind CSS
        </h2>
        <p className="text-sm text-text-muted mb-4">
          Conceptos clave, ventajas, escala de espaciado, paleta de colores, breakpoints, ejemplos prácticos
          y variants interactivos (hover, focus, active, disabled, responsive).
        </p>
        <TailwindGuidePlayground />
      </section>

      {/* ═══ DIRECTIVAS ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Directivas de Tailwind</h2>

        {/* @apply */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-primary-light mb-2">@apply — Reutilizar utilidades</h3>
          <p className="text-sm text-text-muted mb-3">
            Cuando repites las mismas clases en muchos lugares, las agrupas en una regla CSS reutilizable:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
              <p className="text-xs font-bold text-red-400 mb-2">❌ Sin @apply (repetición)</p>
              <CodeBlock language="html">{`<button class="px-4 py-2 rounded-lg
       bg-indigo-600 text-white font-semibold">
  Click 1
</button>
<button class="px-4 py-2 rounded-lg
       bg-indigo-600 text-white font-semibold">
  Click 2
</button>`}</CodeBlock>
            </div>
            <div className="rounded-lg border border-accent/20 bg-accent/5 p-3">
              <p className="text-xs font-bold text-accent-light mb-2">✅ Con @apply (limpio)</p>
              <CodeBlock language="css">{`@layer components {
  .btn-primary {
    @apply px-4 py-2 rounded-lg
           bg-indigo-600 text-white
           font-semibold;
  }
}`}</CodeBlock>
              <CodeBlock language="html">{`<button class="btn-primary">Click 1</button>
<button class="btn-primary">Click 2</button>`}</CodeBlock>
            </div>
          </div>
          <InfoBox type="info" className="mt-3">
            <strong>@apply</strong> = &quot;Crea una clase CSS usando utilidades de Tailwind&quot;
          </InfoBox>
        </div>

        {/* @layer */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-primary-light mb-2">@layer — Organizar estilos</h3>
          <p className="text-sm text-text-muted mb-3">
            Organiza tus estilos en tres capas con diferente prioridad:
          </p>
          <div className="grid sm:grid-cols-3 gap-3 mb-3">
            <div className="rounded-lg bg-indigo-500/10 border border-indigo-500/20 p-3 text-center">
              <code className="font-mono font-bold text-indigo-400">base</code>
              <p className="text-xs text-text-muted mt-1">Estilos para h1, p, body</p>
            </div>
            <div className="rounded-lg bg-purple-500/10 border border-purple-500/20 p-3 text-center">
              <code className="font-mono font-bold text-purple-400">components</code>
              <p className="text-xs text-text-muted mt-1">Botones, cards, badges</p>
            </div>
            <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/20 p-3 text-center">
              <code className="font-mono font-bold text-cyan-400">utilities</code>
              <p className="text-xs text-text-muted mt-1">p-4, text-lg, flex-center</p>
            </div>
          </div>
          <CodeBlock language="css">{`@layer base {
  h1 { @apply text-4xl font-bold mb-4; }
  p  { @apply text-base leading-relaxed; }
}

@layer components {
  .btn  { @apply px-4 py-2 rounded-lg; }
  .card { @apply border rounded-xl p-6; }
}

@layer utilities {
  .flex-center { @apply flex items-center justify-center; }
}`}</CodeBlock>
        </div>

        {/* @tailwind */}
        <div>
          <h3 className="text-sm font-semibold text-primary-light mb-2">@tailwind — Inyectar estilos</h3>
          <p className="text-sm text-text-muted mb-3">
            Le dice a tu archivo CSS dónde insertar todos los estilos de Tailwind. Va al inicio de tu CSS:
          </p>
          <CodeBlock language="css">{`/* En tu archivo input.css */
@tailwind base;        /* Estilos base */
@tailwind components;  /* Componentes */
@tailwind utilities;   /* Utilidades (lo más grande) */`}</CodeBlock>
          <InfoBox type="warning" className="mt-3">
            Usar <code className="text-accent-light">@apply</code> con moderación. La filosofía de Tailwind es
            utilizar las clases directamente en el HTML.
          </InfoBox>
        </div>
      </section>

      {/* ═══ LANDING PAGE SHOWCASE ═══ */}
      <section>
        <h2 className="text-xl font-semibold mb-2 text-primary-light">
          🧪 Landing Page con Tailwind
        </h2>
        <p className="text-sm text-text-muted mb-4">
          Página completa con navbar, hero, features, pricing, FAQ y footer — todo con clases utilitarias.
          Cada sección muestra el resultado visual junto al código Tailwind correspondiente.
        </p>
        <TailwindLandingShowcase />
      </section>
    </div>
  );
}
