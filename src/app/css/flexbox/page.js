import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Flexbox — CSS" };

export default function FlexboxPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Flexbox</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">display: flex vs inline-flex</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-lg bg-surface p-4">
              <code className="text-accent-light text-sm font-mono font-semibold">display: flex;</code>
              <p className="text-sm text-text-muted mt-2">El tamaño del contenedor se ajusta al tamaño de la pantalla (mejor opción responsive).</p>
            </div>
            <div className="rounded-lg bg-surface p-4">
              <code className="text-accent-light text-sm font-mono font-semibold">display: inline-flex;</code>
              <p className="text-sm text-text-muted mt-2">El tamaño del contenedor es siempre el mismo, independientemente del tamaño de la pantalla.</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Propiedades del contenedor (padre)</h2>
          <div className="space-y-3">
            {[
              { prop: "flex-direction", desc: "row (default), row-reverse, column, column-reverse" },
              { prop: "flex-wrap", desc: "nowrap (default), wrap, wrap-reverse" },
              { prop: "flex-flow", desc: "Shorthand → flex-flow: row wrap;" },
              { prop: "justify-content", desc: "Centra el conjunto de los elementos en el eje principal" },
              { prop: "align-items", desc: "Centra los elementos en el eje transversal" },
              { prop: "align-content", desc: "Establece dónde se ubican los elementos tras minimizar el contenedor" },
            ].map((item) => (
              <div key={item.prop} className="flex gap-3 items-start">
                <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono shrink-0">
                  {item.prop}
                </code>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <InfoBox type="info">
            <code className="text-accent-light">z-index</code> también afecta a flex items.
          </InfoBox>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Propiedades de los items (hijos)</h2>
          <div className="space-y-3">
            {[
              { prop: "order: 0", desc: "Para cambiar el orden de un elemento dentro del contenedor" },
              { prop: "align-self", desc: "Alinea un item concreto en el eje transversal" },
              { prop: "flex-grow: 0", desc: "Si el valor es 1 o superior, ese elemento ocupará más espacio" },
              { prop: "flex-shrink: 1", desc: "Si el valor es superior a 1, decrecerá más" },
              { prop: "flex-basis: auto", desc: "Sobrescribe width (row) o height (column). Siempre aplica al eje principal" },
            ].map((item) => (
              <div key={item.prop} className="flex gap-3 items-start">
                <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono shrink-0">
                  {item.prop}
                </code>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <CodeBlock language="css">
{`/* Shorthand: grow shrink basis */
flex: 0 1 auto;`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
