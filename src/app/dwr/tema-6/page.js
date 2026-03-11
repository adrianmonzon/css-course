import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";
import BootstrapGridPlayground from "@/components/playgrounds/BootstrapGridPlayground";
import BootstrapLandingPlayground from "@/components/playgrounds/BootstrapLandingPlayground";

export const metadata = { title: "Tema 6 — Bootstrap" };

export default function Tema6Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 6 — Bootstrap</h1>
      <p className="text-text-muted mb-8 text-sm">
        Framework CSS con un sistema de grid de 12 columnas, componentes predefinidos y utilidades responsive.
      </p>

      {/* ═══ SISTEMA 12 COLUMNAS ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Sistema de 12 columnas</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-3">
          Bootstrap divide cada fila en <strong className="text-primary-light">12 columnas</strong>. Las clases{" "}
          <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">col-*</code> definen cuántas ocupa cada elemento.
          La suma de columnas en una fila debe ser ≤ 12; si se supera, los elementos saltan a la siguiente fila.
        </p>

        {/* Visual 12-column ruler */}
        <div className="grid grid-cols-12 gap-1 mb-4">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="bg-primary/20 border border-primary/40 rounded text-center py-1 text-xs text-primary-light font-mono"
            >
              {i + 1}
            </div>
          ))}
        </div>

        <CodeBlock language="html">{`<div class="container">
  <div class="row">
    <div class="col-12 col-md-6 col-lg-4">
      <!-- 12 en móvil, 6 en tablet, 4 en desktop -->
    </div>
  </div>
</div>`}</CodeBlock>

        <div className="mt-5">
          <h3 className="text-sm font-semibold text-primary-light mb-3">Breakpoints de Bootstrap</h3>
          <div className="space-y-1.5">
            {[
              { prefix: "(default)", bp: "<576px", desc: "Extra small" },
              { prefix: "sm", bp: "≥576px", desc: "Small" },
              { prefix: "md", bp: "≥768px", desc: "Medium" },
              { prefix: "lg", bp: "≥992px", desc: "Large" },
              { prefix: "xl", bp: "≥1200px", desc: "Extra large" },
              { prefix: "xxl", bp: "≥1400px", desc: "Extra extra large" },
            ].map((b) => (
              <div key={b.prefix} className="flex items-center gap-3 text-sm">
                <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded font-mono w-20 text-center">
                  {b.prefix}
                </code>
                <span className="text-text-muted w-20">{b.bp}</span>
                <span className="text-text-muted">{b.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CLASES CLAVE ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Clases clave de Bootstrap</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { cat: "Layout",      examples: "container, container-fluid, row, col-*" },
            { cat: "Spacing",     examples: "p-3, mx-auto, mt-2, mb-4, gap-3" },
            { cat: "Flexbox",     examples: "d-flex, flex-wrap, justify-content-between, align-items-center" },
            { cat: "Typography",  examples: "h3, fw-bold, text-muted, lead, small" },
            { cat: "Components",  examples: "card, btn, badge, navbar, form-control, alert" },
            { cat: "Responsive",  examples: "col-sm-6, col-md-4, col-lg-3, d-none d-md-flex" },
          ].map((c) => (
            <div key={c.cat} className="rounded-lg bg-surface p-3">
              <p className="text-sm font-semibold text-primary-light">{c.cat}</p>
              <p className="text-xs text-text-muted mt-1 font-mono">{c.examples}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PLAYGROUND: GRID ═══ */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 text-primary-light">
          🧪 Bootstrap Grid — Playground interactivo
        </h2>
        <p className="text-sm text-text-muted mb-4">
          Mueve el slider para simular diferentes anchos de viewport y observa cómo las columnas
          se recolocan según los breakpoints de Bootstrap.
        </p>
        <BootstrapGridPlayground />
      </section>

      {/* ═══ COMPONENTES BOOTSTRAP ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Componentes Bootstrap</h2>
        <p className="text-sm text-text-muted mb-3">
          Bootstrap incluye componentes prediseñados como cards, botones, navbars y formularios
          que se combinan con el sistema de grid:
        </p>
        <CodeBlock language="html">{`<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <img src="yoga.jpg" class="card-img-top" alt="Yoga">
        <div class="card-body">
          <h5 class="card-title">Yoga</h5>
          <p class="card-text">Clase para todos los niveles</p>
          <a href="#" class="btn btn-primary">Reservar</a>
        </div>
      </div>
    </div>
  </div>
</div>`}</CodeBlock>
        <InfoBox type="info" className="mt-3">
          <code className="text-accent-light">g-3</code> añade gap (gutter) entre columnas.{" "}
          <code className="text-accent-light">h-100</code> iguala la altura de las cards en una fila.
        </InfoBox>
      </section>

      {/* ═══ LANDING CON BOOTSTRAP ═══ */}
      <section>
        <h2 className="text-xl font-semibold mb-2 text-primary-light">
          🧪 Landing Page con Bootstrap
        </h2>
        <p className="text-sm text-text-muted mb-4">
          Web completa con navbar, hero, servicios, precios, contacto y footer construida con Bootstrap.
          Cada sección muestra el código HTML con las clases Bootstrap correspondientes.
        </p>
        <BootstrapLandingPlayground />
      </section>
    </div>
  );
}
