import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Básicos — Vue" };

export default function VueBasicsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Vue — Básicos</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Interpolación</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"{{ variables }}"}</code> y{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"{{ llamarFunciones() }}"}</code>
          </p>
          <InfoBox type="warning">
            Cuidado: Vue recarga y re-ejecuta todos los métodos interpolados. Mejor usar <strong>computed properties</strong>.
          </InfoBox>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Watchers</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Pendientes de una variable concreta. Llevan el mismo nombre que la variable.
          </p>
          <p className="text-sm text-text-muted mt-2">
            <strong className="text-text">Diferencia con computadas:</strong> Computadas para renderizar; Watchers para ejecutarse ante algo concreto.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Eventos y v-model</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <strong className="text-text">input:</strong> evento como argumento por defecto. <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">event.target.value</code>. Usar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">$event</code> para argumentos adicionales.</li>
            <li>• <strong className="text-text">v-model:</strong> &quot;Atajo&quot; Two way binding</li>
            <li>• <strong className="text-text">Modifiers:</strong> <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.prevent</code>, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.right</code>, <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.enter</code></li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Directivas</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { dir: "v-bind (:)", desc: "Valores dinámicos de atributos" },
              { dir: "v-on (@)", desc: "Eventos" },
              { dir: "v-model", desc: "Two way binding" },
              { dir: "v-html", desc: "Renderizar HTML" },
              { dir: "v-once", desc: "Actualizar contenido una sola vez" },
              { dir: "v-show", desc: "Oculta (display: none) vs v-if que elimina del DOM" },
              { dir: "v-for", desc: "(item, index, key) in items — :key fundamental" },
            ].map((d) => (
              <div key={d.dir} className="rounded-lg bg-surface p-3">
                <code className="text-accent-light text-sm font-mono">{d.dir}</code>
                <p className="text-xs text-text-muted mt-1">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
