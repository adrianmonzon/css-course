import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Selectores — CSS" };

export default function SelectorsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Selectores</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Clases vs IDs</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Para estilizar, mejor usar las <strong className="text-text">clases</strong>, ya que los IDs solo se puede utilizar uno por página y tienen otros usos más convenientes que para estilizar.
          </p>
          <p className="text-sm text-text-muted leading-relaxed mt-3">
            Por ejemplo, si una <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">section</code> tiene el{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">id=&quot;section1&quot;</code>, al clickar en una etiqueta{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">a</code> con{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">href=&quot;#section1&quot;</code>, nos llevará a esa sección.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">!important</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Sirve para &quot;anular&quot; la especificidad y provocar que la propiedad a la que se le aplica prevalezca.
          </p>

          <div className="mt-4">
            <p className="text-sm text-text-muted mb-2">
              <strong className="text-text">Ejemplo:</strong> si a un elemento se le aplican dos clases (<code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.main</code> y{" "}
              <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.example</code>) y ambas comparten alguna propiedad, se establecerá la que esté más abajo en el fichero CSS (Cascading Style Sheet).
            </p>
            <CodeBlock language="css">
{`.main {
  height: 200px;
  border: 1px solid black;
}

.example {
  height: 500px;
  border: 1px solid orange;
}`}
            </CodeBlock>
            <p className="text-sm text-text-muted mt-3">
              Si se le añade <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">!important</code> a .main:
            </p>
            <CodeBlock language="css">
{`.main {
  height: 200px;
  border: 1px solid black !important;
}`}
            </CodeBlock>
            <p className="text-sm text-text-muted">→ El border será el de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.main</code></p>
          </div>

          <InfoBox type="warning" title="No recomendable">
            Solo usar <code className="text-accent-light">!important</code> cuando sea estrictamente necesario.
          </InfoBox>
        </div>
      </section>
    </div>
  );
}
