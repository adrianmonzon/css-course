import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Unidades — CSS" };

export default function UnitsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Unidades</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">% (Porcentaje)</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">position: fixed;</code> → referencia = <strong className="text-text">viewport</strong></li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">position: absolute;</code> → referencia = <strong className="text-text">contenedor + padding</strong> (position ≠ static)</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">position: static/relative;</code> → referencia = <strong className="text-text">elemento padre de bloque</strong>, sin padding</li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">em</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Basado en font-size. <strong className="text-text">Problema de herencia</strong> (se multiplican):
          </p>
          <div className="mt-3 rounded-lg bg-surface p-4 text-sm font-mono space-y-1">
            <p><span className="text-text-muted">Body =</span> <span className="text-accent-light">1em (16px)</span></p>
            <p><span className="text-text-muted">→ Hijo =</span> <span className="text-yellow-400">1.3em (20.8px)</span></p>
            <p><span className="text-text-muted">→ Nieto =</span> <span className="text-red-400">1.3em (27.04px)</span></p>
          </div>
          <InfoBox type="warning">Usar solo puntualmente por el problema de herencia acumulativa.</InfoBox>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">rem</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Sin problema de herencia. Referencia siempre = font-size del{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">html</code> (16px).
          </p>
          <InfoBox type="tip" title="Convertir px a rem">
            Multiplicar por <strong>0.0625</strong> (ej: 24px × 0.0625 = 1.5rem)
          </InfoBox>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">vh y vw</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">vh</code> — Height del viewport</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">vw</code> — Width del viewport</li>
          </ul>
          <InfoBox type="warning" title="Nota Windows">
            vw no incluye scrollbars. Alternativas: <code className="text-accent-light">width: 100%</code>,{" "}
            <code className="text-accent-light">overflow-x: hidden;</code>
          </InfoBox>
        </div>

        <InfoBox type="info" title="height: 100%">
          Para que funcione, es necesario aplicarlo a <strong>todos</strong> sus padres (incluyendo body y html).
        </InfoBox>
      </section>
    </div>
  );
}
