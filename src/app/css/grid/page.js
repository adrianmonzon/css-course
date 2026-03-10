import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Grid — CSS" };

export default function GridPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Grid</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Plantilla</h2>
          <div className="space-y-3 text-sm text-text-muted leading-relaxed">
            <div>
              <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">grid-template-columns</code>: define columnas.
              <CodeBlock language="css">
{`grid-template-columns: 200px 150px 20%;
grid-template-columns: repeat(4, 25%);
/* fr: espacio restante. 2fr ocupa el doble que 1fr */`}
              </CodeBlock>
            </div>
            <div>
              <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">grid-template-rows</code>:
              <CodeBlock language="css">
{`grid-template-rows: 5rem 2rem;
grid-template-rows: minmax(10px, auto);
grid-template-rows: fit-content(8rem);`}
              </CodeBlock>
            </div>
            <div>
              <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">grid-template-areas</code>: nombres para posiciones del grid.
              <CodeBlock language="css">
{`grid-template-areas:
  "header header"
  "sidebar main"
  "footer footer";

.header { grid-area: header; }`}
              </CodeBlock>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Posicionamiento</h2>
          <div className="space-y-2">
            {[
              { prop: "justify-items", desc: "Eje principal de casillas" },
              { prop: "align-items", desc: "Eje transversal de casillas" },
              { prop: "justify-content", desc: "Grid completo — eje principal" },
              { prop: "align-content", desc: "Grid completo — eje transversal" },
            ].map((item) => (
              <div key={item.prop} className="flex gap-3 items-start">
                <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono shrink-0">{item.prop}</code>
                <p className="text-sm text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Responsive: auto-fill vs auto-fit</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-lg bg-surface p-4">
              <code className="text-yellow-400 text-sm font-mono font-semibold">auto-fill</code>
              <p className="text-sm text-text-muted mt-2">Columnas ocupan huecos correspondientes, dejando vacíos.</p>
              <CodeBlock language="css">{`repeat(auto-fill, minmax(10rem, 1fr))`}</CodeBlock>
            </div>
            <div className="rounded-lg bg-surface p-4">
              <code className="text-green-400 text-sm font-mono font-semibold">auto-fit</code>
              <p className="text-sm text-text-muted mt-2">Columnas ocupan total del ancho.</p>
              <CodeBlock language="css">{`repeat(auto-fit, 10rem)`}</CodeBlock>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Propiedades del item</h2>
          <CodeBlock language="css">
{`/* Posicionar un item */
grid-column: 1 / -1;  /* -1 = última columna */
grid-row: row-1-start / span 1;

/* Shorthand completo */
grid-area: row-start / col-start / row-end / col-end;

/* Posicionar item individual */
justify-self: center;
align-self: end;`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Grid para Layout (Nav, Main, Footer)</h2>
          <CodeBlock language="css">
{`/* Manera más correcta */
.container {
  display: grid;
  grid-template-rows: 2.5rem auto 8rem;
  /* O con grid-template-areas */
}`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
