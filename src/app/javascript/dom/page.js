import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "DOM — JavaScript" };

export default function DomPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">DOM</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Cómo se &quot;prepara&quot;</h2>
          <ul className="space-y-3 text-sm text-text-muted leading-relaxed">
            <li>• Procesamiento síncrono del HTML (script en head detiene carga)</li>
            <li>
              • <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">defer</code> — Script se carga después del HTML. Antes de DOMContentLoaded.
            </li>
            <li>
              • <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">async</code> — Script se carga a la vez que HTML. No recomendable para manipulación del DOM.
            </li>
            <li>
              • <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">window.onload</code> — Tras procesar imágenes, scripts, etc.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Manipulación</h2>
          <p className="text-sm text-text-muted mb-3">Tras acceder (querySelectorAll, etc.):</p>
          <CodeBlock language="javascript">
{`element.innerHTML  // siempre string
element.innerText
element.appendChild(child)
element.style.color = 'red'`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Navegación</h2>
          <p className="text-sm text-text-muted">
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">parentNode</code>,{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">childNodes</code>,{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">previousSibling</code>,{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">nextSibling</code>
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Añadir y eliminar</h2>
          <CodeBlock language="javascript">
{`// Crear (huérfano) → hacerlo hijo
const el = document.createElement('div');
parent.appendChild(el);
parent.insertAdjacentElement('beforeend', el);

// Eliminar
el.remove();
parent.removeChild(el);`}
          </CodeBlock>
        </div>

        <InfoBox type="info" title="Nodos del DOM">
          Document, Element, Text, Attribute
        </InfoBox>
      </section>
    </div>
  );
}
