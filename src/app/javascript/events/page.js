import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Eventos — JavaScript" };

export default function EventsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Eventos</h1>
      <InfoBox type="info">Los eventos son <strong>objetos</strong>. Tipos: click, mouse, keyboard, etc.</InfoBox>

      <section className="space-y-6 mt-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">addEventListener</h2>
          <CodeBlock language="javascript">
{`button.addEventListener('click', function(e) {
  console.log(e.target);       // elemento donde ocurrió
  console.log(e.target.value); // valor del elemento
});`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Métodos importantes</h2>
          <div className="space-y-4">
            {[
              { name: "preventDefault()", desc: "Detiene comportamiento por defecto del navegador (ej. submit recarga la página)." },
              { name: "stopPropagation()", desc: "Evita Bubbling (propagación a padres). NO detiene comportamiento del navegador." },
              { name: "stopImmediatePropagation()", desc: "Ejecuta solo el primer evento asignado a un elemento." },
            ].map((m) => (
              <div key={m.name} className="rounded-lg bg-surface p-4">
                <code className="text-accent-light font-mono font-semibold">{m.name}</code>
                <p className="text-sm text-text-muted mt-1">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Delegación de eventos</h2>
          <p className="text-sm text-text-muted mb-3">
            Asignar un solo evento al contenedor en vez de a cada hijo:
          </p>
          <CodeBlock language="javascript">
{`container.addEventListener('click', (e) => {
  const target = e.target.closest('.item');
  if (target) { /* manejar */ }
});`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
