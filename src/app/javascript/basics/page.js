import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Básicos — JavaScript" };

export default function BasicsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Básicos de JavaScript</h1>

      <section className="space-y-6">
        <InfoBox type="info">
          Lenguaje <strong>híbrido</strong> (interpretado + compilado). Desde ES6: compiladores en tiempo real.
          Necesita un motor web (excepto Node.js con V8 embebido). Es <strong>síncrono</strong> y <strong>single thread</strong>.
        </InfoBox>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">var vs let vs const</h2>
          <div className="space-y-4">
            {[
              { name: "var", color: "text-red-400", items: ["Afecta solo al ámbito local dentro de funciones", "En if/for/switch/while NO se crea otro contexto", "Tiene hoisting", "Se puede re-declarar y modificar"] },
              { name: "let", color: "text-yellow-400", items: ["Ámbito de bloque (entre {})", "Se puede modificar pero NO redeclarar", "Sin hoisting"] },
              { name: "const", color: "text-green-400", items: ["Ámbito de bloque", "No se puede ni modificar ni redeclarar"] },
            ].map((v) => (
              <div key={v.name} className="rounded-lg bg-surface p-4">
                <code className={`${v.color} font-mono font-semibold text-lg`}>{v.name}</code>
                <ul className="mt-2 space-y-1">
                  {v.items.map((item, i) => (
                    <li key={i} className="text-sm text-text-muted flex gap-2">
                      <span className="text-primary-light">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">null vs undefined</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">undefined</code> — Existe pero sin valor asignado</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">null</code> — Existe pero valor es nulo</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">null == undefined</code> → true</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">null === undefined</code> → false</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">typeof null</code> → &apos;object&apos; (bug histórico de JS)</li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Asignación y comparación</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <strong className="text-text">Por valor</strong> (tipos simples) vs <strong className="text-text">por referencia</strong> (objetos)</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">==</code> compara valor / <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">===</code> compara valor y tipo (más recomendable)</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
