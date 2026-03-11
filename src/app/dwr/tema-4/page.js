import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";
import GridPlayground from "@/components/playgrounds/GridPlayground";

export const metadata = { title: "Tema 4 — CSS Grid" };

export default function Tema4Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 4 — CSS Grid</h1>
      <p className="text-text-muted mb-8 text-sm">
        Layouts bidimensionales: template areas, auto-fill/fit, posicionamiento y comparativa con Flexbox.
      </p>

      {/* ═══ INTRO ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">¿Qué es CSS Grid?</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-4">
          CSS Grid es un sistema de layout <strong>bidimensional</strong> que permite controlar
          filas y columnas a la vez. A diferencia de Flexbox (1 dimensión), Grid es ideal para
          layouts de página completa.
        </p>
        <CodeBlock language="css">{`.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 1rem;
}

/* Con minmax para responsive */
.grid-container {
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}`}</CodeBlock>
        <InfoBox type="info" className="mt-3">
          <code className="text-accent-light">fr</code> (fracción) reparte el espacio proporcionalmente.
          <code className="text-accent-light ml-1">1fr 2fr</code> hace la segunda columna el doble de ancha.
        </InfoBox>
      </section>

      {/* ═══ PLAYGROUND INTERACTIVO ═══ */}
      <section className="mb-10">
        <GridPlayground />
      </section>

      {/* ═══ EJEMPLO REAL: WEB CON GRID ═══ */}
      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Ejemplo real: Layout completo con Grid</h2>
        <p className="text-sm text-text-muted mb-4">
          Una página web completa con header, sidebar, contenido principal y footer usando CSS Grid.
        </p>

        {/* Visual example */}
        <div className="rounded-lg bg-surface p-4 border border-border mb-4">
          <div style={{
            display: "grid",
            gridTemplateAreas: '"header header header" "sidebar content content" "footer footer footer"',
            gridTemplateColumns: "150px 1fr 1fr",
            gridTemplateRows: "auto 200px auto",
            gap: "8px",
          }}>
            <div style={{ gridArea: "header" }} className="bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold p-3 text-sm">Header</div>
            <div style={{ gridArea: "sidebar" }} className="bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold p-3 text-sm">Sidebar</div>
            <div style={{ gridArea: "content" }} className="bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold p-3 text-sm">Contenido principal</div>
            <div style={{ gridArea: "footer" }} className="bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold p-3 text-sm">Footer</div>
          </div>
        </div>

        <CodeBlock language="css">{`.page {
  display: grid;
  grid-template-areas:
    "header  header  header"
    "sidebar content content"
    "footer  footer  footer";
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.content { grid-area: content; }
.footer  { grid-area: footer; }

/* Responsive: en móvil todo apilado */
@media (max-width: 768px) {
  .page {
    grid-template-areas:
      "header"
      "content"
      "footer";
    grid-template-columns: 1fr;
  }
  .sidebar { display: none; }
}`}</CodeBlock>
      </section>
    </div>
  );
}
