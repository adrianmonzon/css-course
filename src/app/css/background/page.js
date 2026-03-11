import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Background — CSS" };

export default function BackgroundPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Background</h1>
      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">background-size</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• Un valor = width. Dos valores = width height.</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">cover</code> — Llena el contenedor (puede recortar)</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">contain</code> — Imagen completa visible (puede dejar espacio)</li>
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">background-repeat</h2>
          <p className="text-sm text-text-muted">Define si se repite la imagen de fondo.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">background-position</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            En píxeles, %, valores exactos (top/bottom/left/right), o combinados:
          </p>
          <CodeBlock language="css">{`background-position: left 20% top 40%;`}</CodeBlock>
        </div>
      </section>
    </div>
  );
}
