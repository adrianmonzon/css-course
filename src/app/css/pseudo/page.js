import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Pseudo — CSS" };

export default function PseudoPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Pseudo-clases y Pseudo-elementos</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Pseudo-clases (:)</h2>
          <p className="text-sm text-text-muted mb-4">
            Definen estilo de un <strong className="text-text">estado especial</strong> de un elemento.
          </p>
          <div className="space-y-3">
            {[
              { name: ":focus", desc: "Indica selección/clic.", code: "button:focus { outline: none; }" },
              { name: ":active", desc: "Estado al mantener pulsado.", code: "button:active { background: red; }" },
              { name: ":not()", desc: "Excluir selector. Mejor estilizar en positivo.", code: "p:not(.fancy) { color: green; }" },
            ].map((item) => (
              <div key={item.name} className="rounded-lg bg-surface p-4">
                <code className="text-accent-light font-mono font-semibold">{item.name}</code>
                <p className="text-sm text-text-muted mt-1">{item.desc}</p>
                <CodeBlock language="css">{item.code}</CodeBlock>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Pseudo-elementos (::)</h2>
          <p className="text-sm text-text-muted">
            Definen estilo de una <strong className="text-text">parte específica</strong> de un elemento.
          </p>
          <p className="text-sm text-text-muted mt-2">
            Ejemplos: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">::after</code>,{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">::before</code>,{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">::first-line</code>,{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">::selection</code>
          </p>
        </div>
      </section>
    </div>
  );
}
