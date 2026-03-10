import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Tema 1 — Unidades CSS y Responsive" };

export default function Tema1Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 1 — Unidades CSS y Responsive</h1>
      <p className="text-text-muted mb-6 text-sm">Unidades absolutas, relativas y los fundamentos del diseño responsive.</p>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Unidades absolutas</h2>
          <p className="text-sm text-text-muted mb-3">Tienen un tamaño fijo, independiente del contexto.</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {["px", "cm", "mm", "in", "pt", "pc"].map((u) => (
              <div key={u} className="rounded-lg bg-surface p-2 text-center">
                <code className="text-accent-light font-mono text-sm">{u}</code>
              </div>
            ))}
          </div>
          <InfoBox type="info">
            <code className="text-accent-light">px</code> es la más utilizada. Los demás se usan mayormente en impresión.
          </InfoBox>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Unidades relativas</h2>
          <div className="space-y-3">
            {[
              { unit: "em", desc: "Relativa al font-size del padre. Problema: herencia acumulativa." },
              { unit: "rem", desc: "Relativa al font-size del html (root). Sin herencia acumulativa." },
              { unit: "%", desc: "Relativa al contenedor padre." },
              { unit: "vw / vh", desc: "Relativa al viewport (ancho / alto)." },
              { unit: "vmin / vmax", desc: "Relativa al menor/mayor de las dimensiones del viewport." },
            ].map((u) => (
              <div key={u.unit} className="flex gap-3 items-start">
                <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono shrink-0 w-20 text-center">{u.unit}</code>
                <p className="text-sm text-text-muted">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Comparativa px vs rem vs em</h2>
          <CodeBlock language="css">
{`html { font-size: 16px; }  /* 1rem = 16px */

.parent { font-size: 20px; }
.child  { font-size: 1.5em; }  /* 30px (20 * 1.5) */
.child  { font-size: 1.5rem; } /* 24px (16 * 1.5) */`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Fundamentos responsive</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• Usar unidades relativas (<code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">rem</code>, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">%</code>, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">vw</code>) en lugar de absolutas</li>
            <li>• Combinar con media queries para breakpoints</li>
            <li>• Mobile first: diseñar para móvil y escalar hacia arriba</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
