import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";
import FlexContainerPlayground from "@/components/playgrounds/FlexContainerPlayground";
import FlexItemPlayground from "@/components/playgrounds/FlexItemPlayground";
import FlexboxExercises from "@/components/playgrounds/FlexboxExercises";

export const metadata = { title: "Tema 3 — Flexbox" };

export default function Tema3Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 3 — Flexbox</h1>
      <p className="text-text-muted mb-8 text-sm">
        Layouts flexibles uni-dimensionales: propiedades del contenedor y de los ítems, ejercicios interactivos y patrones comunes.
      </p>

      {/* ═══ ANTES DE FLEXBOX ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Antes de Flexbox</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-4">
          Antes de flexbox se usaban <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">float</code>,
          <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded ml-1">display: inline-block</code> o tablas
          para organizar elementos en fila. Estos métodos eran frágiles e impredecibles.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="rounded-lg bg-surface p-4 border-2 border-red-500/30">
            <h3 className="text-sm font-bold text-red-400 mb-2">float: left</h3>
            <p className="text-xs text-text-muted">Requiere clearfix, problemas de colapso de contenedor.</p>
            <CodeBlock language="css">{`.col { float: left; width: 33.33%; }\n.row::after { content: ""; display: table; clear: both; }`}</CodeBlock>
          </div>
          <div className="rounded-lg bg-surface p-4 border-2 border-amber-500/30">
            <h3 className="text-sm font-bold text-amber-400 mb-2">inline-block</h3>
            <p className="text-xs text-text-muted">Espacios fantasma entre elementos por saltos de línea en HTML.</p>
            <CodeBlock language="css">{`.col { display: inline-block; width: 33%; }\n/* Espacio no deseado entre bloques */`}</CodeBlock>
          </div>
          <div className="rounded-lg bg-surface p-4 border-2 border-green-500/30">
            <h3 className="text-sm font-bold text-green-400 mb-2">✅ Flexbox</h3>
            <p className="text-xs text-text-muted">Simple, predecible, alineación perfecta.</p>
            <CodeBlock language="css">{`.row { display: flex; gap: 1rem; }\n.col { flex: 1; }`}</CodeBlock>
          </div>
        </div>
      </section>

      {/* ═══ PROPIEDADES DEL CONTENEDOR (interactivo) ═══ */}
      <section className="mb-10">
        <FlexContainerPlayground />
      </section>

      {/* ═══ PROPIEDADES DE LOS ITEMS (interactivo) ═══ */}
      <section className="mb-10">
        <FlexItemPlayground />
      </section>

      {/* ═══ EJERCICIOS FLEXBOX (CSS editor) ═══ */}
      <section className="mb-10">
        <FlexboxExercises />
      </section>

      {/* ═══ FLEXBOX VS MEDIA QUERIES ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Flexbox wrap vs Media Queries</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-4">
          <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">flex-wrap: wrap</code> permite un responsive
          &quot;natural&quot; sin media queries. Los items saltan de fila cuando no caben. Las media queries dan más control explícito.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-accent-light mb-2">Responsive con flex-wrap</h3>
            <CodeBlock language="css">{`.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.cards > * {\n  flex: 1 1 300px; /* Mín 300px, crece */\n}`}</CodeBlock>
            <p className="text-xs text-text-muted mt-2">✅ Sin media queries. Los items se adaptan solos.</p>
          </div>
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-primary-light mb-2">Responsive con media queries</h3>
            <CodeBlock language="css">{`.cards {\n  display: flex;\n  flex-direction: column;\n}\n@media (min-width: 768px) {\n  .cards { flex-direction: row; }\n}`}</CodeBlock>
            <p className="text-xs text-text-muted mt-2">✅ Control preciso sobre cada breakpoint.</p>
          </div>
        </div>

        <InfoBox type="tip" title="¿Cuándo usar cada uno?">
          Usa <code className="text-accent-light">flex-wrap</code> cuando los items son homogéneos (cards). Usa media queries cuando necesitas cambios estructurales grandes (sidebar a columna).
        </InfoBox>
      </section>

      {/* ═══ PATRONES COMUNES ═══ */}
      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Patrones comunes con Flexbox</h2>

        <div className="space-y-6">
          {/* Centering */}
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-accent-light mb-2">Centrar vertical y horizontalmente</h3>
            <div className="flex items-center justify-center h-24 rounded-lg border-2 border-dashed border-primary/30 bg-card mb-2">
              <div className="bg-blue-500 text-white px-4 py-2 rounded font-bold text-sm">Centrado</div>
            </div>
            <CodeBlock language="css">{`.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}`}</CodeBlock>
          </div>

          {/* Navbar */}
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-accent-light mb-2">Navbar con espacio entre logo y menú</h3>
            <div className="flex items-center justify-between h-12 rounded-lg border-2 border-dashed border-primary/30 bg-card px-4 mb-2">
              <div className="bg-emerald-500 text-white px-3 py-1 rounded font-bold text-xs">Logo</div>
              <div className="flex gap-2">
                <div className="bg-purple-500 text-white px-2 py-1 rounded text-xs">Home</div>
                <div className="bg-purple-500 text-white px-2 py-1 rounded text-xs">About</div>
                <div className="bg-purple-500 text-white px-2 py-1 rounded text-xs">Contact</div>
              </div>
            </div>
            <CodeBlock language="css">{`nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}`}</CodeBlock>
          </div>

          {/* Equal height cards */}
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-accent-light mb-2">Cards de igual altura</h3>
            <div className="flex gap-3 mb-2">
              {["Texto corto", "Texto más largo que ocupa varias líneas para ver la diferencia", "Medio"].map((t, i) => (
                <div key={i} className="flex-1 bg-card rounded-lg border border-border p-3 flex flex-col">
                  <div className={`h-16 rounded mb-2 ${["bg-blue-500", "bg-emerald-500", "bg-amber-500"][i]}`}></div>
                  <p className="text-xs text-text-muted flex-1">{t}</p>
                  <button className="mt-2 text-xs bg-primary text-white px-2 py-1 rounded">Acción</button>
                </div>
              ))}
            </div>
            <CodeBlock language="css">{`.cards { display: flex; gap: 1rem; }\n.card { flex: 1; display: flex; flex-direction: column; }\n.card__body { flex: 1; } /* Se estira para igualar alturas */`}</CodeBlock>
          </div>

          {/* Footer stick to bottom */}
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-accent-light mb-2">Footer pegado abajo (sticky footer)</h3>
            <CodeBlock language="css">{`body {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}\nmain {\n  flex: 1; /* Ocupa todo el espacio sobrante */\n}\nfooter {\n  /* Se queda abajo automáticamente */\n}`}</CodeBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
