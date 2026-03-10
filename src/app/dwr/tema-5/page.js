import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";
import BreakpointSimulator from "@/components/playgrounds/BreakpointSimulator";

export const metadata = { title: "Tema 5 — Grid + Responsive" };

export default function Tema5Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 5 — Grid + Responsive Layout</h1>
      <p className="text-text-muted mb-8 text-sm">
        Combinando CSS Grid con media queries para crear layouts que se adaptan a diferentes tamaños de pantalla.
      </p>

      {/* ═══ TEORÍA ═══ */}
      <section className="space-y-6 mb-10">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Grid responsive con media queries</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Combinamos las media queries del Tema 2 con CSS Grid para cambiar el número de columnas según el viewport.
          </p>
          <CodeBlock language="css">{`/* Mobile: 1 columna */
.grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }

/* Tablet: 2 columnas  */
@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop: 3 columnas */
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}`}</CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">auto-fill vs auto-fit</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Alternativa a media queries: el grid se adapta automáticamente.
          </p>
          <CodeBlock language="css">{`/* auto-fill: crea columnas vacías si sobra espacio */
grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));

/* auto-fit: los items se expanden para rellenar todo */
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));`}</CodeBlock>
          <InfoBox type="tip">
            <code className="text-accent-light">auto-fit</code> es mejor con pocos items.
            <code className="text-accent-light ml-1">auto-fill</code> reserva espacio para items futuros.
          </InfoBox>
        </div>
      </section>

      {/* ═══ SIMULADOR INTERACTIVO ═══ */}
      <section className="mb-10">
        <div className="rounded-xl border border-border bg-card p-5 mb-6">
          <h2 className="text-xl font-bold text-primary-light mb-2">
            Simulador de breakpoints
          </h2>
          <p className="text-sm text-text-muted">
            Arrastra el slider para simular diferentes anchos de viewport y observa
            cómo cambia el grid con y sin media queries.
          </p>
        </div>
        <BreakpointSimulator />
      </section>

      {/* ═══ PATRONES ═══ */}
      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Patrones responsive con Grid</h2>
        <div className="space-y-4">
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-accent-light mb-2">Card responsive con Grid</h3>
            <CodeBlock language="css">{`.card {\n  display: grid;\n  grid-template-rows: 200px 1fr auto;\n  border-radius: 12px;\n  overflow: hidden;\n}\n.card__image { width: 100%; height: 100%; object-fit: cover; }`}</CodeBlock>
          </div>
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-accent-light mb-2">Layout con sidebar responsive</h3>
            <CodeBlock language="css">{`/* Desktop: sidebar + content */\n.layout {\n  display: grid;\n  grid-template-columns: 250px 1fr;\n  gap: 2rem;\n}\n\n/* Mobile: stack */\n@media (max-width: 768px) {\n  .layout { grid-template-columns: 1fr; }\n}`}</CodeBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
