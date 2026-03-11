import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Propiedades interesantes — CSS" };

export default function PropertiesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Propiedades interesantes</h1>
      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">float</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">float: left/right;</code> — Desplaza un elemento fuera del flujo del DOM.
          </p>
          <p className="text-sm text-text-muted mt-2">
            <strong className="text-text">Problema:</strong> el siguiente elemento ocupa su espacio.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">clear</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">clear: both;</code> — Reajusta el flujo.
            Se usa con un div vacío (ñapa, no recomendable).
          </p>
        </div>
      </section>
    </div>
  );
}
